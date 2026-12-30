> [!IMPORTANT]
> **Target Branch / 目标分支**：All feature, bugfix, and documentation PRs must target **`develop`** (`main` is reserved exclusively for release merges from `develop`). / 所有功能、修复与文档 PR 请提交至 **`develop`** 分支（`main` 仅接受来自 `develop` 的发版合并）。

## Summary / 变更概述

<!-- Briefly describe what this PR changes and why / 简述本次 PR 的改动内容与原因 -->

Closes #<!-- issue number if applicable -->

---

## Type of Change / 变更类型

- [ ] `feat`: New feature or OVHcloud API integration / 新功能或 API 扩展
- [ ] `fix`: Bug fix / 缺陷修复
- [ ] `refactor`: Code refactoring without behavior change / 代码重构
- [ ] `docs`: Documentation or localization update / 文档或多语言更新
- [ ] `chore`: Build, Docker, or CI maintenance / 构建与容器配置维护

---

## Verification & Testing / 测试与验证

- [ ] Target branch is set to **`develop`** (not `main`) / 确认本 PR 的目标分支为 **`develop`**（而非 `main`）
- [ ] Go backend checks pass (`cd server && go vet ./... && go test -race ./...`) / Go 后端静态检查与单元测试全部通过
- [ ] Frontend typecheck, lint, and build pass (`npm run typecheck && npm run lint && npm run build`) / 前端类型检查、Lint 与 Vite 构建全部通过
- [ ] Documentation site checks and build pass (`npm run check --prefix website && npm run build --prefix website`) / 三语文档站检查与构建无报错
- [ ] UI verified in both **Light** and **Dark** themes / 已在浅色与深色主题下验证界面显示
- [ ] No real API keys, tokens, passwords, or private data are included in commits / 确认提交记录中不含任何真实密钥或敏感数据
- [ ] Contribution complies with the **GNU AGPL v3.0** license / 确认贡献代码遵循 GNU AGPL v3.0 协议
