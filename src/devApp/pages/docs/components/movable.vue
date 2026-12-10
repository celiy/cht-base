<template>
    <article class="container-sm docs-article">
        <section>
            <h1>Movable</h1>

            <p>
                Atributos globais <code>movable</code>, <code>movable-id</code> e
                <code>movable-start-at</code> para transformar qualquer elemento ou componente em
                uma janela flutuante arrastável (<code>position: absolute</code>). Sem
                <code>movable-start-at</code>, o container inicia centralizado no pai posicionado
                (ou na viewport).
            </p>
        </section>

        <section>
            <h3>Elemento direto e posição inicial</h3>

            <p>
                Use <code>movable</code> (ou <code>movable="id" movable-id="id"</code>) direto no
                elemento. Passe <code>movable-start-at="x y"</code> para definir a posição inicial
                em pixels em vez do centro.
            </p>
        </section>

        <section class="mb-8">
            <DocsExample label="Centro padrão e movable-start-at">
                <div class="p-4">
                    <div class="relative h-64 overflow-hidden rounded border bg-muted/30">
                        <div
                            movable="card-center"
                            movable-id="card-center"
                            class="rounded border bg-card px-4 py-3 text-sm shadow-sm"
                        >
                            Centralizado ao iniciar
                        </div>

                        <div
                            movable="card-pos"
                            movable-id="card-pos"
                            movable-start-at="16 16"
                            class="rounded border bg-card px-4 py-3 text-sm shadow-sm"
                        >
                            Iniciado em <code>16 16</code>
                        </div>
                    </div>
                </div>
            </DocsExample>
        </section>

        <section>
            <h3>Barra de título com Resizable</h3>

            <p>
                Coloque <code>movable-id</code> no container externo (como <code>Resizable</code>) e
                <code>movable</code> apenas na barra interna. O cursor de mover fica restrito à
                barra, os botões internos continuam clicáveis e arrastar a barra move o container.
            </p>
        </section>

        <section class="mb-8">
            <DocsExample label="Janela Resizable com barra movable">
                <div class="p-4">
                    <div class="relative h-80 overflow-hidden rounded border bg-muted/30">
                        <Resizable
                            movable-id="win-123"
                            class="flex min-h-[140px] min-w-[240px] flex-col overflow-hidden rounded border bg-card/90 shadow-lg"
                            :width="280"
                            :height="176"
                            :hover-border="false"
                            :show-size-overlay="false"
                        >
                            <div
                                movable
                                class="flex h-8 items-center justify-between border-b bg-card px-3 text-xs"
                            >
                                <span class="flex items-center gap-2 font-medium">
                                    <span class="fa-solid fa-terminal" />
                                    Terminal
                                </span>

                                <div class="flex items-center gap-2 text-muted-foreground">
                                    <button
                                        type="button"
                                        class="fa-solid fa-window-minimize hover:text-foreground"
                                        aria-label="Minimizar"
                                    />
                                    <button
                                        type="button"
                                        class="fa-solid fa-window-maximize hover:text-foreground"
                                        aria-label="Maximizar"
                                    />
                                    <button
                                        type="button"
                                        class="fa-solid fa-xmark hover:text-destructive"
                                        aria-label="Fechar"
                                    />
                                </div>
                            </div>

                            <div class="flex-1 p-3 text-sm text-muted-foreground">
                                Arraste pela barra superior ou redimensione pelas bordas.
                            </div>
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
    name: "ComponentsMovable",

    components: {
        Resizable
    }
});
</script>
