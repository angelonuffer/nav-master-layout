import type { Snippet } from 'svelte';

export interface NavSection {
	id: string;
	label: string;
	/** Plain text/emoji icon. Use the `icon` snippet for custom markup. */
	icon?: string;
	/** Optional badge shown on the nav item (e.g. a count). */
	badge?: string | number;
}

export interface NavMasterLayoutProps {
	/** Title shown in the header bar. */
	title: string;
	/** Sections shown in the navigation. Ignored when the `nav` snippet is given. */
	sections?: NavSection[];
	/** Id of the active section (bindable). */
	activeSection?: string;
	/** Called when the user picks a section. */
	onSectionChange?: (id: string) => void;
	/** True when a list item is selected; drives detail/empty state and mobile stacking. */
	hasSelection?: boolean;
	/** Called when the mobile back button (or Escape) is used. */
	onBack?: () => void;
	/** Label for the back button. */
	backLabel?: string;
	headerActions?: Snippet;
	/** Fully custom navigation content (replaces `sections`). */
	nav?: Snippet;
	listHeader?: Snippet;
	list?: Snippet;
	detail?: Snippet;
	emptyDetail?: Snippet;
	/** Accessible labels for the landmarks. */
	listLabel?: string;
	detailLabel?: string;
	navLabel?: string;
}
