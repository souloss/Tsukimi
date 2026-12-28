<script lang="ts">
import Icon from "@components/atoms/Icon/LocalIcon.svelte";
import ChoiceGroup from "@components/atoms/selection/ChoiceGroup.svelte";
import ToggleSwitch from "@components/atoms/selection/ToggleSwitch.svelte";
import SettingsSection from "@components/features/settings/SettingsSection.svelte";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import {
	getDefaultFont,
	getDefaultStickyNavbar,
	getReduceMotion,
	getStoredFont,
	getStoredStickyNavbar,
	resetReduceMotion,
	setFont,
	setReduceMotion,
	setStickyNavbar,
} from "@utils/setting-utils";
import { subscribeThemeSettings } from "@utils/theme-state";
import { onMount } from "svelte";
import { MediaQuery } from "svelte/reactivity";
import { fontConfig, siteConfig } from "@/config";

type Layout = "grid" | "list";
const layoutOptions = [
	{ value: "list", label: i18n(Key.postListLayoutList) },
	{ value: "grid", label: i18n(Key.postListLayoutGrid) },
] as const;
const postLayout = siteConfig.postListLayout;
const mobile = new MediaQuery("(width < 780px)");
const defaultLayout = $derived(
	mobile.current
		? (postLayout.mobileDefaultMode ?? postLayout.defaultMode)
		: postLayout.defaultMode,
);
const fonts = Object.values(fontConfig.fonts ?? {}).map((item) => ({
	value: item.id,
	label: i18n(item.i18nKey as Key) || item.name,
}));
let font = $state(getStoredFont());
let sticky = $state(getStoredStickyNavbar());
let reduced = $state(getReduceMotion());
let motionOverride = $state(localStorage.getItem("reduceMotion") !== null);
let savedLayout = $state(localStorage.getItem("postListLayout"));
const layout = $derived(
	savedLayout === "grid" || savedLayout === "list"
		? savedLayout
		: defaultLayout,
);

function changeLayout(next: Layout | null) {
	savedLayout = next;
	if (next) localStorage.setItem("postListLayout", next);
	else localStorage.removeItem("postListLayout");
	window.dispatchEvent(
		new CustomEvent("layoutChange", {
			detail: { layout: next ?? defaultLayout },
		}),
	);
}

function changeFont(next: string) {
	font = next;
	setFont(next);
}

function changeSticky(next: boolean) {
	sticky = next;
	setStickyNavbar(next);
}

onMount(() => {
	const syncLayout = (event: Event) => {
		const next = (event as CustomEvent<{ layout: Layout }>).detail.layout;
		if (layout !== next) savedLayout = next;
	};
	window.addEventListener("layoutChange", syncLayout);
	const unsubscribe = subscribeThemeSettings(({ key }) => {
		if (key === "reduceMotion") {
			reduced = getReduceMotion();
			motionOverride = localStorage.getItem("reduceMotion") !== null;
		}
	});
	return () => {
		window.removeEventListener("layoutChange", syncLayout);
		unsubscribe();
	};
});
</script>

{#if postLayout.allowSwitch}
	<SettingsSection title={i18n(Key.postListLayout)} changed={savedLayout !== null} reset={() => changeLayout(null)}>
		<ChoiceGroup label={i18n(Key.postListLayout)} options={layoutOptions} value={layout} onchange={changeLayout}>
			{#snippet preview(value)}
				<Icon icon={value === "list" ? "material-symbols:view-list-outline-rounded" : "material-symbols:grid-view-rounded"} class="text-lg" />
			{/snippet}
		</ChoiceGroup>
	</SettingsSection>
{/if}
{#if fontConfig.switchable !== false && fonts.length}
	<SettingsSection title={i18n(Key.fontSelector)} changed={font !== getDefaultFont()} reset={() => changeFont(getDefaultFont())}>
		<ChoiceGroup label={i18n(Key.fontSelector)} options={fonts} value={font} onchange={changeFont} />
	</SettingsSection>
{/if}
<SettingsSection title={i18n(Key.settingsEffects)}
	changed={sticky !== getDefaultStickyNavbar() || motionOverride}
	reset={() => { changeSticky(getDefaultStickyNavbar()); resetReduceMotion(); }}>
	<ToggleSwitch id="reduce-motion-toggle" label={i18n(Key.reduceMotion)} checked={reduced} onchange={setReduceMotion} />
	<ToggleSwitch label={i18n(Key.stickyNavbar)} checked={sticky} onchange={changeSticky} />
</SettingsSection>
