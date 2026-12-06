<script lang="ts">
	import type { NavMasterLayoutProps } from './types.js';

	let {
		title,
		sections = [],
		activeSection = $bindable(sections[0]?.id),
		onSectionChange,
		hasSelection = false,
		onBack,
		backLabel = 'Back',
		headerActions,
		nav,
		listHeader,
		list,
		detail,
		emptyDetail,
		listLabel = 'Items',
		detailLabel = 'Details',
		navLabel = 'Sections'
	}: NavMasterLayoutProps = $props();

	const showDetail = $derived(hasSelection);

	function select(id: string) {
		activeSection = id;
		onSectionChange?.(id);
	}

	function moveFocus(container: HTMLElement, selector: string, e: KeyboardEvent, keys: string[]) {
		const [prev, next] = keys;
		if (e.key !== prev && e.key !== next && e.key !== 'Home' && e.key !== 'End') return;
		const els = Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
			(el) => !el.hasAttribute('disabled')
		);
		if (!els.length) return;
		const i = els.indexOf(document.activeElement as HTMLElement);
		let n = i;
		if (e.key === next) n = i < 0 ? 0 : Math.min(i + 1, els.length - 1);
		else if (e.key === prev) n = i < 0 ? 0 : Math.max(i - 1, 0);
		else if (e.key === 'Home') n = 0;
		else n = els.length - 1;
		e.preventDefault();
		els[n].focus();
	}

	function onNavKey(e: KeyboardEvent) {
		const keys = window.matchMedia('(max-width: 767px)').matches
			? ['ArrowLeft', 'ArrowRight']
			: ['ArrowUp', 'ArrowDown'];
		moveFocus(e.currentTarget as HTMLElement, 'button, a[href]', e, keys);
	}

	function onListKey(e: KeyboardEvent) {
		if ((e.target as HTMLElement).closest('input, textarea, select')) return;
		moveFocus(
			e.currentTarget as HTMLElement,
			'button, a[href], [role="option"], [tabindex="0"]',
			e,
			['ArrowUp', 'ArrowDown']
		);
	}

	function onRootKey(e: KeyboardEvent) {
		if (e.key === 'Escape' && showDetail && onBack && window.matchMedia('(max-width: 767px)').matches) {
			onBack();
		}
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="nml-root" class:nml-show-detail={showDetail} onkeydown={onRootKey}>
	<!-- svelte-ignore a11y_no_redundant_roles -->
	<header class="nml-header" role="banner">
		{#if showDetail && onBack}
			<button type="button" class="nml-back" onclick={onBack} aria-label={backLabel}>
				<span aria-hidden="true">‹</span>
				<span class="nml-back-label">{backLabel}</span>
			</button>
		{/if}
		<h1 class="nml-title">{title}</h1>
		{#if headerActions}
			<div class="nml-header-actions">{@render headerActions()}</div>
		{/if}
	</header>

	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<nav class="nml-nav" aria-label={navLabel} onkeydown={onNavKey}>
		{#if nav}
			{@render nav()}
		{:else}
			<ul class="nml-nav-list">
				{#each sections as s (s.id)}
					<li>
						<button
							type="button"
							class="nml-nav-item"
							class:nml-active={s.id === activeSection}
							aria-current={s.id === activeSection ? 'page' : undefined}
							title={s.label}
							onclick={() => select(s.id)}
						>
							{#if s.icon}<span class="nml-nav-icon" aria-hidden="true">{s.icon}</span>{/if}
							<span class="nml-nav-label">{s.label}</span>
							{#if s.badge !== undefined}<span class="nml-badge">{s.badge}</span>{/if}
						</button>
					</li>
				{/each}
			</ul>
		{/if}
	</nav>

	<section class="nml-list-pane" aria-label={listLabel}>
		{#if listHeader}
			<div class="nml-list-header">{@render listHeader()}</div>
		{/if}
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="nml-list" onkeydown={onListKey}>
			{@render list?.()}
		</div>
	</section>

	<section class="nml-detail-pane" aria-label={detailLabel}>
		{#if showDetail && detail}
			{@render detail()}
		{:else if emptyDetail}
			{@render emptyDetail()}
		{:else}
			<div class="nml-empty">Select an item to see its details.</div>
		{/if}
	</section>
</div>

<style>
	.nml-root {
		--_header-height: var(--nml-header-height, 3.5rem);
		--_nav-width: var(--nml-nav-width, 13rem);
		--_list-width: var(--nml-list-width, 22rem);
		--_border: 1px solid var(--nml-border-color, #e2e4e9);
		display: grid;
		grid-template-columns: var(--_nav-width) var(--_list-width) minmax(0, 1fr);
		grid-template-rows: var(--_header-height) minmax(0, 1fr);
		grid-template-areas:
			'header header header'
			'nav list detail';
		height: 100dvh;
		width: 100%;
		overflow: hidden;
		box-sizing: border-box;
		font-family: var(--nml-font-family, system-ui, sans-serif);
		color: var(--nml-text-color, #1d2129);
		background: var(--nml-bg-surface, #fff);
	}
	.nml-root :global(*),
	.nml-root :global(*::before),
	.nml-root :global(*::after) {
		box-sizing: border-box;
	}

	.nml-header {
		grid-area: header;
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0 1rem;
		background: var(--nml-bg-header, var(--nml-bg-surface, #fff));
		border-bottom: var(--_border);
		min-width: 0;
	}
	.nml-title {
		flex: 1;
		margin: 0;
		font-size: 1.125rem;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.nml-header-actions {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-left: auto;
	}
	.nml-back {
		display: none;
		align-items: center;
		gap: 0.25rem;
		background: none;
		border: 0;
		padding: 0.5rem;
		font: inherit;
		color: var(--nml-accent-color, #2563eb);
		cursor: pointer;
	}

	.nml-nav {
		grid-area: nav;
		overflow-y: auto;
		padding: 0.5rem;
		background: var(--nml-bg-nav, var(--nml-bg-muted, #f6f7f9));
		border-right: var(--_border);
	}
	.nml-nav-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.nml-nav-item {
		display: flex;
		align-items: center;
		gap: 0.625rem;
		width: 100%;
		padding: 0.625rem 0.75rem;
		border: 0;
		border-radius: var(--nml-radius, 0.5rem);
		background: transparent;
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
	}
	.nml-nav-item:hover {
		background: var(--nml-bg-hover, rgba(0, 0, 0, 0.05));
	}
	.nml-nav-item.nml-active {
		background: var(--nml-bg-active, #e0e9ff);
		color: var(--nml-accent-color, #2563eb);
		font-weight: 600;
	}
	.nml-nav-item:focus-visible,
	.nml-back:focus-visible {
		outline: 2px solid var(--nml-accent-color, #2563eb);
		outline-offset: -2px;
	}
	.nml-nav-icon {
		font-size: 1.25rem;
		line-height: 1;
	}
	.nml-nav-label {
		flex: 1;
	}
	.nml-badge {
		font-size: 0.75rem;
		padding: 0 0.4rem;
		border-radius: 999px;
		background: var(--nml-bg-hover, rgba(0, 0, 0, 0.08));
	}

	.nml-list-pane {
		grid-area: list;
		display: flex;
		flex-direction: column;
		min-height: 0;
		min-width: 0;
		border-right: var(--_border);
		background: var(--nml-bg-surface, #fff);
	}
	.nml-list-header {
		flex: none;
		padding: 0.75rem;
		border-bottom: var(--_border);
	}
	.nml-list {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
	}

	.nml-detail-pane {
		grid-area: detail;
		min-width: 0;
		min-height: 0;
		overflow-y: auto;
		background: var(--nml-bg-detail, var(--nml-bg-surface, #fff));
	}
	.nml-empty {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		padding: 2rem;
		text-align: center;
		color: var(--nml-text-muted, #6b7280);
	}

	/* Tablet: icon-only rail */
	@media (min-width: 768px) and (max-width: 1023px) {
		.nml-root {
			grid-template-columns: var(--nml-nav-rail-width, 4rem) var(--nml-list-width, 18rem) minmax(0, 1fr);
		}
		.nml-nav-item {
			flex-direction: column;
			justify-content: center;
			gap: 0.125rem;
			padding: 0.5rem 0.25rem;
			text-align: center;
		}
		.nml-nav-label {
			flex: none;
			font-size: 0.625rem;
			overflow: hidden;
			text-overflow: ellipsis;
			max-width: 100%;
		}
		.nml-nav-icon + .nml-nav-label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
		.nml-badge {
			display: none;
		}
	}

	/* Mobile: stacked panes + bottom nav */
	@media (max-width: 767px) {
		.nml-root {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: var(--_header-height) minmax(0, 1fr) auto;
			grid-template-areas:
				'header'
				'main'
				'nav';
		}
		.nml-list-pane,
		.nml-detail-pane {
			grid-area: main;
			border-right: 0;
		}
		.nml-detail-pane {
			display: none;
		}
		.nml-show-detail .nml-detail-pane {
			display: block;
		}
		.nml-show-detail .nml-list-pane {
			display: none;
		}
		.nml-show-detail .nml-nav {
			display: none;
		}
		.nml-back {
			display: inline-flex;
		}
		.nml-nav {
			border-right: 0;
			border-top: var(--_border);
			padding: 0.25rem;
			overflow-y: visible;
		}
		.nml-nav-list {
			flex-direction: row;
			gap: 0;
		}
		.nml-nav-list li {
			flex: 1;
			min-width: 0;
		}
		.nml-nav-item {
			flex-direction: column;
			justify-content: center;
			gap: 0.125rem;
			padding: 0.375rem 0.25rem;
			text-align: center;
		}
		.nml-nav-label {
			flex: none;
			font-size: 0.6875rem;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			max-width: 100%;
		}
		.nml-badge {
			display: none;
		}
	}
</style>
