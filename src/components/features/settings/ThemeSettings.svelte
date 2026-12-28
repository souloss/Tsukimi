<script lang="ts">
import ChoiceGroup from "@components/atoms/selection/ChoiceGroup.svelte";
import RangeSlider from "@components/atoms/selection/RangeSlider.svelte";
import SettingsSection from "@components/features/settings/SettingsSection.svelte";
import Key from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import {
	getDefaultMaterialPaletteStyle,
	getStoredMaterialPaletteStyle,
	MATERIAL_PALETTE_STYLES,
	type MaterialPaletteStyle,
	palettePreviews,
} from "@utils/material-theme";
import {
	getDefaultHue,
	getHue,
	setHue,
	setMaterialPaletteStyle,
} from "@utils/setting-utils";
import { subscribeThemeSettings } from "@utils/theme-state";
import { onMount } from "svelte";
import { siteConfig } from "@/config";

const labels: Record<MaterialPaletteStyle, Key> = {
	tonalSpot: Key.styleTonalSpot,
	vibrant: Key.styleVibrant,
	expressive: Key.styleExpressive,
	content: Key.styleContent,
	rainbow: Key.styleRainbow,
	fruitSalad: Key.styleFruitSalad,
	monochrome: Key.styleMonochrome,
	neutral: Key.styleNeutral,
	fidelity: Key.styleFidelity,
};
const styles = MATERIAL_PALETTE_STYLES.map((value) => ({
	value,
	label: i18n(labels[value]),
}));
const defaultHue = getDefaultHue();
const defaultStyle = getDefaultMaterialPaletteStyle();
let hue = $state(getHue());
let style = $state(getStoredMaterialPaletteStyle());
let dark = $state(document.documentElement.classList.contains("dark"));
const swatches = $derived(
	palettePreviews(hue, dark, siteConfig.themeColor.colorSpec ?? "2025"),
);

onMount(() => {
	const observer = new MutationObserver(() => {
		dark = document.documentElement.classList.contains("dark");
	});
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"],
	});
	const unsubscribe = subscribeThemeSettings(({ key }) => {
		if (key === "hue") hue = getHue();
		if (key === "palette") style = getStoredMaterialPaletteStyle();
	});
	return () => {
		observer.disconnect();
		unsubscribe();
	};
});
</script>

<RangeSlider id="colorSlider" label={i18n(Key.themeColor)} min={0} max={360} step={5}
	value={hue} unit="°" spectrum oninput={setHue} />
<SettingsSection title={i18n(Key.themePalette)} changed={hue !== defaultHue || style !== defaultStyle}
	reset={() => { setHue(defaultHue); setMaterialPaletteStyle(defaultStyle); }}>
	<ChoiceGroup label={i18n(Key.themePalette)} value={style} options={styles} columns={3} onchange={setMaterialPaletteStyle}>
		{#snippet preview(value)}
			<span class="swatches">
				{#each swatches.get(value) ?? [] as color}
					<span style:background={color}></span>
				{/each}
			</span>
		{/snippet}
	</ChoiceGroup>
</SettingsSection>

<style>
	.swatches {
		display: grid;
		grid-template-columns: 1.35fr 1fr 1fr;
		gap: 2px;
		width: 3.5rem;
		max-width: 100%;
		height: 1.35rem;
		border-radius: 0.7rem;
		overflow: hidden;
	}
</style>
