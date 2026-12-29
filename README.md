# Basic-XYZ.github.io

基于 [Quartz v4](https://quartz.jzhao.xyz/) 搭建的个人数字花园，收录核心项目简介、知识与认知笔记以及随笔反思。

## 本地开发与构建

环境要求：Node.js `>= 22`，npm `>= 10.9.2`。

```bash
npm ci
npx quartz build
npx quartz build --serve
```

## 部署

- **GitHub Pages**：推送至 `main` 分支自动触发 `.github/workflows/deploy.yml` 构建并发布 `public/`。
- **Cloudflare Pages**：构建命令 `npx quartz build`，构建输出目录 `public`。
