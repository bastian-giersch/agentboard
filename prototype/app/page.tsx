'use client'

import { useState } from 'react'

type Theme = 'mocha' | 'caramel' | 'espresso' | 'latte' | 'hazelnut' | 'macchiato' | 'americano' | 'vienna' | 'tokyo' | 'berlin' | 'linear' | 'notion' | 'stripe' | 'superhuman' | 'vercel'

interface Project {
  id: number;
  name: string;
  agent: string;
  tasks: number;
  status: string;
  progress: number;
  tokens: string;
}

interface Task {
  id: number;
  title: string;
  status: string;
  agent: string;
  time: string;
  tokens: string;
  project: string;
}

interface Event {
  time: string;
  type: string;
  file?: string;
  cmd?: string;
  msg?: string;
  lines?: string;
  exit?: number | null;
}

const themes: { id: Theme; name: string; desc: string }[] = [
  { id: 'mocha', name: 'Mocha Studio', desc: 'Sidebar + Canvas' },
  { id: 'caramel', name: 'Caramel Orbit', desc: 'Floating Cards' },
  { id: 'espresso', name: 'Espresso Terminal', desc: 'Command-line inspired' },
  { id: 'latte', name: 'Latte Mosaic', desc: 'Masonry Grid' },
  { id: 'hazelnut', name: 'Hazelnut Focus', desc: 'Master-Detail' },
  { id: 'macchiato', name: 'Macchiato Editorial', desc: 'Magazine Style' },
  { id: 'americano', name: 'Americano Dense', desc: 'Spreadsheet' },
  { id: 'vienna', name: 'Vienna', desc: 'Coffee House' },
  { id: 'tokyo', name: 'Tokyo', desc: 'Japanese Minimal' },
  { id: 'berlin', name: 'Berlin', desc: 'Industrial' },
  { id: 'linear', name: 'Linear', desc: 'Premium SaaS' },
  { id: 'notion', name: 'Notion', desc: 'Workspace' },
  { id: 'stripe', name: 'Stripe', desc: 'Dashboard' },
  { id: 'superhuman', name: 'Superhuman', desc: 'Keyboard-first' },
  { id: 'vercel', name: 'Vercel', desc: 'Analytics' },
]

const mockProjects: Project[] = [
  { id: 1, name: 'Portfolio Website', agent: 'Claude Code', tasks: 12, status: 'active', progress: 75, tokens: '24.5k' },
  { id: 2, name: 'E-Commerce Dashboard', agent: 'OpenCode', tasks: 8, status: 'active', progress: 45, tokens: '18.2k' },
  { id: 3, name: 'Mobile App', agent: 'Gemini CLI', tasks: 24, status: 'active', progress: 20, tokens: '31.8k' },
  { id: 4, name: 'API Backend', agent: 'Claude Code', tasks: 6, status: 'completed', progress: 100, tokens: '12.1k' },
  { id: 5, name: 'Design System', agent: 'OpenCode', tasks: 15, status: 'paused', progress: 60, tokens: '9.4k' },
]

const mockTasks: Task[] = [
  { id: 1, title: 'Header Component', status: 'done', agent: 'Claude', time: '18m', tokens: '4.8k', project: 'Portfolio' },
  { id: 2, title: 'Authentication Flow', status: 'in_progress', agent: 'Claude', time: '45m', tokens: '12.3k', project: 'Portfolio' },
  { id: 3, title: 'Database Schema', status: 'review', agent: 'OpenCode', time: '32m', tokens: '8.1k', project: 'E-Commerce' },
  { id: 4, title: 'API Endpoints', status: 'todo', agent: 'Claude', time: '-', tokens: '-', project: 'API Backend' },
  { id: 5, title: 'Testing Setup', status: 'backlog', agent: 'Gemini', time: '-', tokens: '-', project: 'Mobile App' },
  { id: 6, title: 'CI/CD Pipeline', status: 'backlog', agent: 'OpenCode', time: '-', tokens: '-', project: 'API Backend' },
  { id: 7, title: 'Button Components', status: 'done', agent: 'OpenCode', time: '12m', tokens: '2.1k', project: 'Design System' },
  { id: 8, title: 'Form Validation', status: 'in_progress', agent: 'Claude', time: '28m', tokens: '6.7k', project: 'E-Commerce' },
]

const mockEvents: Event[] = [
  { time: '14:32', type: 'Write', file: 'src/components/Header.tsx', lines: '+45' },
  { time: '14:31', type: 'Edit', file: 'src/app/layout.tsx', lines: '+5 -2' },
  { time: '14:28', type: 'Bash', cmd: 'npm install tailwindcss', exit: 0 },
  { time: '14:25', type: 'Write', file: 'src/components/Button.tsx', lines: '+23' },
  { time: '14:20', type: 'Start', msg: 'Session started', exit: null },
]

const columns = [
  { id: 'backlog', title: 'Backlog', color: '#6b635a' },
  { id: 'todo', title: 'Todo', color: '#7ca8c9' },
  { id: 'in_progress', title: 'In Progress', color: '#c9b87c' },
  { id: 'review', title: 'Review', color: '#c9a87c' },
  { id: 'done', title: 'Done', color: '#7cb87c' },
]

// ============================================
// VARIANT 1: MOCHA STUDIO - Sidebar + Canvas
// Classic workspace with floating toolbar
// ============================================
function MochaStudio({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, sidebarCollapsed, setSidebarCollapsed, showNewProjectModal, setShowNewProjectModal, viewMode, setViewMode, searchQuery, setSearchQuery }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; sidebarCollapsed: any; setSidebarCollapsed: any; showNewProjectModal: any; setShowNewProjectModal: any; viewMode: any; setViewMode: any; searchQuery: any; setSearchQuery: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const filteredProjects = mockProjects.filter((p: Project) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#1a1614', color: '#f5f0e8' }}>
      {/* Floating Sidebar */}
      <aside
        className="fixed left-6 top-6 bottom-6 w-72 rounded-3xl flex flex-col shadow-2xl z-10 transition-all duration-500"
        style={{ backgroundColor: '#242019', border: '1px solid #3d362d' }}
      >
        <div className="p-6" style={{ borderBottom: '1px solid #3d362d' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg" style={{ backgroundColor: '#c9a87c', color: '#1a1614' }}>A</div>
              <div>
                <span className="font-bold text-lg tracking-tight block">AgentBoard</span>
                <span className="text-xs" style={{ color: '#6b635a' }}>Studio</span>
              </div>
            </div>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm hover:scale-110 transition-all"
              style={{ backgroundColor: '#2d2820', color: '#a89f94' }}
            >
              {sidebarCollapsed ? '→' : '←'}
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="px-4 pt-4">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: '#6b635a' }}>🔍</span>
            <input
              type="text"
              placeholder="Quick search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={{ backgroundColor: '#2d2820', color: '#f5f0e8', border: '1px solid #3d362d' }}
            />
          </div>
        </div>

        <nav className="p-4 space-y-1 flex-1 mt-2">
          {[
            { id: 'dashboard', icon: '◈', label: 'Dashboard', badge: null },
            { id: 'kanban', icon: '⊞', label: 'Kanban', badge: mockProjects.length },
            { id: 'task', icon: '○', label: 'Tasks', badge: tasks.filter(t => t.status !== 'done').length },
            { id: 'events', icon: '◇', label: 'Events', badge: null },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all text-sm font-medium group"
              style={{
                backgroundColor: currentPage === item.id ? 'linear-gradient(135deg, #c9a87c 0%, #a88b5e 100%)' : 'transparent',
                color: currentPage === item.id ? '#1a1614' : '#a89f94',
              }}
            >
              <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: currentPage === item.id ? 'rgba(26,22,20,0.2)' : '#3d362d', color: currentPage === item.id ? '#1a1614' : '#6b635a' }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Projects Quick Access */}
        <div className="px-4 pb-4" style={{ borderTop: '1px solid #3d362d' }}>
          <div className="text-xs font-medium mb-3 px-2" style={{ color: '#6b635a' }}>RECENT PROJECTS</div>
          <div className="space-y-1">
            {mockProjects.slice(0, 3).map(p => (
              <button
                key={p.id}
                onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all"
                style={{
                  backgroundColor: selectedProject === p.id ? '#352f26' : 'transparent',
                  color: selectedProject === p.id ? '#f5f0e8' : '#a89f94',
                }}
              >
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold" style={{ backgroundColor: '#c9a87c', color: '#1a1614' }}>
                  {p.name[0]}
                </div>
                <span className="truncate flex-1 text-left">{p.name}</span>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.status === 'active' ? '#7cb87c' : '#6b635a' }} />
              </button>
            ))}
          </div>
        </div>

        <div className="p-4" style={{ borderTop: '1px solid #3d362d' }}>
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="w-full py-3.5 rounded-xl font-semibold text-sm tracking-wide transition-all hover:scale-102 hover:shadow-lg"
            style={{ backgroundColor: '#c9a87c', color: '#1a1614' }}
          >
            + New Project
          </button>
        </div>
      </aside>

      {/* Main Canvas */}
      <main className="flex-1 p-8 pl-80">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">Good morning</h1>
              <p style={{ color: '#6b635a' }}>You have <span className="font-semibold" style={{ color: '#c9a87c' }}>{tasks.filter(t => t.status !== 'done').length} tasks</span> in progress across <span className="font-semibold" style={{ color: '#c9a87c' }}>{mockProjects.filter(p => p.status === 'active').length} active projects</span></p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ backgroundColor: '#242019', border: '1px solid #3d362d' }}>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#7cb87c' }} />
              <span className="text-xs" style={{ color: '#6b635a' }}>All systems operational</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Projects', value: mockProjects.filter(p => p.status === 'active').length, sub: '↗ 2 this week', color: '#c9a87c' },
            { label: 'Tasks Done', value: tasks.filter(t => t.status === 'done').length, sub: '↗ 8 today', color: '#7cb87c' },
            { label: 'In Progress', value: tasks.filter(t => t.status === 'in_progress').length, sub: '← On track', color: '#7ca8c9' },
            { label: 'Tokens Used', value: '96k', sub: '↓ 12% vs avg', color: '#c9b87c' },
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl transition-all hover:scale-102 cursor-default" style={{ backgroundColor: '#242019', border: '1px solid #3d362d' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: stat.color + '20' }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stat.color }} />
                </div>
                <div className="text-sm" style={{ color: '#6b635a' }}>{stat.label}</div>
              </div>
              <div className="text-3xl font-bold mb-1" style={{ color: '#f5f0e8' }}>{stat.value}</div>
              <div className="text-xs" style={{ color: stat.color }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Project Grid */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            Projects
            <span className="px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: '#3d362d', color: '#a89f94' }}>{filteredProjects.length}</span>
          </h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: '#2d2820', color: '#a89f94' }}>Grid</button>
            <button className="px-3 py-1.5 rounded-lg text-xs" style={{ backgroundColor: 'transparent', color: '#6b635a' }}>List</button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {filteredProjects.map(p => (
            <div
              key={p.id}
              onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
              onMouseEnter={() => setHoveredProject(p.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="p-6 rounded-2xl cursor-pointer transition-all duration-300"
              style={{
                backgroundColor: hoveredProject === p.id ? '#352f26' : '#2a251e',
                border: selectedProject === p.id ? '2px solid #c9a87c' : '1px solid #3d362d',
                transform: hoveredProject === p.id ? 'translateY(-4px)' : 'translateY(0)',
                boxShadow: hoveredProject === p.id ? '0 20px 40px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.1)',
              }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg transition-transform" style={{ backgroundColor: '#c9a87c', color: '#1a1614', transform: hoveredProject === p.id ? 'rotate(5deg) scale(1.05)' : 'rotate(0)' }}>
                  {p.agent === 'Claude Code' ? 'C' : p.agent === 'OpenCode' ? 'O' : 'G'}
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: p.status === 'active' ? '#7cb87c20' : p.status === 'paused' ? '#c9b87c20' : '#6b635a20', color: p.status === 'active' ? '#7cb87c' : p.status === 'paused' ? '#c9b87c' : '#6b635a' }}>
                  {p.status}
                </span>
              </div>
              <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
              <p className="text-sm mb-4" style={{ color: '#6b635a' }}>{p.agent}</p>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1.5" style={{ color: '#6b635a' }}>
                  <span>Progress</span>
                  <span style={{ color: '#c9a87c' }}>{p.progress}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#1a1614' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${p.progress}%`, backgroundColor: p.progress > 70 ? '#7cb87c' : p.progress > 30 ? '#c9a87c' : '#c97c7c' }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-xs" style={{ color: '#6b635a' }}>
                <span className="flex items-center gap-1">
                  <span>○</span> {p.tasks} tasks
                </span>
                <span className="flex items-center gap-1">
                  <span>◇</span> {p.tokens}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Live Events */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              Recent Activity
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#7cb87c' }} />
            </h2>
            <button className="text-xs px-3 py-1.5 rounded-lg" style={{ backgroundColor: '#2d2820', color: '#a89f94' }}>View all →</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {mockEvents.map((e: Event, i: number) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl transition-all hover:scale-102" style={{ backgroundColor: '#242019', border: '1px solid #3d362d' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-mono" style={{ backgroundColor: e.type === 'Write' ? '#7cb87c20' : e.type === 'Bash' ? '#7ca8c920' : '#c9b87c20', color: e.type === 'Write' ? '#7cb87c' : e.type === 'Bash' ? '#7ca8c9' : '#c9b87c' }}>
                  {e.type === 'Write' ? 'W' : e.type === 'Bash' ? 'B' : 'M'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{e.file || e.cmd || e.msg}</div>
                  <div className="text-xs" style={{ color: '#6b635a' }}>{e.lines || (e.exit !== null ? `Exit ${e.exit}` : 'Running')}</div>
                </div>
                <span className="text-xs font-mono" style={{ color: '#6b635a' }}>{e.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 2: CARAMEL ORBIT - Floating Cards
// Centered dashboard with orbital layout
// ============================================
function CaramelOrbit({ currentPage, setCurrentPage, selectedProject, setSelectedProject, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal, setSelectedTask }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#faf6f1' }}>
      {/* Top Bar */}
      <header className="px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-3xl flex items-center justify-center text-2xl font-bold shadow-lg" style={{ backgroundColor: '#d4915c', color: '#fffcf7' }}>A</div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#3d3229' }}>AgentBoard</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#5d9a5d' }} />
              <p className="text-sm" style={{ color: '#9a8b7a' }}>All systems operational</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2.5 rounded-2xl font-medium text-sm transition-all hover:scale-105" style={{ backgroundColor: '#f0ebe4', color: '#3d3229' }}>⚙ Settings</button>
          <button onClick={() => setShowNewProjectModal(true)} className="px-5 py-2.5 rounded-2xl font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg" style={{ backgroundColor: '#d4915c', color: '#fffcf7' }}>+ New Project</button>
        </div>
      </header>

      {/* Central Content */}
      <main className="flex-1 px-8 pb-8">
        {/* Hero Card - Featured Project */}
        <div className="rounded-3xl p-8 mb-8 relative overflow-hidden" style={{ backgroundColor: '#d4915c' }}>
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-10" style={{ backgroundColor: '#fffcf7', transform: 'translate(40%, -40%)' }} />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10" style={{ backgroundColor: '#fffcf7', transform: 'translate(-40%, 40%)' }} />
          <div className="absolute top-8 right-8 w-32 h-32 rounded-full opacity-5" style={{ backgroundColor: '#fffcf7' }} />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fffcf7' }}>
                ⭐ Featured Project
              </span>
              <span className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: '#fffcf7' }} />
              <span className="text-sm opacity-80" style={{ color: '#fffcf7' }}>Active Session</span>
            </div>
            <h2 className="text-4xl font-bold mb-3" style={{ color: '#fffcf7' }}>{mockProjects[0]?.name}</h2>
            <p className="text-lg mb-8 opacity-90" style={{ color: '#fffcf7' }}>Powered by {mockProjects[0]?.agent}</p>

            <div className="grid grid-cols-4 gap-5 max-w-2xl">
              {[
                { label: 'Duration', value: '45m', icon: '⏱' },
                { label: 'Tokens', value: '12.3k', icon: '◇' },
                { label: 'Files', value: '8', icon: '📄' },
                { label: 'Tasks', value: '3/12', icon: '○' },
              ].map((stat, i) => (
                <div key={i} className="p-5 rounded-2xl text-center backdrop-blur-sm" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-2xl font-bold" style={{ color: '#fffcf7' }}>{stat.value}</div>
                  <div className="text-xs opacity-70" style={{ color: '#fffcf7' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Project Cards - Floating Grid */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold" style={{ color: '#3d3229' }}>Your Projects</h2>
          <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#f0ebe4', color: '#9a8b7a' }}>{mockProjects.length} projects</span>
        </div>
        <div className="grid grid-cols-4 gap-5 mb-8">
          {mockProjects.map(p => (
            <div
              key={p.id}
              onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
              onMouseEnter={() => setHoveredCard(p.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="p-6 rounded-3xl cursor-pointer transition-all duration-300"
              style={{
                backgroundColor: '#ffffff',
                border: hoveredCard === p.id ? '2px solid #d4915c' : '1px solid #e8e0d6',
                boxShadow: hoveredCard === p.id ? '0 20px 40px rgba(212,145,92,0.15)' : '0 4px 20px rgba(0,0,0,0.05)',
                transform: hoveredCard === p.id ? 'translateY(-8px) rotate(1deg)' : 'translateY(0)',
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-md" style={{ backgroundColor: '#d4915c', color: '#fffcf7' }}>
                  {p.agent === 'Claude Code' ? 'C' : p.agent === 'OpenCode' ? 'O' : 'G'}
                </div>
                <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: p.status === 'active' ? '#5d9a5d20' : '#f0ebe4', color: p.status === 'active' ? '#5d9a5d' : '#9a8b7a' }}>
                  {p.status}
                </span>
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ color: '#3d3229' }}>{p.name}</h3>
              <p className="text-sm mb-4" style={{ color: '#9a8b7a' }}>{p.agent} · {p.tasks} tasks</p>

              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1.5" style={{ color: '#9a8b7a' }}>
                  <span>Progress</span>
                  <span style={{ color: '#d4915c' }}>{p.progress}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#f0ebe4' }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${p.progress}%`, backgroundColor: '#d4915c' }}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center pt-3" style={{ borderTop: '1px solid #e8e0d6' }}>
                <span className="text-xs" style={{ color: '#9a8b7a' }}>{p.tokens}</span>
                <span className="text-xs font-medium px-2 py-0.5 rounded-lg" style={{ backgroundColor: '#f0ebe4', color: '#d4915c' }}>Open →</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-3 gap-6">
          {/* Tasks */}
          <div className="col-span-2 p-6 rounded-3xl" style={{ backgroundColor: '#ffffff', border: '1px solid #e8e0d6' }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg" style={{ color: '#3d3229' }}>Active Tasks</h3>
              <button className="text-sm px-3 py-1.5 rounded-xl font-medium" style={{ backgroundColor: '#f0ebe4', color: '#9a8b7a' }}>View all →</button>
            </div>
            <div className="space-y-3">
              {tasks.filter(t => t.status === 'in_progress').map(t => (
                <div key={t.id} className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all hover:scale-102 hover:shadow-md" style={{ backgroundColor: '#faf6f1' }}>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-sm" style={{ backgroundColor: '#d4915c', color: '#fffcf7' }}>
                    {t.agent[0]}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold" style={{ color: '#3d3229' }}>{t.title}</div>
                    <div className="text-sm" style={{ color: '#9a8b7a' }}>{t.project}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium" style={{ color: '#d4915c' }}>{t.time}</span>
                    <div className="text-xs" style={{ color: '#9a8b7a' }}>{t.tokens}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div className="p-6 rounded-3xl" style={{ backgroundColor: '#ffffff', border: '1px solid #e8e0d6' }}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg" style={{ color: '#3d3229' }}>Live Events</h3>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#5d9a5d' }} />
            </div>
            <div className="space-y-3">
              {mockEvents.slice(0, 5).map((e: Event, i: number) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ backgroundColor: '#faf6f1' }}>
                  <span className="text-xs font-mono w-12 pt-1" style={{ color: '#9a8b7a' }}>{e.time}</span>
                  <span className="px-2 py-0.5 rounded text-xs font-medium mt-0.5" style={{ backgroundColor: '#d4915c20', color: '#d4915c' }}>{e.type}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate" style={{ color: '#3d3229' }}>{e.file || e.cmd}</div>
                    {e.lines && <div className="text-xs" style={{ color: '#5d9a5d' }}>{e.lines}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 3: ESPRESSO TERMINAL - CLI Style
// Terminal aesthetic with monospace
// ============================================
function EspressoTerminal({ currentPage, setCurrentPage, selectedProject, setSelectedProject, tasks, mockEvents, mockProjects }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[] }) {
  const [cmd, setCmd] = useState('')
  const [cursorVisible, setCursorVisible] = useState(true)

  useState(() => {
    const interval = setInterval(() => setCursorVisible(v => !v), 530)
    return () => clearInterval(interval)
  })

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#0d0b0a', color: '#e8e2dc', fontFamily: 'JetBrains Mono, Fira Code, monospace' }}>
      {/* Title Bar */}
      <header className="px-4 py-3 flex items-center gap-4" style={{ backgroundColor: '#151311', borderBottom: '1px solid #2d2824' }}>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9a6b6b' }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9a8a6b' }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#6b9a6b' }} />
        </div>
        <span className="text-sm" style={{ color: '#5a544e' }}>agentboard — /workspace/{currentPage}</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#1f1b18', color: '#6b9a6b' }}>
            ● {mockProjects.filter(p => p.status === 'active').length} active
          </span>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* File Tree */}
        <aside className="w-64 p-5 text-sm flex flex-col" style={{ backgroundColor: '#151311', borderRight: '1px solid #2d2824' }}>
          <div className="mb-5 text-xs tracking-widest" style={{ color: '#5a544e' }}>~/PROJECTS</div>
          {mockProjects.map(p => (
            <div
              key={p.id}
              onClick={() => setSelectedProject(p.id)}
              className="py-2 px-3 rounded-lg cursor-pointer transition-all text-sm mb-1"
              style={{ backgroundColor: selectedProject === p.id ? '#1f1b18' : 'transparent', color: selectedProject === p.id ? '#b8956e' : '#8a8078' }}
            >
              <span style={{ color: selectedProject === p.id ? '#6b9a6b' : '#5a544e' }}>drwxr-xr-x</span>{' '}
              <span className="underline">{p.name.toLowerCase().replace(/ /g, '-').slice(0, 16)}</span>
              {p.status === 'active' && <span className="ml-2 text-xs" style={{ color: '#6b9a6b' }}>[running]</span>}
            </div>
          ))}

          <div className="mt-auto pt-5" style={{ borderTop: '1px solid #2d2824' }}>
            <div className="text-xs tracking-widest mb-3" style={{ color: '#5a544e' }}>SYSTEM</div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span style={{ color: '#5a544e' }}>Memory</span>
                <span style={{ color: '#8a8078' }}>42.3 MB</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: '#5a544e' }}>Uptime</span>
                <span style={{ color: '#8a8078' }}>2h 34m</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Terminal */}
        <main className="flex-1 p-6 text-sm overflow-auto">
          {/* Welcome */}
          <div className="mb-8">
            <div className="mb-2">
              <span style={{ color: '#6b9a6b' }}>$</span> <span style={{ color: '#8a8078' }}>agentboard status</span>
            </div>
            <div className="text-xs ml-4" style={{ color: '#5a544e' }}>Version 1.0.0 — Type 'help' for commands</div>
          </div>

          {/* Status Lines */}
          <div className="mb-10 ml-4 space-y-2">
            <div className="flex items-center gap-3">
              <span style={{ color: '#6b9a6b' }}>●</span>
              <span style={{ color: '#e8e2dc' }}>{mockProjects.filter(p => p.status === 'active').length}</span>
              <span style={{ color: '#5a544e' }}>active sessions</span>
            </div>
            <div className="flex items-center gap-3">
              <span style={{ color: '#9a8a6b' }}>●</span>
              <span style={{ color: '#e8e2dc' }}>{tasks.filter(t => t.status !== 'done').length}</span>
              <span style={{ color: '#5a544e' }}>pending tasks</span>
            </div>
            <div className="flex items-center gap-3">
              <span style={{ color: '#6b8a9a' }}>●</span>
              <span style={{ color: '#e8e2dc' }}>96.0k</span>
              <span style={{ color: '#5a544e' }}>tokens today</span>
            </div>
          </div>

          {/* Events Log */}
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <span style={{ color: '#5a544e' }}>$</span>
              <span style={{ color: '#8a8078' }}>agentboard events --tail --format=json</span>
            </div>
            <div className="rounded-lg p-4 ml-4" style={{ backgroundColor: '#151311' }}>
              {mockEvents.map((e: Event, i: number) => (
                <div key={i} className="flex gap-4 py-1.5 text-sm" style={{ borderBottom: i < mockEvents.length - 1 ? '1px solid #1f1b18' : 'none' }}>
                  <span style={{ color: '#3d362f' }}>[{e.time}]</span>
                  <span className="w-16 text-right" style={{ color: e.type === 'Write' ? '#6b9a6b' : e.type === 'Bash' ? '#6b8a9a' : '#9a8a6b' }}>
                    {e.type}
                  </span>
                  <span style={{ color: '#e8e2dc' }}>{e.file || e.cmd || e.msg}</span>
                  {e.lines && <span style={{ color: '#6b9a6b' }}>{e.lines}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <span style={{ color: '#5a544e' }}>$</span>
              <span style={{ color: '#8a8078' }}>agentboard tasks --project {mockProjects.find(p => p.id === selectedProject)?.name?.toLowerCase().replace(/ /g, '-')}</span>
            </div>
            <div className="rounded-lg p-4 ml-4" style={{ backgroundColor: '#151311' }}>
              {tasks.slice(0, 5).map(t => (
                <div key={t.id} className="flex items-center gap-4 py-1.5 text-sm" style={{ borderBottom: '1px solid #1f1b18' }}>
                  <span className="w-4" style={{ color: t.status === 'done' ? '#6b9a6b' : t.status === 'in_progress' ? '#9a8a6b' : '#5a544e' }}>
                    {t.status === 'done' ? '✓' : t.status === 'in_progress' ? '●' : '○'}
                  </span>
                  <span className="flex-1" style={{ color: t.status === 'done' ? '#5a544e' : '#e8e2dc', textDecoration: t.status === 'done' ? 'line-through' : 'none' }}>
                    {t.title}
                  </span>
                  <span style={{ color: '#5a544e' }}>{t.agent}</span>
                  <span style={{ color: '#3d362f' }}>@{t.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Command Input */}
          <div className="flex items-center gap-2 pt-4 ml-4" style={{ borderTop: '1px solid #2d2824' }}>
            <span style={{ color: '#6b9a6b' }}>$</span>
            <input
              type="text"
              value={cmd}
              onChange={(e) => setCmd(e.target.value)}
              placeholder="Type a command... (try 'help')"
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: '#e8e2dc' }}
            />
            <span
              className="w-2 h-5"
              style={{ backgroundColor: '#e8e2dc', opacity: cursorVisible ? 1 : 0 }}
            />
          </div>
        </main>

        {/* Right Panel */}
        <aside className="w-72 p-5 text-sm flex flex-col" style={{ backgroundColor: '#151311', borderLeft: '1px solid #2d2824' }}>
          <div className="mb-5 text-xs tracking-widest" style={{ color: '#5a544e' }}>QUICK STATS</div>

          <div className="space-y-5">
            {[
              { label: 'Projects', value: mockProjects.length, color: '#b8956e' },
              { label: 'Tasks', value: tasks.length, color: '#9a8a6b' },
              { label: 'Tokens', value: '96k', color: '#6b8a9a' },
              { label: 'Events', value: mockEvents.length, color: '#6b9a6b' },
            ].map(stat => (
              <div key={stat.label} className="p-4 rounded-lg" style={{ backgroundColor: '#1f1b18' }}>
                <div className="text-xs mb-2" style={{ color: '#5a544e' }}>{stat.label}</div>
                <div className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Agent Status */}
          <div className="mt-auto pt-5" style={{ borderTop: '1px solid #2d2824' }}>
            <div className="text-xs tracking-widest mb-3" style={{ color: '#5a544e' }}>AGENTS</div>
            <div className="space-y-2">
              {[
                { name: 'Claude Code', status: 'active', color: '#6b9a6b' },
                { name: 'OpenCode', status: 'idle', color: '#5a544e' },
                { name: 'Gemini CLI', status: 'active', color: '#6b9a6b' },
              ].map(agent => (
                <div key={agent.name} className="flex items-center gap-3">
                  <span style={{ color: agent.color }}>{agent.status === 'active' ? '●' : '○'}</span>
                  <span style={{ color: '#8a8078' }}>{agent.name}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

// ============================================
// VARIANT 4: LATTE MOSAIC - Masonry Grid
// Asymmetric bento grid with dramatic layout
// ============================================
function LatteMosaic({ currentPage, setCurrentPage, selectedProject, setSelectedProject, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const currentProject = mockProjects.find(p => p.id === selectedProject)

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#f5f0e8' }}>
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-3xl flex items-center justify-center text-3xl font-bold shadow-lg" style={{ backgroundColor: '#a67c52', color: '#fffcf7' }}>A</div>
          <div>
            <h1 className="text-3xl font-bold" style={{ color: '#2d2620' }}>Latte Mosaic</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#6b956b' }} />
              <p className="text-sm" style={{ color: '#8a8075' }}>AgentBoard · Dashboard</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {['Projects', 'Tasks', 'Events', 'Settings'].map((item, i) => (
            <button
              key={item}
              onClick={() => setCurrentPage(['dashboard', 'task', 'events', 'dashboard'][i])}
              className="px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all hover:scale-105"
              style={{
                backgroundColor: i === 0 ? '#a67c52' : 'transparent',
                color: i === 0 ? '#fffcf7' : '#5a5045',
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      {/* Mosaic Grid */}
      <div className="grid grid-cols-12 grid-rows-6 gap-5" style={{ height: 'calc(100vh - 14rem)' }}>
        {/* Large Project Card */}
        <div
          className="col-span-8 row-span-3 p-8 rounded-3xl cursor-pointer transition-all duration-300"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5ddd2',
            transform: hoveredCard === 0 ? 'scale(1.02)' : 'scale(1)',
            boxShadow: hoveredCard === 0 ? '0 30px 60px rgba(0,0,0,0.1)' : '0 4px 20px rgba(0,0,0,0.05)',
          }}
          onMouseEnter={() => setHoveredCard(0)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: '#a67c5220', color: '#a67c52' }}>⭐ Featured</span>
              <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#6b956b20', color: '#6b956b' }}>● Active</span>
            </div>
            <button className="text-sm px-4 py-2 rounded-xl font-medium" style={{ backgroundColor: '#f5f0e8', color: '#5a5045' }}>Open →</button>
          </div>

          <div className="text-5xl font-bold mb-3 tracking-tight" style={{ color: '#2d2620' }}>{currentProject?.name}</div>
          <p className="text-xl mb-10" style={{ color: '#8a8075' }}>Powered by {currentProject?.agent}</p>

          <div className="grid grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="text-xs font-medium mb-2" style={{ color: '#8a8075' }}>Progress</div>
              <div className="text-4xl font-bold" style={{ color: '#a67c52' }}>{currentProject?.progress}%</div>
              <div className="h-2 mt-3 rounded-full overflow-hidden" style={{ backgroundColor: '#e5ddd2' }}>
                <div className="h-full rounded-full" style={{ width: `${currentProject?.progress}%`, backgroundColor: '#a67c52' }} />
              </div>
            </div>
            <div className="p-5 rounded-2xl" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="text-xs font-medium mb-2" style={{ color: '#8a8075' }}>Tasks Done</div>
              <div className="text-4xl font-bold" style={{ color: '#a67c52' }}>{currentProject?.tasks}</div>
              <div className="text-sm mt-2" style={{ color: '#8a8075' }}>of {currentProject?.tasks} total</div>
            </div>
            <div className="p-5 rounded-2xl" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="text-xs font-medium mb-2" style={{ color: '#8a8075' }}>Time Spent</div>
              <div className="text-4xl font-bold" style={{ color: '#a67c52' }}>3h</div>
              <div className="text-sm mt-2" style={{ color: '#6b956b' }}>↑ On track</div>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="col-span-4 row-span-2 p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden" style={{ backgroundColor: '#a67c52', color: '#fffcf7' }}>
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10" style={{ backgroundColor: '#fffcf7', transform: 'translate(30%, -30%)' }} />
          <div className="relative z-10">
            <div className="text-sm font-medium opacity-80">Tokens Today</div>
          </div>
          <div className="relative z-10">
            <div className="text-6xl font-bold tracking-tight">96k</div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm opacity-80">↑ 12% from yesterday</span>
            </div>
          </div>
        </div>

        {/* Agents Card */}
        <div
          className="col-span-4 row-span-2 p-6 rounded-3xl transition-all duration-300"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5ddd2',
            transform: hoveredCard === 1 ? 'scale(1.02)' : 'scale(1)',
            boxShadow: hoveredCard === 1 ? '0 20px 40px rgba(0,0,0,0.08)' : '0 4px 20px rgba(0,0,0,0.03)',
          }}
          onMouseEnter={() => setHoveredCard(1)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <h3 className="font-bold text-lg mb-5" style={{ color: '#2d2620' }}>Active Agents</h3>
          <div className="flex -space-x-4 mb-6">
            {[
              { name: 'Claude', color: '#6b956b', status: 'active' },
              { name: 'Open', color: '#5a7a9a', status: 'idle' },
              { name: 'Gemini', color: '#a6906b', status: 'active' },
            ].map((agent, i) => (
              <div
                key={i}
                className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold cursor-pointer hover:scale-110 hover:z-10 transition-all ring-4 ring-white"
                style={{ backgroundColor: agent.color, color: '#fffcf7' }}
              >
                {agent.name[0]}
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {[
              { name: 'Claude Code', status: '● Active', color: '#6b956b' },
              { name: 'OpenCode', status: '○ Idle', color: '#8a8075' },
              { name: 'Gemini CLI', status: '● Active', color: '#6b956b' },
            ].map((agent, i) => (
              <div key={i} className="flex items-center justify-between py-2 px-3 rounded-xl" style={{ backgroundColor: '#f5f0e8' }}>
                <span className="font-medium text-sm" style={{ color: '#2d2620' }}>{agent.name}</span>
                <span className="text-sm" style={{ color: agent.color }}>{agent.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Projects List */}
        <div
          className="col-span-5 row-span-3 p-6 rounded-3xl overflow-auto transition-all duration-300"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5ddd2',
            transform: hoveredCard === 2 ? 'scale(1.01)' : 'scale(1)',
          }}
          onMouseEnter={() => setHoveredCard(2)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-lg" style={{ color: '#2d2620' }}>All Projects</h3>
            <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#f5f0e8', color: '#8a8075' }}>{mockProjects.length}</span>
          </div>
          <div className="space-y-3">
            {mockProjects.map(p => (
              <div
                key={p.id}
                onClick={() => setSelectedProject(p.id)}
                className="p-4 rounded-2xl cursor-pointer transition-all hover:scale-102"
                style={{ backgroundColor: selectedProject === p.id ? '#f5f0e8' : 'transparent', border: selectedProject === p.id ? '2px solid #a67c52' : '1px solid #e5ddd2' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#a67c52', color: '#fffcf7' }}>
                      {p.name[0]}
                    </div>
                    <span className="font-semibold" style={{ color: '#2d2620' }}>{p.name}</span>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: p.status === 'active' ? '#6b956b20' : '#c9b8a020', color: p.status === 'active' ? '#6b956b' : '#8a8075' }}>
                    {p.status}
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#ebe5db' }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${p.progress}%`, backgroundColor: '#a67c52' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events */}
        <div
          className="col-span-7 row-span-3 p-6 rounded-3xl overflow-auto transition-all duration-300"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5ddd2',
            transform: hoveredCard === 3 ? 'scale(1.01)' : 'scale(1)',
          }}
          onMouseEnter={() => setHoveredCard(3)}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <h3 className="font-bold text-lg" style={{ color: '#2d2620' }}>Live Events</h3>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#6b956b' }} />
            </div>
            <span className="text-xs font-medium px-3 py-1 rounded-xl" style={{ backgroundColor: '#f5f0e8', color: '#8a8075' }}>Real-time</span>
          </div>
          <div className="space-y-3">
            {mockEvents.map((e: Event, i: number) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl transition-all hover:scale-102" style={{ backgroundColor: '#f5f0e8' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold" style={{ backgroundColor: e.type === 'Write' ? '#6b956b20' : e.type === 'Bash' ? '#5a7a9a20' : '#a6906b20', color: e.type === 'Write' ? '#6b956b' : e.type === 'Bash' ? '#5a7a9a' : '#a6906b' }}>
                  {e.type === 'Write' ? 'W' : e.type === 'Bash' ? 'B' : 'M'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate" style={{ color: '#2d2620' }}>{e.file || e.cmd || e.msg}</div>
                  <div className="text-xs" style={{ color: '#8a8075' }}>{e.lines || 'No additional info'}</div>
                </div>
                <span className="text-xs font-mono" style={{ color: '#8a8075' }}>{e.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-span-12 p-5 rounded-3xl flex items-center justify-center gap-4" style={{ backgroundColor: '#ffffff', border: '1px solid #e5ddd2' }}>
          {[
            { label: '+ New Project', action: () => setShowNewProjectModal(true), primary: true },
            { label: '+ New Task', action: () => {}, primary: false },
            { label: '+ New Agent', action: () => {}, primary: false },
          ].map((btn, i) => (
            <button
              key={i}
              onClick={btn.action}
              className="px-8 py-4 rounded-2xl font-semibold text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: btn.primary ? '#a67c52' : '#f5f0e8', color: btn.primary ? '#fffcf7' : '#5a5045' }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ============================================
// VARIANT 5: HAZELNUT FOCUS - Master Detail
// Vertical split with focus mode
// ============================================
function HazelnutFocus({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal, viewMode, setViewMode, searchQuery, setSearchQuery }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any; viewMode: any; setViewMode: any; searchQuery: any; setSearchQuery: any }) {
  const [activeTab, setActiveTab] = useState(0)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const filteredProjects = mockProjects.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  const currentProject = mockProjects.find(p => p.id === selectedProject)
  const projectTasks = tasks.filter(t => t.project === currentProject?.name)

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#1f1b17' }}>
      {/* Left Panel - Project List */}
      <aside className="w-80 flex flex-col" style={{ backgroundColor: '#28231e', borderRight: '1px solid #3d362f' }}>
        <div className="p-5" style={{ borderBottom: '1px solid #3d362f' }}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold shadow-lg" style={{ backgroundColor: '#c4966a', color: '#1f1b17' }}>A</div>
              <div>
                <span className="font-bold text-lg block">AgentBoard</span>
                <span className="text-xs" style={{ color: '#6a625a' }}>Focus Mode</span>
              </div>
            </div>
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-xl font-bold hover:scale-110 transition-all"
              style={{ backgroundColor: '#c4966a', color: '#1f1b17' }}
            >
              +
            </button>
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: '#6a625a' }}>🔍</span>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={{ backgroundColor: '#322c26', color: '#f0ebe4', border: '1px solid #3d362f' }}
            />
          </div>
        </div>

        {/* Project List */}
        <div className="flex-1 overflow-auto p-3">
          <div className="text-xs font-medium mb-3 px-3" style={{ color: '#6a625a' }}>PROJECTS ({filteredProjects.length})</div>
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedProject(p.id)}
              onMouseEnter={() => setHoveredProject(p.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="p-4 mb-2 rounded-2xl cursor-pointer transition-all duration-200"
              style={{
                backgroundColor: selectedProject === p.id ? '#38322b' : hoveredProject === p.id ? '#322c26' : 'transparent',
                borderLeft: selectedProject === p.id ? '4px solid #c4966a' : '4px solid transparent',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#c4966a', color: '#1f1b17' }}>
                    {p.name[0]}
                  </div>
                  <span className="font-semibold">{p.name}</span>
                </div>
                <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: p.status === 'active' ? '#7aa87a20' : '#6a625a20', color: p.status === 'active' ? '#7aa87a' : '#6a625a' }}>
                  {p.status}
                </span>
              </div>
              <div className="text-sm mb-3" style={{ color: '#6a625a' }}>{p.agent}</div>
              <div className="flex items-center gap-3 text-xs" style={{ color: '#6a625a' }}>
                <span>{p.tasks} tasks</span>
                <span>·</span>
                <span>{p.tokens}</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#3d362f' }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${p.progress}%`, backgroundColor: p.status === 'active' ? '#c4966a' : '#6a625a' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Active Agents */}
        <div className="p-4" style={{ borderTop: '1px solid #3d362f' }}>
          <div className="text-xs font-medium mb-3" style={{ color: '#6a625a' }}>ACTIVE AGENTS</div>
          <div className="flex gap-3">
            {[
              { name: 'Claude', color: '#7aa87a' },
              { name: 'Gemini', color: '#a8987a' },
            ].map((agent, i) => (
              <div key={i} className="flex-1 flex items-center gap-2 p-3 rounded-xl" style={{ backgroundColor: '#322c26' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: agent.color, color: '#1f1b17' }}>
                  {agent.name[0]}
                </div>
                <div>
                  <div className="text-xs font-medium">{agent.name}</div>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: agent.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Panel - Detail View */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6" style={{ borderBottom: '1px solid #3d362f' }}>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">{currentProject?.name || 'Select a Project'}</h1>
              <div className="flex items-center gap-3 mt-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#7aa87a20', color: '#7aa87a' }}>
                  ● {currentProject?.status || 'Unknown'}
                </span>
                <span className="text-sm" style={{ color: '#6a625a' }}>
                  Powered by {currentProject?.agent}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 rounded-xl text-sm font-medium" style={{ backgroundColor: '#322c26', color: '#f0ebe4' }}>
                Share
              </button>
              <button className="px-4 py-2 rounded-xl text-sm font-bold" style={{ backgroundColor: '#c4966a', color: '#1f1b17' }}>
                Open →
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-6" style={{ borderBottom: '1px solid #3d362f' }}>
          {['Overview', 'Tasks', 'Events', 'Files'].map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className="px-6 py-4 text-sm font-medium transition-all relative"
              style={{ color: activeTab === i ? '#f0ebe4' : '#6a625a' }}
            >
              {tab}
              {activeTab === i && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5" style={{ backgroundColor: '#c4966a' }} />
              )}
            </button>
          ))}
        </div>

        <div className="flex-1 p-6 overflow-auto">
          <div className="max-w-4xl">
            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Tasks', value: currentProject?.tasks || 0, icon: '○', color: '#c4966a' },
                { label: 'Completed', value: projectTasks.filter(t => t.status === 'done').length, icon: '✓', color: '#7aa87a' },
                { label: 'In Progress', value: projectTasks.filter(t => t.status === 'in_progress').length, icon: '◐', color: '#a8987a' },
                { label: 'Tokens', value: currentProject?.tokens || '0', icon: '◇', color: '#7a98a8' },
              ].map((stat, i) => (
                <div key={i} className="p-5 rounded-2xl transition-all hover:scale-102" style={{ backgroundColor: '#28231e', border: '1px solid #3d362f' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: stat.color }}>{stat.icon}</span>
                    <span className="text-xs" style={{ color: '#6a625a' }}>{stat.label}</span>
                  </div>
                  <div className="text-3xl font-bold" style={{ color: '#f0ebe4' }}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="p-6 rounded-2xl mb-6" style={{ backgroundColor: '#28231e', border: '1px solid #3d362f' }}>
              <div className="flex items-center justify-between mb-4">
                <span className="font-semibold" style={{ color: '#f0ebe4' }}>Overall Progress</span>
                <span className="text-xl font-bold" style={{ color: '#c4966a' }}>{currentProject?.progress || 0}%</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ backgroundColor: '#3d362f' }}>
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${currentProject?.progress || 0}%`, backgroundColor: '#c4966a' }}
                />
              </div>
            </div>

            {/* Tasks */}
            {activeTab === 0 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Recent Tasks</h2>
                <div className="space-y-3">
                  {projectTasks.slice(0, 4).map((t) => (
                    <div key={t.id} className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-102" style={{ backgroundColor: '#28231e', border: '1px solid #3d362f' }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold" style={{ backgroundColor: t.status === 'done' ? '#7aa87a' : '#322c26', color: t.status === 'done' ? '#1f1b17' : '#c4966a' }}>
                        {t.status === 'done' ? '✓' : t.agent[0]}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium" style={{ color: '#f0ebe4' }}>{t.title}</div>
                        <div className="text-xs" style={{ color: '#6a625a' }}>{t.agent} · {t.time}</div>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: '#322c26', color: '#6a625a' }}>{t.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Events */}
            {activeTab === 2 && (
              <div>
                <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {mockEvents.slice(0, 5).map((e: Event, i: number) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl" style={{ backgroundColor: '#28231e', border: '1px solid #3d362f' }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold" style={{ backgroundColor: '#322c26', color: '#c4966a' }}>
                        {e.type === 'Write' ? 'W' : e.type === 'Bash' ? 'B' : 'M'}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium" style={{ color: '#f0ebe4' }}>{e.file || e.cmd || e.msg}</div>
                        <div className="text-xs mt-1" style={{ color: '#6a625a' }}>{e.lines || 'No additional info'}</div>
                      </div>
                      <span className="text-xs font-mono" style={{ color: '#6a625a' }}>{e.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 6: MACCHIATO EDITORIAL - Magazine
// Horizontal scrolling magazine style
// ============================================
function MacchiatoEditorial({ currentPage, setCurrentPage, selectedProject, setSelectedProject, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#2a2420' }}>
      {/* Editorial Header */}
      <header className="px-12 py-8" style={{ borderBottom: '1px solid #4a4138' }}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs tracking-[0.3em] mb-2" style={{ color: '#7a6d60' }}>◈ HOMELAB DASHBOARD</div>
            <h1 className="text-5xl font-bold tracking-tight" style={{ color: '#f8f4ef' }}>AgentBoard</h1>
          </div>
          <div className="flex items-center gap-8">
            <nav className="flex gap-8">
              {['Dashboard', 'Projects', 'Tasks', 'Events'].map((item, i) => (
                <button
                  key={item}
                  onClick={() => setCurrentPage(['dashboard', 'kanban', 'task', 'events'][i])}
                  className="text-sm font-medium tracking-wide transition-all relative"
                  style={{ color: i === 0 ? '#f8f4ef' : '#7a6d60' }}
                >
                  {item}
                  {i === 0 && <div className="absolute -bottom-1 left-0 right-0 h-0.5" style={{ backgroundColor: '#daa56a' }} />}
                </button>
              ))}
            </nav>
            <button onClick={() => setShowNewProjectModal(true)} className="px-6 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all hover:scale-105" style={{ backgroundColor: '#daa56a', color: '#2a2420' }}>
              + New Project
            </button>
          </div>
        </div>
      </header>

      {/* Horizontal Scroll Content */}
      <main className="flex gap-8 p-12 overflow-x-auto" style={{ height: 'calc(100vh - 10rem)' }}>
        {/* Featured Project */}
        <div
          className="w-[520px] flex-shrink-0 rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer"
          style={{
            backgroundColor: '#342d28',
            transform: hoveredCard === 0 ? 'translateY(-8px) scale(1.02)' : 'translateY(0)',
            boxShadow: hoveredCard === 0 ? '0 40px 80px rgba(0,0,0,0.4)' : '0 4px 20px rgba(0,0,0,0.2)',
          }}
          onMouseEnter={() => setHoveredCard(0)}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => { setSelectedProject(mockProjects[0].id); setCurrentPage('kanban'); }}
        >
          <div className="p-10 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs tracking-[0.2em]" style={{ color: '#daa56a' }}>◈ FEATURED</span>
              <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: '#8ab88a20', color: '#8ab88a' }}>● {mockProjects[0].status}</span>
            </div>
            <div className="text-4xl font-bold mb-3 leading-tight" style={{ color: '#f8f4ef' }}>{mockProjects[0].name}</div>
            <p className="text-lg mb-8" style={{ color: '#b8a99a' }}>Managed by <span className="font-semibold" style={{ color: '#daa56a' }}>{mockProjects[0].agent}</span></p>

            <div className="flex-1">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm" style={{ color: '#b8a99a' }}>Overall Progress</span>
                <span className="text-2xl font-bold" style={{ color: '#daa56a' }}>{mockProjects[0].progress}%</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden mb-8" style={{ backgroundColor: '#4a4138' }}>
                <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${mockProjects[0].progress}%`, backgroundColor: '#daa56a' }} />
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Tasks', value: mockProjects[0].tasks, icon: '○' },
                  { label: 'Tokens', value: mockProjects[0].tokens, icon: '◇' },
                  { label: 'Files', value: '24', icon: '▢' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-2xl text-center" style={{ backgroundColor: '#3e352e' }}>
                    <div className="text-2xl font-bold mb-1" style={{ color: '#f8f4ef' }}>{stat.value}</div>
                    <div className="text-xs" style={{ color: '#7a6d60' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Column */}
        <div className="w-80 flex-shrink-0 flex flex-col">
          <div className="text-xs tracking-[0.2em] mb-5" style={{ color: '#7a6d60' }}>◆ TODAY'S METRICS</div>
          <div className="space-y-4 flex-1">
            {[
              { label: 'Active Sessions', value: '3', icon: '◉', color: '#8ab88a' },
              { label: 'Tasks Completed', value: '8', icon: '✓', color: '#daa56a' },
              { label: 'Tokens Used', value: '96k', icon: '◇', color: '#7ca8c9' },
              { label: 'Events Logged', value: mockEvents.length.toString(), icon: '◆', color: '#c98a8a' },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl transition-all duration-300 cursor-pointer"
                style={{
                  backgroundColor: '#342d28',
                  transform: hoveredCard === i + 1 ? 'scale(1.03)' : 'scale(1)',
                }}
                onMouseEnter={() => setHoveredCard(i + 1)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs tracking-wide" style={{ color: '#7a6d60' }}>{stat.label}</span>
                  <span style={{ color: stat.color }}>{stat.icon}</span>
                </div>
                <div className="text-4xl font-bold" style={{ color: '#f8f4ef' }}>{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Column */}
        <div className="w-96 flex-shrink-0 flex flex-col">
          <div className="text-xs tracking-[0.2em] mb-5" style={{ color: '#7a6d60' }}>◆ ALL PROJECTS</div>
          <div className="space-y-4 flex-1">
            {mockProjects.slice(1).map((p, idx) => (
              <div
                key={p.id}
                onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                className="p-6 rounded-2xl cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor: '#342d28',
                  transform: hoveredCard === idx + 10 ? 'translateX(8px) scale(1.02)' : 'translateX(0)',
                  borderLeft: hoveredCard === idx + 10 ? '4px solid #daa56a' : '4px solid transparent',
                }}
                onMouseEnter={() => setHoveredCard(idx + 10)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-lg" style={{ color: '#f8f4ef' }}>{p.name}</h3>
                  <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ backgroundColor: p.status === 'active' ? '#8ab88a20' : '#6a625a20', color: p.status === 'active' ? '#8ab88a' : '#7a6d60' }}>
                    {p.status}
                  </span>
                </div>
                <p className="text-sm mb-4" style={{ color: '#7a6d60' }}>{p.agent}</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#4a4138' }}>
                    <div className="h-full rounded-full" style={{ width: `${p.progress}%`, backgroundColor: '#daa56a' }} />
                  </div>
                  <span className="text-sm font-medium" style={{ color: '#daa56a' }}>{p.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events Column */}
        <div className="w-80 flex-shrink-0 flex flex-col">
          <div className="flex items-center gap-3 mb-5">
            <div className="text-xs tracking-[0.2em]" style={{ color: '#7a6d60' }}>◆ LIVE FEED</div>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#8ab88a' }} />
          </div>
          <div className="space-y-3 flex-1 overflow-auto">
            {mockEvents.map((e: Event, i: number) => (
              <div
                key={i}
                className="p-4 rounded-2xl transition-all duration-200"
                style={{ backgroundColor: '#342d28' }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs px-3 py-1 rounded-lg font-medium" style={{ backgroundColor: '#3e352e', color: '#daa56a' }}>{e.type}</span>
                  <span className="text-xs font-mono" style={{ color: '#7a6d60' }}>{e.time}</span>
                </div>
                <div className="text-sm leading-relaxed" style={{ color: '#b8a99a' }}>{e.file || e.cmd || e.msg}</div>
                {e.lines && <div className="text-xs mt-2" style={{ color: '#8ab88a' }}>+{e.lines}</div>}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 7: AMERICANO DENSE - Spreadsheet
// Dense table-based layout
// ============================================
function AmericanoDense({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal, searchQuery, setSearchQuery, moveTask }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any; searchQuery: any; setSearchQuery: any; moveTask: any }) {
  const [activeFilter, setActiveFilter] = useState(0)
  const [sortBy, setSortBy] = useState<'title' | 'status' | 'agent' | 'time'>('title')
  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase())
    const filterMatch = activeFilter === 0 ? true : activeFilter === 1 ? t.status !== 'done' : activeFilter === 2 ? t.status === 'done' : true
    return matchesSearch && filterMatch
  })

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f8f5f0' }}>
      {/* Compact Header */}
      <header className="px-6 py-4 flex items-center justify-between" style={{ backgroundColor: '#ffffff', borderBottom: '2px solid #ddd7ce' }}>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shadow-md" style={{ backgroundColor: '#9a7a52', color: '#fffcf7' }}>A</div>
            <div>
              <span className="font-bold text-lg" style={{ color: '#3a332a' }}>AgentBoard</span>
              <div className="text-xs" style={{ color: '#9a8d7e' }}>Spreadsheet View</div>
            </div>
          </div>
          <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid #ddd7ce' }}>
            {['All', 'Active', 'Done', 'Archived'].map((filter, i) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(i)}
                className="px-5 py-2 text-xs font-semibold transition-all"
                style={{
                  backgroundColor: activeFilter === i ? '#9a7a52' : 'transparent',
                  color: activeFilter === i ? '#fffcf7' : '#6a5f52',
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: '#9a8d7e' }}>🔍</span>
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl text-xs outline-none w-48"
              style={{ backgroundColor: '#ebe7e0', color: '#3a332a', border: '1px solid #ddd7ce' }}
            />
          </div>
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="px-5 py-2 rounded-xl text-xs font-bold"
            style={{ backgroundColor: '#9a7a52', color: '#fffcf7' }}
          >
            + Add Task
          </button>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="px-6 py-3 flex items-center gap-6" style={{ backgroundColor: '#f0ebe4', borderBottom: '1px solid #ddd7ce' }}>
        {[
          { label: 'Total', value: tasks.length },
          { label: 'Active', value: tasks.filter(t => t.status !== 'done').length },
          { label: 'Done', value: tasks.filter(t => t.status === 'done').length },
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-xs" style={{ color: '#9a8d7e' }}>{stat.label}:</span>
            <span className="text-sm font-bold" style={{ color: '#3a332a' }}>{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <main className="flex-1 overflow-auto">
        <table className="w-full text-sm">
          <thead className="sticky top-0 z-10" style={{ backgroundColor: '#ffffff' }}>
            <tr style={{ borderBottom: '2px solid #ddd7ce' }}>
              {[
                { label: 'Task', key: 'title' as const },
                { label: 'Status', key: 'status' as const },
                { label: 'Agent', key: 'agent' as const },
                { label: 'Project', key: 'title' as const },
                { label: 'Time', key: 'time' as const },
                { label: 'Tokens', key: 'title' as const },
                { label: 'Actions', key: 'title' as const },
              ].map((col, i) => (
                <th
                  key={col.key}
                  onClick={() => col.key !== 'title' && setSortBy(col.key)}
                  className="text-left px-5 py-4 font-semibold text-xs tracking-wide cursor-pointer transition-colors"
                  style={{ color: sortBy === col.key ? '#9a7a52' : '#9a8d7e' }}
                >
                  {col.label} {sortBy === col.key && '↑'}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((t, idx) => (
              <tr
                key={t.id}
                className="transition-all cursor-pointer"
                style={{
                  backgroundColor: selectedTask === t.id ? '#f0ebe4' : idx % 2 === 0 ? 'transparent' : '#faf8f5',
                  borderBottom: '1px solid #ebe7e0',
                }}
                onClick={() => setSelectedTask(t.id)}
                onMouseEnter={(e) => selectedTask !== t.id && (e.currentTarget.style.backgroundColor = '#f0ebe4')}
                onMouseLeave={(e) => selectedTask !== t.id && (e.currentTarget.style.backgroundColor = idx % 2 === 0 ? 'transparent' : '#faf8f5')}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={t.status === 'done'}
                      onChange={() => moveTask(t.id, t.status === 'done' ? 'todo' : 'done')}
                      onClick={(e) => e.stopPropagation()}
                      className="rounded w-4 h-4 accent-[#9a7a52]"
                    />
                    <span className={t.status === 'done' ? 'line-through' : ''} style={{ color: '#3a332a' }}>{t.title}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <select
                    value={t.status}
                    onChange={(e) => { e.stopPropagation(); moveTask(t.id, e.target.value); }}
                    className="px-3 py-1.5 rounded-lg text-xs outline-none font-medium"
                    style={{ backgroundColor: t.status === 'done' ? '#6b956b20' : t.status === 'in_progress' ? '#d4a05c20' : '#ebe7e0', color: t.status === 'done' ? '#6b956b' : t.status === 'in_progress' ? '#d4a05c' : '#6a5f52' }}
                  >
                    <option value="backlog">Backlog</option>
                    <option value="todo">Todo</option>
                    <option value="in_progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="done">Done</option>
                  </select>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold" style={{ backgroundColor: '#9a7a52', color: '#fffcf7' }}>
                      {t.agent[0]}
                    </div>
                    <span style={{ color: '#6a5f52' }}>{t.agent}</span>
                  </div>
                </td>
                <td className="px-5 py-4" style={{ color: '#6a5f52' }}>{t.project}</td>
                <td className="px-5 py-4 font-mono text-xs" style={{ color: '#9a8d7e' }}>{t.time}</td>
                <td className="px-5 py-4" style={{ color: '#6a5f52' }}>{t.tokens}</td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105" style={{ backgroundColor: '#ebe7e0', color: '#6a5f52' }}>Edit</button>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105" style={{ backgroundColor: '#9a7a5220', color: '#9a7a52' }}>View</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      {/* Footer */}
      <footer className="px-6 py-3 flex items-center justify-between" style={{ backgroundColor: '#ffffff', borderTop: '2px solid #ddd7ce' }}>
        <div className="flex items-center gap-4">
          <span className="text-xs" style={{ color: '#9a8d7e' }}>
            Showing <span className="font-bold" style={{ color: '#3a332a' }}>{filteredTasks.length}</span> of <span className="font-bold" style={{ color: '#3a332a' }}>{tasks.length}</span> tasks
          </span>
          <span className="text-xs" style={{ color: '#9a8d7e' }}>
            · <span className="font-bold" style={{ color: '#6b956b' }}>{tasks.filter(t => t.status === 'done').length}</span> completed
          </span>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl text-xs font-medium" style={{ backgroundColor: '#ebe7e0', color: '#6a5f52' }}>Export CSV</button>
          <button className="px-4 py-2 rounded-xl text-xs font-medium" style={{ backgroundColor: '#ebe7e0', color: '#6a5f52' }}>Import</button>
        </div>
      </footer>
    </div>
  )
}

// ============================================
// VARIANT 8: VIENNA - Coffee House
// Elegant, ornate, Viennese café style
// ============================================
function Vienna({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#faf7f2' }}>
      {/* Ornate Header */}
      <header className="px-10 py-5" style={{ backgroundColor: '#2c1810', borderBottom: '3px solid #8b6914' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold shadow-lg" style={{ backgroundColor: '#8b6914', color: '#faf7f2' }}>A</div>
            <div>
              <h1 className="text-2xl font-serif font-bold tracking-wide" style={{ color: '#faf7f2' }}>AgentBoard</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#8b6914' }} />
                <p className="text-xs tracking-[0.2em] uppercase" style={{ color: '#8b6914' }}>Vienna Coffee House</p>
              </div>
            </div>
          </div>
          <nav className="flex items-center gap-10">
            {['Dashboard', 'Projects', 'Tasks', 'Events'].map((item, i) => (
              <button
                key={item}
                onClick={() => setCurrentPage(['dashboard', 'kanban', 'task', 'events'][i])}
                className="text-sm font-medium tracking-wide transition-all relative"
                style={{ color: i === 0 ? '#faf7f2' : '#a89070' }}
              >
                {item}
                {i === 0 && <div className="absolute -bottom-1 left-0 right-0 h-0.5" style={{ backgroundColor: '#8b6914' }} />}
              </button>
            ))}
          </nav>
          <button onClick={() => setShowNewProjectModal(true)} className="px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all hover:scale-105" style={{ backgroundColor: '#8b6914', color: '#faf7f2' }}>
            + New Project
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-10">
        {/* Welcome Banner */}
        <div className="rounded-3xl p-12 mb-10 relative overflow-hidden" style={{ backgroundColor: '#2c1810' }}>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5" style={{ backgroundColor: '#8b6914', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5" style={{ backgroundColor: '#d4a574', transform: 'translate(-40%, 40%)' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.02]" style={{ backgroundColor: '#8b6914' }} />
          <div className="relative z-10">
            <div className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#8b6914' }}>☕ Welcome to</div>
            <h2 className="text-5xl font-serif font-bold mb-4 leading-tight" style={{ color: '#faf7f2' }}>Your Development Dashboard</h2>
            <p className="text-xl mb-10" style={{ color: '#a89070' }}>Managing your AI agents with elegance since 2024</p>
            <div className="flex gap-10">
              {[
                { label: 'Active Projects', value: mockProjects.filter(p => p.status === 'active').length, icon: '◈' },
                { label: 'Tasks Today', value: tasks.filter(t => t.status !== 'done').length, icon: '○' },
                { label: 'Tokens Used', value: '96k', icon: '◇' },
              ].map((stat, i) => (
                <div key={i} className="text-center p-6 rounded-2xl" style={{ backgroundColor: 'rgba(139, 105, 20, 0.1)' }}>
                  <div className="text-4xl font-bold mb-2" style={{ color: '#d4a574' }}>{stat.value}</div>
                  <div className="text-xs tracking-wide uppercase" style={{ color: '#8b6914' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Section */}
        <div className="mb-10">
          <div className="flex items-center gap-6 mb-8">
            <div className="h-px flex-1" style={{ backgroundColor: '#2c181020' }} />
            <h3 className="text-2xl font-serif font-semibold tracking-wide flex items-center gap-3" style={{ color: '#2c1810' }}>
              <span style={{ color: '#8b6914' }}>◆</span>
              Featured Projects
            </h3>
            <div className="h-px flex-1" style={{ backgroundColor: '#2c181020' }} />
          </div>

          <div className="grid grid-cols-3 gap-8">
            {mockProjects.map(p => (
              <div
                key={p.id}
                onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                onMouseEnter={() => setHoveredProject(p.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="p-8 rounded-3xl cursor-pointer transition-all duration-500"
                style={{
                  backgroundColor: '#ffffff',
                  border: hoveredProject === p.id ? '2px solid #8b6914' : '2px solid #e8dfd0',
                  boxShadow: hoveredProject === p.id ? '0 30px 60px rgba(44, 24, 16, 0.15)' : '0 4px 20px rgba(44, 24, 16, 0.08)',
                  transform: hoveredProject === p.id ? 'translateY(-8px)' : 'translateY(0)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg" style={{ backgroundColor: '#2c1810', color: '#d4a574' }}>
                    {p.agent === 'Claude Code' ? 'C' : p.agent === 'OpenCode' ? 'O' : 'G'}
                  </div>
                  <span className="text-xs px-4 py-1.5 rounded-full font-medium" style={{ backgroundColor: p.status === 'active' ? '#2c1810' : '#e8dfd0', color: p.status === 'active' ? '#faf7f2' : '#2c1810' }}>
                    {p.status}
                  </span>
                </div>
                <h4 className="text-xl font-serif font-semibold mb-3" style={{ color: '#2c1810' }}>{p.name}</h4>
                <p className="text-sm mb-6" style={{ color: '#8b7355' }}>{p.agent} · {p.tasks} tasks</p>
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-2" style={{ color: '#8b7355' }}>
                    <span>Progress</span>
                    <span className="font-semibold" style={{ color: '#8b6914' }}>{p.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#e8dfd0' }}>
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${p.progress}%`, backgroundColor: '#8b6914' }} />
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4" style={{ borderTop: '1px solid #e8dfd0' }}>
                  <span className="text-xs" style={{ color: '#8b7355' }}>{p.tokens}</span>
                  <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ backgroundColor: '#faf7f2', color: '#8b6914' }}>Open →</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events & Tasks Row */}
        <div className="grid grid-cols-2 gap-10">
          {/* Events */}
          <div className="p-8 rounded-3xl" style={{ backgroundColor: '#ffffff', border: '2px solid #e8dfd0' }}>
            <div className="flex items-center gap-4 mb-8">
              <span className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: '#8b6914' }} />
              <h3 className="text-xl font-serif font-semibold" style={{ color: '#2c1810' }}>Live Events</h3>
            </div>
            <div className="space-y-5">
              {mockEvents.map((e: Event, i: number) => (
                <div key={i} className="flex items-start gap-5 pb-5 transition-all hover:translate-x-2" style={{ borderBottom: i < mockEvents.length - 1 ? '1px solid #e8dfd0' : 'none' }}>
                  <span className="text-xs font-mono mt-1 w-12" style={{ color: '#8b6914' }}>{e.time}</span>
                  <div className="flex-1">
                    <span className="text-xs px-3 py-1 rounded-lg font-medium" style={{ backgroundColor: '#faf7f2', color: '#2c1810' }}>{e.type}</span>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: '#4a3f35' }}>{e.file || e.cmd || e.msg}</p>
                    {e.lines && <p className="text-xs mt-1" style={{ color: '#8b6914' }}>+{e.lines}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="p-8 rounded-3xl" style={{ backgroundColor: '#ffffff', border: '2px solid #e8dfd0' }}>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-serif font-semibold" style={{ color: '#2c1810' }}>Active Tasks</h3>
              <span className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: '#8b691420', color: '#8b6914' }}>{tasks.filter(t => t.status !== 'done').length} tasks</span>
            </div>
            <div className="space-y-4">
              {tasks.filter(t => t.status !== 'done').slice(0, 5).map(t => (
                <div key={t.id} className="flex items-center gap-5 p-5 rounded-2xl cursor-pointer transition-all hover:scale-[1.02] hover:shadow-md" style={{ backgroundColor: '#faf7f2' }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shadow-md" style={{ backgroundColor: '#8b6914', color: '#faf7f2' }}>
                    {t.agent[0]}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold" style={{ color: '#2c1810' }}>{t.title}</div>
                    <div className="text-sm" style={{ color: '#8b7355' }}>{t.project}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold" style={{ color: '#8b6914' }}>{t.time}</span>
                    <div className="text-xs" style={{ color: '#8b7355' }}>{t.tokens}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 9: TOKYO - Japanese Minimal
// Clean, spacious, zen-like
// ============================================
function Tokyo({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#fefefe', color: '#1a1a1a' }}>
      {/* Minimal Header */}
      <header className="px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium shadow-lg" style={{ backgroundColor: '#1a1a1a', color: '#fefefe' }}>A</div>
          <span className="text-sm font-medium tracking-[0.2em]">AGENTBOARD</span>
        </div>
        <div className="flex items-center gap-8">
          {['Projects', 'Tasks', 'Events'].map((item, i) => (
            <button
              key={item}
              onClick={() => setCurrentPage(['kanban', 'task', 'events'][i])}
              className="text-xs tracking-[0.15em] uppercase transition-all relative"
              style={{ color: '#999999' }}
            >
              {item}
              {i === 0 && <div className="absolute -bottom-1 left-0 right-0 h-px" style={{ backgroundColor: '#1a1a1a' }} />}
            </button>
          ))}
        </div>
        <button onClick={() => setShowNewProjectModal(true)} className="text-xs tracking-[0.15em] uppercase px-5 py-2.5 rounded-lg transition-all hover:scale-105" style={{ backgroundColor: '#1a1a1a', color: '#fefefe' }}>
          + New
        </button>
      </header>

      {/* Main Content */}
      <main className="px-8 py-12 max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="mb-20">
          <h1 className="text-6xl font-extralight mb-5 tracking-tight">Dashboard</h1>
          <p className="text-sm" style={{ color: '#cccccc' }}>Manage your AI agents with clarity and purpose</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-6 mb-20">
          {[
            { label: 'Projects', value: mockProjects.length, sub: '◈ Active' },
            { label: 'Active Tasks', value: tasks.filter(t => t.status !== 'done').length, sub: '◐ In progress' },
            { label: 'Tokens Today', value: '96k', sub: '◇ Total used' },
          ].map((stat, i) => (
            <div key={i} className="p-10 rounded-2xl text-center transition-all hover:scale-[1.02]" style={{ backgroundColor: '#fafafa', border: '1px solid #f0f0f0' }}>
              <div className="text-5xl font-extralight mb-3">{stat.value}</div>
              <div className="text-xs tracking-[0.2em] uppercase mb-1" style={{ color: '#999999' }}>{stat.label}</div>
              <div className="text-xs" style={{ color: '#cccccc' }}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className="mb-20">
          <h2 className="text-xs tracking-[0.25em] uppercase mb-8" style={{ color: '#cccccc' }}>Projects</h2>
          <div className="space-y-3">
            {mockProjects.map((p, i) => (
              <div
                key={p.id}
                onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                onMouseEnter={() => setHoveredProject(p.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="flex items-center justify-between p-8 rounded-2xl cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor: hoveredProject === p.id ? '#fafafa' : '#fefefe',
                  border: hoveredProject === p.id ? '1px solid #e0e0e0' : '1px solid transparent',
                }}
              >
                <div className="flex items-center gap-8">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.status === 'active' ? '#1a1a1a' : '#cccccc' }} />
                  <div>
                    <div className="text-base font-medium mb-1">{p.name}</div>
                    <div className="text-xs" style={{ color: '#cccccc' }}>{p.agent}</div>
                  </div>
                </div>
                <div className="flex items-center gap-10">
                  <span className="text-xs" style={{ color: '#cccccc' }}>{p.tasks} tasks</span>
                  <div className="w-40 h-1 rounded-full overflow-hidden" style={{ backgroundColor: '#f0f0f0' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${p.progress}%`, backgroundColor: '#1a1a1a' }} />
                  </div>
                  <span className="text-sm font-medium w-12 text-right" style={{ color: '#1a1a1a' }}>{p.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Events & Tasks */}
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h2 className="text-xs tracking-[0.25em] uppercase mb-8" style={{ color: '#cccccc' }}>Recent Events</h2>
            <div className="space-y-6">
              {mockEvents.slice(0, 4).map((e: Event, i: number) => (
                <div key={i} className="flex items-start gap-6 pb-6" style={{ borderBottom: i < 3 ? '1px solid #f0f0f0' : 'none' }}>
                  <span className="text-xs font-mono mt-0.5 w-12" style={{ color: '#cccccc' }}>{e.time}</span>
                  <div>
                    <span className="text-xs px-3 py-1 rounded-lg" style={{ backgroundColor: '#f5f5f5', color: '#666666' }}>{e.type}</span>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: '#1a1a1a' }}>{e.file || e.cmd || e.msg}</p>
                    {e.lines && <p className="text-xs mt-1" style={{ color: '#999999' }}>+{e.lines}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.25em] uppercase mb-8" style={{ color: '#cccccc' }}>Active Tasks</h2>
            <div className="space-y-3">
              {tasks.filter(t => t.status !== 'done').slice(0, 4).map(t => (
                <div key={t.id} className="flex items-center gap-5 p-5 rounded-xl cursor-pointer transition-all hover:scale-[1.01] hover:shadow-sm" style={{ backgroundColor: '#fafafa' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium" style={{ backgroundColor: '#1a1a1a', color: '#fefefe' }}>
                    {t.agent[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{t.title}</div>
                    <div className="text-xs" style={{ color: '#cccccc' }}>{t.project}</div>
                  </div>
                  <span className="text-xs font-mono" style={{ color: '#cccccc' }}>{t.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 10: BERLIN - Industrial Brutalist
// Raw, bold, concrete aesthetic
// ============================================
function Berlin({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [hoveredTask, setHoveredTask] = useState<number | null>(null)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0d0d0d', color: '#ffffff' }}>
      {/* Brutal Header */}
      <header className="px-10 py-0" style={{ backgroundColor: '#161616', borderBottom: '4px solid #ff4400' }}>
        <div className="flex items-center justify-between py-5">
          <div className="flex items-center gap-0">
            <div className="w-14 h-14 flex items-center justify-center text-xl font-black transition-all" style={{ backgroundColor: '#ff4400', color: '#0d0d0d', boxShadow: hoveredProject ? '0 0 30px rgba(255,68,0,0.4)' : 'none' }}>A</div>
            <div className="ml-5">
              <h1 className="text-2xl font-black tracking-tighter uppercase">AgentBoard</h1>
              <p className="text-xs tracking-[0.3em] uppercase" style={{ color: '#555555' }}>Industrial Dashboard</p>
            </div>
          </div>
          <div className="flex">
            {['Dash', 'Proj', 'Tasks', 'Log'].map((item, i) => (
              <button
                key={item}
                onClick={() => setCurrentPage(['dashboard', 'kanban', 'task', 'events'][i])}
                className="px-8 py-4 text-xs font-black tracking-widest uppercase transition-all hover:bg-opacity-80"
                style={{
                  backgroundColor: currentPage === ['dashboard', 'kanban', 'task', 'events'][i] ? '#ff4400' : 'transparent',
                  color: currentPage === ['dashboard', 'kanban', 'task', 'events'][i] ? '#0d0d0d' : '#555555',
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-10">
        {/* Hero Banner */}
        <div className="p-10 mb-10 transition-all" style={{ backgroundColor: '#161616', borderLeft: '8px solid #ff4400', boxShadow: hoveredProject ? '0 20px 60px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.3)' }}>
          <div className="grid grid-cols-4 gap-12">
            {[
              { label: 'PROJECTS', value: mockProjects.length, sub: '◈ Total' },
              { label: 'ACTIVE', value: tasks.filter(t => t.status !== 'done').length, sub: '◐ Running' },
              { label: 'TOKENS', value: '96K', sub: '◇ Usage' },
              { label: 'UPTIME', value: '99.9%', sub: '◉ Status' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-6xl font-black tracking-tighter" style={{ color: i === 1 ? '#ff4400' : '#ffffff' }}>{stat.value}</div>
                <div className="text-xs tracking-[0.25em] uppercase mt-2" style={{ color: '#555555' }}>{stat.label}</div>
                <div className="text-xs mt-1" style={{ color: '#ff4400' }}>{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="text-xs font-black tracking-[0.2em] uppercase" style={{ color: '#ff4400' }}>// PROJECTS</div>
            <div className="flex-1 h-px" style={{ backgroundColor: '#2a2a2a' }} />
            <button onClick={() => setShowNewProjectModal(true)} className="px-5 py-2.5 text-xs font-black tracking-widest uppercase transition-all hover:opacity-90 active:scale-95" style={{ backgroundColor: '#ff4400', color: '#0d0d0d' }}>
              + ADD
            </button>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {mockProjects.map(p => (
              <div
                key={p.id}
                onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                onMouseEnter={() => setHoveredProject(p.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="p-7 cursor-pointer transition-all duration-200"
                style={{
                  backgroundColor: hoveredProject === p.id ? '#1f1f1f' : '#161616',
                  borderTop: `4px solid ${hoveredProject === p.id ? '#ff4400' : '#333333'}`,
                  boxShadow: hoveredProject === p.id ? '0 20px 50px rgba(255,68,0,0.15), 0 0 0 1px rgba(255,68,0,0.1)' : '0 4px 15px rgba(0,0,0,0.3)',
                  transform: hoveredProject === p.id ? 'translateY(-4px)' : 'translateY(0)',
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 flex items-center justify-center text-lg font-black transition-all" style={{ backgroundColor: hoveredProject === p.id ? '#ff4400' : '#2a2a2a', color: hoveredProject === p.id ? '#0d0d0d' : '#666666' }}>
                    {p.agent === 'Claude Code' ? 'C' : p.agent === 'OpenCode' ? 'O' : 'G'}
                  </div>
                  <span className="text-xs font-black tracking-widest uppercase px-2.5 py-1" style={{ backgroundColor: p.status === 'active' ? '#00ff00' : '#444444', color: '#0d0d0d' }}>
                    {p.status}
                  </span>
                </div>
                <h3 className="text-lg font-black uppercase tracking-tight mb-1">{p.name}</h3>
                <p className="text-xs mb-5" style={{ color: '#555555' }}>{p.agent}</p>
                <div className="h-2.5 rounded-sm overflow-hidden" style={{ backgroundColor: '#2a2a2a' }}>
                  <div className="h-full transition-all duration-500" style={{ width: `${p.progress}%`, backgroundColor: '#ff4400', boxShadow: '0 0 10px rgba(255,68,0,0.5)' }} />
                </div>
                <div className="flex justify-between mt-3 text-xs font-black tracking-widest uppercase" style={{ color: '#555555' }}>
                  <span>{p.tasks} TASKS</span>
                  <span style={{ color: '#ff4400' }}>{p.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-2 gap-10">
          {/* Tasks */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="text-xs font-black tracking-[0.2em] uppercase" style={{ color: '#ff4400' }}>// TASKS</div>
              <div className="flex-1 h-px" style={{ backgroundColor: '#2a2a2a' }} />
            </div>
            <div className="space-y-3">
              {tasks.filter(t => t.status !== 'done').slice(0, 5).map(t => (
                <div
                  key={t.id}
                  onMouseEnter={() => setHoveredTask(t.id)}
                  onMouseLeave={() => setHoveredTask(null)}
                  className="flex items-center gap-5 p-5 cursor-pointer transition-all"
                  style={{
                    backgroundColor: hoveredTask === t.id ? '#1f1f1f' : '#161616',
                    borderLeft: `3px solid ${hoveredTask === t.id ? '#ff4400' : 'transparent'}`,
                    boxShadow: hoveredTask === t.id ? '0 10px 30px rgba(0,0,0,0.3)' : 'none',
                  }}
                >
                  <div className="w-10 h-10 flex items-center justify-center text-sm font-black transition-all" style={{ backgroundColor: hoveredTask === t.id ? '#ff4400' : '#2a2a2a', color: hoveredTask === t.id ? '#0d0d0d' : '#666666' }}>
                    {t.agent[0]}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold uppercase">{t.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#555555' }}>{t.project}</div>
                  </div>
                  <span className="text-xs font-black px-3 py-1" style={{ backgroundColor: '#2a2a2a', color: '#ff4400' }}>{t.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="text-xs font-black tracking-[0.2em] uppercase" style={{ color: '#ff4400' }}>// LIVE LOG</div>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#00ff00', boxShadow: '0 0 10px #00ff00' }} />
              <div className="flex-1 h-px" style={{ backgroundColor: '#2a2a2a' }} />
            </div>
            <div className="space-y-3">
              {mockEvents.map((e: Event, i: number) => (
                <div key={i} className="p-5 transition-all" style={{ backgroundColor: '#161616', border: '1px solid #2a2a2a' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono" style={{ color: '#ff4400' }}>{e.time}</span>
                    <span className="text-xs font-black tracking-widest px-2 py-0.5" style={{ backgroundColor: '#2a2a2a', color: '#888888' }}>{e.type}</span>
                    {e.exit !== null && e.exit !== undefined && (
                      <span className="text-xs" style={{ color: e.exit === 0 ? '#00ff00' : '#ff4400' }}>exit {e.exit}</span>
                    )}
                  </div>
                  <p className="text-sm font-mono truncate" style={{ color: '#cccccc' }}>{e.file || e.cmd || e.msg}</p>
                  {e.lines && <p className="text-xs mt-1 font-mono" style={{ color: '#555555' }}>{e.lines} lines</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 11: LINEAR - Premium SaaS
// Ultra-minimal, dark, premium feel
// ============================================
function Linear({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#090909' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col" style={{ backgroundColor: '#111111', borderRight: '1px solid #1e1e1e' }}>
        {/* Logo */}
        <div className="p-5 flex items-center gap-3" style={{ borderBottom: '1px solid #1e1e1e' }}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold transition-all" style={{ backgroundColor: '#5e6ad2', color: '#ffffff', boxShadow: hoveredProject ? '0 0 20px rgba(94,106,210,0.4)' : 'none' }}>A</div>
          <span className="font-semibold" style={{ color: '#ffffff' }}>AgentBoard</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {[
            { icon: '◈', label: 'Dashboard', id: 'dashboard' },
            { icon: '◎', label: 'Projects', id: 'kanban' },
            { icon: '○', label: 'Tasks', id: 'task' },
            { icon: '◇', label: 'Events', id: 'events' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id as any)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all"
              style={{
                backgroundColor: currentPage === item.id ? '#1e1e1e' : 'transparent',
                color: currentPage === item.id ? '#ffffff' : '#6b6b6b',
              }}
            >
              <span className="text-base" style={{ color: currentPage === item.id ? '#5e6ad2' : '#6b6b6b' }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Projects */}
        <div className="p-3" style={{ borderTop: '1px solid #1e1e1e' }}>
          <div className="text-xs font-medium px-3 py-2" style={{ color: '#5e6ad2' }}>PROJECTS</div>
          {mockProjects.slice(0, 4).map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedProject(p.id)}
              onMouseEnter={() => setHoveredProject(p.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
              style={{
                backgroundColor: selectedProject === p.id ? '#1e1e1e' : hoveredProject === p.id ? '#161616' : 'transparent',
                color: selectedProject === p.id ? '#ffffff' : '#6b6b6b',
              }}
            >
              <div className="w-5 h-5 rounded flex items-center justify-center text-xs" style={{ backgroundColor: selectedProject === p.id ? '#5e6ad2' : '#1e1e1e', color: selectedProject === p.id ? '#ffffff' : '#6b6b6b' }}>
                {p.name[0]}
              </div>
              <span className="truncate">{p.name}</span>
            </button>
          ))}
        </div>

        {/* Bottom */}
        <div className="p-3" style={{ borderTop: '1px solid #1e1e1e' }}>
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: '#5e6ad2', color: '#ffffff' }}
          >
            + New Project
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="px-8 py-5 flex items-center justify-between" style={{ borderBottom: '1px solid #1e1e1e' }}>
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: '#ffffff' }}>Dashboard</h1>
            <p className="text-sm mt-1" style={{ color: '#555555' }}>Overview of your projects and agents</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium" style={{ backgroundColor: '#1e1e1e', color: '#6b6b6b' }}>B</div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-8 overflow-auto">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Projects', value: mockProjects.length.toString(), sub: '◈ All time' },
              { label: 'Active Tasks', value: tasks.filter(t => t.status !== 'done').length.toString(), sub: '◐ In progress' },
              { label: 'Tokens Used', value: '96k', sub: '◇ This month' },
              { label: 'Active Agents', value: '3', sub: '◉ Online' },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-xl transition-all" style={{ backgroundColor: '#111111', border: '1px solid #1e1e1e' }}>
                <div className="text-xs font-medium mb-1" style={{ color: '#555555' }}>{stat.label}</div>
                <div className="text-4xl font-semibold mb-2" style={{ color: '#ffffff' }}>{stat.value}</div>
                <div className="text-xs" style={{ color: '#5e6ad2' }}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Projects Table */}
          <div className="rounded-xl overflow-hidden mb-8" style={{ backgroundColor: '#111111', border: '1px solid #1e1e1e' }}>
            <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #1e1e1e' }}>
              <h2 className="font-semibold" style={{ color: '#ffffff' }}>Projects</h2>
              <button className="text-sm px-3 py-1.5 rounded-lg transition-all hover:bg-opacity-80" style={{ backgroundColor: '#1e1e1e', color: '#6b6b6b' }}>View all</button>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #1e1e1e' }}>
                  <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#555555' }}>Name</th>
                  <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#555555' }}>Agent</th>
                  <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#555555' }}>Status</th>
                  <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#555555' }}>Progress</th>
                  <th className="text-left px-5 py-3 text-xs font-medium" style={{ color: '#555555' }}>Tasks</th>
                </tr>
              </thead>
              <tbody>
                {mockProjects.map(p => (
                  <tr
                    key={p.id}
                    onMouseEnter={() => setHoveredRow(p.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className="cursor-pointer transition-all"
                    style={{ borderBottom: '1px solid #1e1e1e', backgroundColor: hoveredRow === p.id ? '#1a1a1a' : 'transparent' }}
                    onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all" style={{ backgroundColor: hoveredRow === p.id ? '#5e6ad2' : '#1e1e1e', color: '#ffffff' }}>
                          {p.name[0]}
                        </div>
                        <span style={{ color: '#ffffff' }}>{p.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm" style={{ color: '#6b6b6b' }}>{p.agent}</td>
                    <td className="px-5 py-4">
                      <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: p.status === 'active' ? 'rgba(46, 160, 67, 0.15)' : '#1e1e1e', color: p.status === 'active' ? '#3fb950' : '#6b6b6b' }}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#1e1e1e' }}>
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, backgroundColor: '#5e6ad2' }} />
                        </div>
                        <span className="text-xs w-10 text-right" style={{ color: '#6b6b6b' }}>{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm" style={{ color: '#6b6b6b' }}>{p.tasks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Recent Events */}
          <div>
            <h2 className="font-semibold mb-4" style={{ color: '#ffffff' }}>Recent Events</h2>
            <div className="space-y-2">
              {mockEvents.map((e: Event, i: number) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl transition-all" style={{ backgroundColor: '#111111', border: '1px solid #1e1e1e' }}>
                  <span className="text-xs font-mono" style={{ color: '#5e6ad2' }}>{e.time}</span>
                  <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#1e1e1e', color: '#6b6b6b' }}>{e.type}</span>
                  <span className="flex-1 text-sm truncate" style={{ color: '#ffffff' }}>{e.file || e.cmd || e.msg}</span>
                  {e.lines && <span className="text-xs" style={{ color: '#3fb950' }}>{e.lines}</span>}
                  {e.exit !== null && e.exit !== undefined && (
                    <span className="text-xs" style={{ color: e.exit === 0 ? '#3fb950' : '#ef4444' }}>exit {e.exit}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 12: NOTION - Workspace Style
// Clean, light, workspace feel
// ============================================
function Notion({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [hoveredTask, setHoveredTask] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#ffffff' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col" style={{ backgroundColor: '#f7f6f3', borderRight: '1px solid #e9e9e7' }}>
        {/* Logo */}
        <div className="p-5" style={{ borderBottom: '1px solid #e9e9e7' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold transition-all" style={{ backgroundColor: hoveredProject ? '#6b9a6b' : '#ffffff', border: '1px solid #e9e9e7', color: hoveredProject ? '#ffffff' : '#37352f' }}>A</div>
            <span className="font-semibold" style={{ color: '#37352f' }}>AgentBoard</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="p-3 flex-1">
          <div className="text-xs font-medium px-3 py-2" style={{ color: '#9b9a97' }}>Workspace</div>
          {[
            { icon: '📊', label: 'Dashboard', id: 'dashboard' },
            { icon: '📁', label: 'Projects', id: 'kanban' },
            { icon: '☑️', label: 'Tasks', id: 'task' },
            { icon: '⚡', label: 'Events', id: 'events' },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => setCurrentPage(item.id as any)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
              style={{
                backgroundColor: currentPage === item.id ? '#e9e9e7' : 'transparent',
                color: '#37352f',
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          <div className="mt-6">
            <div className="text-xs font-medium px-3 py-2" style={{ color: '#9b9a97' }}>Projects</div>
            {mockProjects.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedProject(p.id)}
                onMouseEnter={() => setHoveredProject(p.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                style={{
                  backgroundColor: selectedProject === p.id ? '#e9e9e7' : hoveredProject === p.id ? '#f0efed' : 'transparent',
                  color: '#37352f',
                }}
              >
                <div className="w-5 h-5 rounded" style={{ backgroundColor: ['#eb5757', '#f5a623', '#7ac77a', '#6b9a6b', '#c97ac7'][p.id - 1] }} />
                <span className="truncate">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="p-3" style={{ borderTop: '1px solid #e9e9e7' }}>
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="w-full py-2.5 rounded-lg text-sm font-medium transition-all hover:bg-gray-100 active:scale-98"
            style={{ backgroundColor: '#ffffff', border: '1px solid #e9e9e7', color: '#37352f' }}
          >
            + New Project
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="px-8 py-5 flex items-center justify-between" style={{ borderBottom: '1px solid #e9e9e7' }}>
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: '#37352f' }}>Dashboard</h1>
            <p className="text-sm mt-1" style={{ color: '#9b9a97' }}>Manage your AI agents and track progress</p>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-8 overflow-auto">
          {/* Welcome */}
          <div className="mb-8">
            <h2 className="text-3xl font-semibold mb-2" style={{ color: '#37352f' }}>Good morning</h2>
            <p style={{ color: '#9b9a97' }}>Here's what's happening with your projects</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-5 mb-8">
            {[
              { label: 'Active Projects', value: mockProjects.filter(p => p.status === 'active').length.toString(), icon: '📁', sub: '◈ Running' },
              { label: 'Tasks in Progress', value: tasks.filter(t => t.status === 'in_progress').length.toString(), icon: '⏳', sub: '◐ Active' },
              { label: 'Events Today', value: mockEvents.length.toString(), icon: '⚡', sub: '◇ Logged' },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-xl transition-all hover:shadow-md" style={{ backgroundColor: '#f7f6f3', border: '1px solid #e9e9e7' }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <span className="text-sm" style={{ color: '#9b9a97' }}>{stat.label}</span>
                </div>
                <div className="text-3xl font-semibold" style={{ color: '#37352f' }}>{stat.value}</div>
                <div className="text-xs mt-1" style={{ color: '#6b9a6b' }}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold" style={{ color: '#37352f' }}>Projects</h3>
              <button className="text-sm transition-colors hover:text-black" style={{ color: '#9b9a97' }}>View all</button>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {mockProjects.map(p => (
                <div
                  key={p.id}
                  onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                  onMouseEnter={() => setHoveredProject(p.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="p-6 rounded-xl cursor-pointer transition-all"
                  style={{
                    backgroundColor: '#ffffff',
                    border: `1px solid ${hoveredProject === p.id ? '#6b9a6b' : '#e9e9e7'}`,
                    boxShadow: hoveredProject === p.id ? '0 8px 30px rgba(0,0,0,0.08)' : '0 1px 3px rgba(0,0,0,0.04)',
                    transform: hoveredProject === p.id ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-semibold transition-all" style={{ backgroundColor: ['#eb5757', '#f5a623', '#7ac77a', '#6b9a6b', '#c97ac7'][p.id - 1] + '20', color: ['#eb5757', '#f5a623', '#7ac77a', '#6b9a6b', '#c97ac7'][p.id - 1] }}>
                      {p.name[0]}
                    </div>
                    <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#f7f6f3', color: '#9b9a97' }}>
                      {p.status}
                    </span>
                  </div>
                  <h4 className="font-semibold mb-1" style={{ color: '#37352f' }}>{p.name}</h4>
                  <p className="text-sm mb-4" style={{ color: '#9b9a97' }}>{p.agent}</p>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#e9e9e7' }}>
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, backgroundColor: '#6b9a6b' }} />
                  </div>
                  <div className="flex justify-between mt-2 text-xs" style={{ color: '#9b9a97' }}>
                    <span>{p.tasks} tasks</span>
                    <span style={{ color: '#6b9a6b' }}>{p.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tasks & Events */}
          <div className="grid grid-cols-2 gap-8">
            {/* Tasks */}
            <div>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#37352f' }}>Active Tasks</h3>
              <div className="space-y-2">
                {tasks.filter(t => t.status !== 'done').slice(0, 4).map(t => (
                  <div
                    key={t.id}
                    onMouseEnter={() => setHoveredTask(t.id)}
                    onMouseLeave={() => setHoveredTask(null)}
                    className="flex items-center gap-4 p-4 rounded-xl transition-all"
                    style={{
                      backgroundColor: '#ffffff',
                      border: `1px solid ${hoveredTask === t.id ? '#e9e9e7' : 'transparent'}`,
                      boxShadow: hoveredTask === t.id ? '0 4px 15px rgba(0,0,0,0.05)' : 'none',
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium" style={{ backgroundColor: '#f7f6f3', color: '#9b9a97' }}>
                      {t.agent[0]}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium" style={{ color: '#37352f' }}>{t.title}</div>
                      <div className="text-xs" style={{ color: '#9b9a97' }}>{t.project}</div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#f7f6f3', color: '#9b9a97' }}>{t.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Events */}
            <div>
              <h3 className="text-lg font-semibold mb-4" style={{ color: '#37352f' }}>Recent Events</h3>
              <div className="space-y-2">
                {mockEvents.map((e: Event, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl transition-all" style={{ backgroundColor: '#ffffff', border: '1px solid #e9e9e7' }}>
                    <span className="text-xs font-mono mt-0.5" style={{ color: '#9b9a97' }}>{e.time}</span>
                    <div className="flex-1">
                      <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: '#f7f6f3', color: '#9b9a97' }}>{e.type}</span>
                      <p className="text-sm mt-1" style={{ color: '#37352f' }}>{e.file || e.cmd || e.msg}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 13: STRIPE - Dashboard
// Professional, data-focused, clean
// ============================================
function Stripe({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#f6f9fc' }}>
      {/* Top Nav */}
      <header className="px-6 py-4 flex items-center justify-between" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e6e6e6' }}>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all" style={{ backgroundColor: '#635bff', color: '#ffffff', boxShadow: hoveredRow ? '0 4px 15px rgba(99,91,255,0.3)' : 'none' }}>A</div>
            <span className="font-semibold" style={{ color: '#0a2540' }}>AgentBoard</span>
          </div>
          <nav className="flex items-center gap-6">
            {['Dashboard', 'Projects', 'Tasks', 'Events'].map((item, i) => (
              <button
                key={item}
                onClick={() => setCurrentPage(['dashboard', 'kanban', 'task', 'events'][i] as any)}
                className="text-sm font-medium transition-colors"
                style={{ color: currentPage === ['dashboard', 'kanban', 'task', 'events'][i] ? '#0a2540' : '#425466' }}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium transition-colors hover:text-black" style={{ color: '#425466' }}>Documentation</button>
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: '#635bff' }}
          >
            + New Project
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 p-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold mb-2" style={{ color: '#0a2540' }}>Dashboard</h1>
          <p className="text-sm" style={{ color: '#425466' }}>Monitor your AI agents and project metrics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-5 mb-8">
          {[
            { label: 'Total Projects', value: mockProjects.length.toString(), change: '+1 this week', positive: true },
            { label: 'Active Tasks', value: tasks.filter(t => t.status !== 'done').length.toString(), change: '+3 today', positive: true },
            { label: 'Token Usage', value: '96k', change: '-12% from avg', positive: false },
            { label: 'Active Sessions', value: '3', change: 'All healthy', positive: true },
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-xl transition-all hover:shadow-lg" style={{ backgroundColor: '#ffffff', border: '1px solid #e6e6e6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div className="text-sm mb-2" style={{ color: '#425466' }}>{stat.label}</div>
              <div className="text-4xl font-semibold mb-2" style={{ color: '#0a2540' }}>{stat.value}</div>
              <div className="text-xs font-medium" style={{ color: stat.positive ? '#00d47e' : '#ea4b4b' }}>{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-3 gap-6">
          {/* Projects - 2 columns */}
          <div className="col-span-2 rounded-xl overflow-hidden" style={{ backgroundColor: '#ffffff', border: '1px solid #e6e6e6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #e6e6e6' }}>
              <h2 className="font-semibold" style={{ color: '#0a2540' }}>Projects</h2>
              <button className="text-sm font-medium transition-colors hover:text-black" style={{ color: '#635bff' }}>View all</button>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #e6e6e6' }}>
                  <th className="text-left px-6 py-3 text-xs font-medium uppercase tracking-wide" style={{ color: '#425466' }}>Name</th>
                  <th className="text-left px-6 py-3 text-xs font-medium uppercase tracking-wide" style={{ color: '#425466' }}>Agent</th>
                  <th className="text-left px-6 py-3 text-xs font-medium uppercase tracking-wide" style={{ color: '#425466' }}>Status</th>
                  <th className="text-left px-6 py-3 text-xs font-medium uppercase tracking-wide" style={{ color: '#425466' }}>Progress</th>
                </tr>
              </thead>
              <tbody>
                {mockProjects.map(p => (
                  <tr
                    key={p.id}
                    onMouseEnter={() => setHoveredRow(p.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className="cursor-pointer transition-all"
                    style={{ borderBottom: '1px solid #e6e6e6', backgroundColor: hoveredRow === p.id ? '#f8f9fc' : 'transparent' }}
                    onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all" style={{ backgroundColor: hoveredRow === p.id ? '#635bff' : '#f6f9fc', color: hoveredRow === p.id ? '#ffffff' : '#0a2540' }}>
                          {p.name[0]}
                        </div>
                        <span className="font-medium" style={{ color: '#0a2540' }}>{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#425466' }}>{p.agent}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: p.status === 'active' ? '#00d47e15' : '#e6e6e6', color: p.status === 'active' ? '#00d47e' : '#425466' }}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ backgroundColor: '#f6f9fc' }}>
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, backgroundColor: '#635bff' }} />
                        </div>
                        <span className="text-sm font-medium w-12 text-right" style={{ color: '#0a2540' }}>{p.progress}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Column */}
          <div className="space-y-5">
            {/* Tasks */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#ffffff', border: '1px solid #e6e6e6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div className="px-6 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid #e6e6e6' }}>
                <h2 className="font-semibold" style={{ color: '#0a2540' }}>Active Tasks</h2>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00d47e' }} />
              </div>
              <div className="p-4 space-y-3">
                {tasks.filter(t => t.status === 'in_progress').map(t => (
                  <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-gray-50" style={{ backgroundColor: '#f6f9fc' }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium" style={{ backgroundColor: '#635bff20', color: '#635bff' }}>
                      {t.agent[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate" style={{ color: '#0a2540' }}>{t.title}</div>
                      <div className="text-xs truncate" style={{ color: '#425466' }}>{t.project}</div>
                    </div>
                    <span className="text-xs" style={{ color: '#425466' }}>{t.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Events */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#ffffff', border: '1px solid #e6e6e6', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
              <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #e6e6e6' }}>
                <h2 className="font-semibold" style={{ color: '#0a2540' }}>Recent Events</h2>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00d47e' }} />
              </div>
              <div className="p-4 space-y-3">
                {mockEvents.map((e: Event, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-xs font-mono mt-0.5" style={{ color: '#425466' }}>{e.time}</span>
                    <div className="flex-1">
                      <span className="text-xs px-2 py-0.5 rounded font-medium" style={{ backgroundColor: '#f6f9fc', color: '#635bff' }}>{e.type}</span>
                      <p className="text-sm mt-1 truncate" style={{ color: '#0a2540' }}>{e.file || e.cmd || e.msg}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// MAIN APP
// ============================================
export default function Home() {
  const [theme, setTheme] = useState<Theme>('mocha')
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'kanban' | 'task' | 'events'>('dashboard')
  const [selectedProject, setSelectedProject] = useState<number | null>(1)
  const [selectedTask, setSelectedTask] = useState<number | null>(2)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [tasks, setTasks] = useState(mockTasks)
  const [showNewProjectModal, setShowNewProjectModal] = useState(false)

  const moveTask = (taskId: number, newStatus: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t))
  }

  return (
    <div className="min-h-screen">
      {/* Theme Switcher - Floating Pills */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2 p-2 rounded-full shadow-2xl" style={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)' }}>
        {themes.map(t => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className="px-4 py-2 rounded-full text-xs font-semibold transition-all hover:scale-105"
            style={{
              backgroundColor: theme === t.id ? '#c9a87c' : 'transparent',
              color: theme === t.id ? '#1a1614' : '#a89f94',
            }}
            title={`${t.name}: ${t.desc}`}
          >
            {t.name}
          </button>
        ))}
      </div>

      {/* Variants */}
      {theme === 'mocha' && (
        <MochaStudio
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          sidebarCollapsed={sidebarCollapsed} setSidebarCollapsed={setSidebarCollapsed}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
          viewMode={viewMode} setViewMode={setViewMode}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        />
      )}

      {theme === 'caramel' && (
        <CaramelOrbit
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'espresso' && (
        <EspressoTerminal
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
        />
      )}

      {theme === 'latte' && (
        <LatteMosaic
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'hazelnut' && (
        <HazelnutFocus
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
          viewMode={viewMode} setViewMode={setViewMode}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        />
      )}

      {theme === 'macchiato' && (
        <MacchiatoEditorial
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'americano' && (
        <AmericanoDense
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          moveTask={moveTask}
        />
      )}

      {theme === 'vienna' && (
        <Vienna
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'tokyo' && (
        <Tokyo
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'berlin' && (
        <Berlin
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'linear' && (
        <Linear
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'notion' && (
        <Notion
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'stripe' && (
        <Stripe
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'superhuman' && (
        <Superhuman
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {theme === 'vercel' && (
        <Vercel
          currentPage={currentPage} setCurrentPage={setCurrentPage}
          selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          selectedTask={selectedTask} setSelectedTask={setSelectedTask}
          tasks={tasks} mockEvents={mockEvents} mockProjects={mockProjects}
          showNewProjectModal={showNewProjectModal} setShowNewProjectModal={setShowNewProjectModal}
        />
      )}

      {/* Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }} onClick={() => setShowNewProjectModal(false)}>
          <div className="p-8 rounded-2xl w-full max-w-md" style={{ backgroundColor: '#242019', border: '1px solid #3d362d' }} onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-6" style={{ color: '#f5f0e8' }}>New Project</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm mb-1 block" style={{ color: '#a89f94' }}>Project Name</label>
                <input type="text" placeholder="My Project" className="w-full px-4 py-2 rounded-xl outline-none" style={{ backgroundColor: '#2d2820', color: '#f5f0e8', border: '1px solid #3d362d' }} />
              </div>
              <div>
                <label className="text-sm mb-1 block" style={{ color: '#a89f94' }}>Agent</label>
                <select className="w-full px-4 py-2 rounded-xl outline-none" style={{ backgroundColor: '#2d2820', color: '#f5f0e8', border: '1px solid #3d362d' }}>
                  <option>Claude Code</option>
                  <option>OpenCode</option>
                  <option>Gemini CLI</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowNewProjectModal(false)} className="flex-1 py-2 rounded-xl" style={{ backgroundColor: '#2d2820', color: '#a89f94' }}>Cancel</button>
                <button onClick={() => setShowNewProjectModal(false)} className="flex-1 py-2 rounded-xl" style={{ backgroundColor: '#c9a87c', color: '#1a1614' }}>Create</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ============================================
// VARIANT 14: SUPERHUMAN - Keyboard-first
// Ultra minimal, speed-focused, coral accent
// ============================================
function Superhuman({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [hoveredTask, setHoveredTask] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#ffffff' }}>
      {/* Minimal Top Bar */}
      <header className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #f0f0f0' }}>
        <div className="flex items-center gap-6">
          <span className="text-lg font-semibold tracking-tight transition-all" style={{ color: hoveredProject ? '#ff6b6b' : '#1a1a1a' }}>AgentBoard</span>
          <div className="flex items-center gap-1">
            {['Dashboard', 'Projects', 'Tasks', 'Events'].map((item, i) => (
              <button
                key={item}
                onClick={() => setCurrentPage(['dashboard', 'kanban', 'task', 'events'][i] as any)}
                className="px-3 py-1.5 text-sm rounded-lg transition-all"
                style={{ color: currentPage === ['dashboard', 'kanban', 'task', 'events'][i] ? '#1a1a1a' : '#6b6b6b', backgroundColor: currentPage === ['dashboard', 'kanban', 'task', 'events'][i] ? '#f5f5f5' : 'transparent' }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <kbd className="px-2 py-1 text-xs rounded transition-all hover:bg-gray-200" style={{ backgroundColor: '#f5f5f5', color: '#6b6b6b', fontFamily: 'monospace' }}>⌘K</kbd>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-64 p-6 flex flex-col" style={{ borderRight: '1px solid #f0f0f0' }}>
          {/* Search */}
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl mb-8 cursor-text transition-all"
            style={{ backgroundColor: searchFocused ? '#f5f5f5' : '#fafafa', border: searchFocused ? '1px solid #e0e0e0' : '1px solid transparent' }}
            onClick={() => setSearchFocused(true)}
          >
            <span style={{ color: '#9b9b9b' }}>🔍</span>
            <span className="text-sm" style={{ color: '#9b9b9b' }}>Search...</span>
            <kbd className="ml-auto px-1.5 py-0.5 text-xs rounded" style={{ backgroundColor: '#f0f0f0', color: '#9b9b9b', fontFamily: 'monospace' }}>⌘K</kbd>
          </div>

          {/* Projects */}
          <div className="mb-6">
            <div className="text-xs font-medium mb-3" style={{ color: '#9b9b9b', letterSpacing: '0.05em' }}>PROJECTS</div>
            <div className="space-y-1">
              {mockProjects.map(p => (
                <button
                  key={p.id}
                  onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                  onMouseEnter={() => setHoveredProject(p.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
                  style={{
                    backgroundColor: selectedProject === p.id ? '#fff5f5' : hoveredProject === p.id ? '#fefefe' : 'transparent',
                    color: selectedProject === p.id ? '#1a1a1a' : '#6b6b6b',
                  }}
                >
                  <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-medium transition-all" style={{ backgroundColor: selectedProject === p.id ? '#ff6b6b' : hoveredProject === p.id ? '#ffeeee' : '#f0f0f0', color: selectedProject === p.id ? '#ffffff' : '#9b9b9b' }}>
                    {p.name[0]}
                  </div>
                  <span className="truncate">{p.name}</span>
                  <span className="ml-auto text-xs" style={{ color: '#9b9b9b' }}>{p.tasks}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-auto">
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: '#ff6b6b', color: '#ffffff' }}
            >
              + New Project
            </button>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 p-8 overflow-auto">
          {/* Welcome */}
          <div className="mb-10">
            <h1 className="text-4xl font-semibold mb-2 tracking-tight" style={{ color: '#1a1a1a' }}>Good morning</h1>
            <p className="text-sm" style={{ color: '#9b9b9b' }}>Focus on what matters today</p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-4 gap-4 mb-10">
            {[
              { label: 'Active Projects', value: mockProjects.filter(p => p.status === 'active').length, sub: '◈ Running' },
              { label: 'Tasks in Progress', value: tasks.filter(t => t.status === 'in_progress').length, sub: '◐ Active' },
              { label: 'Events Today', value: mockEvents.length, sub: '◇ Logged' },
              { label: 'Focus Score', value: '94', sub: '★ Peak' },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl transition-all hover:shadow-md" style={{ backgroundColor: '#fafafa', border: '1px solid #f0f0f0' }}>
                <div className="text-xs font-medium mb-2" style={{ color: '#9b9b9b' }}>{stat.label}</div>
                <div className="text-4xl font-semibold mb-1" style={{ color: i === 3 ? '#ff6b6b' : '#1a1a1a' }}>{stat.value}</div>
                <div className="text-xs" style={{ color: '#ff6b6b' }}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Active Tasks */}
          <div className="mb-10">
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#1a1a1a' }}>Active Tasks</h2>
            <div className="space-y-2">
              {tasks.filter(t => t.status !== 'done').slice(0, 5).map(t => (
                <div
                  key={t.id}
                  onMouseEnter={() => setHoveredTask(t.id)}
                  onMouseLeave={() => setHoveredTask(null)}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer"
                  style={{
                    backgroundColor: '#ffffff',
                    border: `1px solid ${hoveredTask === t.id ? '#ff6b6b' : '#f0f0f0'}`,
                    boxShadow: hoveredTask === t.id ? '0 8px 25px rgba(255,107,107,0.1)' : 'none',
                    transform: hoveredTask === t.id ? 'translateY(-2px)' : 'translateY(0)',
                  }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-all" style={{ backgroundColor: hoveredTask === t.id ? '#ff6b6b' : '#fff5f5', color: hoveredTask === t.id ? '#ffffff' : '#ff6b6b' }}>
                    {t.agent[0]}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium" style={{ color: '#1a1a1a' }}>{t.title}</div>
                    <div className="text-xs" style={{ color: '#9b9b9b' }}>{t.project} · {t.agent}</div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-lg transition-all" style={{ backgroundColor: hoveredTask === t.id ? '#fff5f5' : '#f5f5f5', color: '#6b6b6b' }}>{t.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Events */}
          <div>
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#1a1a1a' }}>Recent Events</h2>
            <div className="space-y-2">
              {mockEvents.slice(0, 5).map((e: Event, i: number) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl transition-all hover:shadow-sm" style={{ backgroundColor: '#fafafa', border: '1px solid #f0f0f0' }}>
                  <span className="text-xs font-mono" style={{ color: '#ff6b6b' }}>{e.time}</span>
                  <span className="text-xs px-2 py-1 rounded-lg" style={{ backgroundColor: '#fff5f5', color: '#ff6b6b' }}>{e.type}</span>
                  <span className="flex-1 text-sm truncate" style={{ color: '#1a1a1a' }}>{e.file || e.cmd || e.msg}</span>
                  {e.exit !== null && e.exit !== undefined && (
                    <span className="text-xs" style={{ color: e.exit === 0 ? '#6b9a6b' : '#ff6b6b' }}>exit {e.exit}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// ============================================
// VARIANT 15: VERCEL - Analytics Dashboard
// Dark mode, data-focused, green accent
// ============================================
function Vercel({ currentPage, setCurrentPage, selectedProject, setSelectedProject, selectedTask, setSelectedTask, tasks, mockEvents, mockProjects, showNewProjectModal, setShowNewProjectModal }: { currentPage: any; setCurrentPage: any; selectedProject: any; setSelectedProject: any; selectedTask: any; setSelectedTask: any; tasks: Task[]; mockEvents: Event[]; mockProjects: Project[]; showNewProjectModal: any; setShowNewProjectModal: any }) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [hoveredRow, setHoveredRow] = useState<number | null>(null)

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#000000' }}>
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col py-6" style={{ backgroundColor: '#080808', borderRight: '1px solid #141414' }}>
        {/* Logo */}
        <div className="px-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold transition-all" style={{ backgroundColor: '#00c7b7', color: '#000000', boxShadow: hoveredProject ? '0 0 20px rgba(0,199,183,0.4)' : 'none' }}>A</div>
            <span className="text-sm font-semibold" style={{ color: '#ffffff' }}>AgentBoard</span>
          </div>
        </div>

        {/* Nav */}
        <nav className="px-3 space-y-1">
          {[
            { icon: '◉', label: 'Dashboard', id: 'dashboard' },
            { icon: '◎', label: 'Projects', id: 'kanban' },
            { icon: '○', label: 'Tasks', id: 'task' },
            { icon: '◇', label: 'Events', id: 'events' },
            { icon: '◈', label: 'Analytics', id: 'analytics' },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id as any)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all"
              style={{
                backgroundColor: currentPage === item.id ? '#141414' : 'transparent',
                color: currentPage === item.id ? '#ffffff' : '#555555',
              }}
            >
              <span style={{ color: currentPage === item.id ? '#00c7b7' : '#555555' }}>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Projects */}
        <div className="mt-8 px-3">
          <div className="text-xs font-medium px-3 py-2 mb-2" style={{ color: '#2a2a2a' }}>PROJECTS</div>
          {mockProjects.slice(0, 4).map(p => (
            <button
              key={p.id}
              onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
              onMouseEnter={() => setHoveredProject(p.id)}
              onMouseLeave={() => setHoveredProject(null)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
              style={{
                backgroundColor: selectedProject === p.id ? '#141414' : hoveredProject === p.id ? '#0d0d0d' : 'transparent',
                color: selectedProject === p.id ? '#ffffff' : '#555555',
              }}
            >
              <div className="w-4 h-4 rounded flex items-center justify-center text-xs transition-all" style={{ backgroundColor: selectedProject === p.id ? '#00c7b720' : hoveredProject === p.id ? '#141414' : '#141414', color: selectedProject === p.id ? '#00c7b7' : hoveredProject === p.id ? '#888888' : '#555555' }}>
                {p.name[0]}
              </div>
              <span className="truncate">{p.name}</span>
            </button>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-auto px-3">
          <button
            onClick={() => setShowNewProjectModal(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: '#00c7b7', color: '#000000' }}
          >
            + New
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col">
        {/* Header */}
        <header className="px-8 py-5 flex items-center justify-between" style={{ borderBottom: '1px solid #141414' }}>
          <div>
            <h1 className="text-xl font-semibold" style={{ color: '#ffffff' }}>Dashboard</h1>
            <p className="text-sm" style={{ color: '#555555' }}>Real-time overview</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ backgroundColor: '#141414' }}>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#00c7b7', boxShadow: '0 0 10px #00c7b7' }} />
              <span className="text-xs" style={{ color: '#00c7b7' }}>Live</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-8 overflow-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-5 mb-8">
            {[
              { label: 'Total Projects', value: mockProjects.length, change: '+2', positive: true, sub: '◈ All time' },
              { label: 'Tasks Completed', value: tasks.filter(t => t.status === 'done').length, change: '+12', positive: true, sub: '◐ This week' },
              { label: 'Token Usage', value: '142k', change: '-8%', positive: false, sub: '◇ Monthly' },
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl transition-all hover:border-[#00c7b7]" style={{ backgroundColor: '#080808', border: '1px solid #141414' }}>
                <div className="text-xs font-medium mb-3" style={{ color: '#555555' }}>{stat.label}</div>
                <div className="flex items-end justify-between">
                  <div className="text-4xl font-bold" style={{ color: '#ffffff' }}>{stat.value}</div>
                  <span className="text-xs px-2 py-1 rounded-lg" style={{ backgroundColor: stat.positive ? '#00c7b720' : '#ff6b6b20', color: stat.positive ? '#00c7b7' : '#ff6b6b' }}>{stat.change}</span>
                </div>
                <div className="text-xs mt-2" style={{ color: '#00c7b7' }}>{stat.sub}</div>
              </div>
            ))}
          </div>

          {/* Projects Table */}
          <div className="rounded-2xl overflow-hidden mb-8 transition-all" style={{ backgroundColor: '#080808', border: '1px solid #141414' }}>
            <div className="px-6 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #141414' }}>
              <h2 className="font-semibold" style={{ color: '#ffffff' }}>Projects</h2>
              <button className="text-xs px-3 py-1.5 rounded-lg transition-all hover:bg-opacity-80" style={{ backgroundColor: '#141414', color: '#555555' }}>View all</button>
            </div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #141414' }}>
                  {['Name', 'Agent', 'Status', 'Progress', 'Tokens'].map(h => (
                    <th key={h} className="text-left px-6 py-3 text-xs font-medium" style={{ color: '#555555' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockProjects.map(p => (
                  <tr
                    key={p.id}
                    onMouseEnter={() => setHoveredRow(p.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className="cursor-pointer transition-all"
                    style={{ borderBottom: '1px solid #141414', backgroundColor: hoveredRow === p.id ? '#0d0d0d' : 'transparent' }}
                    onClick={() => { setSelectedProject(p.id); setCurrentPage('kanban'); }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium transition-all" style={{ backgroundColor: hoveredRow === p.id ? '#00c7b7' : '#141414', color: hoveredRow === p.id ? '#000000' : '#ffffff' }}>
                          {p.name[0]}
                        </div>
                        <span style={{ color: '#ffffff' }}>{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#555555' }}>{p.agent}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs px-2 py-1 rounded-full transition-all" style={{ backgroundColor: p.status === 'active' ? '#00c7b720' : '#141414', color: p.status === 'active' ? '#00c7b7' : '#555555' }}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: '#141414' }}>
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${p.progress}%`, backgroundColor: '#00c7b7', boxShadow: '0 0 8px rgba(0,199,183,0.4)' }} />
                        </div>
                        <span className="text-xs w-10 text-right" style={{ color: '#555555' }}>{p.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#555555' }}>{p.tokens}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Events */}
          <div>
            <h2 className="font-semibold mb-4" style={{ color: '#ffffff' }}>Event Stream</h2>
            <div className="space-y-2">
              {mockEvents.map((e: Event, i: number) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-opacity-50" style={{ backgroundColor: '#080808', border: '1px solid #141414' }}>
                  <span className="text-xs font-mono" style={{ color: '#2a2a2a' }}>{e.time}</span>
                  <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#141414', color: '#00c7b7' }}>{e.type}</span>
                  <span className="flex-1 text-sm truncate font-mono" style={{ color: '#ffffff' }}>{e.file || e.cmd || e.msg}</span>
                  {e.lines && <span className="text-xs" style={{ color: '#00c7b7' }}>{e.lines}</span>}
                  {e.exit !== null && e.exit !== undefined && (
                    <span className="text-xs" style={{ color: e.exit === 0 ? '#00c7b7' : '#ff6b6b' }}>exit {e.exit}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
