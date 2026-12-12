import type { Component } from 'svelte';

export interface BibliotecaLayoutSection {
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
}

export interface BibliotecaLayoutProps {
  título?: string;
  seções?: BibliotecaLayoutSection[];
  seçãoSelecionada?: string;
  corPrimária?: string;
}

declare const BibliotecaLayout: Component<BibliotecaLayoutProps>;

export default BibliotecaLayout;
