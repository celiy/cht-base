<template>
    <article class="container-sm docs-article">
        <section>
            <h1>Resizable</h1>

            <p>
                Container sem estilo próprio, com bordas arrastáveis. O cursor muda para indicar
                redimensionamento. O tamanho nunca passa do pai nem dos limites
                <code>maxWidth</code> e <code>maxHeight</code>.
            </p>
        </section>

        <section>
            <h3>Todas as bordas</h3>

            <p>
                <code>resize="all"</code>, <code>hover-border</code> (<code>border-ring</code> no
                hover) e <code>show-size-overlay</code> (tamanho atual ao arrastar) vêm ativos por
                padrão. Passe <code>:hover-border="false"</code> ou
                <code>:show-size-overlay="false"</code> para desativar.
            </p>
        </section>

        <section class="mb-8">
            <DocsExample label="Todas as bordas">
                <div class="p-4">
                    <div
                        class="relative h-72 overflow-hidden rounded border border-border bg-muted/30"
                    >
                        <Resizable
                            class="absolute top-6 left-6 bg-card p-4"
                            hover-border
                            :width="220"
                            :height="140"
                            :max-width="400"
                            :max-height="240"
                        >
                            <p class="text-sm">
                                width="220" <br />
                                height="140" <br />
                                max-width="400" <br />
                                max-height="240"
                            </p>
                        </Resizable>
                    </div>
                </div>
            </DocsExample>
        </section>

        <section>
            <h3>Isolar o resize</h3>

            <p>
                <code>resize</code> aceita um eixo, <code>horizontal</code> ou
                <code>vertical</code>, ou um lado, <code>left</code>, <code>right</code>,
                <code>top</code> ou <code>bottom</code>.
            </p>
        </section>

        <section class="mb-8">
            <DocsExample label="Isolar o resize">
                <div class="grid gap-4 p-4 md:grid-cols-2">
                    <div
                        class="relative h-48 overflow-hidden rounded border border-border bg-muted/30"
                    >
                        <Resizable
                            class="absolute top-4 left-4 bg-card p-3"
                            hover-border
                            resize="horizontal"
                            :width="180"
                            :height="112"
                            :max-width="320"
                        >
                            <p class="text-sm">Só horizontal</p>
                        </Resizable>
                    </div>

                    <div
                        class="relative h-48 overflow-hidden rounded border border-border bg-muted/30"
                    >
                        <Resizable
                            class="absolute top-4 left-4 bg-card p-3"
                            hover-border
                            resize="right"
                            :width="180"
                            :height="112"
                            :max-width="320"
                        >
                            <p class="text-sm">Só a borda direita</p>
                        </Resizable>
                    </div>
                </div>
            </DocsExample>
        </section>

        <section>
            <h3>Desabilitar lados ou cantos específicos</h3>

            <p>
                <code>disabled-edges</code> aceita string ou array com lados e cantos a bloquear
                (<code>top</code>, <code>bottom</code>, <code>left</code>, <code>right</code>,
                <code>top-left</code>, <code>top-right</code>, <code>bottom-left</code>,
                <code>bottom-right</code> ou os códigos <code>n</code>, <code>s</code>,
                <code>e</code>, <code>w</code>, <code>nw</code>, <code>ne</code>, <code>sw</code>,
                <code>se</code>) — útil quando há um botão no canto superior direito.
            </p>
        </section>

        <section class="mb-8">
            <DocsExample label="Sem resize no canto superior direito">
                <div class="p-4">
                    <div class="relative h-48 overflow-hidden rounded border bg-muted/30">
                        <Resizable
                            class="absolute top-4 left-4 bg-card p-3"
                            :disabled-edges="['top-right']"
                            :width="220"
                            :height="112"
                            :max-width="360"
                        >
                            <p class="text-sm">Canto <code>top-right</code> livre para botões</p>
                        </Resizable>
                    </div>
                </div>
            </DocsExample>
        </section>

        <section>
            <h3>Limite do container</h3>

            <p>Mesmo com <code>maxWidth</code> alto, o box não atravessa o pai.</p>
        </section>

        <section class="mb-8">
            <DocsExample label="Limite do container">
                <div class="p-4">
                    <div
                        class="relative h-40 w-64 overflow-hidden rounded border border-border bg-muted/30"
                    >
                        <Resizable
                            class="absolute top-3 left-3 bg-card p-3"
                            hover-border
                            resize="all"
                            :width="140"
                            :height="88"
                            :max-width="800"
                            :max-height="800"
                        >
                            <p class="text-sm">Pai 256×160</p>
                        </Resizable>
                    </div>
                </div>
            </DocsExample>
        </section>
    </article>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import Resizable from "@design/components/custom/Resizable.vue";

export default defineComponent({
    name: "ComponentsResizable",

    components: {
        Resizable
    }
});
</script>
