import MusicNoteIcon from 'phosphor-svelte/lib/MusicNoteIcon';
import FilmSlateIcon from 'phosphor-svelte/lib/FilmSlateIcon';
import TelevisionIcon from 'phosphor-svelte/lib/TelevisionIcon';
import GameControllerIcon from 'phosphor-svelte/lib/GameControllerIcon';

const músicas = [
  { título: 'Bohemian Rhapsody', artista: 'Queen' },
  { título: 'Imagine', artista: 'John Lennon' },
  { título: 'Billie Jean', artista: 'Michael Jackson' },
  { título: 'Smells Like Teen Spirit', artista: 'Nirvana' },
  { título: 'Like a Rolling Stone', artista: 'Bob Dylan' },
]

const filmes = [
  { título: 'The Shawshank Redemption', diretor: 'Frank Darabont' },
  { título: 'The Godfather', diretor: 'Francis Ford Coppola' },
  { título: 'The Dark Knight', diretor: 'Christopher Nolan' },
  { título: 'Pulp Fiction', diretor: 'Quentin Tarantino' },
  { título: 'Forrest Gump', diretor: 'Robert Zemeckis' },
];

const series = [
  { título: 'Breaking Bad', criador: 'Vince Gilligan' },
  { título: 'Game of Thrones', criador: 'David Benioff & D. B. Weiss' },
  { título: 'Stranger Things', criador: 'The Duffer Brothers' },
  { título: 'The Mandalorian', criador: 'Jon Favreau' },
  { título: 'The Crown', criador: 'Peter Morgan' },
];

const jogos = [
  { título: 'The Legend of Zelda: Breath of the Wild', desenvolvedor: 'Nintendo' },
  { título: 'The Witcher 3: Wild Hunt', desenvolvedor: 'CD Projekt' },
  { título: 'Red Dead Redemption 2', desenvolvedor: 'Rockstar Games' },
  { título: 'God of War', desenvolvedor: 'Santa Monica Studio' },
  { título: 'Minecraft', desenvolvedor: 'Mojang Studios' },
];

export default {
  título: 'Demonstração | Biblioteca Layout',
  seções: [
    { título: 'Músicas', ícone: MusicNoteIcon, itens: músicas },
    { título: 'Filmes', ícone: FilmSlateIcon, itens: filmes },
    { título: 'Séries', ícone: TelevisionIcon, itens: series },
    { título: 'Jogos', ícone: GameControllerIcon, itens: jogos },
  ],
  seçãoSelecionada: 'Músicas',
  corPrimária: '#6366f1',
};
