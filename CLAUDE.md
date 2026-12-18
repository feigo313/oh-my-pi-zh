# Oh My Pi (i18n fork) — Project Agent Entry

> Orca / Claude Code / 多 harness 打开本仓库时优先读本文件。  
> 上游开发规范见 `AGENTS.md`（勿随意改写上游规则）。  
> **当前状态（滚动 SoT）**：`docs/local/STATUS.md`

## 身份

| 项 | 值 |
|---|---|
| 路径 | `G:\oh-my-pi-i18n` |
| 性质 | Oh My Pi 中文汉化工作区 / 公开项目 **oh-my-pi-zh** |
| 主包 | `packages/coding-agent`（CLI 名 `omp`） |
| 基线版本 | **19.5.1-zh**（官方 `v19.5.1`） |
| GitHub | https://github.com/feigo313/oh-my-pi-zh · `master` |
| 更新节奏 | **跟官方 release**：X/Y 变化即对齐并发布 `vX.Y.Z-zh`；patch 由 `i18n:triage` 裁决 |

## 术语

- 用户说 **agent** / coding agent 行为 → 指 **`packages/coding-agent` 实现**，不是当前会话里的你。
- 用户说 **i18n / 中文翻译 / zh-settings** → 指 `packages/coding-agent/src/i18n/`。

## 当前状态（2026-12-13）

- 最新发布：`v19.5.1-zh`（2026-12-12）；GitHub / gitee 双端 Release 与 tag 齐，本机全局 `omp` 已部署同版。
- 下一轮：官方 `v19.6.0` 已于 2026-12-13 发布，等待 `i18n:status` / `i18n:align` 开轮。
- 续作先读：`docs/local/STATUS.md`（滚动状态）、`docs/local/knowledge/PLAYBOOK.md`（操作手册）、
  `docs/local/RELEASE-POSTCHECK-v19.5.1-zh.md`（上一轮回验）。
- 历史任务书在 `docs/local/ACTIVE-TASK-*.md` / `*-summary.md`（存档，非执行 SoT）。

### 硬约束（摘要）

| 做 | 不做 |
|---|---|
| 优先改 `lang/zh-*.json`（+ 明确要求的 en/接线） | 无脑跑 extract/generate/translate/gen-i18n-keys |
| 空串清零、en/zh key 对称 | 默认写 `~/.omp/lang` |
| 品牌/模型 id 可英文 | 把 `lan` 改名为 `lang` |
| 破坏性/外发/凭据需用户意图 | 无用户意图 commit/push |

## i18n 路径

| 角色 | 路径 |
|---|---|
| **主翻译目录** | `packages/coding-agent/src/i18n/lang/` |
| 运行时用户覆盖 | `~/.omp/lang`（默认任务不写） |
| 加载逻辑 | `packages/coding-agent/src/i18n/index.ts` |
| UI 注入 | `packages/coding-agent/src/i18n/interceptor.ts` |

## 常用命令

```bash
cd packages/coding-agent
bun run check:types
bun run check
bun -e "JSON.parse(await Bun.file('src/i18n/lang/zh-settings-tools.json').text()); console.log('ok')"
```

## 协作约定

- 回复默认 **中文**；术语保留 English（i18n、key、TUI、MCP 等）。
- 先读文件再下结论。
- **不要** GitHub 评论/开 issue，除非用户明确要求。

## 上游规范入口

完整编码规范、Bun 约定 → **`AGENTS.md`**。纯改 `lang/*.json` 时以本文件 + STATUS 为主即可。
