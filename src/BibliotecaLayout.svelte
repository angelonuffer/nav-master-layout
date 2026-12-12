<script lang="ts">
  import '@fontsource-variable/inter';
  import { icons } from '@lucide/svelte';
  import type { Component } from 'svelte';

  let {
    título = '',
    seções = [],
    seçãoSelecionada = '',
    corPrimária = '#6366f1'
  }: {
    título?: string;
    seções?: {
      título: string;
      ícone: string;
    }[];
    seçãoSelecionada?: string;
    corPrimária?: string;
  } = $props();

  const ícones = icons as unknown as Record<string, Component>;
  let índiceSelecionado = $derived(
    Math.max(seções.findIndex((seção) => seção.título === seçãoSelecionada), 0)
  );
</script>

<main style={`--cor-primaria: ${corPrimária}`}>
  <header class="barra-titulo">
    {#if título}
      <h1>{título}</h1>
    {/if}
  </header>

  <div class="conteudo">
    <nav class="navegacao">
      <span
        class="indicador-secao"
        style={`top: ${10 + índiceSelecionado * 52}px`}
        aria-hidden="true"
      ></span>
      {#each seções as seção}
        {@const Ícone = ícones[seção.ícone]}
        <button
          type="button"
          class="botao-secao"
          class:selecionada={seção.título === seçãoSelecionada}
          onclick={() => seçãoSelecionada = seção.título}
          aria-label={seção.título}
          aria-current={seção.título === seçãoSelecionada ? 'page' : undefined}
          data-título={seção.título}
        >
          {#if Ícone}
            <Ícone size={20} strokeWidth={2} />
          {/if}
        </button>
      {/each}
    </nav>
    <section class="lista">
    </section>
    <article class="item">
    </article>
  </div>
</main>

<style lang="scss">
  :global(html),
  :global(body),
  :global(#app) {
    width: 100%;
    height: 100%;
    margin: 0;
    overflow: hidden;
  }

  :global(body) {
    background-color: #eee;
  }

  .lista {
    background-color: #ddd;
  }

  .botao-secao.selecionada {
    background-color: #ddd;
  }

  .botao-secao:hover {
    background-color: #ddd;
  }

  .botao-secao::after {
    background-color: #ccc;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
    }

    :global(body) {
      background-color: #111;
    }

    .lista {
      background-color: #222;
    }

    .botao-secao.selecionada {
      background-color: #222;
    }

    .botao-secao:hover {
      background-color: #222;
    }

    .botao-secao::after {
      background-color: #333;
    }
  }

  main {
    width: calc(100% - 16px);
    height: calc(100% - 16px);
    margin: 8px;
    display: flex;
    flex-direction: column;
    font-family: "Inter Variable", "Inter", Arial, Helvetica, sans-serif;
    gap: 8px;
  }

  .barra-titulo {
    flex: 0 0 auto;
  }

  h1 {
    margin: 0;
    padding: 0.5rem 0;
    font-family: inherit;
    font-size: 2rem;
    font-weight: 600;
  }

  .conteudo {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: row;
    gap: 8px;
  }

  .navegacao,
  .lista,
  .item {
    min-width: 0;
  }

  .navegacao {
    position: relative;
    flex: 0 0 2.75rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .indicador-secao {
    position: absolute;
    left: -4px;
    z-index: 1;
    width: 3px;
    height: 1.5rem;
    border-radius: 999px;
    background-color: var(--cor-primaria);
    transition: top 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .botao-secao {
    position: relative;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: inherit;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
      background-color 160ms ease,
      transform 160ms ease,
      box-shadow 160ms ease;
  }

  .botao-secao :global(svg) {
    transition: transform 160ms ease;
  }

  .botao-secao.selecionada :global(svg) {
    transform: scale(1.12);
  }

  .botao-secao:hover,
  .botao-secao:focus-visible {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgb(0 0 0 / 12%);
  }

  .botao-secao:hover :global(svg),
  .botao-secao:focus-visible :global(svg) {
    transform: scale(1.08);
  }

  .botao-secao::after {
    content: attr(data-título);
    position: absolute;
    left: calc(100% + 8px);
    top: 50%;
    z-index: 10;
    transform: translate(-4px, -50%);
    width: max-content;
    max-width: 12rem;
    padding: 0.375rem 0.5rem;
    border-radius: 6px;
    font-size: 0.75rem;
    line-height: 1rem;
    opacity: 0;
    pointer-events: none;
    transition:
      opacity 140ms ease,
      transform 140ms ease;
  }

  .botao-secao:hover::after,
  .botao-secao:focus-visible::after {
    opacity: 1;
    transform: translate(0, -50%);
  }

  .botao-secao:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .indicador-secao,
    .botao-secao,
    .botao-secao :global(svg),
    .botao-secao::after {
      transition: none;
    }
  }

  .lista {
    flex: 0 0 30rem;
    border-radius: 8px;
  }

  .item {
    flex: 1 1 auto;
  }
</style>
