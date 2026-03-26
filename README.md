# AgentBoard

> Self-hosted AI-powered project management board that connects with AI coding agents

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/bastian-giersch/agentboard?style=social)](https://github.com/bastian-giersch/agentboard)

---

## What is AgentBoard?

AgentBoard bridges the gap between AI coding agents and project management. When an agent like Claude Code or OpenCode works on a task, AgentBoard automatically:

- Creates **projects** and **tasks** from agent sessions
- Updates a **Kanban board** in real-time
- Documents everything: file changes, commands, token usage, duration
- Shows **code diffs** directly in the task view

And it works both ways: move a task to "Todo" and AgentBoard will start the configured AI agent to work on it.

## Features

- **Real-time Kanban Board** with drag & drop
- **Multi-Agent Support**: Claude Code, OpenCode, Gemini CLI
- **Bidirectional**: Agent updates board AND board triggers agent
- **Code Diff Viewer** (Monaco Editor)
- **Live Event Feed** via WebSocket
- **AI Cron Scheduler** for automated tasks
- **Self-hostable** via Docker
- **Token & Time Tracking** per task

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| UI | shadcn/ui + TailwindCSS |
| Database | Supabase (PostgreSQL) |
| Drag & Drop | @dnd-kit/core |
| Diff Viewer | Monaco Editor |
| State | Zustand |

## Quick Start

```bash
# Clone the repo
git clone https://github.com/bastian-giersch/agentboard.git
cd agentboard

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Docker

```bash
docker-compose up -d
```

## Documentation

See [IDEE.md](./IDEE.md) for full project specification and roadmap.

## Roadmap

- [ ] Core: Next.js setup, Supabase, Claude Code hooks
- [ ] Realtime: WebSocket updates, drag & drop Kanban
- [ ] Power: Agent triggering, cron scheduler, Docker

## Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

## License

[MIT](./LICENSE)

---

Made with by [bastian-giersch](https://github.com/bastian-giersch)
