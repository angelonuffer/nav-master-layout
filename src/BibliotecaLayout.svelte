<script lang="ts">
  let {
    título = ''
  }: {
    título?: string;
  } = $props();
</script>

<main>
  <header class="barra-titulo">
    {#if título}
      <h1>{título}</h1>
    {/if}
  </header>

  <div class="conteudo">
    <nav class="navegacao">
      <slot name="navegacao" />
    </nav>
    <section class="lista">
      <slot name="lista" />
    </section>
    <article class="item">
      <slot name="item" />
      <slot />
    </article>
  </div>
</main>

<style lang="scss">
  :root {
    --destaque-claro: #edf3f8;
  }

  :global(html),
  :global(body),
  :global(#app) {
    width: 100%;
    height: 100%;
    margin: 0;
    overflow: hidden;
  }

  main {
    width: calc(100% - 16px);
    height: calc(100% - 16px);
    margin: 8px;
    display: flex;
    flex-direction: column;
  }

  .barra-titulo {
    flex: 0 0 auto;
  }

  .conteudo {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: row;
  }

  .navegacao,
  .lista,
  .item {
    min-width: 0;
  }

  .navegacao {
    flex: 0 0 16rem;
  }

  .lista {
    flex: 0 0 20rem;
    background-color: var(--destaque-claro);
    border-radius: 4px;
  }

  .item {
    flex: 1 1 auto;
  }
</style>
