# Contributing · 参与贡献

感谢你对 YPM 电子天文馆的兴趣！这是一个纯静态站点（HTML/CSS/JavaScript，
无构建步骤），通过 GitHub Pages 发布。

Thanks for your interest in the YPM Electronic Planetarium! This is a pure
static site (HTML/CSS/JavaScript, no build step) published via GitHub Pages.

## 本地运行 / Run locally

```bash
git clone https://github.com/YEPEIMIAO/Astronomy.git
cd Astronomy
python3 -m http.server 8000
# 打开 http://localhost:8000
```

直接用浏览器打开 `index.html` 也可以，但本地服务器更接近线上效果。

## 可以贡献什么 / What you can contribute

- 🐛 Bug 修复（布局裁切、卡顿、移动端适配等）
- 🌐 中英文翻译改进（词典在 `assets/i18n.js`）
- 🔭 天文内容纠错与补充（请附来源）
- 📸 功能建议（先开 Issue 讨论再动手）
- ♿ 无障碍改进（键盘操作、aria 标签、对比度）

## 约定 / Conventions

1. **不引入构建工具**：保持纯静态、零依赖（Three.js 已本地化在 `assets/`）。
2. **图片必须本地化**，不要热链外站；使用 NASA/ESA/ESO 等公开图片时，
   在图注和 README 中标注来源与授权。
3. **性能优先**：动画只用 `transform`/`opacity`；注意窗口 resize 时的
   渲染暂停逻辑，不要让拖动窗口变卡。
4. **中英文同步**：新增中文文案时，请在 `assets/i18n.js` 词典里补英文翻译。
5. 提交信息用简短英文祈使句，如 `Fix gallery card clipping on mobile`。

## 流程 / Workflow

1. Fork 本仓库，从 `main` 切出功能分支。
2. 本地验证：桌面 + 手机尺寸都看一遍，控制台无报错。
3. 提交 Pull Request，说明改了什么、为什么，最好附截图。
4. 维护者会尽快 review。

## 行为准则 / Code of Conduct

友善、就事论事。天文是看星星的事，别让讨论变成吵架。

Be kind and stay on topic. Astronomy is about looking at the stars —
let's not turn discussion into an argument.
