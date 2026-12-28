# UI/UX and Accessibility

状态：进行中
审计日期：2026-10-05

## UX-001 修复 Axe 低对比度问题（P0）

- 状态：已完成

- 目标：修复当前 Axe 发现的元数据、标签和弱化文字低对比度。
- 范围：日期、字数、标签计数、footer、tag capsule、404 装饰文字；保持主题和透明壁纸模式可读。
- 验收：核心页面 Axe 无 critical/serious color-contrast；浅色和深色截图均通过；`pnpm check-a11y` 通过。

## UX-002 表单无障碍（P0）

- 状态：已完成

- 目标：修复评论、搜索、密码保护和设置面板的表单标签与状态关联。
- 范围：为 input、textarea、select 提供 label/aria-label、错误提示、帮助文本和 required 状态；第三方评论内容建立可控排除边界。
- 验收：Axe label、autocomplete、aria-valid-attr 规则通过；键盘可完成提交、取消和错误恢复。

## UX-003 键盘操作（P0）

- 状态：进行中

- 目标：覆盖导航菜单、抽屉、弹窗、TOC、音乐播放器和设置面板的键盘操作。
- 范围：Tab、Shift+Tab、Enter、Space、Escape、方向键和 Home/End；避免焦点落入隐藏区域。
- 验收：Playwright 键盘测试通过；所有交互控件可达、可见、可操作。

## UX-004 Focus 管理（P0）

- 状态：进行中

- 目标：为弹窗、抽屉和搜索建立焦点陷阱、初始焦点和关闭后恢复焦点。
- 范围：实现或复用 focus manager，处理 Swup 转场和 Escape 关闭。
- 验收：打开/关闭路径焦点顺序稳定；屏幕阅读器语义未退化；Axe 无 focusable-hidden 问题。

## UX-005 Skip Link 与语义结构（P1）

- 状态：已完成

- 目标：补充跳转主内容的快捷入口并统一 landmark。
- 范围：skip link、`main`、导航、aside、footer、heading 层级和页面 lang 属性。
- 验收：键盘首次 Tab 可见 skip link；每个核心页面只有合理的 main 和 heading 层级。

## UX-006 移动端布局回归（P1）

- 状态：已完成

- 目标：覆盖 375px、390px、768px、1024px 断点。
- 范围：首页、文章、归档、导航抽屉、TOC、设置、播放器和图片；检查文字换行与触控区域。
- 验收：Playwright 无横向溢出；截图基线通过；关键控件最小触控尺寸达标。

## UX-007 视觉回归基线（P1）

- 状态：已完成

- 目标：建立稳定的页面截图基线。
- 范围：浅色/深色、透明壁纸、无壁纸、首页、文章、归档、设置和移动导航。
- 验收：视觉差异阈值可配置；失败自动保存截图和 trace；基线变更有说明。

## UX-008 加载、空状态和错误状态（P1）

- 状态：进行中

- 目标：让搜索、音乐、友链、评论、统计、知识图谱在等待、为空、失败时都有明确反馈。
- 范围：统一 Loader、EmptyState、ErrorState 的视觉和语义，支持重试和取消。
- 验收：模拟慢网、空数据和错误响应时无空白区域或未处理异常；状态文案完成 i18n。

## UX-009 触控体验（P1）

- 状态：进行中

- 目标：改善移动端点击、滑动、抽屉和播放器手势。
- 范围：触控尺寸、滚动容器、手势冲突、overscroll、移动菜单和浮动按钮。
- 验收：真实或模拟触控测试通过；滚动和拖拽不会误触相邻控件。

## UX-010 主题一致性（P2）

- 状态：进行中

- 目标：检查浅色、深色、透明壁纸和纹理模式下的颜色、边界和阴影。
- 范围：基础 token、卡片、按钮、代码块、表格、弹窗和第三方内容容器。
- 验收：每种模式截图与 Axe 检查通过；无文字、边框或图标不可读。

## UX-011 剩余硬编码动效迁移（P2）

- 状态：已完成

- 目标：将剩余硬编码 animation duration/easing 迁移到 motion tokens。
- 范围：加载器、内容进入、ambient effects、播放器和页面专用动画；保留必要的 keyframe 语义。
- 验收：motion token 检查覆盖 transition 和 animation；`prefers-reduced-motion` 行为通过测试。

## UX-012 Reduced Motion 完整支持（P2）

- 状态：已完成

- 目标：统一降低或关闭 Swup、Live2D、樱花、音乐和加载动画。
- 范围：CSS、Svelte runtime、第三方动画初始化和动态背景。
- 验收：Playwright 模拟 reduced motion 后无持续动画、位移或闪烁；交互功能仍可用。

## UX-013 i18n 完整度（P2）

- 状态：已完成

- 目标：检查中、繁中、英文、日文的缺失翻译、溢出和日期格式。
- 范围：页面标题、错误/空状态、按钮、辅助文本、日期和数字格式。
- 验收：翻译 key 有静态完整性检查；各语言核心页面无 key 原文、截断或布局溢出。

## UX-014 视觉设计系统（P3）

- 状态：进行中

- 目标：统一间距、圆角、阴影、层级、按钮状态和卡片密度。
- 范围：抽取重复值为 token，减少单一色系和不一致的卡片嵌套。
- 验收：设计 token 有文档；核心页面视觉回归通过；不改变已确认的品牌视觉。

## 审计记录（2026-10-04）

- 已验证：`pnpm test:e2e`（18/18）；核心页面 Axe 的 critical/serious 对比度无违规；跳过链接、搜索焦点陷阱、触控尺寸、视觉快照和 375/390/768/1024 溢出均通过；`pnpm check-a11y`（142 页）、`pnpm check-a11y-contracts`（6 项）、`pnpm check-i18n`（472 keys/4 languages）、`pnpm check-reduced-motion`、`pnpm check-motion-tokens` 通过。
- 已完成项：UX-001、UX-005、UX-011、UX-013。
- 未完成边界：播放器/TOC 键盘路径、第三方评论失败态、错误/空状态、触控手势和全主题审计仍需补齐；核心页面视觉基线、设置/搜索焦点和 reduced-motion 浏览器路径已覆盖。表单控件已完成标签、状态关联和错误恢复审计。

## 后续发现（审计更新）

- 后续发现：保留现有 Axe 排除的第三方评论边界，继续补充 UX-003/004/008/009/010 的 TOC 键盘、焦点恢复、错误态、播放器手势和全主题审计。

## 实施记录（2026-10-04）

- 2026-10-04 实施：新增移动导航/设置键盘、reduced-motion、触控尺寸、焦点恢复和视觉基线回归；修正 settings modal 的 `aria-modal` 与分页禁用语义。错误/空状态、第三方控件和完整手势审计仍在进行。
- 2026-10-10 实施：为分类搜索、标签搜索和 Anime 排序补齐显式 label/`aria-label`；密码保护表单已有错误状态关联，新增浏览器回归验证错误密码后的 `aria-invalid`、`aria-describedby` 和 alert。验证：`pnpm check`、`pnpm type-check`、`pnpm test:e2e`（新增路径通过）。第三方评论失败态、播放器和完整设置表单仍待补齐。
- 2026-10-10 验收：源码审计确认搜索、设置、知识图谱、排序和密码控件均具备可访问名称；`pnpm check-a11y-contracts`、`pnpm check-html-structure`、`pnpm test:e2e`（20/20）通过。UX-002 标记完成，第三方评论容器继续按既有 Axe 排除边界维护。
- 2026-10-10 实施：音乐播放器错误提示增加 `role=alert`、assertive live region、可访问关闭按钮；Twikoo/Waline 加载容器增加 polite live region，并扩展 a11y contract 至 9 项。验证：`pnpm check-a11y-contracts`、`pnpm check`、`pnpm type-check`、`pnpm test`（47/47）。UX-008 仍需完整错误/空状态重试路径。
- 2026-10-10 实施：音乐播放器控制按钮统一使用现有 i18n accessible name；浮动入口补充 `aria-expanded`/`aria-controls`，播放列表折叠抽屉同步 `aria-hidden` 与 `inert`，进度条、歌曲项和播放列表均移除硬编码 accessible name。验证：`pnpm check-a11y-contracts`、`pnpm check-html-structure`、`pnpm test:e2e`（20/20）、`pnpm build`。播放器跨 island 的完整打开/播放列表路径仍待独立状态契约和真实启用配置验证。
- 2026-10-10 实施：播放器启用配置下通过 FAB 键盘激活、播放列表展开/折叠、移动导航和设置键盘路径；共享浏览器 store 修复跨 island 状态同步，全局音量快捷键不再拦截按钮 Enter。`pnpm test:e2e` 21/21、`pnpm check`、`pnpm type-check` 通过。UX-003 仍需 TOC 全键位覆盖；UX-004 仍需抽屉/转场焦点恢复和 focusable-hidden 全面验收。
- 2026-10-10 补充：移动导航按钮补充 `aria-controls`/`aria-expanded`，打开后聚焦首个菜单项，Escape/外部关闭恢复按钮焦点；设置面板回归同时断言展开状态。专项键盘用例通过。
- 2026-10-10 实施：移动 TOC 补齐 `role=dialog`、`aria-labelledby`、`aria-hidden`/`inert`、展开状态和可访问关闭名称；打开后等待 Svelte 更新再聚焦首个控件，Tab/Shift+Tab 在面板内循环，Escape/面板管理器外部关闭恢复触发按钮焦点。导航首帧增加同步绑定，避免模块异步加载期间键盘回车丢失。验证：`pnpm check`、`pnpm type-check`、`pnpm test`（53/53）、`pnpm check-a11y-contracts`、`pnpm check-html-structure`、Playwright 移动导航/TOC 用例通过。桌面浮动 TOC 已同步同等语义与焦点管理，但仍需启用配置下独立浏览器证据；UX-003/004 保持进行中。
