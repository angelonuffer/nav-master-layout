<script lang="ts">
  import '@fontsource-variable/inter';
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
  .botao-secao.selecionada,
  .botao-secao:hover,
  .item input {
    background-color: #ddd;
  }

  .item-lista:hover,
  .item-lista.selecionado {
    background-color: #ccc;
  }

  .botao-secao::after {
    background-color: #bbb;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
    }

    :global(body) {
      background-color: #111;
    }

    .lista,
    .botao-secao.selecionada,
    .botao-secao:hover,
    .item input {
      background-color: #222;
    }

    .item-lista:hover,
    .item-lista.selecionado {
      background-color: #333;
    }

    .botao-secao::after {
      background-color: #444;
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
    z-index: 30;
    flex: 0 0 2.75rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .rótulo-secao {
    display: none;
  }

  .botao-voltar {
    display: none;
  }

  .indicador-secao {
    position: absolute;
    left: -4px;
    top: var(--posicao-secao-vertical);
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

  .botao-secao.selecionada {
    color: var(--cor-primaria);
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
    .botao-secao::after,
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

    .navegacao {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 20;
      height: calc(64px + env(safe-area-inset-bottom));
      flex: none;
      flex-direction: row;
      align-items: flex-start;
      justify-content: space-around;
      gap: 0;
      padding: 6px 8px env(safe-area-inset-bottom);
      box-sizing: border-box;
      background: #eee;
      border-top: 1px solid rgb(0 0 0 / 8%);
    }

    .indicador-secao {
      display: block;
      left: var(--posicao-indicador-mobile);
      top: 0;
      width: 24px;
      height: 3px;
      border-radius: 0 0 999px 999px;
      transform: translateX(-50%);
      transition:
        left 260ms cubic-bezier(0.22, 1, 0.36, 1),
        top 160ms ease;
      box-shadow: 0 2px 8px color-mix(in srgb, var(--cor-primaria) 55%, transparent);
    }

    .botao-secao {
      width: 25%;
      height: 52px;
      flex-direction: column;
      gap: 3px;
      border-radius: 10px;
      color: inherit;
      transition:
        background-color 160ms ease,
        color 160ms ease,
        transform 160ms ease;
    }

    .botao-secao.selecionada {
      color: var(--cor-primaria);
    }

    .botao-secao:hover,
    .botao-secao:focus-visible {
      transform: none;
      box-shadow: none;
    }

    .botao-secao::after {
      display: none;
    }

    .rótulo-secao {
      display: block;
      font-size: 0.6875rem;
      line-height: 1rem;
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
      .navegacao {
        background: #111;
        border-top-color: rgb(255 255 255 / 8%);
      }

      .item-lista {
        border-bottom-color: rgb(255 255 255 / 8%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .indicador-secao,
      .botao-secao,
      .item-lista,
      .lista {
        transition: none;
        animation: none;
      }
    }
  }
</style>
