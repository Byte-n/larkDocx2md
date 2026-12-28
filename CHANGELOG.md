# Changelog

## 0.8.6

### Features

- **同步块支持**：新增同步块源块（`block_type=49`）与引用块（`block_type=50`）专用解析；源块按子块内容透明输出，引用块自动拉取源文档对应块及其子孙块并转为 Markdown，支持同步块内图片/画板/表格后处理，解析失败时降级为占位文本
- **标题过滤日志降噪**：`--filter-title` / `--filter-title-block-id` 过滤后自动裁剪 `page.children`，消除大量无关的 `Missing child block` 警告

## 0.8.5

### Features

- **`--version` 参数**：CLI 新增 `-V, --version` 入口，构建时通过 tsdown 插件注入 package.json 版本号，运行时打印当前 CLI 版本

## 0.8.3

### Fixed

- **画板圆柱体 SVG 重复属性**：`cylinder` / `flow_chart_cylinder` / `data_base` 形状侧壁矩形不再输出重复的 stroke 属性，消除浏览器 "Attribute stroke redefined" 告警与侧壁意外描边

## 0.8.2

### Fixed

- **表格单元格多块内容保留**：单元格展平不再丢弃 bullet/ordered/todo/quote/callout/code/image 等块类型，块间以 `<br>` 分隔，复杂单元格内容完整导出
- **内嵌电子表格读取**：docx 内嵌电子表格（无 sheetId 后缀）读取所有非隐藏工作表，不再输出空表
- **单元格内画板导出**：画板保留 whiteboard 行内节点，由 transformer 生成 SVG 后回填，消除图片死链
- **列表子块缩进修正**：子块缩进由 tab 改为 2 空格，避免嵌套代码块围栏失效

## 0.8.1

### Fixed

- **嵌套子块保留与未支持块回退**：飞书大纲/折叠场景下，任意叶子块（todo/heading/quote/equation/code/image 等）都可能携带 children，原实现只让容器型 parser 消费 children，导致这些子块被静默丢弃、导出文档章节内容缺失。本次让叶子块未自行消费的 children 统一挂到 `node.blocks`，序列化时在节点自身内容之后渲染；容器型 parser 标记 `consumesChildren` 避免重复挂载。未支持块类型不再整块丢弃，而是回退为 paragraph（尽量提取文本）并保留其嵌套子树，既无文本也无子块时才丢弃

## 0.8.0

### Removed

- **`init` 命令**：移除 `larkDocx2md init` 凭证初始化入口；`download` / `get-titles` 不再读取已存储凭证（macOS Keychain 或 `~/.lark-docx2md/auth.json`），仅支持命令行参数与环境变量

## 0.7.0

### Features

- **`init` 命令**：新增交互式初始化命令，引导用户完成飞书应用 App ID 与 App Secret 的配置
- **macOS Keychain 凭证存储**：macOS 平台将飞书应用凭证安全存储至系统钥匙串，免去重复输入或环境变量配置
- **跨平台凭证回退**：非 macOS 系统凭证以明文存储至 `~/.lark-docx2md/auth.json`；macOS 读取时若 Keychain 无记录则自动回退至明文，兼顾安全与兼容

## 0.6.0

### Features

- **`--url` 参数**：`download` / `dl` 与 `get-titles` 支持显式传入 `--url <url>`，原位置参数仍兼容但会提示废弃，便于脚本和 Agent 统一命令形态
- **Markdown 输出行数限制**：新增 `--max-output-lines` 与 `LARK_DOCX2MD_MAX_OUTPUT_LINES`，未指定标题过滤时可限制输出规模；超限会提示先用 `get-titles` 获取标题，再补充标题过滤参数重试
- **`get-titles` text 格式说明**：text 输出文件开头增加 YAML front matter，说明标题行格式与使用 `blockId` 继续过滤的命令

### Fixed

- **`get-titles` 非文档链接提示**：对 sheets 链接提前给出明确错误，避免继续进入不适用的标题读取流程
- **飞书 URL 错误提示**：优化不支持链接的报错信息，明确支持的 wiki / docx / docs / sheets 链接类型

### Changed

- **`get-titles` 输出格式简化**：保留 `text` 与 `yaml` 两种输出格式，默认改为 `text`，减少 AI/脚本选择目标标题时的噪音
- **Agent local 输出提示增强**：`--agent local` 输出文件路径时附带 Markdown 行数，便于判断是否需要进一步按标题过滤
- **CLI 与公共库模块拆分**：将命令注册、参数解析、业务处理与 converter、client、logger、types、URL 解析、标题过滤等公共模块拆分整理，便于后续维护与测试
- **Skill 文档迁移**：将 skill 使用说明迁移至 `skills/lark-docx2md/README.md`，并同步 `--agent local` 工作流

## 0.6.0-beta.1

### Changed

- **CLI 模块拆分**：将命令注册、参数解析与业务处理拆分到 `src/cli` 模块，CLI 入口仅负责启动，便于后续维护与测试
- **公共库目录调整**：将 converter、client、logger、types、URL 解析与标题过滤等公共模块迁移到 `src/lib`，并同步更新构建入口
- **CLI 参数测试补充**：新增 CLI options 单元测试，覆盖 agent、白板格式、图片模式、标题过滤与输出行数限制等参数解析逻辑

## 0.6.0-beta.0

### Features

- **`--url` 参数**：`download` / `dl` 与 `get-titles` 支持显式传入 `--url <url>`，原位置参数仍兼容但会提示废弃，便于脚本和 Agent 统一命令形态
- **Markdown 输出行数限制**：新增 `--max-output-lines` 与 `LARK_DOCX2MD_MAX_OUTPUT_LINES`，未指定标题过滤时可限制输出规模；超限会提示先用 `get-titles` 获取标题，再补充标题过滤参数重试

### Fixed

- **`get-titles` 非文档链接提示**：对 sheets 链接提前给出明确错误，避免继续进入不适用的标题读取流程
- **飞书 URL 错误提示**：优化不支持链接的报错信息，明确支持的 wiki / docx / docs / sheets 链接类型

### Changed

- **`get-titles` 输出格式简化**：保留 `text` 与 `yaml` 两种输出格式，默认改为 `text`，减少 AI/脚本选择目标标题时的噪音
- **Agent local 输出提示增强**：`--agent local` 输出文件路径时附带 Markdown 行数，便于判断是否需要进一步按标题过滤
- **Skill 文档迁移**：将 skill 使用说明迁移至 `skills/lark-docx2md/README.md`，并同步 `--agent local` 工作流

## 0.5.3

### Features

- **`--filter-title-block-id` 精确过滤**：新增 CLI 选项与 `ConvertOptions.filterTitleBlockId`，按 heading 块 id 严格匹配目标章节，彻底规避同名标题歧义；与 `--filter-title` 互斥
- **`get-titles` 子命令**：一键列出 docx/wiki 文档全部标题（1~9 级），支持 `text` / `yaml` 两种输出格式与 `--max-level` 限级；不支持 sheets
- **`--filter-title` / `--filter-title-block-id` 注入父级标题**：命中深层标题时，自动把所有更高层级的祖先标题（仅 heading 块本身）按文档顺序一并输出，保留章节层级上下文；顶级命中不注入，跳级不伪造中间层，旁支兄弟自动排除
- **标题元信息结构化**：导出 `HeadingInfo`（`blockId` / `level` / `text`），`--filter-title` 未命中时错误信息改为紧凑 text 标题清单，AI/脚本可直接据此重选 blockId，形成错误恢复闭环

### Fixed

- **表格 `row_span` / `col_span` 容错**：飞书接口可能返回 `undefined`，解析时兜底为 1，避免崩溃

### Changed

- **docx 表格输出改为 Markdown 管道格式**：原 `<table>` HTML 输出（包含 `rowspan` / `colspan`）改为标准 GFM 管道表格；合并单元格按「复制顶格值」策略展开，单元格内容自动转义 `|` 与换行；`Table` 与电子表格 `Sheet` 现使用同一 `renderMarkdownTable` 实现
- **`--agent` 取值规范化**：CLI `--agent` 与环境变量 `LARK_DOCX2MD_AGENT` 显式接受 `stdout` 或 `local`；不带值的 `--agent` 仍等价于 `stdout`，但环境变量原 `true` 形式已不再支持，需改写为 `LARK_DOCX2MD_AGENT=stdout`
- **请求限速放宽**：`getDocxBlocks` 分页间隔 100 → 50ms、图片下载间隔 600 → 300ms，大文档转换更快
- **代码组织拆分**：将 `getTitles` / `buildTitleTree` 从 `converter.ts` 抽离至独立模块 `src/get-titles.ts`，URL 解析逻辑迁移至 `src/url.ts`
- **SKILL 工作流升级**：`skills/lark-docx2md/SKILL.md` 指定标题场景改为「`get-titles` → 匹配 blockId → `dl --filter-title-block-id`」三步式，支持单标题、多级路径、同名同路径等多种消歧场景

## 0.5.2

### Fixed

- **图片下载错误提示细化**：`createClient` 下载图片失败时，401 与 403 分别给出不同提示——401 指向接口权限问题，403 指向文档“谁可以创建副本、打印和下载”的权限配置，便于快速定位排错

## 0.5.1

### Changed

- **`filterTitle` 无匹配时列出可用标题**：当 `--filter-title` / `ConvertOptions.filterTitle` 未在文档中找到对应标题时，错误信息附带文档中所有可用标题清单，便于快速定位与排错

## 0.5.0

### Features

- **按标题过滤文档内容**：新增 `--filter-title` CLI 参数与 `ConvertOptions.filterTitle` 选项，仅输出指定标题所在章节的内容

### Fixed

- **filterTitle 入参容错**：对 `filterTitle` 应用 `trim()`，避免空白字符导致匹配失败

## 0.3.2

### Changed

- **Agent local 提示词优化**：`--agent local` 模式的 stdout 输出改为 Markdown 格式命令式语句，文件路径使用行内代码标记，说明文字加粗强调

## 0.3.1

### Features

- **电子表格指定子表**：支持 `?sheet=<sheetId>` 查询参数，如 `https://*.feishu.cn/sheets/xxx?sheet=MJ9I17`，仅处理指定的单个工作表

### Changed

- **URL 解析增强**：`parseWikiUrl` 新增解析 `?sheet=` 查询参数，返回 `sheetId`
- **Serializer 上下文扩展**：新增 `SerializeOptions` 接口与 `SerializeContext.sourceType` 字段，序列化器可感知文档来源类型
- **移除 `showTitle` 字段**：`sheetResolved` 节点不再使用 `showTitle`，改为根据 `ctx.sourceType === 'sheet'` 和子表数量判断是否输出标题

## 0.3.0

### Features

- **电子表格（Sheet）支持**：新增独立电子表格链接（`https://*.feishu.cn/sheets/*`）和文档内嵌电子表格块的解析与渲染，自动读取所有工作表并输出为 Markdown 表格
- **Agent local 模式**：`--agent` 参数新增 `local` 值（`--agent local`），图片/画板/Markdown 均落盘，stdout 输出引导 AI 读取的提示词，适配本地 Agent 场景
- **CLI `dl` 别名**：`download` 命令新增 `dl` 短别名

### Changed

- **电子表格解析重构**：新增 `src/sheet/index.ts` 模块，提供 `cellToMd`、`expandMerges`、`trimTrailingEmpty`、`columnIndexToLetter` 等工具函数；Transformer 按文档来源（`docx` / `sheet`）区分处理逻辑
- **URL 解析扩展**：`parseWikiUrl` 支持 `sheets` 类型链接
- **Client API 扩展**：新增 `getSpreadsheetInfo`、`listSheets`、`getSheetMeta`、`readSheetValues` 方法
- **AST 节点扩展**：新增 `sheet`、`sheetResolved` 块级节点类型
- **Agent 类型变更**：`ConvertOptions.agent` 类型由 `boolean` 扩展为 `boolean | 'local'`

## 0.2.0

### Features

- **画板（Whiteboard）支持**：完整支持飞书画板内容渲染，提供 4 种输出格式（`base64`、`inline-svg`、`svg`、`yaml`），详见 [WHITEBOARD.md](./WHITEBOARD.md)
- **Converter 公共 API**：新增 `src/converter.ts`，导出 `convert()` 函数，支持作为库编程调用
- **CLI 画板参数**：新增 `--wb-format`、`--wb-bg`、`--wb-image-mode` 选项
- **环境变量支持**：所有 CLI 参数均支持环境变量配置（如 `LARK_DOCX2MD_APP_ID`、`LARK_DOCX2MD_WB_FORMAT` 等）
- **Agent 模式联动**：`--agent` 开启时自动强制 `image-mode=online`、`wb-format=yaml`，适配 AI 场景

### Changed

- **架构重构**：将单文件解析器 `parser.ts` 重构为 Parser → Transformer → Serializer 三阶段 AST 管线，支持灵活扩展
- **类型统一**：API 类型定义从 `client.ts` 抽取至独立 `types.ts`
- **npm 入口**：`package.json` main 由 `./dist/cli.js` 改为 `./dist/converter.js`

### Removed

- 删除旧 `src/parser.ts`，由 AST 管线完全替代
