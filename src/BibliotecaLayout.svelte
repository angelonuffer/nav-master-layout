<script lang="ts">
  import '@fontsource-variable/inter';
  import type { Component } from 'svelte';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
  import BarraNavegação from './BarraNavegação.svelte';
  import Lista from './Lista.svelte';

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
      <Lista
        itens={seções[índiceSelecionado]?.itens ?? []}
        bind:índiceSelecionado={índiceItemSelecionado}
        {direçãoSeção}
      />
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

  .item input {
    background-color: #ddd;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
    }

    :global(body) {
      background-color: #111;
    }

    .item input {
      background-color: #222;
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

  .item {
    min-width: 0;
  }

  .botao-voltar {
    display: none;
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

  }
</style>
