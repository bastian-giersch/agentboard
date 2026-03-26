# AgentBoard

> Ein selbst-gehostetes, KI-gestütztes Projekt- und Task-Management-Board,
> das direkt mit AI Coding Agents (Claude Code, OpenCode, Gemini CLI, u.a.)
> kommuniziert und deren Arbeit in Echtzeit dokumentiert.

---

## Vision

AgentBoard ist die fehlende Brücke zwischen KI-Coding-Agenten und dem Menschen dahinter.
Wenn ein Agent wie Claude Code oder OpenCode eine Aufgabe bekommt, soll AgentBoard automatisch:

- Ein **Projekt** anlegen (z.B. "Portfolio Website")
- **Tasks** aus dem Agent-Plan ableiten und in ein **Kanban-Board** eintragen
- Den **Status jedes Tasks** in Echtzeit aktualisieren (Backlog → In Progress → Done)
- Jede Aktion vollständig **dokumentieren**: Dateiänderungen, Code-Diffs, ausgeführte Commands, Token-Verbrauch, Uhrzeit, welcher Agent

Der Nutzer kann auch selbst Tasks erstellen und diese durch Statuswechsel an einen Agenten übergeben, der dann selbstständig mit der Arbeit beginnt.

---

## Kernfunktionen

### Projekt-Management

- Projekte anlegen (automatisch via Agent oder manuell)
- Jedes Projekt hat: Name, Beschreibung, verwendeter Agent, Erstellungsdatum, Status
- Projektübersicht als Dashboard mit allen aktiven/abgeschlossenen Projekten

### Kanban-Board (pro Projekt)

| Backlog | Todo | In Progress | Review | Done |
|---------|------|-------------|--------|------|

- Tasks können per Drag & Drop verschoben werden
- Status "In Progress" kann vom Agenten selbst gesetzt werden (via HTTP Hook)
- Status "Todo" durch Nutzer → triggert automatisch den konfigurierten Agent

### Task-Detailansicht

Jeder Task kann geöffnet werden und zeigt:

```
Aufgabenname:     "Header-Komponente erstellen"
Beschreibung:     "Erstelle eine responsive Header-Komponente mit Navigation"
Status:           ✅ Done
Erstellt am:      26.03.2026 14:23 Uhr
Abgeschlossen am: 26.03.2026 14:41 Uhr
Dauer:            18 Minuten
Agent:            Claude Code (claude-sonnet-4-6)
Token-Verbrauch:  4.821 Input / 1.203 Output

Geänderte Dateien:
  📄 src/components/Header.tsx    [NEU]
  📄 src/components/Header.css    [NEU]
  📄 src/app/layout.tsx           [GEÄNDERT]

Ausgeführte Commands:
  $ npx create-next-app@latest   (Exit 0, 12s)
  $ npm install tailwindcss      (Exit 0, 8s)
  $ npm run dev                  (Exit 0, 3s)

Code-Diff:
  [Monaco Editor Diff-Viewer für jede geänderte Datei]

Agent-Log:
  [Vollständiger Verlauf aller Agent-Aktionen für diesen Task]
```

### Live Event Feed

- Echtzeit-Ansicht aller eingehenden Events vom Agent (via WebSocket)
- Filterbar nach Projekt, Agent, Event-Typ
- Für jeden Event: Typ, Zeitstempel, Tool-Name, Input/Output

### AI Cron Scheduler

- Tasks zeitgesteuert anlegen und automatisch an Agent übergeben
- Beispiel: "Jeden Montag 09:00 Uhr: Analysiere alle offenen GitHub Issues und erstelle einen Wochenbericht"
- Unterstützt: Einmalig, täglich, wöchentlich, monatlich, Custom Cron-Syntax
- History aller ausgeführten Cron-Jobs mit Status und Log

---

## Technische Architektur

### Überblick

```
┌──────────────────────────────────────────────────────────────┐
│                        AGENTBOARD                            │
│                    (Next.js 15 Web-App)                      │
│                                                              │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────────┐   │
│  │  Kanban UI  │  │  Task Detail │  │  Live Event Feed  │   │
│  │  (shadcn)   │  │  + Diff View │  │  (WebSocket)      │   │
│  └─────────────┘  └──────────────┘  └───────────────────┘   │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Next.js API Routes                     │    │
│  │  POST /api/hooks/claude    ← Claude Code HTTP Hook  │    │
│  │  POST /api/hooks/opencode  ← OpenCode Plugin Event  │    │
│  │  POST /api/hooks/generic   ← Gemini CLI / andere    │    │
│  │  POST /api/tasks/trigger   → Agent starten          │    │
│  │  GET  /api/projects        → Alle Projekte          │    │
│  └─────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
         ▲                                        │
         │ HTTP Hooks / Plugin Events             │ Agent starten (CLI spawn)
         │                                        ▼
┌─────────────────┐                    ┌─────────────────────┐
│  Claude Code    │                    │   claude --task ...  │
│  OpenCode       │                    │   opencode run ...   │
│  Gemini CLI     │                    │   gemini ...         │
└─────────────────┘                    └─────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    Supabase (Self-Hosted)                     │
│  PostgreSQL (Daten) + Realtime (WebSocket) + Auth            │
└──────────────────────────────────────────────────────────────┘
```

### Datenbank-Schema (PostgreSQL)

```sql
-- Projekte
CREATE TABLE projects (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  description TEXT,
  agent       TEXT,
  status      TEXT DEFAULT 'active',
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  cwd         TEXT
);

-- Tasks / Kanban-Karten
CREATE TABLE tasks (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id   UUID REFERENCES projects(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  description  TEXT,
  status       TEXT DEFAULT 'backlog',
  agent        TEXT,
  session_id   TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  started_at   TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  token_input  INTEGER DEFAULT 0,
  token_output INTEGER DEFAULT 0,
  position     INTEGER DEFAULT 0
);

-- Agent Events
CREATE TABLE events (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id      UUID REFERENCES tasks(id) ON DELETE CASCADE,
  project_id   UUID REFERENCES projects(id) ON DELETE CASCADE,
  session_id   TEXT,
  event_type   TEXT NOT NULL,
  tool_name    TEXT,
  tool_input   JSONB,
  tool_output  JSONB,
  exit_code    INTEGER,
  duration_ms  INTEGER,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- Dateiänderungen
CREATE TABLE file_changes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id     UUID REFERENCES tasks(id) ON DELETE CASCADE,
  event_id    UUID REFERENCES events(id) ON DELETE CASCADE,
  file_path   TEXT NOT NULL,
  change_type TEXT,
  old_content TEXT,
  new_content TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Commands
CREATE TABLE commands (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id     UUID REFERENCES tasks(id) ON DELETE CASCADE,
  event_id    UUID REFERENCES events(id) ON DELETE CASCADE,
  command     TEXT NOT NULL,
  output      TEXT,
  exit_code   INTEGER,
  duration_ms INTEGER,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- Cron Jobs
CREATE TABLE cron_jobs (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id  UUID REFERENCES projects(id),
  name        TEXT NOT NULL,
  description TEXT,
  schedule    TEXT NOT NULL,
  agent       TEXT,
  prompt      TEXT NOT NULL,
  enabled     BOOLEAN DEFAULT true,
  last_run    TIMESTAMPTZ,
  next_run    TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Integration mit AI Agents

### Claude Code – HTTP Hooks

**Setup `.claude/settings.json`:**

```json
{
  "hooks": {
    "SessionStart": [{
      "hooks": [{
        "type": "http",
        "url": "http://localhost:3000/api/hooks/claude",
        "headers": { "Authorization": "Bearer $AGENTBOARD_TOKEN" },
        "allowedEnvVars": ["AGENTBOARD_TOKEN"]
      }]
    }],
    "PreToolUse": [{
      "hooks": [{
        "type": "http",
        "url": "http://localhost:3000/api/hooks/claude",
        "headers": { "Authorization": "Bearer $AGENTBOARD_TOKEN" },
        "allowedEnvVars": ["AGENTBOARD_TOKEN"]
      }]
    }],
    "PostToolUse": [{
      "hooks": [{
        "type": "http",
        "url": "http://localhost:3000/api/hooks/claude",
        "headers": { "Authorization": "Bearer $AGENTBOARD_TOKEN" },
        "allowedEnvVars": ["AGENTBOARD_TOKEN"]
      }]
    }],
    "TaskCompleted": [{
      "hooks": [{
        "type": "http",
        "url": "http://localhost:3000/api/hooks/claude",
        "headers": { "Authorization": "Bearer $AGENTBOARD_TOKEN" },
        "allowedEnvVars": ["AGENTBOARD_TOKEN"]
      }]
    }],
    "Stop": [{
      "hooks": [{
        "type": "http",
        "url": "http://localhost:3000/api/hooks/claude",
        "headers": { "Authorization": "Bearer $AGENTBOARD_TOKEN" },
        "allowedEnvVars": ["AGENTBOARD_TOKEN"]
      }]
    }],
    "SubagentStart": [{
      "hooks": [{
        "type": "http",
        "url": "http://localhost:3000/api/hooks/claude",
        "headers": { "Authorization": "Bearer $AGENTBOARD_TOKEN" },
        "allowedEnvVars": ["AGENTBOARD_TOKEN"]
      }]
    }]
  }
}
```

**Event-Mapping:**

| Hook Event      | Was AgentBoard daraus macht                             |
|-----------------|--------------------------------------------------------|
| `SessionStart`  | Neues Projekt anlegen / Session zuordnen               |
| `PreToolUse`    | Event loggen, Live-Feed aktualisieren                  |
| `PostToolUse`   | File-Change oder Command in DB speichern, Diff berechnen |
| `TaskCompleted` | Task-Status auf "Done" setzen                          |
| `SubagentStart` | Sub-Task im Board anlegen                              |
| `Stop`          | Session beendet, Dauer berechnen                       |

**API Handler `app/api/hooks/claude/route.ts`:**

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const token = req.headers.get('Authorization')?.replace('Bearer ', '')
  if (token !== process.env.AGENTBOARD_TOKEN)
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const event = await req.json()
  const { session_id, hook_event_name, tool_name, tool_input, tool_response } = event

  const task = await findOrCreateTask(session_id)

  await supabase.from('events').insert({
    task_id: task.id, session_id,
    event_type: hook_event_name, tool_name,
    tool_input, tool_output: tool_response,
  })

  if (hook_event_name === 'PostToolUse') {
    if (tool_name === 'Write' || tool_name === 'Edit')
      await handleFileChange(task.id, tool_name, tool_input)
    if (tool_name === 'Bash')
      await handleCommand(task.id, event)
  }

  if (hook_event_name === 'TaskCompleted') {
    await supabase.from('tasks').update({
      status: 'done', completed_at: new Date().toISOString()
    }).eq('id', task.id)
  }

  await supabase.channel('events').send({
    type: 'broadcast', event: 'agent_event',
    payload: { task_id: task.id, event }
  })

  return NextResponse.json({ ok: true })
}
```

### OpenCode – Plugin

```typescript
// agentboard-plugin/index.ts
import type { Plugin } from 'opencode'

const BASE = process.env.AGENTBOARD_URL || 'http://localhost:3000'
const TOKEN = process.env.AGENTBOARD_TOKEN

async function send(event: object) {
  await fetch(`${BASE}/api/hooks/opencode`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${TOKEN}` },
    body: JSON.stringify(event)
  }).catch(console.error)
}

export default {
  name: 'agentboard',
  events: {
    'tool.execute.after': async (ctx) => {
      await send({
        event_type: 'tool.execute.after',
        session_id: ctx.sessionId,
        tool: ctx.tool,
        input: ctx.input,
        output: ctx.output
      })
    },
    'session.idle': async (ctx) => {
      await send({ event_type: 'session.idle', session_id: ctx.sessionId })
    },
    'chat.message': async (ctx) => {
      await send({
        event_type: 'chat.message',
        session_id: ctx.sessionId,
        role: ctx.message.role,
        content: ctx.message.content
      })
    }
  }
} satisfies Plugin
```

### Agent vom Board aus starten

```typescript
// lib/agent-runner.ts
import { spawn } from 'child_process'

export async function startAgent(task: Task, project: Project) {
  const prompt = `Projekt: ${project.name}\nAufgabe: ${task.title}\nBeschreibung: ${task.description}`

  await supabase.from('tasks').update({
    status: 'in_progress', started_at: new Date().toISOString()
  }).eq('id', task.id)

  spawn('claude', ['--print', '--project-dir', project.cwd, prompt], {
    cwd: project.cwd,
    env: { ...process.env, AGENTBOARD_TOKEN: process.env.AGENTBOARD_TOKEN }
  })
}
```

---

## Frontend-Architektur

### Seiten-Struktur

```
app/
  page.tsx                         → Dashboard (Alle Projekte)
  projects/[id]/page.tsx           → Kanban-Board
  projects/[id]/tasks/[taskId]/    → Task-Detailansicht
  settings/page.tsx                → Agenten & Token konfigurieren
  scheduler/page.tsx               → Cron Job Manager
  live/page.tsx                    → Live Event Feed
```

### Realtime Kanban Hook

```typescript
// hooks/useRealtimeBoard.ts
export function useRealtimeBoard(projectId: string) {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    supabase.from('tasks').select('*').eq('project_id', projectId)
      .then(({ data }) => setTasks(data || []))

    const sub = supabase.channel(`board:${projectId}`)
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'tasks',
        filter: `project_id=eq.${projectId}`
      }, (payload) => {
        setTasks(prev => {
          if (payload.eventType === 'UPDATE')
            return prev.map(t => t.id === payload.new.id ? payload.new as Task : t)
          if (payload.eventType === 'INSERT')
            return [...prev, payload.new as Task]
          return prev
        })
      }).subscribe()

    return () => { sub.unsubscribe() }
  }, [projectId])

  return { tasks }
}
```

### Code-Diff Viewer

```tsx
// components/DiffViewer.tsx
import { DiffEditor } from '@monaco-editor/react'

export function DiffViewer({ fileChange }: { fileChange: FileChange }) {
  return (
    <div className="rounded-lg overflow-hidden border">
      <div className="bg-gray-800 px-4 py-2 text-sm text-gray-300">
        <code>{fileChange.file_path}</code>
      </div>
      <DiffEditor
        original={fileChange.old_content || ''}
        modified={fileChange.new_content || ''}
        language={getLanguageFromPath(fileChange.file_path)}
        theme="vs-dark"
        height="400px"
        options={{ readOnly: true, renderSideBySide: false }}
      />
    </div>
  )
}
```

---

## Tech-Stack

| Layer        | Technologie               | Warum                                         |
|--------------|--------------------------|-----------------------------------------------|
| Framework    | Next.js 15 (App Router)  | Server Components, API Routes, alles in einem |
| Sprache      | TypeScript               | Type-Safety für Events & DB-Schema            |
| UI           | shadcn/ui + TailwindCSS  | Schöne, kopierbare Komponenten                |
| Drag & Drop  | @dnd-kit/core            | Modernes Kanban, kein jQuery                  |
| Diff Viewer  | @monaco-editor/react     | Derselbe Editor wie VS Code                   |
| Datenbank    | Supabase (PostgreSQL)    | Realtime-WebSockets, Self-Hostable            |
| State        | Zustand                  | Einfach, kein Redux-Boilerplate               |
| Cron         | node-cron                | Geplante Jobs im Next.js Server               |
| Deployment   | Docker Compose           | Self-Hosting, Community-Magnet                |

---

## MVP Roadmap

### Phase 1 – Core (Woche 1-2)

1. [ ] Next.js Projekt mit shadcn/ui aufsetzen
2. [ ] Supabase einrichten + Schema anlegen
3. [ ] `/api/hooks/claude` Endpoint implementieren
4. [ ] Projekte + Tasks in DB speichern
5. [ ] Simples Kanban-Board bauen
6. [ ] Claude Code Hook testen
7. [ ] Task-Detailansicht mit Dateiliste & Commands

### Phase 2 – Realtime + UX (Woche 3)

8. [ ] Supabase Realtime Integration
9. [ ] Drag & Drop Kanban (dnd-kit)
10. [ ] Code-Diff Viewer (Monaco)
11. [ ] Live Event Feed
12. [ ] OpenCode Plugin

### Phase 3 – Power Features (Woche 4)

13. [ ] Agent aus dem Board starten
14. [ ] AI Cron Scheduler
15. [ ] Token-Kosten-Tracking
16. [ ] Docker Compose Self-Hosting
17. [ ] README mit Demo-GIF → GitHub Launch

---

## Docker Compose

```yaml
version: '3.8'

services:
  agentboard:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/agentboard
      - AGENTBOARD_TOKEN=your-secret-token
    depends_on:
      - db

  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: password
      POSTGRES_DB: agentboard
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## GitHub-Launch-Strategie

1. README mit animiertem Demo-GIF (Kanban + Agent live)
2. Topics: `nextjs`, `claude-code`, `ai-agent`, `kanban`, `self-hosted`
3. Issues mit `good first issue` Label anlegen
4. Posten in: r/ClaudeAI, r/nextjs, Hacker News "Show HN", Claude Code Discord
5. Hacktoberfest Labels im Oktober

---

## Alleinstellungsmerkmale (USP)

- **Einziges OSS-Tool** mit nativer Claude Code HTTP Hook Unterstützung
- **Vollständig self-hostable** via Docker – kein Cloud-Zwang
- **Bidirektional**: Agent updatet Board UND Board startet Agenten
- **Diff-Viewer** direkt in der Task-Ansicht
- **Multi-Agent-Support**: Claude Code, OpenCode, Gemini CLI
