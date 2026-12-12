import MusicNoteIcon from 'phosphor-svelte/lib/MusicNoteIcon';
import FilmSlateIcon from 'phosphor-svelte/lib/FilmSlateIcon';
import TelevisionIcon from 'phosphor-svelte/lib/TelevisionIcon';
import GameControllerIcon from 'phosphor-svelte/lib/GameControllerIcon';

export default {
  título: 'Demonstração | Biblioteca Layout',
  seções: [
    { título: 'Músicas', ícone: MusicNoteIcon },
    { título: 'Filmes', ícone: FilmSlateIcon },
    { título: 'Séries', ícone: TelevisionIcon },
    { título: 'Jogos', ícone: GameControllerIcon },
  ],
  seçãoSelecionada: 'Músicas',
  corPrimária: '#6366f1',
};
