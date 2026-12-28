<script lang="ts">
import Icon from "@components/atoms/Icon/LocalIcon.svelte";
import InterfaceSettings from "@components/features/settings/InterfaceSettings.svelte";
import ThemeSettings from "@components/features/settings/ThemeSettings.svelte";
import WallpaperSettings from "@components/features/settings/WallpaperSettings.svelte";
import {
	hasWallpaperSettings,
	showModeSwitch,
} from "@components/features/settings/wallpaper-utils";
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { getDefaultMaterialPaletteStyle } from "@utils/material-theme";
import {
	applyFontToDocument,
	getDefaultHue,
	getDefaultTextureOpacity,
	getDefaultTexturePreset,
	getStoredFont,
	getStoredWallpaperMode,
	resetReduceMotion,
	setHue,
	setMaterialPaletteStyle,
	setTextureOpacity,
	setTexturePreset,
} from "@utils/setting-utils";
import { subscribeThemeSettings } from "@utils/theme-state";
import { onMount } from "svelte";
import { MediaQuery } from "svelte/reactivity";
import { siteConfig } from "@/config";
import type { WALLPAPER_MODE } from "@/types/config";

const desktop = new MediaQuery("(min-width: 1200px)");
const showSwitch = $derived(showModeSwitch(desktop.current));
let mode = $state(getStoredWallpaperMode());
const tabs = $derived(
	[
		{
			id: "theme",
			label: i18n(I18nKey.settingsTheme),
			visible: !siteConfig.themeColor.fixed,
		},
		{
			id: "wallpaper",
			label: i18n(I18nKey.settingsWallpaper),
			visible: showSwitch || hasWallpaperSettings(mode),
		},
		{ id: "interface", label: i18n(I18nKey.settingsInterface), visible: true },
	].filter((tab) => tab.visible),
);

let selected = $state("theme");
let panel: HTMLDivElement;
let body: HTMLDivElement;
let open = $state(false);
const activeTab = $derived(
	tabs.find((tab) => tab.id === selected)?.id ?? tabs[0].id,
);

function selectTab(id: string) {
	selected = id;
	body.scrollTop = 0;
	document.getElementById(`display-settings-tab-${id}`)?.focus();
}

function navigateTabs(event: KeyboardEvent, index: number) {
	let next: number;
	switch (event.key) {
		case "ArrowRight":
			next = (index + 1) % tabs.length;
			break;
		case "ArrowLeft":
			next = (index + tabs.length - 1) % tabs.length;
			break;
		case "Home":
			next = 0;
			break;
		case "End":
			next = tabs.length - 1;
			break;
		default:
			return;
	}
	event.preventDefault();
	selectTab(tabs[next].id);
}

function resetAppearance() {
	setHue(getDefaultHue());
	setMaterialPaletteStyle(getDefaultMaterialPaletteStyle());
	setTexturePreset(getDefaultTexturePreset());
	setTextureOpacity(getDefaultTextureOpacity());
	resetReduceMotion();
}

onMount(() => {
	applyFontToDocument(getStoredFont());
	// Navbar and the outside-click handler both close the panel via its class.
	// Keep the closed dialog out of the tab order and defer the active view.
	const syncOpen = () => {
		open = !panel.classList.contains("float-panel-closed");
	};
	const observer = new MutationObserver(syncOpen);
	observer.observe(panel, { attributes: true, attributeFilter: ["class"] });
	syncOpen();
	const syncMode = (event: Event) => {
		mode = (event as CustomEvent<{ mode: WALLPAPER_MODE }>).detail.mode;
	};
	window.addEventListener("wallpaper-mode-change", syncMode);
	const unsubscribe = subscribeThemeSettings(({ key }) => {
		if (key === "wallpaper") mode = getStoredWallpaperMode();
	});
	return () => {
		observer.disconnect();
		window.removeEventListener("wallpaper-mode-change", syncMode);
		unsubscribe();
	};
});
</script>

<div bind:this={panel} id="display-setting" inert={!open}
	class="float-panel float-panel-closed absolute right-4 flex w-[23rem] max-w-[calc(100%-2rem)] flex-col p-3"
	role="dialog" aria-modal="true" aria-labelledby="display-setting-title" tabindex="-1">
	<header class="mb-2 flex shrink-0 items-center gap-1">
		<h2 id="display-setting-title" class="ml-2 flex-1 text-base font-bold">{i18n(I18nKey.appearanceSettings)}</h2>
		<button type="button" class="btn-plain h-10 w-10 rounded-full"
			aria-label={i18n(I18nKey.settingsClose)} title={i18n(I18nKey.settingsClose)}
			onclick={() => document.getElementById("display-settings-switch")?.click()}>
			<Icon icon="material-symbols:close-rounded" class="text-xl" />
		</button>
	</header>
	<div class="tabs" role="tablist" aria-labelledby="display-setting-title">
		{#each tabs as tab, index (tab.id)}
			<button type="button" id={`display-settings-tab-${tab.id}`}
				role="tab" aria-selected={activeTab === tab.id}
				aria-controls={`display-settings-panel-${tab.id}`} tabindex={activeTab === tab.id ? 0 : -1}
				onclick={() => selectTab(tab.id)} onkeydown={event => navigateTabs(event, index)}>
				{tab.label}
			</button>
		{/each}
	</div>
	<div class="settings-scroll" bind:this={body}>
		{#each tabs as tab (tab.id)}
			<div id={`display-settings-panel-${tab.id}`} role="tabpanel"
				aria-labelledby={`display-settings-tab-${tab.id}`} hidden={activeTab !== tab.id}>
				{#if open && activeTab === tab.id}
					{#if tab.id === "theme"}
						<ThemeSettings />
						<button type="button" class="btn-plain mt-4 min-h-10 w-full gap-2 rounded-full text-sm" onclick={resetAppearance}>
							<Icon icon="fa7-solid:arrow-rotate-left" class="text-sm" />
							{i18n(I18nKey.resetAppearance)}
						</button>
					{:else if tab.id === "wallpaper"}
						<WallpaperSettings {mode} {showSwitch} />
					{:else}
						<InterfaceSettings />
					{/if}
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	#display-setting {
		box-sizing: border-box;
		max-height: min(42rem, calc(100dvh - 7rem));
		background: var(--float-panel-bg);
		color: var(--text-primary);
		border: 1px solid color-mix(in srgb, var(--text-primary) 10%, transparent);
	}
	.settings-scroll {
		overflow-y: auto;
		overscroll-behavior: contain;
		scrollbar-width: thin;
		padding: 0.95rem 0.45rem 0.25rem;
		scrollbar-color: color-mix(in srgb, var(--primary) 40%, transparent) transparent;
	}
	[role="tabpanel"] :global(section + section) { margin-top: 0.85rem; }
	.tabs {
		display: flex;
		gap: 0.2rem;
		padding: 0.25rem;
		flex-shrink: 0;
		background: var(--page-bg);
		border-radius: 1.5rem;
	}
	[role="tab"] {
		flex: 1;
		min-width: 0;
		min-height: 2.5rem;
		border-radius: 1.25rem;
		color: var(--text-secondary);
		font-size: 0.875rem;
		font-weight: 600;
		overflow-wrap: anywhere;
		transition: var(--motion-transition-interactive);
	}
	[role="tab"]:hover { background: var(--btn-regular-bg-hover); }
	[role="tab"][aria-selected="true"] {
		background: var(--primary);
		color: var(--mc-on-primary, var(--card-bg));
	}
	#display-setting :global(:is(button, input[type="range"]):focus-visible) {
		outline: 2px solid var(--primary);
		outline-offset: 2px;
	}
</style>
