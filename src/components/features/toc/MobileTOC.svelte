<script lang="ts">
import Icon from "@components/atoms/Icon/LocalIcon.svelte";
import { onMount, tick } from "svelte";

import I18nKey from "../../../i18n/i18nKey";
import { i18n } from "../../../i18n/translation";
import { navigateToPage } from "../../../utils/navigation-utils";
import { panelManager } from "../../../utils/panel-manager.js";
import {
	checkIsHomePage,
	generatePostItems,
	generateTOCItems,
	getTOCConfig,
	type PostItem,
	scrollToHeading as scrollToHeadingUtil,
	type TOCItem,
} from "./hooks/useMobileTOC";

let tocItems: TOCItem[] = $state([]);
let postItems: PostItem[] = $state([]);
let activeId = $state("");
let isHomePage = $state(false);
let isPanelOpen = $state(false);

let observer: IntersectionObserver | undefined;
let swupListenersRegistered = $state(false);
let swupPageViewHandler: (() => void) | undefined;
let popstateHandler: (() => void) | undefined;
let swupEnableHandler: (() => void) | undefined;
let initTimer: ReturnType<typeof setTimeout> | undefined;

type SwupHooks = {
	on: (event: string, cb: () => void) => void;
	off: (event: string, cb: () => void) => void;
};

const getSwup = (): { hooks: SwupHooks } | undefined =>
	(
		window as unknown as {
			swup?: { hooks: SwupHooks };
		}
	).swup;

const togglePanel = async () => {
	isPanelOpen = await panelManager.togglePanel("mobile-toc-panel");
	if (isPanelOpen) {
		await tick();
		focusFirstPanelControl();
	}
};

const setPanelVisibility = async (show: boolean): Promise<void> => {
	isPanelOpen = await panelManager.togglePanel("mobile-toc-panel", show);
};

const focusFirstPanelControl = () => {
	document
		.querySelector<HTMLElement>(
			"#mobile-toc-panel button:not([disabled]), #mobile-toc-panel a[href]",
		)
		?.focus();
};

const handlePanelKeydown = (event: KeyboardEvent) => {
	if (event.key === "Escape") {
		event.preventDefault();
		void setPanelVisibility(false).then(() =>
			document.getElementById("mobile-toc-switch")?.focus(),
		);
		return;
	}
	if (event.key !== "Tab") return;
	const focusable = Array.from(
		document.querySelectorAll<HTMLElement>(
			"#mobile-toc-panel button:not([disabled]), #mobile-toc-panel a[href]",
		),
	);
	if (focusable.length === 0) return;
	const first = focusable[0];
	const last = focusable[focusable.length - 1];
	if (event.shiftKey && document.activeElement === first) {
		event.preventDefault();
		last.focus();
	} else if (!event.shiftKey && document.activeElement === last) {
		event.preventDefault();
		first.focus();
	}
};

const scrollToHeading = (id: string) => {
	setPanelVisibility(false);
	scrollToHeadingUtil(id);
};

const navigateToPost = (url: string) => {
	setPanelVisibility(false);
	navigateToPage(url);
};

const updateActiveHeading = () => {
	const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
	const scrollTop = window.scrollY;
	const offset = 100;

	let currentActiveId = "";
	headings.forEach((heading) => {
		if (heading.id) {
			const elementTop = (heading as HTMLElement).offsetTop - offset;
			if (scrollTop >= elementTop) {
				currentActiveId = heading.id;
			}
		}
	});

	activeId = currentActiveId;
};

const setupIntersectionObserver = () => {
	const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");

	if (observer) {
		observer.disconnect();
	}

	observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					activeId = entry.target.id;
				}
			});
		},
		{
			rootMargin: "-80px 0px -80% 0px",
			threshold: 0,
		},
	);

	headings.forEach((heading) => {
		if (heading.id) {
			observer?.observe(heading);
		}
	});
};

const setupSwupListeners = () => {
	if (swupListenersRegistered) {
		return;
	}

	const swup = getSwup();
	if (!swup) {
		if (!popstateHandler) {
			popstateHandler = () => setTimeout(init, 200);
			window.addEventListener("popstate", popstateHandler);
		}
		return;
	}

	if (popstateHandler) {
		window.removeEventListener("popstate", popstateHandler);
		popstateHandler = undefined;
	}
	swupPageViewHandler = () => setTimeout(init, 200);
	swup.hooks.on("page:view", swupPageViewHandler);
	swupListenersRegistered = true;
};

const checkSwupAvailability = () => {
	if (typeof window !== "undefined") {
		if (getSwup()) {
			setupSwupListeners();
		} else {
			setupSwupListeners();
			if (swupEnableHandler) {
				return;
			}
			swupEnableHandler = () => {
				if (getSwup()) {
					setupSwupListeners();
					if (swupEnableHandler) {
						document.removeEventListener("swup:enable", swupEnableHandler);
					}
				}
			};
			document.addEventListener("swup:enable", swupEnableHandler);
		}
	}
};

const init = () => {
	isHomePage = checkIsHomePage();
	checkSwupAvailability();

	if (isHomePage) {
		tocItems = [];
		postItems = generatePostItems();
	} else {
		const config = getTOCConfig();
		tocItems = generateTOCItems(config);
		postItems = [];
		setupIntersectionObserver();
		updateActiveHeading();
	}
};

onMount(() => {
	initTimer = setTimeout(init, 100);
	window.addEventListener("scroll", updateActiveHeading, {
		passive: true,
	});
	const panelClosedHandler = (event: Event) => {
		if (
			(event as CustomEvent<{ id?: string }>).detail?.id !== "mobile-toc-panel"
		)
			return;
		isPanelOpen = false;
		document.getElementById("mobile-toc-switch")?.focus();
	};
	document.addEventListener("tsukimi:panel-closed", panelClosedHandler);

	return () => {
		if (initTimer) {
			clearTimeout(initTimer);
		}
		observer?.disconnect();
		window.removeEventListener("scroll", updateActiveHeading);
		document.removeEventListener("tsukimi:panel-closed", panelClosedHandler);

		const swup = getSwup();
		if (swup && swupPageViewHandler) {
			swup.hooks.off("page:view", swupPageViewHandler);
		}
		if (popstateHandler) {
			window.removeEventListener("popstate", popstateHandler);
		}
		if (swupEnableHandler) {
			document.removeEventListener("swup:enable", swupEnableHandler);
		}

		swupPageViewHandler = undefined;
		popstateHandler = undefined;
		swupEnableHandler = undefined;
		swupListenersRegistered = false;
	};
});

if (typeof window !== "undefined") {
	(window as unknown as { mobileTOCInit?: () => void }).mobileTOCInit = init;
}

const getLevelPadding = (level: number): string => {
	const base = "12px";
	const levelPadding: Record<number, string> = {
		1: "12px",
		2: "28px",
		3: "36px",
		4: "44px",
		5: "52px",
		6: "52px",
	};
	return levelPadding[level] || base;
};

const getActivePadding = (level: number): string => {
	const activePadding: Record<number, string> = {
		1: "9px",
		2: "25px",
		3: "33px",
		4: "41px",
		5: "49px",
		6: "49px",
	};
	return activePadding[level] || "9px";
};
</script>

<button
	onclick={togglePanel}
	aria-label={i18n(I18nKey.tableOfContents)}
	aria-controls="mobile-toc-panel"
	aria-expanded={isPanelOpen}
	id="mobile-toc-switch"
	class="btn-plain scale-animation rounded-lg h-11 w-11 active:scale-90 lg:!hidden theme-switch-btn"
>
	<Icon icon="material-symbols:format-list-bulleted" class="text-[1.25rem]" />
</button>

<div
	id="mobile-toc-panel"
	class="float-panel float-panel-closed mobile-toc-panel absolute md:w-[20rem] w-[calc(100vw-2rem)] top-20 left-4 md:left-[unset] right-4 shadow-2xl rounded-2xl p-4"
	role="dialog"
	aria-labelledby="mobile-toc-title"
	aria-hidden={!isPanelOpen}
	inert={!isPanelOpen}
	onkeydown={handlePanelKeydown}
>
	<div class="flex items-center justify-between mb-4">
		<h3 id="mobile-toc-title" class="text-lg font-bold text-[var(--primary)]">
			{isHomePage
				? i18n(I18nKey.postList)
				: i18n(I18nKey.tableOfContents)}
		</h3>
		<button
			onclick={togglePanel}
			aria-label={i18n(I18nKey.announcementClose)}
			class="btn-plain rounded-lg h-8 w-8 active:scale-90 theme-switch-btn"
		>
			<Icon icon="material-symbols:close" class="text-[1rem]" />
		</button>
	</div>

	{#if isHomePage}
		{#if postItems.length === 0}
			<div class="text-center py-8 text-black/50 dark:text-white/50">
				<Icon
					icon="material-symbols:article-outline"
					class="text-2xl mb-2"
				/>
				<p>暂无文章</p>
			</div>
		{:else}
			<div class="post-content">
				{#each postItems as post}
					<button
						onclick={() => navigateToPost(post.url)}
						class="post-item"
					>
						<div class="post-title">
							{#if post.pinned}
								<Icon icon="mdi:pin" class="pinned-icon" />
							{/if}
							{post.title}
						</div>
						{#if post.category}
							<div class="post-category">{post.category}</div>
						{/if}
					</button>
				{/each}
			</div>
		{/if}
	{:else if tocItems.length === 0}
		<div class="text-center py-8 text-black/50 dark:text-white/50">
			<p>{i18n(I18nKey.tocEmpty)}</p>
		</div>
	{:else}
		<div class="toc-content">
			{#each tocItems as item}
				<button
					onclick={() => scrollToHeading(item.id)}
					class="toc-item level-{item.level}"
					class:active={activeId === item.id}
					style="padding-left: {activeId === item.id
						? getActivePadding(item.level)
						: getLevelPadding(item.level)}"
				>
					{#if item.level === 1}
						<span class="badge">{item.badge}</span>
					{:else if item.level === 2}
						<span class="dot-square"></span>
					{:else}
						<span class="dot-small"></span>
					{/if}
					<span class="toc-text">{item.text}</span>
				</button>
			{/each}
		</div>
	{/if}
</div>

<style>
	.mobile-toc-panel {
		max-height: calc(100vh - 120px);
		overflow-y: auto;
		background: var(--card-bg);
		border: 1px solid var(--line-color);
		backdrop-filter: blur(10px);
	}

	:global(.theme-switch-btn)::before {
		transition:
			transform 75ms ease-out,
			background-color 0ms !important;
	}

	.toc-content,
	.post-content {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.post-content {
		gap: 4px;
	}

	.toc-item {
		display: flex;
		align-items: center;
		width: 100%;
		text-align: left;
		padding: 8px 12px;
		border-radius: 8px;
		transition: var(--motion-transition-interactive);
		border: none;
		background: transparent;
		cursor: pointer;
		color: rgba(0, 0, 0, 0.75);
		font-size: 0.9rem;
		line-height: 1.4;
	}

	:global(.dark) .toc-item {
		color: rgba(255, 255, 255, 0.75);
	}

	.toc-item:hover {
		background: var(--btn-plain-bg-hover);
		color: var(--primary);
	}

	.toc-item.active {
		background: var(--btn-plain-bg-active);
		color: var(--primary);
		font-weight: 600;
		border-left: 3px solid var(--primary);
	}

	.toc-item.level-1 {
		font-weight: 600;
		font-size: 1rem;
		gap: 8px;
	}

	.toc-item.level-2 {
		gap: 6px;
	}

	.toc-item.level-3,
	.toc-item.level-4 {
		font-size: 0.85rem;
		gap: 6px;
	}

	.toc-item.level-4 {
		font-size: 0.8rem;
	}

	.toc-item.level-5,
	.toc-item.level-6 {
		font-size: 0.75rem;
		color: rgba(0, 0, 0, 0.5);
		gap: 6px;
	}

	:global(.dark) .toc-item.level-5,
	:global(.dark) .toc-item.level-6 {
		color: rgba(255, 255, 255, 0.5);
	}

	.badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 20px;
		height: 20px;
		padding: 0 4px;
		border-radius: 6px;
		background: var(--toc-badge-bg);
		color: var(--btn-content);
		font-size: 0.8rem;
		font-weight: 600;
		flex-shrink: 0;
		line-height: 1;
	}

	.dot-square {
		display: inline-block;
		width: 8px;
		height: 8px;
		border-radius: 2px;
		background: var(--toc-badge-bg);
		flex-shrink: 0;
	}

	.dot-small {
		display: inline-block;
		width: 6px;
		height: 6px;
		border-radius: 2px;
		background: rgba(0, 0, 0, 0.05);
		flex-shrink: 0;
	}

	:global(.dark) .dot-small {
		background: rgba(255, 255, 255, 0.1);
	}

	.toc-text {
		display: block;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		flex: 1;
	}

	.post-item {
		display: block;
		width: 100%;
		text-align: left;
		padding: 12px;
		border-radius: 8px;
		transition: var(--motion-transition-interactive);
		border: 1px solid var(--line-color);
		background: transparent;
		cursor: pointer;
	}

	.post-item:hover {
		background: var(--btn-plain-bg-hover);
		border-color: var(--primary);
		transform: translateY(-1px);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.post-title {
		font-size: 0.9rem;
		font-weight: 600;
		color: rgba(0, 0, 0, 0.75);
		margin-bottom: 4px;
		line-height: 1.4;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	:global(.dark) .post-title {
		color: rgba(255, 255, 255, 0.75);
	}

	.post-category {
		font-size: 0.75rem;
		color: rgba(0, 0, 0, 0.5);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	:global(.dark) .post-category {
		color: rgba(255, 255, 255, 0.5);
	}

	:global(.pinned-icon) {
		display: inline;
		color: var(--primary);
		font-size: 1.25rem;
		margin-right: 0.5rem;
		transform: translateY(-0.125rem);
		vertical-align: middle;
	}

	.post-item:hover .post-title {
		color: var(--primary);
	}

	.post-item:hover .post-category {
		color: rgba(0, 0, 0, 0.75);
	}

	:global(.dark) .post-item:hover .post-category {
		color: rgba(255, 255, 255, 0.75);
	}

	.mobile-toc-panel::-webkit-scrollbar {
		width: 4px;
	}

	.mobile-toc-panel::-webkit-scrollbar-track {
		background: transparent;
	}

	.mobile-toc-panel::-webkit-scrollbar-thumb {
		background: var(--line-color);
		border-radius: 2px;
	}

	.mobile-toc-panel::-webkit-scrollbar-thumb:hover {
		background: var(--text-color-25);
	}
</style>
