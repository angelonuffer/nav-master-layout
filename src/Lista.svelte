<script lang="ts">
  let {
    itens = [],
    itensAnterior = [],
    itensPróximo = [],
    índiceSelecionado = $bindable<number | null>(null),
    direçãoSeção = 'próxima',
    aoNavegarSeção = () => false
  }: {
    itens?: {
      título?: string;
      [key: string]: unknown;
    }[];
    itensAnterior?: {
      título?: string;
      [key: string]: unknown;
    }[];
    itensPróximo?: {
      título?: string;
      [key: string]: unknown;
    }[];
    índiceSelecionado?: number | null;
    direçãoSeção?: 'próxima' | 'anterior';
    aoNavegarSeção?: (direção: 'próxima' | 'anterior') => boolean;
  } = $props();

  let deslocamentoArrasto = $state(0);
  let arrastando = $state(false);
  let transicionando = $state(false);
  let impedirClique = $state(false);
  let inícioX = 0;
  let inícioY = 0;
  let últimoX = 0;
  let últimoTempo = 0;
  let velocidadeX = 0;
  let larguraLista = 0;

  function iniciarArrasto(evento: PointerEvent) {
    if (evento.pointerType === 'mouse') return;
    if (!window.matchMedia('(max-width: 700px)').matches) return;

    inícioX = evento.clientX;
    inícioY = evento.clientY;
    últimoX = evento.clientX;
    últimoTempo = performance.now();
    velocidadeX = 0;
    deslocamentoArrasto = 0;
    arrastando = false;
    transicionando = false;
    larguraLista = (evento.currentTarget as HTMLElement).clientWidth;
  }

  function moverArrasto(evento: PointerEvent) {
    if (evento.pointerType === 'mouse') return;

    const deslocamentoX = evento.clientX - inícioX;
    const deslocamentoY = evento.clientY - inícioY;

    if (!arrastando) {
      if (Math.abs(deslocamentoX) < 8) return;
      if (Math.abs(deslocamentoX) <= Math.abs(deslocamentoY)) return;
      arrastando = true;
      try {
        (evento.currentTarget as HTMLElement).setPointerCapture(evento.pointerId);
      } catch {
        // Some browsers do not expose pointer capture for synthetic touch events.
      }
    }

    evento.preventDefault();
    const agora = performance.now();
    const tempoDecorrido = Math.max(agora - últimoTempo, 1);
    velocidadeX = (evento.clientX - últimoX) / tempoDecorrido;
    últimoX = evento.clientX;
    últimoTempo = agora;

    const resistência = 0.72;
    const deslocamentoResistido = deslocamentoX * resistência;
    deslocamentoArrasto = Math.max(
      -larguraLista,
      Math.min(larguraLista, deslocamentoResistido)
    );
  }

  function finalizarArrasto(evento: PointerEvent) {
    if (evento.pointerType === 'mouse') return;
    if (!arrastando) {
      inícioX = 0;
      inícioY = 0;
      return;
    }

    const limite = Math.min(96, larguraLista * 0.22);
    const deslocamentoReal = evento.clientX - inícioX;
    const gestoParaPróxima =
      deslocamentoReal < -limite || (deslocamentoReal < 0 && velocidadeX < -0.45);
    const gestoParaAnterior =
      deslocamentoReal > limite || (deslocamentoReal > 0 && velocidadeX > 0.45);
    const direção =
      gestoParaPróxima
        ? 'próxima'
        : gestoParaAnterior
          ? 'anterior'
          : null;

    impedirClique = true;
    arrastando = false;
    transicionando = true;

    if (direção === 'próxima') {
      deslocamentoArrasto = -larguraLista;
    } else if (direção === 'anterior') {
      deslocamentoArrasto = larguraLista;
    } else {
      deslocamentoArrasto = 0;
    }

    inícioX = 0;
    inícioY = 0;

    if (direção) {
      window.setTimeout(() => {
        const navegou = aoNavegarSeção(direção);
        if (navegou) {
          transicionando = false;
          deslocamentoArrasto = 0;
        } else {
          deslocamentoArrasto = 0;
          window.setTimeout(() => {
            transicionando = false;
            impedirClique = false;
          }, 260);
        }
      }, 260);
    } else {
      window.setTimeout(() => {
        transicionando = false;
        impedirClique = false;
      }, 260);
    }

    if (direção) window.setTimeout(() => {
      impedirClique = false;
    }, 300);
  }

  function cancelarArrasto() {
    arrastando = false;
    transicionando = true;
    deslocamentoArrasto = 0;
    inícioX = 0;
    inícioY = 0;
    window.setTimeout(() => {
      transicionando = false;
    }, 260);
  }

  function selecionarItem(indice: number) {
    if (impedirClique) return;
    índiceSelecionado = indice;
  }
</script>

<section
  class="lista"
  aria-label="Lista"
  class:detalhe-ativo={índiceSelecionado !== null}
  class:direção-próxima={direçãoSeção === 'próxima'}
  class:direção-anterior={direçãoSeção === 'anterior'}
  class:arrastando
  class:transicionando
  style={`--deslocamento-arrasto: ${deslocamentoArrasto}px`}
  onpointerdown={iniciarArrasto}
  onpointermove={moverArrasto}
  onpointerup={finalizarArrasto}
  onpointercancel={cancelarArrasto}
>
  <div class="trilho-lista">
    <div class="painel-lista painel-anterior" aria-hidden="true">
      {#each itensAnterior as item, índice}
        <button type="button" class="item-lista" tabindex="-1" style={`--ordem-item: ${índice}`}>
          {#if item.título}<h2>{item.título}</h2>{/if}
        </button>
      {/each}
    </div>
    <div class="painel-lista painel-atual">
      {#each itens as item, índice}
        <button
          type="button"
          class="item-lista"
          class:selecionado={índiceSelecionado === índice}
          onclick={() => selecionarItem(índice)}
          aria-current={índiceSelecionado === índice ? 'true' : undefined}
          style={`--ordem-item: ${índice}`}
        >
          {#if item.título}<h2>{item.título}</h2>{/if}
        </button>
      {/each}
    </div>
    <div class="painel-lista painel-proximo" aria-hidden="true">
      {#each itensPróximo as item, índice}
        <button type="button" class="item-lista" tabindex="-1" style={`--ordem-item: ${índice}`}>
          {#if item.título}<h2>{item.título}</h2>{/if}
        </button>
      {/each}
    </div>
  </div>
</section>

<style lang="scss">
  .lista {
    flex: 0 0 30rem;
    min-width: 0;
    border-radius: 8px;
    padding: 12px;
    overflow-y: auto;
    background-color: #ddd;
  }

  .trilho-lista,
  .painel-lista {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .painel-anterior,
  .painel-proximo {
    display: none;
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

  .item-lista:hover,
  .item-lista.selecionado {
    background-color: #ccc;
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

  @media (prefers-color-scheme: dark) {
    .lista {
      background-color: #222;
    }

    .item-lista:hover,
    .item-lista.selecionado {
      background-color: #333;
    }
  }

  @media (max-width: 700px) {
    .lista.direção-próxima .item-lista,
    .lista.direção-anterior .item-lista {
      animation: none;
    }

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

    .lista {
      flex: 1 1 auto;
      width: 100%;
      border-radius: 0;
      padding: 0;
      box-sizing: border-box;
      background: transparent;
      overflow: hidden;
      touch-action: pan-y;
    }

    .trilho-lista {
      width: 300%;
      height: 100%;
      flex-direction: row;
      gap: 0;
      transform: translateX(calc(-33.333333% + var(--deslocamento-arrasto)));
      will-change: transform;
    }

    .painel-lista {
      flex: 0 0 33.333333%;
      height: 100%;
      gap: 8px;
      padding: 8px 12px 12px;
      box-sizing: border-box;
      overflow-y: auto;
    }

    .painel-anterior,
    .painel-proximo {
      display: flex;
    }

    .lista.direção-próxima {
      animation: entrar-seção-próxima 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .lista.direção-anterior {
      animation: entrar-seção-anterior 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .lista.arrastando .trilho-lista {
      animation: none;
    }

    .lista.transicionando .trilho-lista {
      animation: none;
      transition: transform 260ms cubic-bezier(0.22, 0.61, 0.36, 1);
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

  @media (prefers-reduced-motion: reduce) {
    .item-lista,
    .lista {
      transition: none;
      animation: none;
    }
  }
</style>
