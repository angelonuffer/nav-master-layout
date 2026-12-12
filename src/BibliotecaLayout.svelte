<script lang="ts">
  import '@fontsource-variable/inter';
  import type { Component } from 'svelte';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
  import BarraNavegação from './BarraNavegação.svelte';

  let {
    título = '',
    seções = [],
    seçãoSelecionada = '',
    corPrimária = '#6366f1'
  }: {
    título?: string;
    seções?: {
      título: string;
      ícone: Component;
      campos?: {
        rótulo: string;
        campo: string;
        tipo?: string;
      }[];
      itens?: {
        título?: string;
        [key: string]: unknown;
      }[];
    }[];
    seçãoSelecionada?: string;
    corPrimária?: string;
  } = $props();

  let índiceSelecionado = $derived(
    Math.max(seções.findIndex((seção) => seção.título === seçãoSelecionada), 0)
  );
  let direçãoSeção = $state<'próxima' | 'anterior'>('próxima');
  let índiceItemSelecionado = $state<number | null>(null);

  let itemSelecionado = $derived(
    índiceItemSelecionado === null
      ? null
      : seções[índiceSelecionado]?.itens?.[índiceItemSelecionado] ?? null
  );

  function selecionarSeção(títuloSeção: string, novoÍndice: number) {
    const índiceAnterior = índiceSelecionado;
    direçãoSeção = novoÍndice >= índiceAnterior ? 'próxima' : 'anterior';
    seçãoSelecionada = títuloSeção;
    índiceItemSelecionado = null;
  }

  function voltarParaLista() {
    índiceItemSelecionado = null;
  }

  function atualizarCampo(campo: string, valor: string) {
    if (itemSelecionado) {
      itemSelecionado[campo] = valor;
    }
  }
</script>

<main style={`--cor-primaria: ${corPrimária}`}>
  <header class="barra-titulo" class:detalhe-ativo={índiceItemSelecionado !== null}>
    {#if índiceItemSelecionado !== null}
      <button type="button" class="botao-voltar" onclick={voltarParaLista} aria-label="Voltar">
        <ArrowLeftIcon size={22} weight="bold" />
      </button>
    {/if}
    {#if título}
      <h1>{título}</h1>
    {/if}
  </header>

  <div class="conteudo">
    <BarraNavegação
      {seções}
      bind:seçãoSelecionada
      {corPrimária}
      aoSelecionar={selecionarSeção}
    />
    {#key seçãoSelecionada}
      <section
        class="lista"
        class:detalhe-ativo={índiceItemSelecionado !== null}
        class:direção-próxima={direçãoSeção === 'próxima'}
        class:direção-anterior={direçãoSeção === 'anterior'}
      >
        {#each seções[índiceSelecionado]?.itens ?? [] as item, índice}
          <button
            type="button"
            class="item-lista"
            class:selecionado={índiceItemSelecionado === índice}
            onclick={() => índiceItemSelecionado = índice}
            aria-current={índiceItemSelecionado === índice ? 'true' : undefined}
            style={`--ordem-item: ${índice}`}
          >
            {#if item.título}
              <h2>{item.título}</h2>
            {/if}
          </button>
        {/each}
      </section>
    {/key}
    <article class="item" class:detalhe-ativo={índiceItemSelecionado !== null}>
      {#if itemSelecionado}
        <form onsubmit={(event) => event.preventDefault()}>
          {#each seções[índiceSelecionado]?.campos ?? [] as campo}
            <label>
              <span>{campo.rótulo}</span>
              <input
                type={campo.tipo === 'texto' ? 'text' : campo.tipo ?? 'text'}
                value={itemSelecionado[campo.campo] ?? ''}
                oninput={(event) => atualizarCampo(campo.campo, event.currentTarget.value)}
              />
            </label>
          {/each}
        </form>
      {/if}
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

  .lista,
  .item input {
    background-color: #ddd;
  }

  .item-lista:hover,
  .item-lista.selecionado {
    background-color: #ccc;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
    }

    :global(body) {
      background-color: #111;
    }

    .lista,
    .item input {
      background-color: #222;
    }

    .item-lista:hover,
    .item-lista.selecionado {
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

  .lista,
  .item {
    min-width: 0;
  }

  .botao-voltar {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .item-lista,
    .lista {
      transition: none;
      animation: none;
    }
  }

  .lista {
    flex: 0 0 30rem;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    overflow-y: auto;
  }

  .item-lista {
    flex: 0 0 auto;
    min-height: 3rem;
    display: flex;
    align-items: center;
    padding: 6px 8px;
    border: 0;
    border-radius: 8px;
    background: transparent;
    cursor: pointer;
    user-select: none;
    transition:
      background-color 160ms ease,
      transform 160ms ease;
  }

  .item-lista:hover {
    transform: translateX(3px);
  }

  .item-lista h2 {
    min-width: 0;
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.35;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  @keyframes chegar-de-baixo {
    from {
      opacity: 0;
      transform: translateY(18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes chegar-de-cima {
    from {
      opacity: 0;
      transform: translateY(-18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .lista.direção-próxima .item-lista {
    animation: chegar-de-baixo 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: calc(var(--ordem-item) * 35ms);
  }

  .lista.direção-anterior .item-lista {
    animation: chegar-de-cima 280ms cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: calc(var(--ordem-item) * 35ms);
  }

  .item {
    flex: 1 1 auto;
    min-width: 0;
  }

  .item form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .item label {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .item label span {
    font-size: 0.875rem;
    font-weight: 600;
  }

  .item input {
    box-sizing: border-box;
    width: 100%;
    min-height: 42px;
    border-width: 0px;
    border-radius: 8px;
    padding: 8px 10px;
    font: inherit;
  }

  .item input:focus,
  .item input:focus-visible {
    border: 2px solid var(--cor-primaria);
    outline: none;
  }

  @media (max-width: 700px) {
    @keyframes entrar-seção-próxima {
      from {
        opacity: 0;
        transform: translateX(24px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes entrar-seção-anterior {
      from {
        opacity: 0;
        transform: translateX(-24px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    main {
      width: 100%;
      height: 100%;
      margin: 0;
      gap: 0;
      padding-bottom: calc(72px + env(safe-area-inset-bottom));
      box-sizing: border-box;
    }

    .barra-titulo {
      padding: 8px 12px 4px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    h1 {
      font-size: 1.25rem;
    }

    .barra-titulo .botao-voltar {
      display: none;
      width: 40px;
      min-height: 40px;
      flex: 0 0 40px;
      align-items: center;
      justify-content: center;
      margin: 0;
      padding: 0;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .barra-titulo.detalhe-ativo .botao-voltar {
      display: inline-flex;
    }

    .conteudo {
      gap: 0;
      min-height: 0;
    }

    .lista {
      flex: 1 1 auto;
      width: 100%;
      border-radius: 0;
      padding: 8px 12px 12px;
      box-sizing: border-box;
      background: transparent;
    }

    .lista.direção-próxima {
      animation: entrar-seção-próxima 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .lista.direção-anterior {
      animation: entrar-seção-anterior 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .lista.detalhe-ativo {
      display: none;
    }

    .item-lista {
      min-height: 56px;
      border-bottom: 1px solid rgb(0 0 0 / 8%);
      border-radius: 0;
    }

    .item-lista:hover {
      transform: none;
    }

    .item {
      display: none;
      width: 100%;
      padding: 8px 12px 12px;
      box-sizing: border-box;
      overflow-y: auto;
    }

    .item.detalhe-ativo {
      display: block;
    }

    @media (prefers-color-scheme: dark) {
      .item-lista {
        border-bottom-color: rgb(255 255 255 / 8%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .item-lista,
      .lista {
        transition: none;
        animation: none;
      }
    }
  }
</style>
