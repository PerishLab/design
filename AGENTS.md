# Design

工作开始时及交付或关闭 Issue 前，均须阅读规范的 [PerishLab delivery governance](https://github.com/PerishLab/.github/blob/main/GOVERNANCE.md)。该文件拥有组织级 Issue、拉取请求与验收政策；本文件只保留本仓章程与硬约束，禁止复写组织法源。

## Question

如何自底向上构建设计令牌、骨骼与组件，使 token 底物、bone 缝合、sign 图示与 design 生成器在同一契约下可测、可发布，并以零应用样式的 Proof 屏暴露真实缺口？

## Responsibility

本仓拥有 Perish Svelte 设计系统及其令牌底物与自建文档站：

- `packages/token`（`@perishlab/token`）：原子、护卫契约与全部主题；不含组件、不含框架。
- `packages/bone`（`@perishlab/bone`）：CSS 所无的缝合层——`Bay` 预留并可移动空间，`Skin` 填入并上色；单边框盒不可二者兼得。禁止命名任何原子：`packages/design/tests/bone.test.ts` 拒绝编译输出中的 `var(--`，Biome `noRestrictedImports` 拒绝触达底物。仅作 design 包依赖，不得进入应用层作通用盒。
- `packages/sign`（`@perishlab/sign`）：按语言切面的图示路径集；随发布顺序先于 design。
- `packages/design`（`@perishlab/design`）：依赖底物；根导出一字组件；样式经 `pkg:` 解析，由 design 插件携带 node 包导入器。框架中立 Vite 集成自 `@perishlab/design/vite`：路由发现、health、本地代理、可选静态服务与上述 sass 解析。包名、`design(` 调用与 `virtual:perish/views` 与 Plumb web 形态同名契约绑定。
- `apps/docs`：构建 `design.perish.uk`；经显式 workspace 解析消费同源包契约，自 registry 取 `@perishlab/crest`；Vite 配置自已构建包加载 design 插件，故 `dev`/`build`/`look` 先构建工作区依赖。

生成器按职责分室（唯一行为轴）：`mark`、`arrange`、`enclose`、`focus`、`layer`、`document`。Arity、flow、territory 为投影，属画廊。`packages/design/tests/room.test.ts` 拒绝无焦点元素的 `focus` 与无指针外关闭手段的 `layer`；`apps/docs/tests/drift.test.ts` 拒绝目录与源码室不一致。

Crest 拥有品牌几何、调色与受支持图像变体；Navigator/Hero 自正式资产清单选取产品；Hero 的 decor 仅为文本装饰。design Vite 插件核验正式 Crest 清单与摘要，按内容寻址发出未改字节，并写入 `.perish/brand.json`。`@perishlab/design/types` 拥有 ambient 虚拟品牌模块契约。

## Invariants

- 层级单向：token → bone/sign → design → apps；应用层不得反向拥有令牌或骨骼。
- `apps/*` 不得书写 CSS，亦不得书写原生 HTML 标签。前者由 `plumb.toml` 中 Ectropy `style` 授权边界与授予强制；后者暂由人持守。应用层是仪器：够不到的布局即令牌缺口，写不出的结构即缺失生成器。`apps/docs/src/proof/Proof.svelte` 是度量：组合全部生成器为一张可信产品面，且不自写标签。
- Ectropy：`[[ectropy.grant]]` 仅按 `plumb.toml` 声明——`packages/{bone,design,token}/**` 的 `syntax = "style"`；`apps/docs/vite.config.ts` 与 `packages/design/src/vite/brand.ts` 的 `embed`；`apps/docs/vitest.config.ts` 与 `packages/design/src/vite/config.ts` 的 `environment`。`[[ectropy.boundary]]` 允许列出的根级 vite/vitest 配置路径。禁止扩大授予。
- 主题：tone 供调色板，system 供全词汇；缺原子或发明原子在编译期拒绝。级联带序：`tokens, tone.given, tone.chosen, system, base, bone, component, override`。加原子只改 `tokens.scss` 一处列表，未应答主题构建失败。主题契约仅在消费者编译时触发；`svelte-package` 原样拷贝 `.scss`，包构建本身不证明主题；`apps/docs` 构建才捕获缺原子。
- 对比度：`packages/design/tests/theme.test.ts` 对 ink/ground、bright/panel、warn/flush、muted/ground、ondeck/deck、onaccent/accent 及边缝等配对断言对比；半透明填色进入 sheer 列表而非例外。外观变更须同步维持对比门禁。
- `look`：`pnpm --filter design-docs look` 经 `playwright-cli` 写 `apps/docs/tests/look.json`（各 system 与 proof 分区的色、形、面、重、影、盒）。基线为文本而非像素；无意 diff 即回归；单独到来的 diff 亦为已提交的回归。不入廉价护栏链；须在可改变外观的变更后运行，并与设计同提交。
- 品牌：显式组件表面优先；挂载后读继承 `color-scheme` 并观察祖先 tone/system 与 OS 偏好。SSR 默认 light，静态 dark 须 `surface="dark"`。私有 media reader 独占官方包资源的窄 `embed` 授予。
- 发布：`plumb.toml` 声明产品；`@perishlab/bone`、`@perishlab/sign`、`@perishlab/token`、`@perishlab/design` 按该序发布至 GitHub Packages；版本 `0.0.0` 共享产品版本。`apps/docs` 为 `design.perish.uk` 的 Cloudflare worker。
- React、TSX、JSR、`useXxx`、旧包名与 `react.design.perish.uk` 已退役；禁止恢复兼容层。组件声明与文件名均为一字；室满十个时问是否仍为生成器，而非加长货架。

## Non-goals

- 不在 `apps/*` 书写样式或原生标签以「修好」Proof；缺口记入权威缺口面，不在应用层绕过。
- 不恢复 React/JSR 兼容层，不把应用层变成通用布局盒。
- 不把 `look` 或浏览器基线塞进每次提交的廉价护栏；不把包构建误当作主题完备证明。
- 不复写组织级 Issue/PR/验收/发布政策；不扩大 Ectropy 授予或擅自重命名与 Plumb 绑定的 `design(` / `virtual:perish/views` 契约而不先匹配 Plumb 发布。

## Authorities

- [README.md](README.md)：公开导读——包职责、安装与检查命令、`/proof` 与 `?system=`、工作台与品牌消费要点。
- [plumb.toml](plumb.toml)：座位、文件白名单、`[identity]`、发布介质、Ectropy 边界与授予、sidecar。
- `.plumb/affirmed.toml`：根章程与 Plumb 规则的 affirm 摘要。
- [GOVERNANCE.md](https://github.com/PerishLab/.github/blob/main/GOVERNANCE.md)：组织级交付治理。
- 经裁决的包源码、主题测试与 `look.json` 定义行为细节；本章程不复写这些表面。

### Gaps

原 `LEDGER.md`（1,181 行）及全部开放 Proof 屏令牌/组件缺口已原文归档至原生 GitHub Issue [PerishLab/design#95](https://github.com/PerishLab/design/issues/95)。缺口的记录与关闭以该 Issue 为准；rubric 与门禁仍陈述必须成立之事。

## Verification

- 基线与变更：`pnpm check`、`pnpm typecheck`、`pnpm test`、`pnpm build`、`plumb doctor .`、`ectropy .`；以退出码为准。`typecheck` 为源码操作，禁止先构建。`plumb configuration install` 投影护栏钩子；每次提交携带 Guard 对精确暂存树的证明。
- `ectropy` 必须自仓库根运行；`plumb doctor` 要求清除构建产物并暂存删除，否则报告不可见路径。
- `@perishlab/crest` 与 `@perishlab/sidecar` 自 GitHub Packages 安装，本地凭 `GH_TOKEN`（Runseal `liberte` 档案）经用户 npmrc 交给 pnpm。
- 对比度由主题测试断言；外观变更后跑 `pnpm --filter design-docs look` 并审阅 `look.json` diff。
- 修改 `AGENTS.md` 或 `plumb.toml` 后执行 `plumb affirm`，确认零 `document.charter-skeleton`、`document.unstructured-whitelist`、`document.bailiwick-indexed`、`structure.seat-affirmed` 或 `unknown to the skeleton` 发现。

## Exit

根 `AGENTS.md` 符合 `# Design` 与七个规范英文单字 H2；`LEDGER.md` 已移除且权威缺口指向 `PerishLab/design#95`；`plumb affirm` 与 `plumb doctor .` 通过；仅允许声明路径变更，并在 `task/96` 上留下附带 `Plumb-Guard-Proof` 的干净本地提交。
