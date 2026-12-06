<script lang="ts">
	import { NavMasterLayout, type NavSection } from '../lib/index.js';

	interface Item {
		id: number;
		section: 'notes' | 'tasks';
		title: string;
		body: string;
		done?: boolean;
	}

	let items = $state<Item[]>([
		{ id: 1, section: 'notes', title: 'Welcome', body: 'This is a sample note in the demo app.' },
		{ id: 2, section: 'notes', title: 'Meeting ideas', body: 'Discuss layout breakpoints and theming.' },
		{ id: 3, section: 'notes', title: 'Reading list', body: 'Svelte 5 runes, snippets, CSS custom properties.' },
		{ id: 4, section: 'tasks', title: 'Write docs', body: 'Document props and CSS variables.', done: false },
		{ id: 5, section: 'tasks', title: 'Publish package', body: 'Run npm run package.', done: false },
		{ id: 6, section: 'tasks', title: 'Create demo', body: 'Notes/tasks manager.', done: true }
	]);

	let active = $state('notes');
	let selectedId = $state<number | null>(null);
	let query = $state('');

	const visible = $derived(
		items.filter(
			(i) => i.section === active && i.title.toLowerCase().includes(query.trim().toLowerCase())
		)
	);
	const selected = $derived(items.find((i) => i.id === selectedId && i.section === active));
	const sections = $derived<NavSection[]>([
		{ id: 'notes', label: 'Notes', icon: '📝', badge: items.filter((i) => i.section === 'notes').length },
		{ id: 'tasks', label: 'Tasks', icon: '✅', badge: items.filter((i) => i.section === 'tasks' && !i.done).length }
	]);

	function add() {
		const id = Math.max(0, ...items.map((i) => i.id)) + 1;
		items.push({ id, section: active as Item['section'], title: 'Untitled', body: '', done: false });
		selectedId = id;
	}
	function remove() {
		items = items.filter((i) => i.id !== selectedId);
		selectedId = null;
	}
</script>

<svelte:head><title>nav-master-layout demo</title></svelte:head>

<NavMasterLayout
	title="Notes &amp; Tasks"
	{sections}
	bind:activeSection={active}
	onSectionChange={() => (selectedId = null)}
	hasSelection={!!selected}
	onBack={() => (selectedId = null)}
>
	{#snippet headerActions()}
		<button type="button" onclick={add}>+ New</button>
	{/snippet}

	{#snippet listHeader()}
		<input type="search" placeholder="Search…" aria-label="Search" bind:value={query} class="search" />
	{/snippet}

	{#snippet list()}
		{#if visible.length === 0}
			<p class="muted">Nothing here.</p>
		{:else}
			<ul class="items">
				{#each visible as item (item.id)}
					<li>
						<button
							type="button"
							class="item"
							class:sel={item.id === selectedId}
							aria-current={item.id === selectedId ? 'true' : undefined}
							onclick={() => (selectedId = item.id)}
						>
							<strong class:done={item.done}>{item.title}</strong>
							<span class="muted">{item.body}</span>
						</button>
					</li>
				{/each}
			</ul>
		{/if}
	{/snippet}

	{#snippet detail()}
		{#if selected}
			<article class="detail">
				<input class="title-input" aria-label="Title" bind:value={selected.title} />
				{#if selected.section === 'tasks'}
					<label><input type="checkbox" bind:checked={selected.done} /> Done</label>
				{/if}
				<textarea aria-label="Body" rows="10" bind:value={selected.body}></textarea>
				<div><button type="button" onclick={remove}>Delete</button></div>
			</article>
		{/if}
	{/snippet}

	{#snippet emptyDetail()}
		<div class="empty">Select a {active === 'notes' ? 'note' : 'task'} to view it.</div>
	{/snippet}
</NavMasterLayout>

<style>
	.search,
	.title-input,
	textarea {
		width: 100%;
		padding: 0.5rem;
		font: inherit;
		border: 1px solid var(--nml-border-color, #e2e4e9);
		border-radius: 0.375rem;
		box-sizing: border-box;
	}
	.items {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.item {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		width: 100%;
		padding: 0.75rem 1rem;
		border: 0;
		border-bottom: 1px solid var(--nml-border-color, #e2e4e9);
		background: none;
		font: inherit;
		text-align: left;
		cursor: pointer;
	}
	.item.sel {
		background: #eef3ff;
	}
	.muted {
		color: #6b7280;
		font-size: 0.875rem;
		padding: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	p.muted {
		padding: 1rem;
	}
	.done {
		text-decoration: line-through;
	}
	.detail {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1.5rem;
	}
	.empty {
		display: flex;
		height: 100%;
		align-items: center;
		justify-content: center;
		color: #6b7280;
	}
</style>
