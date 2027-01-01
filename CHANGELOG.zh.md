# 更新日志 — oh-my-pi-zh

本文件记录 **Oh My Pi 中文版**的发布情况。上游 `can1357/oh-my-pi` 自身的详细变更请见
[上游 CHANGELOG](https://github.com/can1357/oh-my-pi/blob/main/packages/coding-agent/CHANGELOG.md)。

## 汉化范围说明

本项目**只汉化 TUI / GUI 界面**:欢迎页与提示、聊天渲染器、各类覆盖层、设置界面、
斜杠命令在界面中的反馈文案、以及 `omp stats` 仪表盘的全部页面。

**帮助输出的语言跟随语言开关**:设为中文时 `omp --help`、`omp launch --help`、`omp stats --help`
等的说明文案为中文;`OMP_LANG=en` 或未开语言开关时全部保持英文。参数名(`--model`)、品牌名、
模型 id 任何情况下都不翻译。

## [v19.9.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.9.1-zh) — 2027-01-01

本版把汉化基线从官方 19.8.14 抬到 **19.9.1**（19.8.15 / 19.8.16、19.9.0 / 19.9.1 一并带上）。版本矩阵：10 个用户可见包 `19.9.1-zh`，`omptype` 与 `natives` 保持官方同号 `19.9.1`。

**上游用户可见变化（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md`）**：

- **媒体与多模态**：媒体生成改由 eval 的 `media.*` 工具体系承载，`media.enabled` 替代旧开关；新增图像、语音、音频、视频和 3D 等 eval 流程与托管媒体任务接口。
- **输入与 Providers**：增加视频 / 音频读取、转录及 StepFun / Step Plan 接入；RPC / 协作用户可见模型预设、上下文用量和 compaction 边界。
- **会话与认证**：ACP 自动会话标题与 `session/set_title`；`auth-gateway serve --session-memory`、`compat.supportsObfuscationOptOut`。
- **性能与修复**：模型选择器模糊搜索、Bash live view、子代理启动和非交互会话资源占用优化，以及大量会话、浏览器、工具和 compaction 修复。

**本版汉化侧的工作**：

- 完整对齐官方 v19.9.1，4 个冲突人工裁决；源码 parity audit 通过，候选提交 `33673ebadf5`。
- 补齐 21 个运行时缺译键、3 条命令描述漂移，全量动态设置对账修复 13 条陈旧文案；最终探针 `missing-zh=0`，设置对账 `STALE=0 / MISSING=0`。
- README 五张中文界面图全部换为 `v19.9.1-zh` 候选 exe 实拍（1360×856），README / README.zh-CN 的版本标注与拍摄方式同步更新。
- 全量 translation payload 审计已复跑：修复未发送消息、角色循环、子代理停止和已购额度等 TUI 文案的翻译缝，并修正 CLI 额度文案的参数插值；官方差异与上一版翻译缝对账未发现新的未处理项。
- native Release 构建通过（14m04s）；最新候选 exe `omp/19.9.1-zh`，SHA-256 `5cef263fa7776993492b412eebc6af9d185129fe0d8aa0b9a64098c24316e432`，`--smoke-test`、native load 和全局部署均通过。
- 最终门禁 21/21 全绿；定向测试 196 pass / 0 fail。

**Asset 重发（2027-01-01 republish）**：发布后零信任复核（三轮独立验证）发现 32 条 v19.9.1 用户可见英文串未达翻译缝（prompt-cache 悬停卡与 /session 行、btw 侧聊、/copy 选择器、用量面板、large-paste 菜单、/mcp 族、fleet/dock 按钮等）。修复轮落地：16 个源文件加翻译缝，`zh-ui.json` 1537 → 1667 键（`{plural}` / `{suffix}` 占位符 wart 清零 ×5、copySelector 与全局死键复活）。Release asset 以修复轮候选（自本提交干净重建树构建）替换，tag `v19.9.1-zh` 不变——**asset 构建提交与 tag 指向提交（`2170b031ae7`）不同，Release 正文已披露**；新 asset digest 以 Release 页为准。门禁 21/21 全绿；定向测试 592 pass / 3 fail（3 项经 stash 基线对照证实为 Windows 环境性既有）；中文运行时探针 52/52 + 5/5 形态全过。

## [v19.8.14-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.8.14-zh) — 2026-12-27

本版把汉化基线从官方 19.8.2 抬到 **19.8.14**（19.8.3 / 4 / 5 / 6 / 7 / 8 / 9 / 10 / 11 / 12 / 13 / 14 一并带上，仅 Z 变化）。
版本矩阵：10 个用户可见包 `19.8.14-zh`，`omptype` 与 `natives` 保持官方同号 `19.8.14`。

**上游 19.8.3 – 19.8.14 里用户真正能感知的变化**（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md` 的对应段）：

- **破坏性变化**：文本工具调用默认不再执行（19.8.12）——文件、网页或图片都可能诱使模型写出一个调用，首次出现时询问是否针对该模型启用；`steeringTarget` 默认改为 `aside`（19.8.12）；`providers.stencilDeltaTunnel` 更名 `providers.deltaTunnel`，旧值自动迁移（19.8.3）；omp Wrapped 整体移除（19.8.4）；Factory Droid 提供商移除（19.8.3）。
- **默认变更询问**（19.8.13）：更新后若某设置默认值变了、而你显式配过自己的值，omp 提示一次「保留我的 / 试试新默认」并说明变化。
- **`/dose`**（19.8.13）：在 Stencil Cloud 上对 Muse Glimmer 1.5 应用、缩放或混合预设、调单个神经元；`/dose off` 关闭。
- **Sarvam Token Factory**（19.8.8）：`/login sarvam` 或 `SARVAM_API_KEY` 接入。
- **`/live` 空闲自动停**（19.8.5）：10 分钟无语音或 agent 工作即结束通话，`live.idleStopMinutes` 可改。
- **其他**：`task.promptCacheFanout`（19.8.5）同批子代理共享提示缓存；`display.requestStatusDelaySeconds`（19.8.5）延迟显示请求状态行；Spotlight 可按 `find` / 子代理单独开关（19.8.13）；Nix 预编译安装（19.8.14）；Python 子系统随 `python/` 整体移除。

**本版汉化侧的工作**：

- **72 个自动类缺键补齐**：探针 66 个（设置 59 + CLI 帮助 7）+ 斜杠面板 6 个（`dose`、`text-tools` 及 4 个子命令）；删 wrapped 死键 3 对；`zh-ui.json` 补 44 个手工类键——首次询问流程（`ui.textToolCalls.*` 20 键）、默认变更场景（`ui.setupChangedDefault.*` 16 键）、模型中枢角色作用域、剂量错误、实时语音模型选择器、模型选择器后缀、write 会话编辑徽章。zh-ui.json 1388 → 1436 键。
- **陈旧设置文案对账**：设置走动态键 `settings.<id>.*`，worklist 与探针都看不见上游改英文；全量运行时对账发现 25 条陈旧（其中 3 条语义级：文本工具调用默认值反转、`steeringTarget` 新默认、`modelRoleStorage` 含义变化），en/zh 全部按新英文重译，复验 STALE 0 / MISSING 0。
- **11 个冲突人工裁决**：`update-cli.ts`（L-49「-zh 不自我更新成官方英文版」分流）、`model-hub`、`wizard`、`assistant-message` 等，上游新逻辑 + fork 缝包装。
- **README 中文界面图集重拍**：5 张全部换为 `v19.8.14-zh` 候选 exe 实拍（欢迎页 + 外观/模型/交互/工具设置页，ConPTY 110×34 + GDI+ 出图，1360×856），README / README.zh-CN 的版本标注与拍摄方式说明同步更新。
- 门禁 18/18 全绿（bun 1.5.0 复验：`TYPE_CHECK` 通过；bun 1.4.4 下的 9 个 `TS7016` 是检查器差异，非代码问题）；native 构建通过（release profile 18m37s）；exe `omp/19.8.14-zh`（SHA-256 `fa8ef46d…aad65`），`--smoke-test` ok，全局 omp 已部署。

## [v19.8.2-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.8.2-zh) — 2026-12-19

本版把汉化基线从官方 19.5.1 抬到 **19.8.2**（19.6.0 / 19.6.1 / 19.7.0 / 19.7.1 / 19.8.0 / 19.8.1 / 19.8.2 一并带上）。
版本矩阵：10 个用户可见包 `19.8.2-zh`，`omptype` 与 `natives` 保持官方同号 `19.8.2`。

**上游 19.6.0 – 19.8.2 里用户真正能感知的变化**（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md` 的对应段）：

- **破坏性变化**：`read` 的 `rev` 参数移除，按修订读文件改用 `git://show/<rev>:<path>`（19.6.0）；`edit` 拒绝未知 `@@:` 头
  （含旧 `@@:begin`/`@@:end`），字面头用 `\` 转义，`provider.appendOnlyContext` 移除（19.7.0）；`/reload-plugins` 改为
  `/reload keep`（19.7.1）；`/modelpreset switch` 改设 `modelPreset` 而不再改写 `modelRoles`，会话按名记住预设（19.6.1）；
  `out://` 中途回复通道移除（19.6.1）。
- **`/precise` 精确模式**（19.6.0）：Jev 检测到偷工减料时自动继续（至多 3 次纠正），与 `/plan`、`/vibe`、`/goal` 互斥；
  19.6.1 起对疑似异常先测量或诊断再行动。
- **`/effort persistent`**（19.6.0）：GPT-6.3 Astra 等受支持模型上的长时任务持续推理档。
- **omp Wrapped**（19.7.1）：年度回顾卡片流 + 配乐，12 月 1 日–1 月 15 日窗口内启动时提供一次，`/wrapped [year]` 与
  `omp wrapped [year]` 随时打开；19.8.0 起可按 `s` 标星、`g` 导出 GIF。
- **`/reload`**（19.7.0/19.7.1）：`/refresh` 更名 `/reload`（旧名保留为别名），`tree` 子命令连子代理一起重载，`keep`
  子命令不打断提示词缓存；缓存热时中途改动攒到下次刷新。
- **`/live` 语音大升级**（19.7.0/19.8.2）：中途接入近期对话、边工作边说；麦克风/扬声器选择与 `live.inputDevice`/
  `live.outputDevice`/回声消除/降噪/自动增益；19.8.2 起 Stencil Cloud 无需 Codex 登录（计入 omp pass），`live.provider`
  可选 auto/codex/stencil。
- **回应在终端里也更丰富**（19.6.1）：callout、可折叠详情、标签页、列、卡片网格、时间线、统计块、树；文件行引用可点击；
  diff 逐行高亮。
- **用量行**（19.6.0）：回合末答案下显示耗时/token/花费；`display.usage.items` 细到每请求的 Δ、TTFT、速度、缓存。
- **computer use 一套**（19.7.0）：agent 动画光标（`computer.agentCursor`，截图不可见）、窗口级画布标注、限定范围捕获
  与实时帧采样、字段级粘贴、系统音频实时录制、`win.axDelta()` 无障碍增量。
- **`tools.textToolCalls`**（19.8.2）：恢复模型以文本写出的工具调用（DeepSeek、Kimi K2、Qwen-on-Ollama、`tools.format`
  带内调用、内联 edit 恢复），默认开；关闭后此类调用报告失败而不执行。
- **引导目标 `aside`**（19.8.2）：agent 工作时 Enter 以 agent 口吻立即作答（每轮一条侧线对话），只把必须行动的请求
  转向 agent。
- **`/btw` 只读工具**（19.8.2）：对话里没有答案时可用 read/grep/glob 自查，不动主 agent 的文件与状态。
- **音频附件与增量通道**（19.8.0）：omp pass 上给 GPT-6.3 Astra 附 WAV/MP3；omp pass 会话经每会话一条 WebSocket
  只上传变化部分，服务端拒绝时回退 HTTP（`providers.stencilDeltaTunnel`）。
- **MCP 命名空间合并**（19.8.2）：超过 `mcp.namespaceThreshold`（默认 12 个工具）的服务器在 eval 里合并为单条
  `mcp-<server>` 命令。
- **其他**：`glob` 支持 `!` 排除（19.7.0）；`wait.watchdog` 安静看门狗（19.6.1）；子代理共享工作树、按波次构建验证
  （19.6.1）；Chrome for Testing 跟随 Stable 通道（19.8.0）；模型选择器对套餐内含模型显示划线列表价 +「(included)」
  （19.8.1）；Windows 长会话 fork/恢复提速（19.6.1/19.7.1）；Tern 附件点击编辑、提交 chip、Console 最小化等
  （19.7.0/19.7.1）。

**本版汉化侧的工作**：

- **按运行时原文全量对账**：用真实渲染器探针录下 3,403 条英文原文，把「探针问到但没有中文」的 119 个键全部补上
  （6 个设置组 + CLI 帮助 + 斜杠命令）——输入栏定制 `composer.bar` 全套（~35 键）、用量行 `display.usage`（~25 键）、
  图片淘汰步长 `images.evictionStep`、语音通话 `live.*`（~24 键，含六款声音名）、Gemini 流式工具参数、Stencil 增量通道、
  Yolo-Auto 关停通告、立即应用工具变更、执行以文本写出的工具调用、引导目标、持续思考档、Spotlight 排序模型、
  计算机 agent 光标，以及 `omp wrapped` 的 CLI 帮助。同英文条目直接复用既有译文，不新造第二份中文。
- **斜杠命令面板 260 条全部对齐**：补 6 条新命令描述（`/reload`、`/reload tree`、`/reload keep`、`/precise`、
  `/modelpreset clear`、`/effort persistent`），`/wrapped` 与 `/live` 2 条对齐面板注册表字面量（CLI 帮助侧的长文案
  各自保留）；命令与参数 token 在中文值里逐字保留。探针与面板注册表覆盖面有差（探针漏掉 6 个裸键），两道门互为补充。
- **用量面板**：账户卡不可用原因拆分本地化——Google AI Ultra 报「用量暂时不可用」（临时故障档），其余服务商报
  「无用量数据」。
- **CLI 帮助**：2 条省略号措辞同步、2 条新会话提示键修剪；CLI 与斜杠面板共享裸键造成的 57 处碰撞按
  [specific, generic] 双层查找链口径保持不动。
- **设置面板**：489 → 502 项，新增设置的标签与说明全部中文；英文残留 54 项与基线持平（品牌专名档：Yolo-Auto、
  Stencil Cloud、Codex、声音名等按口径保留英文）。
- **README 中文界面图集重拍**：5 张全部换为 `v19.8.2-zh` 候选 exe 实拍（欢迎页 + 外观/模型/交互/工具设置页，
  ConPTY 110×34 + GDI+ 出图），README / README.zh-CN 的版本标注与拍摄方式说明同步更新。
- 门禁 17/17 全绿 + 源码 smoke ok：探针 missing-zh=0、palette 260/260 与上游注册表字面量一致、资源契约 3/3
  （16,014 断言）、占位符零泄漏、命令 token 平价、类型检查 / oxlint / oxfmt / 锁文件 / 版本矩阵全部通过。

## [v19.5.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.5.1-zh) — 2026-12-12

本版把汉化基线从官方 19.4.4 抬到 **19.5.1**（19.4.5 / 19.4.6 / 19.4.7 / 19.4.8 / 19.4.9 / 19.4.10 / 19.4.11 / 19.5.0 / 19.5.1 一并带上）。
版本矩阵：10 个用户可见包 `19.5.1-zh`，`omptype` 与 `natives` 保持官方同号 `19.5.1`。

**上游 19.4.5 – 19.5.1 里用户真正能感知的变化**（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md` 的对应段）：

- **破坏性变化**：bash 工具不再接受 `async`——用 `cmd &` 转后台；`bash.reapBackground` 设置被移除，交互会话结束时
  清理未注册的 shell 子进程（19.4.10）。`@mcp:` mention 改为 `@int:`（Integrations），主题符号 `mention.mcp`
  更名 `mention.integration`（19.5.0）。默认编辑模式改为 `sloppy`：`@@:open path` 起编辑、`@@:find`+`@@:rep`/`@@:repn`、
  `@@:before`/`@@:after` 插入文本（19.5.0）。`encourageEdits` 设置移除（19.4.9）；`disabledExtensions` 由「替换」
  改为「叠加」语义（19.4.11）。
- **空闲压缩默认开启**：提示缓存转冷后，超过 200K token 的会话在下一条提示前自动压缩（Spotlight 优先、不可用时
  shake），冷恢复以 ❄ / `[cold]` 标记；可在 设置 → 上下文 → 空闲压缩 关闭（19.5.0）。
- **新命令**：`omp spot`（Stencil Spotlight 热力着色 + 行排序）、`omp render-system`（打印新会话系统提示）、
  `omp mv --virtual`、`omp session import-claude`、`omp browser-relay chill`、`/perf` 与 `/debug` 的 12 个子命令
  （19.4.5 – 19.5.1）；`omp --from-agy` / `/resume @agy` 导入 Antigravity CLI 会话（19.4.11）。
- **无头 schema 输出**：`omp -p --output-schema <json|path>` 以匹配 schema 的 yield 结束运行（JTD 或 JSON Schema），
  无合法结果时退出码 4（19.5.1）。`/handoff --local` 导出无需模型的续接简报（19.5.0）。
- **Git 仓库检视**：`git://status`、`git://log`、diff 范围（`..`/`...`）；`read` 带 `rev` 查看指定修订的文件（19.5.1）。
- **Warm Python**：bash 里的 `python` 命令毫秒级启动（预热解释器）；`PI_DISABLE_WARM_PYTHON=1` 可退出（19.4.9）。
- **新设置十余项**：`display.stepSummaries`（每个工具调用步骤一行平实摘要）、`task.pendingJobs`、`usage.refreshInterval`、
  `composer.predictionTimeoutMs`、`input.continueShortcuts`、`browser.relayBrowser`、`dev.perfSampling`、`exa.searchMode`
  （默认改为 lite）、`providers.webSearchProviderChoice`、`providers.anthropic.dumpRefusals`、`task.agentMcp`、
  `task.agentCacheRetentionOverrides`、`task.maxIdleAgents`（19.4.5 – 19.5.1）。
- **自动图表新增五种**：日历热力图、混合单位记分卡、树状图、取舍散点图、桑基图（19.4.9）。
- **回应在产出任何输出前按 Esc** 可撤回该轮并还原提示（19.5.1）。

**本版汉化侧的工作**：

- **按运行时原文全量对账**：用真实渲染器探针录下 3304 条英文原文，把「探针问到但没有中文」的 108 个键全部补上
  （6 个设置组 + CLI 帮助，含 `omp spot`/`omp render-system` 等新命令与十余项新设置的标签、说明和选项）；
  同英文条目直接复用既有译文，不新造第二份中文。
- **202 条上游措辞漂移同步**：设置 184 条 + CLI 帮助 18 条，按上游现行原文逐条更新 en/zh 对（如 advisor 选项
  「turns→steps」、思考等级说明改为显式 token 预算、语速上限 0.5–2.5 → 0.8–1.3、TTS 后端 Kokoro → Phonon 等）；
  CLI 与斜杠面板共享裸键造成的 63 条假漂移按 [specific, generic] 双层查找链口径保持不动。
- **auth-gateway 示例平移修正**：上游 v19.5.1 在示例列表 #3 处插入新例子，整表后移一位；字典 3–12 号条目
  平移并补新条目译文——此前屏幕上 #3 会渲染成 #4 的旧中文。
- **斜杠命令面板 254 条全部对齐**：补 18 条新命令描述（`/debug` 12 个子命令、`/perf`、`/compact spotlight|shake|smolscan`），
  5 条上游改词同步重译（`/loop`、`/branch`、`/handoff`、`/compact remote`、`/secrets rm`）；命令与参数
  token（`--until`、`--local` 等）在中文值里逐字保留。
- **设置面板**：10 个新中文化设置全部通过「每一部分含中文」门禁并加入 `--new` 清单；英文残留计数 50 → 52
  （新增两项为 `browser.relayBrowser` 与 `compaction.idleMethodOrder` 的品牌选项——Google Chrome、Smolscan、
  Snapcompact 等按口径保留英文）。`bash.reapBackground` 因上游移除该设置而从清单退出。
- **README 中文界面图集重拍**：5 张全部换为 `v19.5.1-zh` 候选 exe 实拍（欢迎页 + 外观/模型/交互/工具
  设置页，ConPTY 110×34 + GDI+ 出图），README / README.zh-CN 的版本标注与拍摄方式说明同步更新。
- 门禁 17/17 全绿：探针 missing-zh=0、palette 254/254 与上游字面量一致、资源契约 15/15、
  类型检查 / oxlint / oxfmt / 锁文件 / 冒烟测试全部通过。

## [v19.4.4-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.4.4-zh) — 2026-12-06

本版把汉化基线从官方 19.2.1 抬到 **19.4.4**（19.3.0 / 19.4.0 / 19.4.1 / 19.4.2 / 19.4.3 / 19.4.4 一并带上）。
版本矩阵：10 个用户可见包 `19.4.4-zh`，`omptype` 与 `natives` 保持官方同号 `19.4.4`。

**上游 19.3 / 19.4 里用户真正能感知的变化**（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md` 的对应段）：

- **命令改成开关**：`/fast`、`/ultrafast`、`/computer`（19.3.0）与 `/slow`（19.4.2）不带参数即切换，也可写
  `on`/`off`；`/slow status` 已删除，当前状态改看 `/session info`。
- **`/schedule <何时> <提示词>`**：延迟或定时发送一条提示（`2h30m`、`14:05`）（19.4.0）。
- **模型中枢（Alt+M）**在「All models」侧栏顶部显示价格 × 智能对比图（19.4.4）。
- **粘贴的凭据变成锁形 chip**：可按名保存，之后用 `@s:` 补全；图片、视频、粘贴文本、模型标签、技能、mention
  在编辑器与队列里都保留 chip 形态（19.4.2）。
- **中断有了痕迹**：被 Esc 打断的回会在 transcript 中标注（19.4.1）。
- **设置项改名**（旧名不再用）：`display.hideToolActivity` → `display.toolActivity`（`detailed`/`concise`/`hidden`）；
  `providers.fetch` 用 `local` 取代 `native`/`trafilatura`/`lynx`；`images.autoResize: false` → `images.noAutoResize: true`；
  工具命令设置 `tools.xdev*` → `tools.commands*`（19.3.0 / 19.4.2）。新增的设置（如输入区 `input.confirmExit`
  退出确认、`git.childRepoDiscovery` 发现子仓库、`tools.approvalKeys` 审批按键等）都补齐了中文标签与说明。
- **子代理默认不再嵌套**：`task.maxRecursionDepth` 默认 `1`，要嵌套请设为 `2`（19.4.0）。
- **提示词与命令模板改用 Jinja 风格**语法；普通 `{{ 变量 }}` 与 `$1` 参数仍然可用（19.4.0）。
- **不再自动导入其他 agent 的用户配置**：首次启动会提供一次性迁移到 `~/.omp/agent`（19.3.0）。
- **密钥拆分**：Moonshot 用 `MOONSHOT_API_KEY`；`KIMI_API_KEY` 只对应内地 Kimi Code，全球版用
  `KIMI_CODE_GLOBAL_API_KEY`（19.3.0）。
- **`bash` 工具与 eval 的 `sh` 不再接受 `cwd`**：命令一律从会话目录起步，换目录用 `cd <路径> && …`（19.3.0）。

**本版汉化侧的工作**：

- 上游把界面又重写了一轮（`SelectSheet`、`bindingGlyph`/`keyCapsFor` 按键助手、`fileNames` 路径标签、
  `collab-web` 与 stats 仪表盘重构），64 个受影响的文件全部逐个裁决，把汉化接线搬到新结构上；
  已有译文一律复用、不改键名，只有上游确实改写措辞的条目才重译。
- **命令行帮助词典按运行时原文对齐**：用真实渲染器录下的英文原文逐条对账，补上上游新增的 53 条
  命令/参数说明（en 照抄上游、zh 新译），并刷新 73 条被上游改写或因示例顺序位移而错位的条目
  （24 条直接复用同族旧译，49 条重写）。`omp --help`、`omp <命令> --help` 的中文不再有英文尾巴。
- **欢迎页 tips 的中文恢复**：上游 19.4 重写欢迎流程后，tips 的翻译缝被绕过（中文界面会露出英文 tips），
  本轮重新接上，并按英文原文回贴既有的 `zh-tips.json` 译文。
- **收窄 fork 面**：21 个测试文件的 fork 改动（仅为躲开密钥扫描器而拆开的假 token）整份回归上游、逐字节一致，
  扫描器改用「上游自带 fixture」判定，fork 从此不再碰这些文件。
- `omp stats` 仪表盘的中文继续可用：上游把表格列定义提到模块作用域后，本地化的列定义一度变成死代码
  （实际渲染出英文表头），已改回按翻译函数构造；上游新写的硬编码主题名改回既有键（`theme.system`/`light`/`dark`）；
  上游新增的 Copilot「AI credits」指标补了一对键（`common.aiCredits`、`providers.tooltip.aiCredits`）。
- `omp config` 面板：环境变量覆盖/后备两行提示恢复中文；一组分层覆盖提示改为按调用取译文
  （原先在模块加载时就冻结了语言，切了中文也拿不到）。
- **补齐界面残留英文 340 条**：仍以运行时探针录下的调用点原文为准逐条对账，把「探针问到但没有中文」的 340 个键
  全部补上（同英文已有译文的直接复用，其余按上游原文新译），设置面板里仍显英文的条目从 103 条降到 50 条
  （剩下的 `Unicode`/`ASCII`/`Powerline`/`30 fps`/`Top P` 一类是「存值即显示」的值名与专名，按口径保留）。
- **模型中枢（`/models`、Alt+M）的中文恢复**：这一页的中文是在 19.2.1 那次升级里整片失效的——上游把中枢从 tui 包
  搬进 coding-agent 重写后，215 个中文键有 193 个失去调用点（键还在、没人问，屏幕于是退回英文原文）。本轮按旧版
  留存的「键 ↔ 英文原文」配对把翻译缝接回：侧栏、动作标签、底部提示行、种类条与标签页、面板标题等新增 **110 个键的
  调用点**，英文回退逐字保持上游原样，`OMP_LANG=en` 的输出因此不变。仅新增 1 个中文键（`ui.modelHub.presetLabel`）。




## [v19.2.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.2.1-zh) — 2026-11-28

本版把汉化基线从官方 19.0.1 抬到 **19.2.1**（19.1.0 / 19.1.1 / 19.2.0 / 19.2.1 一并带上）。
版本矩阵：10 个用户可见包 `19.2.1-zh`，`omptype` 与 `natives` 保持官方同号 `19.2.1`。

**上游 19.1 / 19.2 里用户真正能感知的变化**（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md` 的对应段）：

- **交互 UI 整体重构**（19.2.0）：界面在 `@oh-my-pi/pi-tui` 上重建、外观布局保持不变；对话框、选择器、
  表单、设置面板里配置过的按键全部恢复。这是本轮汉化工作量的主体（见下）。
- **回退语义变了**：双击 Esc、`/branch`、`/rewind`、一轮的 Edit & Retry 现在**分叉进新会话**，
  原会话保持不动，提示条上的 Undo 可以回去（19.2.0）。
- **浏览器中继改由 Chrome 扩展的原生宿主承载**：`omp browser-relay` 独立服务模式与
  `--port/--token/--no-group` 删除，新增 `install / sync / native-host` 子命令与 `--no-chrome`、
  `--profile`；升级后扩展需重载一次或重启 Chrome（19.1.0）。
- **工具设备改走工具命令**：`xd://` 淡出，低频工具在 bash 里以 `<tool> --help` 形式运行；
  `tools.xdev*` 设置更名 `tools.command*`（19.1.0）。
- **后台活进程可见可管**：bash 起的后台进程在 agent 停下时会被发现并可注册为服务或终止，
  `&` 作业随会话回收（`bash.reapBackground`）；`o2ctl services` 接管/列出/停止服务；
  重定向到文件的作业输出可实时查看（19.1.0 / 19.2.1）。
- **MCP 进 daemon**：服务器跨会话共享、懒启动、闲置关闭，`/mcp list` 显示进程与会话归属
  （`mcp.shared`、`mcp.idleStopMinutes`）；支持 MCP 2026-07-28 协议修订（19.1.0）。
- **`magic` 编辑模式**：用 Markdown 条目描述改动、由快的模型生成补丁并展示 diff（19.1.0）。
- **Vim 编辑全面扩充**：Normal 模式历史与搜索、寄存器粘贴、对话框内 vim 编辑，
  新增 `tui.vimStartMode` / `tui.vimYankToClipboard` / `tui.vimShowCommand`（19.2.0）。
- **预热升级控制**（`prewalk.auto: escalate`、`autoTarget: @initial`）、OpenRouter 模型发现、
  Binary Ninja 反汇编后端、`tree` 状态段、扩展 todo 后端（`todo.backend`）等设置项（19.1.x / 19.2.0）。

**本版汉化面**

- **翻译缝全量迁进新 UI 树**：上游把界面从 `packages/tui` 搬进 `packages/coding-agent`，旧树 1559 处
  `tuiT` 缝随之断线。本轮按「结构跟上游、中文跟 fork」重接：机械嫁接按英文逐字单命中配对
  （键位/静态文案 842 处 + 带参数模板段对齐配对 199 处），12 个上游重写文件人工裁决，
  上游搬家的文案（MCP OAuth 块、登录快捷键、更新提示等）逐处接回新家；fork 独有代码
  （汉化版更新检查 `runLocalizedUpdate`、本地发行版通道等）原样保留。
- **语言切换即时重绘**：翻译查找订阅了语言信号，`/settings` 里切换语言后界面（含对话记录、
  状态行、设置面板）无需重启立刻整体变色。
- **设置面板咽喉点汉化**：显示定义缓存英文、读取时按 `settings.<path>.label|description`
  与 `…options.<value>.label` 现译，选项一律按取值键（不按序号）；标签页名、分组标题、
  页导语、搜索框占位与空态文案同步接回。
- **TSP 设置窗口按键提示回接**：19.2.0 把窗口重写为 TSP painter 后，页脚键帽提示（四态）、
  窗口标题、分组标题、预览标签、编辑器提示与空态被上游用英文字面量重写——这一层文本
  静态探针看不见，本轮实拍才抓出；按 v18 参数口径全部经翻译缝接回（中文页脚现为
  「⏎/␣ 更改 · ⇥ 跳转分组 · ←/→ 切换标签页 · 输入搜索 · ⎋ 关闭」，标题「设置」）。
- **欢迎页提示语回接**：19.2.x 把 tips 模块重写为直印 `tips.txt`，v18 的行序平行键翻译缝
  随之失效（33 条提示语与「提示：」标签变英文）。改为按英文原文行配对翻译，上游重排
  不错位、改写单行只降级该行为英文，并加契约测试守住这条缝。
- **新文案补齐**：`prewalk.auto/autoTarget`、`bash.reapBackground`、`mcp.shared/idleStopMinutes`、
  `task.crossInstance`、`eval.tools.enabled`、`computer.takeover`、`tui.vim*` 等 14 项新设置的
  中英文案；命令面板 4 条描述按上游新语义重译（branch/handoff 语义变化、`⎋` 与 `⇧⇥` 键帽符号）、
  `/compact handoff` 子命令与 `--no-chrome` 旗标补键。
- **清理**：随上游删除的命令与旗标删掉对应死键（旧 browser-relay 服务流程 17 键、
  `--port/--token/--no-group` 帮助行等），en/zh 保持对称、无空串。

### 本版校验

- `bun scripts/i18n/gate.ts` 16/17（唯一红为 gitee 历史 release 覆盖项，与本轮内容无关）；
  资源合同 3/3、占位符零泄漏、命令 token 平价、palette 231 条命令描述 en/zh 与上游字面量逐字一致、
  设置面板 453 项渲染校验、知识基线 87 条教训落点全部存活、类型检查与 lint/format 全绿、
  lockfile 冻结校验通过。
- 运行时探针：驱动真实渲染器记录 3025 键，中文界面可见遗漏 0（scoped coverage PASS）；
  i18n 测试 15+2 pass 0 fail（含新增的欢迎页提示语平移缝测试）。
- **TUI 实拍**：候选 exe 以 ConPTY 110×34 驱动，欢迎页/命令菜单/十个设置页共 10 帧，
  每帧按必含中文串自检后方入册（页脚、分组头、标题、预览标签均在检查串内）；
  README 五张截图由同批帧重渲，尺寸与旧版一致（1360×856）。
- 装机验证见下方发布说明（asset SHA-256 以 GitHub Release 为准）。

## [v19.0.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v19.0.1-zh) — 2026-11-20

本版把汉化基线从官方 18.20.2 抬到 **19.0.1**（18.20.3 … 18.22.2 的补丁段与 19.0.0 / 19.0.1 一并带上）。
版本矩阵：10 个用户可见包 `19.0.1-zh`，`omptype` 与 `natives` 保持官方同号 `19.0.1`。

**上游 v19 里用户真正能感知的变化**（摘要；逐条出处见官方仓库 `packages/coding-agent/CHANGELOG.md` 的 19.0.0 / 19.0.1 两段）：

- **提问（ask）界面重做**：不再是独立覆盖层，改成输入框上方的一整屏可滚动表单；答到一半的内容保留，
  发一条消息就能跳过还没回答的问题。
- **后台进程合并到一个每用户 daemon**：`omp ps` 改为按全局 / 项目 / 会话三级列出单元，去掉 `--global`，
  `--json` 改成 `{daemon, reports}`；daemon 升级时运行中的服务、PTY 与语言服务器可以存活（`OMP_DAEMON_TCP`）。
- **输入框预测默认开启**：每轮答完显示当前模型建议的下一条消息；不想用就在 设置 → 交互 关掉。
- **运行中的子 agent 与后台作业有了实时卡片**：进度、工具调用数、状态、控件、转录，跑完的 agent 也能
  重新打开；`/tan` 的 agent 名与卡片标题由模型自动起。
- **缓存预热策略可配置**（`auto` / `keepalive` / `compact`）：长工具调用期间保活、到期前主动压缩，
  预热事件报告所选方式与花费；`/usage` 与 `omp usage` 新增 Claude 订阅套餐的额度。
- **Windows 一批具体修复**：内置 `dirname` 不再忽略 `\` 分隔符与盘符（VS Code 的 `code` 启动器此前报
  `No such file or directory`）、以 `\` 路径或 `.exe` 命名的命令不再漏掉 bash 输出最小化、PTY 转录不再多出空行。
- **`artifact://N` 换成 `local://N.log` 文件**：可列出、可补全、可直接读；`/session` 现在显示会话的
  `local://` 目录路径，`/copy local` 复制它（旧会话里的 `artifact://` 链接不迁移）。

**本版汉化面**

- **v19 新增的 19 个设置项文案补齐**：反汇编器后端与 IDA/Ghidra、实时语音 provider、缓存预热三档、
  免密 web 搜索 provider、mnemopi 记忆召回与嵌入、跨实例任务、`tui.renderEmbeds` 嵌入渲染、MCP eval
  命名空间与内置 transform，按 5 个设置分类落成**每语言 77 键**（共 154 行，en 逐字抄上游、zh 为译文）；
  上游新建的两个分组标题也接上中文——`Disassembler` 译作「反汇编器」，`Ghidra` 按品牌名保留原文。
  实测口径是 77 键，不是审计阶段预估的 96：数字候选项（`2/4/8/16`、`0/300/900/1800/3600`、`40%…80%`、
  `50K…300K tokens`）上游只给 label，渲染器不会去查它们的 description 键，补了就是没人读的死键；
  `task.agentPrewalkAuto` 在源码里没有 `ui` 块，设置面板从不渲染它。
- **解冲突重接线，原则是「结构跟上游、中文跟 fork」**：ask 对话框、plan review 面板、model picker、
  `omp ps`、进程/作业卡片、自定义编辑器、usage 面板、`omp find`、hook 编辑器与 stats 的三张页（收益、
  总览、时间范围）都按上游 v19 重写后的结构把中文接回原位，17 个上游改动文件里的 38 处冲突逐块裁决；
  面板结构、交互、新增能力一律跟上游，只有可见文案走 fork 的翻译缝。stats 收益页两句与总览页来源列名
  按上游新语义重写了中英文案，时间范围补上 2 天 / 3 天两档。
- **清理**：对齐过程中发现 20 条已无人引用的旧中文键，删掉 17 条（上游已删的 `/mcp` 帮助用法行、
  grep / proc / wait 的计数提示、会话回退结果与分叉前的等待提示等），保留 3 条仍在引用或被复用的（`ui.select`、
  `ui.cancel`、`ui.askDialog.noteTitle`）；align 报的 5 处 stale（`cli.update.checkFailed` ×3、
  `cli.update.failed` ×2）经「官方 18.20.2 调用点 / 本 fork `en-cli.json` / 官方 19.0.1 调用点」三处
  英文逐字对比，判定无需改写；`/seance`（查档不恢复会话）这个命令被上游整体删除。
- **README**：上游 19 起自带一份官方中文 README（`README.zh-CN.md`），本 fork **保留自己的说明文档**、
  未采用覆盖——身份告示、仅 Windows x64 的安装说明、汉化范围表与界面实拍图集是 fork 独有的，两套安装
  口径并存只会让人读错；顶部「当前对齐」已从 v18.16.0 更新到 v19.0.1-zh。

### 本版校验

- 汉化门禁 `OMP_LANG=zh bun scripts/i18n/gate.ts` 17 项全 PASS（exit 0），含类型检查、en/zh 键对称、
  命令令牌、设置渲染契约与冻结 lockfile；`packages/tui`、`packages/stats`、`packages/coding-agent` 的
  `check:types` 全绿，oxlint 无告警、oxfmt `--check` 干净。
- 候选 asset `omp-windows-x64.exe` 271,057,920 字节，SHA-256
  `4381957e9ac3b8665dce6389b8d11097175f509a53d8c04be76479e5697b2246`；`--version` 报 `omp/19.0.1-zh`、
  `OMP_LANG=zh --smoke-test` 通过。**本版尚未 commit / tag / 发布 / 上传 asset。**

### 本版已知遗留

- 中文界面未做真机截图复核：本轮结论来自代码级契约核对与门禁，v19 的设置面板与新交互界面待按
  v18.18.1-zh 那轮的 ConPTY 实拍方式补图（README 图集目前仍是 `v18.16.0-zh` 实拍）。
- `settings.disassembler.backend.options.ghidra.description` 带着上游硬编码的版本号（未安装时首次分析
  自动装 Ghidra 12.2、JDK 25 与 PyGhidra）；上游一 bump，这条中文就得跟着改。
- 上游把若干可见文案硬编码进数据结构与组件内部，本轮保持英文、需改代码才能本地化：stats 总览页的来源
  分类名、模型选择器里的 "Decision models" / "No models available"、以及 native 文案面（`modes/tray.ts`、
  `packages/tui/src/native/ask-card.ts`、`chat/embed-*`——`packages/tui/src/native/*` 至今没有翻译缝）。
- `/seance` 删除后 `commands.seance.description`（en、zh 各一条）已成为无调用点的闲置键，本轮未回收。

## [v18.20.2-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.20.2-zh) — 2026-11-15

本版把汉化基线从官方 18.18.1 抬到 **18.20.2**（上游 18.19.x / 18.20.x 的全部改动一并带上）。
版本矩阵：10 个用户可见包 `18.20.2-zh`，`omptype` 与 `natives` 保持官方同号 `18.20.2`。

- **上游新增的命令行参数补齐中文说明**：`omp find` / `omp launch` 的 `--no-judge`、`--no-spotlight`、
  `--offline`，`omp gc` 的 `--strip`、`--strip-after-days`（共 8 条），加上上游新加的 `--goal` 等参数；
  中文下 `omp launch --help`、`omp stats --help` 整屏是中文，`OMP_LANG=en` 仍是全英文。
- **`/mcp` 帮助重新接回中文**：上游重写了这段帮助（新增 `--scope` / `--transport` / `--token` 用法行、
  删掉 Smithery 两行），16 条帮助逐条重新套回原有 key，中文跟着新的英文用法同步。
- **stats 面板三张页随上游改版重接线**：每日成本、收益时间序列、服务商页的标题与说明继续走中文，
  并跟上新措辞（例如 "Per day, stacked by model"）。
- **进程 / 作业卡片的本地化标签恢复**：daemon 状态、投递回执、取消结果、`pid {pid}`、运行时长前缀和
  "N jobs / N services / N agents" 计数，在合并中被上游新版本覆盖后全部补回。
- **native addon 按 18.20.2 重新编译**，装机二进制不再报 addon 与检出版本不一致的陈旧告警。

### 本版已知遗留

- 上游把若干界面短语改走集中工具（`formatCount` / `actionHint` / `pickerAction` 的标签参数），旧的中文
  key 接不回去，本轮这些位置跟随上游英文：grep / proc / wait 的行数与计数提示、history search 的按键
  提示、会话选择器的 "Delete"、ask 对话框的备注标题等；26 条中文 key 暂时闲置，下一轮在集中工具边界
  重新接线。

## [v18.18.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.18.1-zh) — 2026-11-08

本版把汉化基线从官方 18.16.0 抬到 **18.18.1**（上游 18.18.0 / 18.18.1 的全部改动一并带上），
并补上几处一直没接线的界面文案。

- **斜杠菜单与子命令说明全部中文化**。自动补板与帮助里的 `/命令` 及其子命令现在显示中文，
  共 233 条（89 个命令 + 144 个子命令），其中 39 条是首次有中文。改语言不用重启：这些文案在
  读取时求值，`/settings` 里切成中文立刻生效。
- **设置向导（setup wizard）全场景中文化**。首次启动的欢迎/主题/默认模型/登录/输入框形态/
  字形/更新渠道/收尾 8 个场景与向导骨架（步进条、页脚、退出按钮）共 88 条成对补齐；已装用户
  在更新渠道未配置时看到的「Keep omp up to date」一屏从此也是中文。命令令牌与按键提示位保持原样。
- **MCP 启动连接提示中文化**：连接中、已连接 N 个、失败、仍在连接，以及"已连接但有失败"的
  混合情形都是中文；服务器名与错误原文保持原样，便于对照日志。
- **设置界面「最大并发请求数」子页中文化**：provider 列表、"不限／上限：N"、清除全部上限、
  输入框说明与"上限必须是正数"校验提示。
- **输入框底部提示中文化**：Shift+Tab 切换思考档、查看运行中的 agent（单数与复数两种）。
- **修正 6 条命令的界面措辞串位**。`/stats`、`/agents`、`/ssh`、`/setup`、`/usage`、`/join`
  的菜单文案此前错用了命令行 `--help` 的说法（例如菜单写"查看用量统计"，实际功能是启动本地
  统计面板），现在各自回到界面应有的措辞；命令行帮助文案不受影响。

### 上一轮未发布的本地修复（随本版发布）

- **汉化版永远弹「有新版本可用：18.16.0」**。编译版二进制的启动检查与 `omp update` 都问官方渠道
  （`build.stencil.so` / npm），那里只有裸 `18.16.0`；semver 把 prerelease `-zh` 排在同名 release
  **之下**（`Bun.semver.order("18.16.0", "18.16.0-zh") = +1`），所以 `18.16.0-zh` 恒被判成落后，
  上游每发一个 patch 就再弹一次。按提示跑 `omp update` 更糟：它会拿官方英文二进制覆盖汉化安装。
  - 新增 `packages/coding-agent/src/cli/localized-release.ts`：本地化构建的更新源改为本 fork 的
    GitHub releases（`/releases/latest`，只接受带 `-zh` 的 tag，并按平台挑 release asset）。
  - `main.ts` 的 `checkForNewVersion` 与 `cli/update-cli.ts` 的 `runUpdateCommand` 按
    `isLocalizedVersion` 分流：本地化构建只报告更新的 `-zh` 版本和下载地址，**不自我替换**。
  - 读 GitHub 走两级**并行竞速**（不是串行兜底）：`fetch`（经 `wrapFetchForExtraCa`，跟 model-registry
    等调用点同一约定，认 `NODE_EXTRA_CA_CERTS`）与 `gh api`（系统信任库、带鉴权）同时发，谁先答谁赢。
    串行在这台机器上会把整段 HTTP 预算排在前面——实测排队版 `omp update --check` 要 **10.2s**（HTTP 腿
    耗尽 10s 超时才轮到 gh 的 ~2s），启动检查也吃这个钱。两级都失败才报错，并把两个通道各自的原因打出来；
    `gh` 腿共用同一份超时预算（超时按 exit 124 记失败，不拖启动），并把 `gh` 的 stderr 首行带进报错，
    实测形如：`api.github.com: … ; gh api: exit 1: gh: Not Found (HTTP 404)`。
  - 新增 `packages/coding-agent/test/update-localized-release.test.ts`（12 用例）：更新源必须是
    fork releases、只有真正的 `-zh` 新版本才算可更新、非本地化 tag 直接拒绝、asset 按平台挑选、
    HTTP 通道报错或**永不返回**时 gh 通道都能答（竞速不排队）、缺 gh 时 HTTP 能答、两通道都挂才报错、
    gh 自带原因会出现在报错里。
  - 文案：`cli.update.localizedSource`、`cli.update.localizedDownload`（en/zh 同步补齐）。
  - 知识库：`docs/local/knowledge/LESSONS.md` L-2026-11-04-49（假更新根因）、L-2026-11-04-50（本机
    `api.github.com` 的链 Bun fetch 验不过，`gh`/curl 走系统信任库可用）。
  - 验证：新增用例 12 通过；翻译资源契约 10 通过(12767 断言)；`check:types` 通过；oxlint 0 warning、
    oxfmt 无需改动；`update-cli.test.ts` 84 通过 / 7 失败 —— 与改动前 stash 基线逐条相同（Windows 既有
    环境性失败，非本次引入）。本机 `omp update --check` 从「有新版本可用：18.16.0」变为「✔ 已是最新版本」。
  - 本机已装：`C:\Users\MYCAIGC\.bun\bin\omp.exe` 253,762,560 字节，SHA-256 `650f34ce442a…`
    （`--version` / `--smoke-test` 通过；`omp update --check` 由排队版的 **10.2s** 降到 **1.2–1.6s**，
    结果 `✔ 已是最新版本`）。**这是宿主构建（不设 `CROSS_TARGET`，零网络，产物 `dist/omp.exe`），
    只做本机救济，不是发布 asset**：跨目标编译要先下载 `bun-windows-x64-baseline` 运行时模板，本机
    GitHub 下载通道 ~68 KB/s 下不完（L-2026-11-04-47、L-2026-11-04-52）。发布仍须按 Step 5 先 commit、
    在模板缓存热的时候跨目标构建重建对拍，别拿这个指纹当 asset。
    被替换的旧镜像备份在 `.tools/omp-18.16.0-zh-pre-update-fix.exe`（253,713,408 字节，即已发布
    v18.16.0-zh asset）；`.bun\bin\omp-18.16.0-zh-old.exe` / `omp-18.16.0-zh-mid.exe` 是在跑进程的映像，
    重启 omp 后可删。本地构建命令固化在 `.tools/build-zh-local.ps1`（PATH 里 `bun` 是 1.3.14，
    构建必须钉 `.tools/bun-1.4.4`，否则在 `gen:export-viewer` 就挂）。

- **命令令牌被译文吃掉**（红线：汉化只能解释命令，不能改写命令）。普查含命令/参数令牌的资源条目，
  9 条中文值把令牌当普通词处理了：`--model` 被写成「model」、`--plan-yolo-into` 掉了 `--`、
  6 条设置项描述把「即 `/models` 里的 TINY 角色」整段压成「在线小模型」，用户看完中文反而不知道去哪换角色。
  现已全部补回原令牌，中文只做追加解释。防呆：门禁新增 `I18N_COMMAND_TOKENS` 检查，比对 en/zh 同名键与
  调用点英文回退串，要求每个 `--flag` 与命令表内的 `/command` 在中文里原样出现；命令表由资源键自身推导
  （53 个命令），所以 `and/or` 这类散文不会被误判成命令。

- **门面纠偏（README）**：仓库首页渲染的是上游英文 README，看上去像"这就是 omp，mac/linux 都能装"。
  现在 `README.md` 与 `README.zh-CN.md` 顶部都加了 fork 身份告示：本项目是什么、汉化范围、**Releases 只有
  `omp-windows-x64.exe` 一个产物（无 Linux/macOS 中文版）**、`omp.sh/install` / Homebrew / npm 装的是上游
  英文 omp、当前对齐 v18.16.0。中文界面实拍图集补进 `README.zh-CN.md`（此前只有英文 README 有），并在上游
  正文前加分界说明；图集改为 **`v18.16.0-zh` 实拍**（5 张：欢迎页 + 外观/模型/交互/工具设置页），
  并注明拍摄方式：用 ConPTY 驱动真实 omp 进程、抓 110×34 终端字节流后逐单元格重建，不是设计稿或贴图。

- **命名（已执行，2026-11-05）**：GitHub 项目从 `omp-zh-i18n` 改名为 **`oh-my-pi-zh`**，让路人一眼看出这是
  `can1357/oh-my-pi` 的中文界面版（旧 slug 里 `i18n` 是工程黑话、`omp` 没人认识）。一次改到位的地方：
  编译进二进制的更新源常量 `packages/coding-agent/src/cli/localized-release.ts`、发布清单的
  `github.repo`/`remotes.origin`、发布与推送脚本、本日志里全部 release 链接、本地 `origin` 远端，
  并新增门禁检查把「远端 URL 的 slug」与发布清单钉死（漏改一边就 FAIL，正是半迁移会出的事故：
  二进制已经问新仓库，代码却还往旧仓库推）。**已装上的汉化版不会被切断**，实测两条：改名前那个装机映像
  跑 `omp update --check` 仍答「已是最新版本」（GitHub 旧 slug 有 301），旧下载链接也照样 301 到新地址。
  **gitee 镜像同一天也改完了**：gitee 的仓库对象里 `name` 是**显示名**、URL slug 在 `path` 字段（`full_name` = 所有者/`path`），
  所以拿 `name=` 去调它的 v5 API 不会改变访问路径（实测 PATCH 返回 200 但 `full_name` 不变）；改 URL 要走网页端
  「仓库设置 → 路径」（表单字段 `project[path]`）。改完实测 gitee 的旧链接同样不失效——网页 302 到新地址、
  旧 API 路径返回新仓库、旧 git URL 仍可 fetch。

- **`v18.16.0-zh` 的下载包已重发（2026-11-05）**：GitHub 上这个 release 的 exe 换成了含上一条更新链修复的版本
  ——`omp-windows-x64.exe` 253,800,960 字节，SHA-256 `771bf062e202535df9d2a1ac2039b133e1672a3a49e175794ac5d877c84c9cdf`；
  旧的 253,713,408 字节（`73258f07…`）已下线。**溯源**：新 asset 构建自 commit `beefc9b678`，而 tag
  `v18.16.0-zh` 仍指向发布当时的提交 `54b21ecf`，两者差异就是这条更新链修复与文档/图集；同 tag 换包会让
  "tag ↔ 二进制"不再是同一棵树，所以这句话同时写进 Release 正文。**tag 与版本号不变**，因此**已经下载过的
  副本不会收到更新提示**，需要修复的请重新下载替换；将来要给已装用户发一次真实通知，走 `v18.16.0-zh.1`
  （版本号带补丁戳才会被判定为更新）。

- **上轮挂账清单，本轮已全部实施**（见本节开头各条）：斜杠补全菜单说明、输入框提示行、MCP 启动
  通知的汉化在本版落地；清单与建议 key 组记录在本 fork 的内部发布手册（`docs/local/`，不随公开
  仓库发布）；汉化时命令令牌保持英文（门禁会拦）。

- **发布与回验（2026-11-08）**：GitHub Release `v18.18.1-zh` 已发布，asset `omp-windows-x64.exe`
  261,511,680 字节，SHA-256 `4d2fc78bbbed74979b145a9ccd8c33e59d6cd932c2131a60571d89dbc1b29a75`
  （GitHub 服务端 digest 与本地候选逐字节一致）；tag `v18.18.1-zh` 指向 `5950a7ab`。
  **发布当日 asset 重发过一次**：首发包（261,477,888 字节，`7cba704d…`，构建自 `5950a7ab2a`）
  缺上面那条设置向导汉化，已用含向导汉化的构建（`a652c9fe54`）同 tag 覆盖；**tag 与版本号不变**，
  已下载的副本不会收到更新提示，需要向导中文的请重新下载。gitee 镜像同步发布本版 Release
  （附 7z 包 `omp-windows-x64-v18.18.1-zh-20261108.7z`，约 98.5 MiB，解压即 exe），并把
  v18.2.6-zh … v18.16.0-zh 的 8 条历史 Release 一并补建（说明 + GitHub 下载链接）。本机全局
  omp 已部署 `omp/18.18.1-zh`（SHA 与 asset 一致，冒烟通过）。门禁 17/17 全绿。

## [v18.16.0-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.16.0-zh) — 2026-11-04

对齐官方 **v18.16.0**(commit `650f3a10`)。上一中文版为
[v18.12.6-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.12.6-zh)。

官方 18.13 → 18.16 的主线：`/resume` 直接列出带标题的会话；后台任务新增一行用途说明并把
模型给的目的带到 `/jobs`/`proc://`/`wait`；`out://` 让 agent 在不结束任务的情况下给出阶段性
回复；resume 选择器支持 Alt+K 置顶；bash 结果被输出最小化器改写后卡片显示用了哪个过滤器和
前后字节数；`/review` 可以从一个 checkout 目录直接评审 GitHub PR；浏览器工具(relay 与自建
Chrome)修掉一批 tab/下载/富文本填字问题；启动时延通过延迟非必需加载明显下降。

### 汉化

- **上游改口的 6 处按新语义重译**：批注编辑器的取消/放弃合并为同一个动作
  (`annotation.hintCancel`/`hintDiscard` → "关闭并保留批注"，原先的"取消/放弃"与新语义相反)；
  工具组边框标签 `ui.cancelled`/`ui.exitCode` 去掉自带括号(边框会再包一层，出现 `[已取消]`
  式的重复括号)；`askDialog.noteTitle` 补上"或刚选中的答案"；`planReview.editExternal` 改成
  `{editor}` 参数以显示真实编辑器名；`usageDashboard.resetsFull` 同步上游去掉"（还有 …）"尾巴，
  并撤掉该调用点为中文版多传的参数。
- **上游重构掉的接线重新接回 4 处**：登录对话框、OAuth 终端输出、MCP 授权卡片(原生行 +
  文本行)的 "Local shortcut (this machine only):" 重新走 `ui.setupSignIn.localShortcut`。
- **`/launch` 新增 4 个参数说明按现有风格补译**(`wait-async`、`no-context-files`、
  `warn-cost`、`max-cost`)，并同步 en 侧，保持 en/zh 键对称。
- **清掉 9 个上游已删除、无调用点的死键**(setup 登录场景 2 个、usage 仪表 3 个、会话选择器
  footer 1 个、`cli.ui.error`/`cli.ui.warning`/`cli.extension.finishPrompt`)。
- **本轮保持英文的 2 条上游新串**：`/review` 丢弃全部批注的确认文案，以及 resume 列表里模型
  来源的一行说明；它们出现在新覆盖层里，下轮按整屏效果统一定措辞。

### 质量校验

| 项目 | 结果 |
|---|---|
| 本地化门禁 | 16 项全部 PASS(资源契约 / 运行时探针 / scoped 覆盖 / 占位符 / 设置面板渲染 / 知识库 / oxlint+oxfmt / 类型 / frozen lockfile / 版本矩阵 / 密钥 / 内容范围 / 二进制版本 / 二进制冒烟 / 二进制密钥 / 源码冒烟) |
| 合并一致性 | parity-audit(v18.12.6 → v18.16.0)：漏并上游更新 0、未删上游删除 0、未执行 fork 移除 0、冲突标记 0 |
| 类型检查 | 全部包通过 |
| 翻译资源契约测试 | 10 通过 / 0 失败 |
| 界面回归 | 热键表 5/5、MCP 授权链接 6/6、用量面板与应用原生描述等 65/65 |
| 真机启动 | 候选 exe 以 OMP_LANG=zh 实际启动：横幅、提示条、更新横幅、设置面板 11 组与设置项均为中文 |
| 独立审核 | 零信任子代理审核 PASS_WITH_NOTES，无阻断项；其提出的口径矛盾与孤儿生成物已在本版内修正 |
| seam 清单 | 调用点 1686，不同英文串 1242，无中文 0 |
| 运行环境 | 冒烟与门禁子进程需 bun ≥1.4.4(上游本周期抬高了最低版本)，已装到 `.tools/bun-1.4.4` |
| 安装包 | `omp-windows-x64.exe` 253,713,408 字节，SHA-256 `73258f07984b4a989f33c64adb4e38d018a8af999d43a32bf95bd69c282dcfae` |

## [v18.12.6-zh] — 2026-10-24

对齐官方 **v18.12.6**(commit `45c35e40`)。
上一中文版为 [v18.12.5-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.12.5-zh)。

官方 v18.12.6 的主线是 **MCP OAuth 重授权重构**(`/mcp reauth` 支持 ACP/RPC/print 模式,
流程抽成共享引擎,并修复第二次 OAuth 登录后 Esc 失效)、**扩展延迟加载**(只注册工具/命令的
扩展不再阻塞启动)、ACP steering 扩展、Codex 持久提示缓存轴与若干修复。
界面侧的变化是 **MCP OAuth 向导整文件重写**与**模型中心 footer 重构**(拆成原生提示条的
"碎片 + 整行"两种形状)。

### 汉化

- **MCP OAuth** 按上游新结构重新接线:8 条既有文案复用原键;5 分钟超时提示随流程迁入
  `mcp/oauth-reauth.ts`
- **模型中心 footer** 适配"碎片 + 整行"双形状,按既有 `*Plain` 约定拆分
  `footerCloseFull` / `footerClosePlain` / `footerKindPlain` / `footerThinkingLevelPlain` /
  `footerNewChainPlain` / `footerAssignRolesPlain`;回退/分配/受保护三行按新的
  models-then-providers 浏览顺序更正
- 其余重译清单条目为上游大小写归一(Back/back、Apply/apply 等),中文不受影响

### 质量校验

| 项目 | 结果 |
|---|---|
| 本地化门禁 | 13 项全部 PASS(资源契约 / 运行时键 / scoped 覆盖 / 占位符 / 设置面板渲染 / 知识库 / oxlint+oxfmt / 类型 / frozen lockfile / 版本矩阵 / 密钥 / 内容范围) |
| 类型检查 | 全部包通过 |
| 翻译资源契约测试 | 10 通过 / 0 失败 |
| 占位符泄漏 | 0 |
| 需要重译的条目 | 0(清单已刷新为 v18.12.6 基线) |

本轮整条对齐流程由 `bun run i18n:align` 一次完成,人工只处理了 1 个上游整文件重写的文件
(MCP OAuth 向导)与 footer 双形状的键拆分。

## [v18.12.5-zh] — 2026-10-21

对齐官方 **v18.12.5**(commit `d5cd750e`)。
上一中文版为 [v18.12.3-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.12.3-zh)。

官方在 v18.12.3 之后发布了两个 patch(v18.12.4 / v18.12.5),内容以模型请求层与账号策略为主;
界面侧的变化是**等待卡片重写**(新增紧凑视图),本轮据此重新接线了汉化。

### 汉化

- **等待卡片**按上游新结构重新接线(紧凑视图与常规视图两处退出码、标签)
- **3 条新增界面文案**:`ui.wait.summaryDetail`、`cli.browserRelay.clearErrors`、
  `cli.extension.hostOnlyTurns`

### 质量校验

| 项目 | 结果 |
|---|---|
| 本地化门禁 | 12 项全部 PASS(资源契约 / 运行时键 / scoped 覆盖 / 占位符 / 设置面板渲染 / 类型 / 格式 / frozen lockfile / 版本矩阵 / 密钥 / 内容范围) |
| 类型检查 | 16 个包全部通过 |
| 翻译资源契约测试 | 10 通过 / 0 失败 |
| 需要重译的条目 | 3 条(其余 42 处为上游大小写变化,中文不受影响) |

本轮的整条对齐流程(官方树导入 → overlay 重贴 → 冲突分类裁决 → 版本矩阵 → lockfile →
行尾归一 → 翻译清单)已由 `bun run i18n:align` 一次完成,人工只处理了 1 个上游整文件重写
的文件(等待卡片)与 3 条新文案。

## [v18.12.3-zh] — 2026-10-21

对齐官方 **v18.12.3**(commit `53a0377db`)。
上一中文版为 [v18.11.0-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.11.0-zh)。

本次官方跨了 7 个次版本(v18.11.1 → v18.12.3):新增"询问并记住"审批模式、
后台任务实时组件、子代理在任务卡上显示当前步骤、模型选择器与用量仪表盘调整,
以及一批协议与稳定性修复。

### 汉化

- **7 个新设置项**:`advisor.continueSeverity`、`prewalk.auto`、`prewalk.autoTarget`、
  `async.widgets`、`computer.backgroundFallback`、`lsp.requestTimeout`、`tui.completeScrollback`
- **`auth-gateway` 的新参数** `--clients`(作用域客户端令牌)
- **"询问并记住"审批模式** 的选项与说明
- **模型选择器**:标题与搜索提示接入汉化(此前的译键一直存在但未接线)
- **等待卡片**按上游重写后的新结构(作业磁贴 / 任务组件)重新接线,保留原有汉化
- 官方重写后的其它界面文案同步对齐

### 质量校验

| 项目 | 结果 |
|---|---|
| 官方源码树 | 直接取自上游仓库自身的 git 对象,树哈希与官方一致 |
| 本地化门禁 | 15 项全部 PASS(资源契约 / 运行时键 / scoped 覆盖 / 占位符 / 设置面板渲染 / 类型 / 格式 / 密钥 / 内容范围 / 二进制三项) |
| 类型检查 | 16 个包全部通过 |
| 翻译资源契约测试 | 10 通过 / 0 失败(12741 断言) |
| 设置面板中文渲染 | 387 项中本轮新增/变更的 8 项全中文 |
| 本地实测 | 版本 / 冒烟 / 读写 / 检索 / 新设置项 / RPC 初始化 / 真实模型任务 均通过 |
| 密钥扫描(源码 + 二进制) | 干净 |
| 发布后回验 | 从 Release 重新下载 asset,SHA-256 / 版本 / 冒烟与候选一致 |

### 已知限制

- 部分上游新文案位于 coding-agent 侧(如审批对话框的 "Deny" / "Always Approve" /
  "Ask and remember" 按钮、会话咨询的模型选择项、后台任务组件的角色名),
  这些位置本就不在汉化缝内,与此前版本行为一致,渲染英文。
- 少量设置项标签(主题名、提供商标识、协议名、模型名)按惯例保留英文。

### 产物

| 文件 | 说明 |
|---|---|
| `omp-windows-x64.exe` | Windows x64 独立可执行文件 |

```
SHA-256: 942a4a96d4b6bb2896145e6bd2843f7ad2790b5c12eb34b71f968f5d4c80fc6b
大小:    413809664 字节
```

[下载页面](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.12.3-zh)

## [v18.11.0-zh] — 2026-10-16

对齐官方 **v18.11.0**(commit `c2cb79e4`)。
上一中文版为 [v18.4.10-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.4.10-zh)。

本次官方跨了 7 个次版本(v18.5.0 → v18.11.0):MCP 向导重构、usage 仪表盘、
欢迎页提示、autoresearch、4 个新 CLI 命令、大批新设置项与协议修复陆续落地,
界面文案相应变动较多。

### 汉化

- 本轮相对 v18.4.10-zh 新增/更新 **380 个键**:CLI 帮助 223(含 4 个新命令
  `anonymize` / `auth` / `predict` / `session`)、设置面板 148、TUI 9;
  另修复 zh-ui.json 中 `keybindings.app.stt.toggle` 的误加重复键。
- **修正 CLI 帮助的翻译优先级缺陷**:渲染器原先让通用键反向遮蔽命令专属键
  (81 个通用键遮蔽 100 个专属键,如 `omp agents --force` 显示 install 的文案),
  现改为专属键优先,14 组真实用例全部验证通过。
- **修正 autoresearch seam**:运行编号原被预插值进英文兜底串导致中文值失效,
  改为参数传递。
- 翻译方法升级为运行时录制式 probe(2688 个真实渲染键)+ 静态对账,
  CLI 帮助与设置面板全部走真实渲染路径核对。

### 质量校验

| 项目 | 结果 |
|---|---|
| 官方源码树校验 | 9064 个文件 blob SHA 与官方清单逐条一致 |
| 发布冻结门 | 22 项全部 PASS(binary SHA-256 与候选一致) |
| 翻译资源契约测试 | 3 通过 / 0 失败(12600 断言) |
| 运行时键缺口 | 0(41 个为有意保留的通用兜底键,其专属键覆盖 100%) |
| 不变性审计(恒等 translator vs 中文) | 1237 行,结构零差异 |
| 密钥扫描(源码 + 二进制) | 干净 |
| CLI 冒烟测试 | 通过(源码与二进制各一次) |
| Windows 二进制 | `--version` / `--smoke-test` 通过 |

### 已知限制

- 上游 v18.11.0 新带的部分 TUI 文案(如 approval dialog 的 "Summarize" /
  "Approve this call")尚未接入翻译缝,渲染英文;不影响已汉化面。
- 少量设置项标签(主题名、提供商标识、协议名)按惯例保留英文。

### 发布后修订(2026-10-20,已并入 master)

发布后对基线做了一次完整审计,发现并修复了 5 处缺陷。已发布的
`v18.11.0-zh` 标签内容不变,以下修复在 master 上,随下一版发布。

- **修复占位符泄漏**:三个中文键在不带参数的调用点会把 `{name}` 原样渲染到界面
  (模型中心页脚、插件设置标签)。根因是同一个键承担两种英文形态,
  现拆分为独立键;插件设置项改为传参,英文输出逐字不变。
- **补齐批注面板页脚汉化**:终端页脚里 11 个已翻译但从未接线的文案已接线;
  原生渲染路径此前整条未汉化,一并补齐 7 个词。28 个页脚词中 27 个为中文,
  仅 "diff" 按惯例保留英文。
- **修复质量门**:此前 `oxfmt` 有 11 处不达标(全部由本 fork 引入,上游原版均通过),
  导致 `bun run check:ts` 在类型检查之前就中断;现已全仓合规,
  16 个包的类型检查全部通过(`stats` 与 `catalog` 原有的 9 个类型错误一并消除)。
- **移除误入库的本机产物**:`.v2c/`、`.zcode/`、`.zcodeignore` 不再随版本发布。
- 新增回归测试:断言中文翻译永远不会渲染出字面量占位符。

### 产物

| 文件 | 说明 |
|---|---|
| `omp-windows-x64.exe` | Windows x64 独立可执行文件 |

```
SHA-256: D0688E3EF59C79F0BAEC929769DED22B41ACC4AD938FEF6B009FAECE8692F46E
大小:    431777280 字节
```

[下载页面](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.11.0-zh)

## [v18.4.10-zh] — 2026-10-03

对齐官方 **v18.4.10**(2026-10-02 发布,commit `cb0d5295`)。
上一中文版为 [v18.3.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.3.1-zh)。

本次官方跨了 8 个补丁版本(18.3.2 → 18.4.10,共 1638 个提交),上游对 TUI 与
`omp stats` 仪表盘做了较大重构,界面文案变动较多,因此本次汉化随上游同步重做了一轮。

### 汉化

- **词表从 3997 条扩充到 4722 条**,补齐了 v18.4.x 新增与改写的界面文案。
- 补齐了 v18.3.1 遗留未汉化的 5 个 TUI 渲染器:`wait`、`proc-render`、
  `cfg-render`、`find`、代码审查批注浮层(annotation overlay)。
- **修正了一个既有缺陷**:欢迎页提示文件有 29 行而对应的键表只有 27 条,导致第 13 条
  起的提示渲染出错位的中文。两处现已对齐为 29 条。
- `omp stats` 仪表盘随上游重构完成全量重做,包括新增的「烦躁情绪」页面、
  「调用链」页面的各视图,以及侧边导航与时间范围说明。
- 模型中心新增的预设保存、角色管理、OAuth 登录等界面,以及顾问配置、Agent Hub、
  快捷键帮助页、Git 侧边栏、进程查看器、日志查看器等界面完成汉化。

### 界面文案

- 若干键位提示在中文里采用 `回车` / `Esc` 等通行写法;若你自定义了键位映射,
  这类提示不会随之变化。

### 质量校验

| 项目 | 结果 |
|---|---|
| 官方源码树校验 | 8505 个文件 blob SHA 与官方清单逐条一致 |
| 类型检查 | 17 个包全部通过 |
| 代码规范 / 格式 | 0 warning / 0 error |
| 翻译资源契约测试 | 9 通过 / 0 失败(11306 断言) |
| 界面文案接线完整性 | 1361 处调用全部可解析,0 悬空 |
| 英文回退保真 | 1361 条与官方原文逐一比对,0 漂移 |
| CLI 冒烟测试 | 通过 |
| Windows 二进制 | `--version` / `--smoke-test` 通过 |

### 已知限制

- **测试套件存在既有环境性失败**:在 Windows 上,`packages/coding-agent` 全量 16199 个
  用例中有 296 个失败,`packages/tui` 有 11 个失败。这些全部位于与官方 v18.4.10
  逐字节相同的文件中,成因为 Windows 路径分隔符、缺少 POSIX shell、文件锁与权限、
  符号链接权限、需要真实浏览器与外网网络等,与汉化无关。
- 少量设置项标签(主题名、提供商标识、协议名)按惯例保留英文。

### 产物

| 文件 | 说明 |
|---|---|
| `omp-windows-x64.exe` | Windows x64 独立可执行文件 |

```
SHA-256: a246752734afe86d49ac83071a23240008d665c090642e7a6651bb7131577364
大小:    371436544 字节
```

[下载页面](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.4.10-zh)

## 历史版本

- [v18.4.10-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.4.10-zh) — 2026-10-03
- [v18.3.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.3.1-zh) — 2026-09-27
- [v18.2.6-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v18.2.6-zh) — 2026-09-19
- [v17.2.1-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v17.2.1-zh)
- [v17.2.0-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v17.2.0-zh)
- [v17.1.8-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v17.1.8-zh)
- [v17.1.0-zh](https://github.com/feigo313/oh-my-pi-zh/releases/tag/v17.1.0-zh)
