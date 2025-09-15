# 🤖 AI Demo - LangChain.js 学习项目

基于 LangChain.js 的 AI 应用开发学习项目，适合前端开发者入门 AI 产品开发。

## 🚀 快速开始

### 环境要求

- Node.js >= 18.x
- pnpm >= 8.x
- OpenAI API Key

### 安装依赖

```bash
pnpm install
```

### 环境配置

1. 复制环境变量模板：
```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，添加您的 OpenAI API Key：
```bash
OPENAI_API_KEY=your_actual_api_key_here
```

### 运行示例

```bash
# 基础聊天示例
pnpm run chat

# 提示词模板示例
pnpm run prompt

# 链式调用示例
pnpm run chain

# 模拟模式（无需API调用）
pnpm run mock-chat
```

## 📁 项目结构