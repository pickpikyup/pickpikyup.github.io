# Mr. X Blog

# X师傅的博客

这里是X师傅的博客，技术出身的大客户经理，重新回到赛道上，冲锋陷阵。 负责北非区域大客户关系管理、销售项目运营及商业模式设计。 从 5G 物理层研发起步，经历 AI 大数据、产品管理，一路走到客户一线 — 完整打通了「技术 → 产品 → 商业」的链路。 同时继续深耕 AI 赛道，每周更新《AI 产业周报》。

> https://pickpikyup.github.io/

> 本博客搭建于 2020年6月15日，谢谢 baiying 博主提供的教程。
> X师傅这里就不喧宾夺主的添加教程了，需要教程的小朋友请戳baiying的链接 
> [查看原教程博客戳这里 👆](http://qiubaiying.github.io)

## 发布《AI 产业周报》

每一期周报就是一篇普通博文，直接出现在首页文章流里，不再单独放在 `ai-weekly/` 栏目。

1. 新建 `_posts/YYYY-MM-DD-ai-weekly.md`（日期取该期最后一天，即周日）。
2. front matter 照抄下面的格式，`subtitle` 写本期一句话标题：

```yaml
---
layout: post
title: "AI 产业周报 · YYYY-MM-DD"
subtitle: "本期一句话标题"
date: YYYY-MM-DD
author: "X师傅"
header-img: "img/post-bg-universe.jpg"
catalog: true
tags:
  - AI周报
  - 产业洞察
---
```

3. 正文用 Markdown：`##` 写章节，`` `R1 中国` `L1 算力` `` 这样的行内代码当区域 / 层级标签。不要再写独立的 HTML 页面。
4. 所有期次都能在标签页 `/tags/#AI周报` 看到；旧的 `ai-weekly/*.html` 链接会自动跳转到对应博文。
