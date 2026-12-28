import {
	WALLPAPER_BANNER,
	WALLPAPER_FULLSCREEN,
	WALLPAPER_NONE,
	WALLPAPER_OVERLAY,
} from "@constants/constants";
import Key from "@i18n/i18nKey";
import * as settings from "@utils/setting-utils";
import { backgroundWallpaperConfig, effectsConfig, siteConfig } from "@/config";
import type { WALLPAPER_MODE } from "@/types/config";

const { mode, overlay } = backgroundWallpaperConfig;
const { banner, texture } = siteConfig;
export const defaultMode = mode?.defaultMode ?? WALLPAPER_BANNER;
export const allowTexture = texture?.enable && texture.switchable;

export function showModeSwitch(desktop: boolean) {
	if (mode?.switchable === false || mode?.showModeSwitch?.enable === false)
		return false;
	const visibility = mode?.showModeSwitch?.visibility ?? "both";
	return (
		visibility === "both" || visibility === (desktop ? "desktop" : "mobile")
	);
}

export const bannerOptions = [
	{
		key: Key.wallpaperBannerTitle,
		enabled: banner.bannerHomeText?.enable && banner.bannerHomeText.switchable,
		read: settings.getStoredBannerTitleEnabled,
		save: settings.setBannerTitleEnabled,
		initial: settings.getDefaultBannerTitleEnabled,
	},
	{
		key: Key.wallpaperCarousel,
		enabled: banner.carousel?.switchable,
		read: settings.getStoredBannerCarouselEnabled,
		save: settings.setBannerCarouselEnabled,
		initial: settings.getDefaultBannerCarouselEnabled,
	},
	{
		key: Key.wavesAnimation,
		enabled: banner.waves?.switchable,
		read: settings.getStoredWavesEnabled,
		save: settings.setWavesEnabled,
		initial: settings.getDefaultWavesEnabled,
	},
	{
		key: Key.gradientTransition,
		enabled: banner.gradient?.switchable,
		read: settings.getStoredGradientEnabled,
		save: settings.setGradientEnabled,
		initial: settings.getDefaultGradientEnabled,
	},
].filter((item) => item.enabled);

const overlaySwitch = overlay?.switchable;
const overlayOptions = [
	{
		id: "opacity",
		key: Key.overlayOpacity,
		read: settings.getStoredOverlayOpacity,
		save: settings.setOverlayOpacity,
		initial: settings.getDefaultOverlayOpacity,
	},
	{
		id: "blur",
		key: Key.overlayBlur,
		read: settings.getStoredOverlayBlur,
		save: settings.setOverlayBlur,
		initial: settings.getDefaultOverlayBlur,
	},
	{
		id: "cardOpacity",
		key: Key.overlayCardOpacity,
		read: settings.getStoredOverlayCardOpacity,
		save: settings.setOverlayCardOpacity,
		initial: settings.getDefaultOverlayCardOpacity,
	},
] as const;
export const sliders = overlayOptions.filter((item) =>
	typeof overlaySwitch === "boolean" ? overlaySwitch : overlaySwitch?.[item.id],
);

export const allowSakura = effectsConfig.sakura?.switchable;
export function hasWallpaperSettings(current: WALLPAPER_MODE) {
	switch (current) {
		case WALLPAPER_NONE:
			return allowTexture || allowSakura;
		case WALLPAPER_OVERLAY:
			return sliders.length > 0;
		case WALLPAPER_BANNER:
		case WALLPAPER_FULLSCREEN:
			return bannerOptions.length > 0;
	}
}
