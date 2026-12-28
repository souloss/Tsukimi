import { expect, test } from "@playwright/test";

async function openWallpaperSettings(page: import("@playwright/test").Page) {
	await page.goto("/", { waitUntil: "domcontentloaded" });
	const trigger = page.getByRole("button", {
		name: /主题外观|Theme appearance/i,
	});
	await trigger.click();
	const panel = page.getByRole("dialog", {
		name: /主题外观|Theme appearance/i,
	});
	await panel.getByRole("tab", { name: /壁纸|Wallpaper/i }).click();
	return { trigger, panel };
}

async function expectOnlyWallpaper(
	page: import("@playwright/test").Page,
	expected: "banner" | "fullscreen" | "overlay" | "none",
) {
	await expect(page.locator("html")).toHaveAttribute(
		"data-wallpaper-mode",
		expected,
	);
	for (const layer of ["banner", "fullscreen", "overlay"] as const) {
		const locator = page.locator(`[data-wallpaper-layer="${layer}"]`);
		await expect(locator).toHaveAttribute(
			"aria-hidden",
			String(layer !== expected),
		);
		await expect(locator).toHaveCSS(
			"display",
			layer === expected ? "block" : "none",
		);
	}
}

test.describe("wallpaper appearance", () => {
	test("hidden wallpaper is the default and avoids image requests", async ({
		page,
	}) => {
		const wallpaperRequests: string[] = [];
		page.on("request", (request) => {
			if (/(?:desktop|mobile)-banner\//.test(request.url()))
				wallpaperRequests.push(request.url());
		});
		await page.setViewportSize({ width: 1440, height: 900 });
		const { panel } = await openWallpaperSettings(page);
		await expect(page.locator("html")).toHaveAttribute(
			"data-wallpaper-mode",
			"none",
		);
		await expect(page.getByRole("radio", { name: "隐藏壁纸" })).toBeChecked();
		await expectOnlyWallpaper(page, "none");
		await expect.poll(() => wallpaperRequests.length).toBe(0);
		await expect(page.getByRole("radio", { name: "星芒" })).toBeVisible();
		await expect(panel.getByRole("radio", { name: "横幅模式" })).toBeVisible();
	});

	test("wallpaper choices switch exclusive layers, persist, and reset", async ({
		page,
	}) => {
		await page.setViewportSize({ width: 1440, height: 900 });
		const { panel } = await openWallpaperSettings(page);

		await panel.getByRole("radio", { name: "横幅模式" }).check();
		await expectOnlyWallpaper(page, "banner");
		await expect(page.locator("body")).toHaveClass(/enable-banner/);
		await expect
			.poll(() =>
				page
					.locator("#wallpaper-wrapper img")
					.first()
					.evaluate((image: HTMLImageElement) => image.naturalWidth),
			)
			.toBeGreaterThan(0);
		await expect
			.poll(() => page.evaluate(() => typeof window.__bannerCarouselCleanup))
			.toBe("function");

		await panel.getByRole("radio", { name: "全屏模式" }).check();
		await expectOnlyWallpaper(page, "fullscreen");
		await expect(page.locator("body")).toHaveClass(/fullscreen-banner/);
		await expect
			.poll(() => page.evaluate(() => typeof window.__wallpaper_cleanup))
			.toBe("function");
		await expect
			.poll(() => page.evaluate(() => window.__bannerCarouselCleanup))
			.toBeNull();
		await panel.getByRole("radio", { name: "横幅模式" }).check();
		await expectOnlyWallpaper(page, "banner");
		await expect
			.poll(() => page.evaluate(() => typeof window.__bannerCarouselCleanup))
			.toBe("function");
		await panel.getByRole("radio", { name: "全屏模式" }).check();
		await expectOnlyWallpaper(page, "fullscreen");

		await panel.getByRole("radio", { name: "叠加模式" }).check();
		await expectOnlyWallpaper(page, "overlay");
		await expect(page.locator("body")).toHaveClass(/wallpaper-transparent/);

		await panel.getByRole("radio", { name: "隐藏壁纸" }).check();
		await expectOnlyWallpaper(page, "none");
		await expect(page.locator("body")).toHaveClass(/no-banner-mode/);
		await expect(
			page.evaluate(() => localStorage.getItem("wallpaperMode")),
		).resolves.toBe("none");

		await page.reload({ waitUntil: "domcontentloaded" });
		await expect(page.locator("html")).toHaveAttribute(
			"data-wallpaper-mode",
			"none",
		);
	});

	test("invalid saved modes fall back to the hidden default", async ({
		page,
	}) => {
		await page.goto("/", { waitUntil: "domcontentloaded" });
		await page.evaluate(() => localStorage.setItem("wallpaperMode", "invalid"));
		await page.reload({ waitUntil: "domcontentloaded" });
		await expect(page.locator("html")).toHaveAttribute(
			"data-wallpaper-mode",
			"none",
		);
		await expect(
			page.evaluate(() => localStorage.getItem("wallpaperMode")),
		).resolves.toBeNull();
	});

	test("wallpaper choices and restored state remain available on mobile", async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		const { panel } = await openWallpaperSettings(page);
		await expect(panel.getByRole("radio", { name: "隐藏壁纸" })).toBeChecked();
		await panel.getByRole("radio", { name: "叠加模式" }).check();
		await expectOnlyWallpaper(page, "overlay");

		await page.reload({ waitUntil: "domcontentloaded" });
		await expect(page.locator("html")).toHaveAttribute(
			"data-wallpaper-mode",
			"overlay",
		);
	});
});
