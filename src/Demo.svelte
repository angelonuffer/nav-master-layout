<script lang="ts">
  import BibliotecaLayout from './BibliotecaLayout.svelte';
</script>

<BibliotecaLayout
  título="Demonstração | Biblioteca Layout"
  seções={[
    { título: 'Músicas', ícone: 'EighthNotes' },
    { título: 'Filmes', ícone: 'Clapperboard' },
    { título: 'Séries', ícone: 'Tv' },
    { título: 'Jogos', ícone: 'Gamepad' },
  ]}
  seção-selecionada="Músicas"
>
</BibliotecaLayout>
