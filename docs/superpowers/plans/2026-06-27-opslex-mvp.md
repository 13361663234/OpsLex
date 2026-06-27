# OpsLex 无大模型版 MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 在 ShipAny 脚手架中实现本地优先、无需大模型的运维英语学习闭环。

**Architecture:** 保留 Next.js、Better Auth、Drizzle 和 next-intl。OpsLex 领域逻辑使用纯 TypeScript 函数，首版内容来自 250 条审核状态的静态词卡，游客进度持久化到浏览器；SQLite schema 为服务端同步预留领域表。

**Tech Stack:** Next.js 16、React 19、TypeScript、Drizzle、Zod、Tailwind CSS、Node Test Runner。

## 已实施任务

- [x] 修复 pnpm v11 overrides/build policy 与 ESLint 9 flat config。
- [x] 增加 L1–L5 各 50 条静态词条和自动完整词卡映射。
- [x] 增加内容 Schema、数量、唯一性和来源测试。
- [x] 实现测评等级、学习路径、每日配额、静态搜索和复习调度。
- [x] 实现本地学习进度、生词本与首次复习时间。
- [x] 实现响应式应用壳、首页、学习、课程、查词、复习、Onboarding 和个人页。
- [x] 增加 SQLite 领域表、静态搜索 API、PWA manifest 和离线 shell。
- [x] 增加词库验证脚本和项目文档。

## 验收

- `pnpm test`
- `pnpm typecheck`
- `pnpm lint -- --quiet`
- `pnpm opslex:seed`
- `pnpm build`

AI、OCR、浏览器插件、全文翻译、实时字幕、社区、支付和正式生产词库扩容不在本版本范围。

