/**
 * The client override plugin module
 * This module is responsible for the client override plugin of the project.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { loadConfig, resolveClientDir } from "../configs";

const PLUGIN_DIR = path.dirname(fileURLToPath(import.meta.url));
const BASE_DIR = path.resolve(PLUGIN_DIR, "..");
const WORKSPACE_ROOT = path.resolve(BASE_DIR, "..");
const OVERRIDE_DEV_URL = "/__client-override.css";
const OVERRIDE_BUILD_FILE = "client-override.css";

/**
 * Resolves the override path
 * @param {string | undefined} clientName The client name
 * @returns {string | null} The override path
 */
function resolveOverridePath(clientName: string | undefined): string | null {
    if (!clientName) {
        return null;
    }

    const clientConfig = loadConfig(clientName);

    if (!clientConfig) {
        return null;
    }

    const overridePath = path.resolve(
        WORKSPACE_ROOT,
        resolveClientDir(clientConfig),
        "src",
        "override.css"
    );

    return fs.existsSync(overridePath) ? overridePath : null;
}

/**
 * Serves the active client's `src/override.css` as a later stylesheet so
 * unlayered rules beat Tailwind `@layer utilities` without mutating the
 * compiled `style.css` JS module.
 */
export function clientOverridePlugin(): Plugin {
    let overridePath: string | null = null;
    let isBuild = false;

    const syncOverridePath = () => {
        overridePath = resolveOverridePath(process.env.CLIENT);
    };

    const activeOverridePath = () => {
        syncOverridePath();

        return overridePath;
    };

    return {
        name: "client-override",
        enforce: "post",

        /**
         * Resolves the config
         * @param {Config} config The config
         * @returns {void}
         */
        configResolved(config) {
            isBuild = config.command === "build";
            syncOverridePath();
        },

        /**
         * Configures the server
         * @param {Server} server The server
         * @returns {void}
         */
        configureServer(server) {
            syncOverridePath();

            if (overridePath) {
                server.watcher.add(overridePath);
            }

            server.middlewares.use((req, res, next) => {
                const url = req.url?.split("?")[0];
                const currentPath = url === OVERRIDE_DEV_URL ? activeOverridePath() : null;

                if (!currentPath) {
                    next();
                    return;
                }

                res.setHeader("Content-Type", "text/css; charset=utf-8");
                res.setHeader("Cache-Control", "no-store");
                res.end(fs.readFileSync(currentPath, "utf8"));
            });
        },

        /**
         * Transforms the index HTML
         * @returns {Array<{tag: string, attrs: Record<string, string>, injectTo: string}>} The transformed HTML
         */
        transformIndexHtml() {
            const currentPath = activeOverridePath();

            if (!currentPath) {
                return [];
            }

            const href = isBuild
                ? `./${OVERRIDE_BUILD_FILE}`
                : `${OVERRIDE_DEV_URL}?t=${fs.statSync(currentPath).mtimeMs}`;

            return [
                {
                    tag: "link",
                    attrs: {
                        rel: "stylesheet",
                        href
                    },
                    injectTo: "body"
                }
            ];
        },

        /**
         * Generates the bundle
         * @returns {void}
         */
        generateBundle() {
            const currentPath = activeOverridePath();

            if (!currentPath) {
                return;
            }

            this.emitFile({
                type: "asset",
                fileName: OVERRIDE_BUILD_FILE,
                source: fs.readFileSync(currentPath, "utf8")
            });
        },

        /**
         * Handles the hot update
         * @param {string} file The file
         * @param {Server} server The server
         * @returns {Array<{type: string}>} The hot update
         */
        handleHotUpdate({ file, server }) {
            if (!overridePath || file !== overridePath) {
                return undefined;
            }

            server.ws.send({ type: "full-reload" });
            return [];
        }
    };
}
