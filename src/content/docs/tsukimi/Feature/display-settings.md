---
title: 显示设置面板
order: 6
icon: "ri:settings-4-line"
badge:
  type: warning
  text: 新
createTime: 2025/05/20 00:00:00
permalink: /feature/display-settings/
copyright:
  author:
    name: souloss
    url: https://github.com/souloss
---

点击顶部导航栏的调色板图标，打开「主题外观」。当前设置分为三个标签页，选择会立即应用并保存在浏览器中。

## 功能概览

| 标签页 | 设置 |
| --- | --- |
| 主题 | 色相、九种配色风格及实时色卡预览 |
| 壁纸 | 横幅、全屏、叠加和无壁纸模式，以及对应的纹理和特效设置 |
| 界面 | 文章列表、字体、减少动效和固定导航栏 |

主题配色预览会随当前明暗模式更新。明暗模式在导航栏中独立切换。

## 界面交互

用方向键在同组的单选项中移动。标签页支持左右方向键、Home 和 End。按 Esc 或使用关闭按钮时，焦点会返回导航栏按钮。点击面板外部也能关闭设置。

分组标题旁的重置按钮会恢复那一组的站点默认值。主题页底部的「恢复主题默认设置」会恢复色相、配色、纹理、纹理透明度和系统动效偏好。壁纸模式、文章布局、字体和固定导航栏保留各自的设置和重置按钮。

## 设置项详解

### 1. 主题颜色设置

色相滑杆以 5° 为步长，从 0° 到 360°。每个配色预览展示当前色相和明暗模式下的三种主色。配色风格旁的重置按钮会同时恢复默认色相和风格。

### 2. 壁纸模式切换

如果壁纸页只显示纹理或樱花选项，请检查壁纸配置的覆盖文件。启用了内容同步的站点应修改内容仓库的 `overrides/backgroundWallpaper.ts`。同步脚本会将它复制到 `src/overrides/backgroundWallpaper.ts`。

以下设置会以无壁纸为默认值，同时让所有设备上的访客自行选择壁纸模式。

```ts title="overrides/backgroundWallpaper.ts"
export default {
    mode: {
        defaultMode: "none",
        switchable: true,
        showModeSwitch: {
            enable: true,
            visibility: "both",
        },
    },
};
```

- `switchable: false` 会固定使用默认模式，并禁止访客切换。
- `showModeSwitch.enable: false` 或 `visibility: "off"` 会隐藏模式选择器。
- `visibility: "desktop"` 在窗口宽度不小于 1200 像素时显示。`"mobile"` 在小于 1200 像素时显示。`"both"` 在两种窗口宽度下都显示。
- 没有可调整的壁纸选项时，壁纸标签页会隐藏。

图片和模式设置见[背景壁纸配置](/docs/tsukimi/basic-layout/background-wallpaper/)。

### 3. Overlay 设置

选择叠加模式后，可以调整壁纸透明度、模糊度和卡片透明度。两个透明度滑杆的范围为 20% 到 100%，模糊度范围为 0 到 20 像素。站点可通过 `overlay.switchable` 控制可用的滑杆。

### 4. Banner 设置

横幅和全屏模式可以显示标题、轮播、水波纹和渐变过渡开关。各开关分别由 `siteConfig.banner` 下的 `bannerHomeText`、`carousel`、`waves` 和 `gradient` 配置控制。

### 5. 特效设置

无壁纸模式可以选择背景纹理和[樱花特效](/docs/tsukimi/feature/effects-config/)。选中纹理后可调整透明度。在「界面」里打开「减少动效」，可以减少页面动画。

### 6. 导航栏设置

在「界面」里开启固定导航栏，滚动页面时导航栏会保持可见。

### 7. 字体设置

| 预设 | 说明 | 适用场景 |
|------|------|----------|
| `system` | 系统默认字体 | 通用场景，加载最快 |
| `literata` | Google Literata 字体 | 文学博客、阅读体验 |
| `lxgw` | LXGW 霞鹜文楷 | 中文内容、艺术感 |
| `2d` | 二次元风格字体 | ACG 相关网站 |

详细字体配置请参考 [字体配置](/docs/tsukimi/basic-layout/font/) 文档。

### 8. 布局设置

文章列表布局选项由 `siteConfig.postListLayout.allowSwitch` 控制。切换列表或网格布局会同步文章列表和侧边栏。

## 与配置文件的关系

若 `siteConfig.themeColor.fixed` 为 `true`，顶部不显示主题设置按钮。字体和壁纸设置则按各自配置决定是否显示。

## localStorage 持久化

浏览器分别保存这些偏好，清除站点数据后会回到站点默认值。

| 类别 | 常用键 |
| --- | --- |
| 主题 | `hue`、`material-theme-style` |
| 壁纸 | `wallpaperMode`、`texturePreset`、`textureOpacity` |
| 叠加 | `overlayOpacity`、`overlayBlur`、`overlayCardOpacity` |
| 界面 | `postListLayout`、`selectedFont`、`stickyNavbar`、`reduceMotion` |
