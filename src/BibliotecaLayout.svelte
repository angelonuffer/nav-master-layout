<script lang="ts">
  import '@fontsource-variable/inter';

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
  :global(html),
  :global(body),
  :global(#app) {
    width: 100%;
    height: 100%;
    margin: 0;
    overflow: hidden;
  }

  :global(body) {
    background-color: #f0f0f0;
  }

  .lista {
    background-color: #e0e0e0;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
    }

    :global(body) {
      background-color: #1a1a1a;
    }

    .lista {
      background-color: #202020;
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
    border-radius: 8px;
  }

  .item {
    flex: 1 1 auto;
  }
</style>
