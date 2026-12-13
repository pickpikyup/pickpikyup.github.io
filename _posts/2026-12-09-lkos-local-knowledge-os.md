---
layout: post
title: "LKOS：把电脑里的资料，变成一个会标出处的 AI 助手"
subtitle: "本地运行、默认不联网、每句回答都能点开原文核对｜开源免费"
date: 2026-12-09
author: "X师傅"
header-img: "img/post-bg-lkos.jpg"
header-mask: 0.45
catalog: true
tags:
  - 工具
  - AI
  - 知识库
  - 开源
---

> 一句话介绍：**LKOS（Local Knowledge OS）** 是我做的一个 Mac 本地知识库。把文件夹拖进去，它在你自己的电脑上建好索引，然后你就可以用大白话提问。每个回答都标好出处：**哪个文件、第几页、哪张幻灯片、哪一行**，点一下就能看到原文。
>
> 开源地址：**<https://github.com/pickpikyup/lkos>**（MIT 协议，免费）

## 为什么要做它

干大客户这行，电脑里永远堆着几百份东西：客户拜访纪要、解决方案 PPT、投标文件、公司制度、行业报告……

真正要用的时候，问题都很具体：

- “港口集团上次说的上行带宽要求是多少？”
- “我们哪版方案里写过 MEC 下沉？”
- “客户招待的人均标准是多少？”

访达的搜索只认文件名；把文件丢给在线 AI 又有两个顾虑：**一是客户资料不想上传，二是 AI 一本正经地编，你不知道它哪句话是真的。**

所以 LKOS 就两条原则：

1. **资料不出电脑**：索引、检索、回答默认都在本机完成，用的是本机的 Qwen3 4B 模型（通过 Ollama 运行），断网也能用。
2. **每句话都有出处**：回答里的 [1]、[2] 对应具体文件和位置，点一下右侧就显示原文，对不对你自己一眼就能核对。

![LKOS 分析模式：带出处的回答](/img/lkos/lkos-answer.jpg){: .screenshot width="652" height="468"}
<small class="img-hint">分析模式：问一个问题，回答里每条都标了出处（截图用的是虚构的演示资料）</small>

![点开出处，看到的原文](/img/lkos/lkos-source.jpg){: width="316" height="397"}
<small class="img-hint">点回答里的 [1]，右侧显示这一段原文和它在文件里的位置，可以直接打开原文件</small>

## 它是怎么工作的

![LKOS 工作流程](/img/lkos/lkos-flow.svg){: width="640" height="700"}

- **建索引**：把文档切成小段，同时建“按意思找”的向量索引（bge-m3 模型）和“按原文找”的关键词索引。中文、英文、法文都支持。
- **检索**：提问时两种方式一起找，合并排序，挑出最相关的几段。
- **回答**：把这几段交给模型，要求它只根据资料回答并标注编号。
- **不打扰你**：索引在后台做，你一提问它就让路；文件夹默认每周自动更新，而且只在接通电源、你没在用电脑的时候更新。

## 四种用法

![LKOS 的四种方式](/img/lkos/lkos-modes.jpg){: .screenshot width="640" height="400"}
<small class="img-hint">输入框左下角切换方式</small>

| 方式 | 适合什么 | 用不用模型 |
| --- | --- | --- |
| **对话** | 直接和模型聊，不查资料库 | 用 |
| **关键词检索** | 找原文里的某个词、某个数字，列出所有位置 | 不用，最快 |
| **分析** | 一个具体问题，要一个带出处的回答 | 用 |
| **深度分析** | 复杂问题：自动拆解，把关键词翻成中英法三种分别检索全部资料，再按方面分析 | 用 |

关键词检索特别适合“我记得哪儿写过这个词”的场景，不用等模型，直接按文件列出每一处：

![LKOS 关键词检索](/img/lkos/lkos-keyword.jpg){: .screenshot width="652" height="604"}
<small class="img-hint">关键词检索：搜“等保三级”，三个文件里各找到一处，按文件列出位置并高亮</small>

## 能读哪些资料

- **文档**：PDF、Word（.docx / .doc / .odt）、PowerPoint（.pptx / .odp）、表格（.xlsx / .csv / .ods）、RTF、网页、电子书（EPUB）、纯文本
- **笔记**：Markdown、**Obsidian 仓库**（双链、标签、白板都能检索，出处可以直接跳回 Obsidian）、**Mac 备忘录**
- **扫描版 PDF**：在文件夹设置里打开“文字识别”，用 macOS 自带的识别功能，同样离线

不确定自己的资料能不能用？资料库里有个 **“资料体检”**：只看文件名和大小，告诉你哪些能索引、哪些需要另存为（比如老版 .ppt、WPS、Pages）、哪些还在 iCloud 里没下载到本机。

![LKOS 资料库](/img/lkos/lkos-library.jpg){: .screenshot width="652" height="370"}
<small class="img-hint">资料库：每个文件夹单独设置更新周期、排除规则、是否允许发给在线模型；点标签就只在这些文件里提问</small>

## 其他好用的细节

- **追问和分支**：回答完直接接着问；想换个方向，点“分支”从某一轮另开一个对话。
- **限定范围**：只在某个文件夹、某种文件类型、某个标签，或者最近修改的文件里找；出处卡片里点“只问这份文件”。
- **自动标签**：空闲时给每份文件生成几个主题标签，也可以手动加删。
- **文件夹改名、挪位置不用重建索引**：LKOS 会自己认出来，以前对话里的出处也照样能打开。
- **可选在线模型**：本机模型不够用时，可以接 Claude、OpenAI、DeepSeek、通义千问、Kimi、智谱、Gemini 等，或者任何 OpenAI 兼容接口。检索仍在本机；**只发送检索到的片段，发送前列出来让你确认**，不想外发的文件夹可以设成永不发送，每次发送都记日志。
- **快捷键**：⌘N 新对话，⌘↩ 发送，Esc 停止生成，⌘1–⌘9 切换出处。

## 下载与安装

### 你需要准备

- 一台 **Apple Silicon（M 系列芯片）的 Mac**，8 GB 内存就能跑
- 大约 **5 GB** 空闲空间（两个模型约 3.7 GB，程序依赖约 300 MB）
- **[Ollama](https://ollama.com/download)**：运行本机模型的工具，下载安装即可
- **uv**（装 Python 环境用）：终端里运行 `brew install uv`（没有 Homebrew 的话先去 [brew.sh](https://brew.sh) 装一下）

### 第一步：下载 LKOS

打开“终端”，运行：

```bash
# 放在哪个文件夹都行，这里放在个人主目录
cd ~
git clone https://github.com/pickpikyup/lkos.git
cd lkos
```

不想用 git 的话，也可以在 [GitHub 项目页](https://github.com/pickpikyup/lkos) 点绿色的 **Code → Download ZIP**，解压后在终端里 `cd` 进解压出来的文件夹。

### 第二步：一键安装

```bash
source/scripts/setup_mac.sh
```

这个脚本会：检查 Ollama 并下载两个模型（qwen3:4b-instruct 约 2.5 GB、bge-m3 约 1.2 GB）→ 创建 Python 环境并安装依赖 → 跑一遍测试。第一次需要联网，时间主要花在下载模型上。

> 国内网络装依赖慢的话，可以指定镜像：
> `PIP_MIRROR=https://pypi.tuna.tsinghua.edu.cn/simple source/scripts/setup_mac.sh`

**8 GB 内存的 Mac** 建议再运行一次下面这个（开启 Flash Attention 和 8 bit KV 缓存，省内存；重启电脑后需要再运行）：

```bash
source/scripts/ollama_tune.sh
```

### 第三步：打开使用

双击项目文件夹里的 **`LKOS.app`**。第一次打开会自动安装窗口组件（约一分钟，需要联网），并顺带打开 Ollama。

如果是用 ZIP 下载的，macOS 可能提示“无法验证开发者”：**右键点 `LKOS.app` → 打开**，确认一次即可。

然后：

1. 点左栏 **资料库** 旁的“+”，或者直接把文件夹拖进窗口；
2. 等左下角的状态卡片显示“索引已是最新”；
3. 输入框左下角选 **分析**，问一个问题，⌘↩ 发送；
4. 点回答里的 [1]、[2]，右侧看原文；点“打开原文件”直接打开那份文件。

不想开窗口的话，终端里也能用：`source/bin/lkos`（交互式问答，输入 `/help` 查看命令）。

## 目前的限制

实话实说，这些还没做好：

- 目前只支持 **macOS（Apple Silicon）**；
- 本机模型上下文只有 4K，长对话只带最近 3 轮（换在线模型没有这个限制）；
- 加密文件、旧版 .ppt 会跳过（资料库里会列出来并给处理办法）；
- PDF 出处还不能直接跳到引用的那一页；
- 在线模型的密钥目前明文保存在本机的 `data/models.json`（不进 Git）。

## 最后

LKOS 是我自己天天在用的工具，开源出来，希望对同样被资料淹没的你有用。

- 项目地址：**<https://github.com/pickpikyup/lkos>**
- 觉得有用，欢迎点个 ⭐ Star；
- 遇到问题或有想法，欢迎在 GitHub 上[提 Issue](https://github.com/pickpikyup/lkos/issues)。
