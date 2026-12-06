# nav-master-layout

Svelte 5 application shell: title bar, section navigation, master list and detail panes.

```
npm i github:angelonuffer/nav-master-layout
```

```svelte
<script>
  import { NavMasterLayout } from 'nav-master-layout';
</script>

<NavMasterLayout title="My app" {sections} bind:activeSection hasSelection={!!selected} onBack={() => (selected = null)}>
  {#snippet list()}...{/snippet}
  {#snippet detail()}...{/snippet}
</NavMasterLayout>
```

Snippets: `headerActions`, `nav`, `listHeader`, `list`, `detail`, `emptyDetail`.

Responsive: ≥1024px three columns; 768–1023px icon rail; <768px stacked list → detail (back button, Escape) with bottom nav.

Theming via CSS custom properties: `--nml-header-height`, `--nml-nav-width`, `--nml-nav-rail-width`, `--nml-list-width`, `--nml-border-color`, `--nml-bg-surface`, `--nml-bg-header`, `--nml-bg-nav`, `--nml-bg-detail`, `--nml-bg-hover`, `--nml-bg-active`, `--nml-accent-color`, `--nml-text-color`, `--nml-text-muted`, `--nml-radius`, `--nml-font-family`.

Development: `npm run dev` (demo), `npm run package` (build library to `dist`).
