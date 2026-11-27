# 备餐流程演示检查

12 秒、1920×1080、30fps，单个持续舞台中的三个产品状态。无音频、无自动循环，供正文拖动与章节选择。无需视频导出或发布。

- 场景取自项目界面，排餐与清单使用一次性浏览器内的示例数据，未触碰真实用户存储。可通过 `scripts/capture-portfolio-screens.cjs` 重新截取。
- 1.6、5.6、9.6 秒三张 Hyperframes snapshot 均已目视检查：文字可读，屏幕完整，正文与截图分区明确。
- 修复了未来 fromTo 出场动画即刻设置初值导致的场景提前显示；浏览器自动检查覆盖三章节和反向跳转。
- 字体使用随项目携带的 Noto Sans SC 子集，附许可证；GSAP 本地携带，演示不依赖 CDN。
- Hyperframes check 运行浏览器审计成功，lint/runtime/layout/contrast 无错误和警告。静止阅读时长以 data-hold 显式声明。
- 正文离线预览由同一份场景源码生成。调整场景后运行 `node scripts/prepare-portfolio-preview.cjs`。
