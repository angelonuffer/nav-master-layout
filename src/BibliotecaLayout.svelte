<script lang="ts">
  export let título: string = '';
</script>

<main>
  {#if título}
    <h1>{título}</h1>
  {/if}

  <slot />
</main>
