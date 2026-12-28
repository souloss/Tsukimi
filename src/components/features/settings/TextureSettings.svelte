<script lang="ts">
import ChoiceGroup from "@components/atoms/selection/ChoiceGroup.svelte";
import RangeSlider from "@components/atoms/selection/RangeSlider.svelte";
import SettingsSection from "@components/features/settings/SettingsSection.svelte";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import {
	getDefaultTextureOpacity,
	getDefaultTexturePreset,
	getStoredTextureOpacity,
	getStoredTexturePreset,
	setTextureOpacity,
	setTexturePreset,
} from "@utils/setting-utils";
import { subscribeThemeSettings } from "@utils/theme-state";
import { onMount } from "svelte";
import { TEXTURE_PRESETS } from "@/config";
import type { TexturePreset } from "@/types/texture";

const labels: Record<TexturePreset, Key> = {
	none: Key.textureNone,
	starlight: Key.textureStarlight,
	"cyber-dots": Key.textureCyberDots,
	topography: Key.textureTopography,
	geometric: Key.textureGeometric,
	sakura: Key.textureSakura,
};
const options = TEXTURE_PRESETS.map((value) => ({
	value,
	label: i18n(labels[value]),
}));
const defaultPreset = getDefaultTexturePreset();
const defaultOpacity = getDefaultTextureOpacity();
let preset = $state(getStoredTexturePreset());
let opacity = $state(getStoredTextureOpacity());

onMount(() =>
	subscribeThemeSettings(({ key }) => {
		if (key === "texture") preset = getStoredTexturePreset();
		if (key === "textureOpacity") opacity = getStoredTextureOpacity();
	}),
);
</script>

<SettingsSection title={i18n(Key.texture)} changed={preset !== defaultPreset || opacity !== defaultOpacity}
	reset={() => { setTexturePreset(defaultPreset); setTextureOpacity(defaultOpacity); }}>
	<ChoiceGroup label={i18n(Key.texture)} value={preset} {options} columns={3} onchange={setTexturePreset}>
		{#snippet preview(value)}
			<span class="sample">
				<span class="texture-sample" data-texture-preset={value}></span>
			</span>
		{/snippet}
	</ChoiceGroup>
	{#if preset !== "none"}
		<div class="mt-4">
			<RangeSlider id="texture-opacity-slider" label={i18n(Key.textureOpacity)}
				min={5} max={40} unit="%" value={Math.round(opacity * 100)} oninput={value => setTextureOpacity(value / 100)} />
		</div>
	{/if}
</SettingsSection>

<style>
	.sample {
		position: relative;
		width: 3.75rem;
		height: 1.6rem;
		border-radius: 0.45rem;
		overflow: hidden;
		background: var(--page-bg);
	}
	.texture-sample {
		position: absolute;
		inset: 0;
		background-size: 1.8rem 1.45rem;
	}
	.texture-sample[data-texture-preset="cyber-dots"] { background-size: 0.6rem 0.6rem; }
	.texture-sample[data-texture-preset="geometric"] { background-size: 1rem 1rem; }
	.texture-sample[data-texture-preset="topography"] {
		inset: -150%;
		transform: scale(0.25);
		background-size: 100% 100%;
	}
</style>
