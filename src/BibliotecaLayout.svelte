<script lang="ts">
  import '@fontsource-variable/inter';
  import './biblioteca-layout.scss';
  import type { Component } from 'svelte';
  import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';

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

  let navegação: HTMLElement | null = $state(null);
  let posiçãoIndicadorMobile = $state(0);

  function atualizarPosiçãoIndicador() {
    if (!navegação) return;

    const botãoSelecionado = navegação.querySelector<HTMLButtonElement>(
      '.botao-secao.selecionada'
    );
    if (!botãoSelecionado) return;

    const posiçãoNavegação = navegação.getBoundingClientRect();
    const posiçãoBotão = botãoSelecionado.getBoundingClientRect();
    posiçãoIndicadorMobile =
      posiçãoBotão.left - posiçãoNavegação.left + posiçãoBotão.width / 2;
  }

  $effect(() => {
    índiceSelecionado;
    seçãoSelecionada;

    requestAnimationFrame(atualizarPosiçãoIndicador);

    const observador = new ResizeObserver(atualizarPosiçãoIndicador);
    if (navegação) observador.observe(navegação);
    window.addEventListener('resize', atualizarPosiçãoIndicador);

    return () => {
      observador.disconnect();
      window.removeEventListener('resize', atualizarPosiçãoIndicador);
    };
  });

  function selecionarSeção(títuloSeção: string) {
    const índiceAnterior = índiceSelecionado;
    const novoÍndice = seções.findIndex((seção) => seção.título === títuloSeção);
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
    <nav class="navegacao" bind:this={navegação}>
      <span
        class="indicador-secao"
        style={`--posicao-secao-vertical: ${10 + índiceSelecionado * 52}px; --posicao-indicador-mobile: ${posiçãoIndicadorMobile}px`}
        aria-hidden="true"
      ></span>
      {#each seções as seção}
        {@const Ícone = seção.ícone}
        <button
          type="button"
          class="botao-secao"
          class:selecionada={seção.título === seçãoSelecionada}
          onclick={() => selecionarSeção(seção.título)}
          aria-label={seção.título}
          aria-current={seção.título === seçãoSelecionada ? 'page' : undefined}
          data-título={seção.título}
        >
          {#if Ícone}
            <Ícone
              size={20}
              weight={seção.título === seçãoSelecionada ? 'fill' : 'regular'}
            />
          {/if}
          <span class="rótulo-secao">{seção.título}</span>
        </button>
      {/each}
    </nav>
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
