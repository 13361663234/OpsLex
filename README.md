# OpsLex

面向 DevOps、SRE 和运维工程师的专业英语学习 Web/PWA。首版使用 250 条静态审核词卡和确定性学习规则，不依赖大模型。

## 本地运行

```bash
pnpm install
cp .env.example .env.development
pnpm dev
```

打开 `http://localhost:3000/app`。首次使用可访问 `/onboarding` 设置等级和每日学习时长。

## 内容与验证

词库位于 `src/features/opslex/content/terms/`，L1–L5 每级固定 50 条。

```bash
pnpm opslex:seed
pnpm test
pnpm typecheck
pnpm lint -- --quiet
pnpm build
```

`opslex:seed` 当前负责验证并输出可入库的静态内容摘要。默认数据库是 SQLite；运行 `pnpm db:generate` 和 `pnpm db:migrate` 创建持久化表。

## 产品路由

- `/app`：学习首页
- `/onboarding`：画像与等级设置
- `/learn`、`/learn/lesson/daily`：学习路径与每日课程
- `/search`：审核词库查词
- `/review`：复习、生词本、错题本和已掌握词
- `/me`：学习统计与内容反馈

## 内容边界

未收录内容不会生成确定性释义。短句查询只识别其中已收录术语。发音使用浏览器 Speech Synthesis；离线缓存不包含认证信息或 AI 请求。
