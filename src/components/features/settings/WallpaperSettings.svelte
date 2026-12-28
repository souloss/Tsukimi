<script lang="ts">
import Icon from "@components/atoms/Icon/LocalIcon.svelte";
import ChoiceGroup from "@components/atoms/selection/ChoiceGroup.svelte";
import RangeSlider from "@components/atoms/selection/RangeSlider.svelte";
import ToggleSwitch from "@components/atoms/selection/ToggleSwitch.svelte";
import SettingsSection from "@components/features/settings/SettingsSection.svelte";
import TextureSettings from "@components/features/settings/TextureSettings.svelte";
import {
	allowSakura,
	allowTexture,
	bannerOptions,
	defaultMode,
	sliders,
} from "@components/features/settings/wallpaper-utils";
import {
	WALLPAPER_BANNER,
	WALLPAPER_FULLSCREEN,
	WALLPAPER_NONE,
	WALLPAPER_OVERLAY,
} from "@constants/constants";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import {
	getDefaultSakuraEnabled,
	getStoredSakuraEnabled,
	setSakuraEnabled,
	setWallpaperMode,
} from "@utils/setting-utils";
import type { WALLPAPER_MODE } from "@/types/config";

let { mode, showSwitch }: { mode: WALLPAPER_MODE; showSwitch: boolean } =
	$props();
const modes = [
	{ value: WALLPAPER_BANNER, label: i18n(Key.wallpaperBanner) },
	{ value: WALLPAPER_FULLSCREEN, label: i18n(Key.wallpaperFullscreen) },
	{ value: WALLPAPER_OVERLAY, label: i18n(Key.wallpaperOverlay) },
	{ value: WALLPAPER_NONE, label: i18n(Key.wallpaperNone) },
] as const;
const icons = {
	[WALLPAPER_BANNER]: "material-symbols:image-outline",
	[WALLPAPER_FULLSCREEN]: "material-symbols:wallpaper",
	[WALLPAPER_OVERLAY]: "material-symbols:full-coverage-outline-rounded",
	[WALLPAPER_NONE]: "material-symbols:hide-image-outline",
};

let sakura = $state(getStoredSakuraEnabled());
let banner = $state(bannerOptions.map((item) => item.read()));
let overlay = $state(sliders.map((item) => item.read()));

function changeMode(next: WALLPAPER_MODE) {
	setWallpaperMode(next);
	window.scrollTo({ top: 0 });
}

function changeBanner(index: number, value: boolean) {
	banner[index] = value;
	bannerOptions[index].save(value);
}

function changeOverlay(index: number, value: number) {
	overlay[index] = value;
	sliders[index].save(value);
}

function changeSakura(value: boolean) {
	sakura = value;
	setSakuraEnabled(value);
}
</script>

{#if showSwitch}
	<SettingsSection title={i18n(Key.wallpaperMode)} changed={mode !== defaultMode} reset={() => changeMode(defaultMode)}>
		<ChoiceGroup label={i18n(Key.wallpaperMode)} options={modes} value={mode} onchange={changeMode}>
			{#snippet preview(value)}
				<Icon icon={icons[value]} class="shrink-0 text-lg" />
			{/snippet}
		</ChoiceGroup>
	</SettingsSection>
{/if}
{#if mode === WALLPAPER_NONE}
	{#if allowTexture}
		<TextureSettings />
	{/if}
	{#if allowSakura}
		<SettingsSection title={i18n(Key.settingsEffects)} changed={sakura !== getDefaultSakuraEnabled()}
			reset={() => changeSakura(getDefaultSakuraEnabled())}>
			<ToggleSwitch label={i18n(Key.sakuraEffect)} checked={sakura} onchange={changeSakura} />
		</SettingsSection>
	{/if}
{:else if mode === WALLPAPER_OVERLAY}
	{#if sliders.length}
		<SettingsSection title={i18n(Key.overlaySettings)}
			changed={sliders.some((item, index) => overlay[index] !== item.initial())}
			reset={() => sliders.forEach((item, index) => changeOverlay(index, item.initial()))}>
			{#each sliders as item, index (item.id)}
				{@const blur = item.id === "blur"}
				<RangeSlider id={`overlay-${item.id}`} label={i18n(item.key)}
					min={blur ? 0 : 20} max={blur ? 20 : 100} step={blur ? 0.5 : 1}
					unit={blur ? "px" : "%"} value={blur ? overlay[index] : Math.round(overlay[index] * 100)}
					oninput={value => changeOverlay(index, blur ? value : value / 100)} />
			{/each}
		</SettingsSection>
	{/if}
{:else if bannerOptions.length}
	<SettingsSection title={i18n(Key.wallpaperSettings)}
		changed={bannerOptions.some((item, index) => banner[index] !== item.initial())}
		reset={() => bannerOptions.forEach((item, index) => changeBanner(index, item.initial()))}>
		{#each bannerOptions as item, index (item.key)}
			<ToggleSwitch label={i18n(item.key)} checked={banner[index]} onchange={value => changeBanner(index, value)} />
		{/each}
	</SettingsSection>
{/if}
