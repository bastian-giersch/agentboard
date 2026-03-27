export type QuestionType = 'yesno' | 'scale' | 'multiple' | 'text'

export interface Question {
  id: number
  category: string
  question: string
  type: QuestionType
  options?: string[]
}

export const questions: Question[] = [
  // === DASHBOARD & LAYOUT (1-15) ===
  { id: 1, category: 'Dashboard & Layout', question: 'Soll das Dashboard ein Grid-Layout oder ein Listen-Layout haben?', type: 'multiple', options: ['Grid mit Karten', 'Kompakte Liste', 'Beides umschaltbar', 'Masonry-Layout'] },
  { id: 2, category: 'Dashboard & Layout', question: 'Wie viele Projekte sollen auf einen Blick sichtbar sein?', type: 'multiple', options: ['3-5', '6-9', '10+', 'Alle mit Scroll'] },
  { id: 3, category: 'Dashboard & Layout', question: 'Soll es eine Sidebar oder Top-Navigation geben?', type: 'multiple', options: ['Sidebar links', 'Top-Bar', 'Beides', 'Minimal (nur Logo)'] },
  { id: 4, category: 'Dashboard & Layout', question: 'Soll die Sidebar collapsible sein?', type: 'yesno' },
  { id: 5, category: 'Dashboard & Layout', question: 'Soll es ein Quick-Actions Panel geben (z.B. "Neues Projekt", "Neuer Task")?', type: 'yesno' },
  { id: 6, category: 'Dashboard & Layout', question: 'Soll das Dashboard Statistiken zeigen (Tokens, Tasks, Zeit)?', type: 'yesno' },
  { id: 7, category: 'Dashboard & Layout', question: 'Wie wichtig ist ein "Recent Activity" Feed auf dem Dashboard?', type: 'scale' },
  { id: 8, category: 'Dashboard & Layout', question: 'Soll es ein "Pinned Projects" Feature geben?', type: 'yesno' },
  { id: 9, category: 'Dashboard & Layout', question: 'Soll die Startseite direkt das letzte Projekt anzeigen?', type: 'yesno' },
  { id: 10, category: 'Dashboard & Layout', question: 'Soll es Breadcrumbs für Navigation geben?', type: 'yesno' },
  { id: 11, category: 'Dashboard & Layout', question: 'Soll das Layout für große Bildschirme optimiert werden?', type: 'yesno' },
  { id: 12, category: 'Dashboard & Layout', question: 'Wie wichtig ist ein "Onboarding" für neue Nutzer?', type: 'scale' },
  { id: 13, category: 'Dashboard & Layout', question: 'Soll es eine "Welcome"-Seite mit Tipps geben?', type: 'yesno' },
  { id: 14, category: 'Dashboard & Layout', question: 'Soll das Dashboard anpassbar sein (Widgets verschieben)?', type: 'yesno' },
  { id: 15, category: 'Dashboard & Layout', question: 'Was ist das WICHTIGSTE Element auf dem Dashboard?', type: 'multiple', options: ['Projekt-Liste', 'Aktuelle Tasks', 'Live Event Feed', 'Statistiken'] },

  // === KANBAN BOARD (16-35) ===
  { id: 16, category: 'Kanban Board', question: 'Wie viele Standard-Spalten soll das Board haben?', type: 'multiple', options: ['3 (Backlog, In Progress, Done)', '5 (Backlog, Todo, In Progress, Review, Done)', 'Anpassbar', 'Nur 2 (Todo, Done)'] },
  { id: 17, category: 'Kanban Board', question: 'Sollen Spalten hinzugefügt/gelöscht werden können?', type: 'yesno' },
  { id: 18, category: 'Kanban Board', question: 'Sollen Spalten umbenannt werden können?', type: 'yesno' },
  { id: 19, category: 'Kanban Board', question: 'Soll es WIP-Limits (Work In Progress) pro Spalte geben?', type: 'yesno' },
  { id: 20, category: 'Kanban Board', question: 'Wie sollen Task-Karten aussehen?', type: 'multiple', options: ['Kompakt (nur Titel)', 'Medium (Titel + Status)', 'Detailliert (Titel, Status, Agent, Zeit)', 'Anpassbar'] },
  { id: 21, category: 'Kanban Board', question: 'Sollen Task-Karten farbcodiert sein (nach Agent/Priorität)?', type: 'yesno' },
  { id: 22, category: 'Kanban Board', question: 'Soll es ein "Quick Edit" auf der Karte geben (ohne Modal)?', type: 'yesno' },
  { id: 23, category: 'Kanban Board', question: 'Sollen Tasks per Drag & Drop verschoben werden?', type: 'yesno' },
  { id: 24, category: 'Kanban Board', question: 'Soll es eine Animation beim Drag & Drop geben?', type: 'yesno' },
  { id: 25, category: 'Kanban Board', question: 'Sollen mehrere Tasks gleichzeitig ausgewählt werden können?', type: 'yesno' },
  { id: 26, category: 'Kanban Board', question: 'Soll es ein "Bulk Edit" für mehrere Tasks geben?', type: 'yesno' },
  { id: 27, category: 'Kanban Board', question: 'Soll das Board gefiltert werden können (nach Agent, Status, Datum)?', type: 'yesno' },
  { id: 28, category: 'Kanban Board', question: 'Soll es eine Suchfunktion im Board geben?', type: 'yesno' },
  { id: 29, category: 'Kanban Board', question: 'Sollen Tasks sortiert werden können (Datum, Alphabet, Priorität)?', type: 'yesno' },
  { id: 30, category: 'Kanban Board', question: 'Soll es "Swimlanes" geben (horizontale Gruppierung)?', type: 'yesno' },
  { id: 31, category: 'Kanban Board', question: 'Soll das Board horizontal scrollen oder alle Spalten anzeigen?', type: 'multiple', options: ['Horizontal scrollen', 'Alle Spalten anzeigen (shrink)', 'Spalten umbrechen'] },
  { id: 32, category: 'Kanban Board', question: 'Sollen abgeschlossene Tasks automatisch archiviert werden?', type: 'yesno' },
  { id: 33, category: 'Kanban Board', question: 'Soll es ein "Archive"-Bereich für alte Tasks geben?', type: 'yesno' },
  { id: 34, category: 'Kanban Board', question: 'Sollen Tasks "gepinnt" werden können (immer oben)?', type: 'yesno' },
  { id: 35, category: 'Kanban Board', question: 'Was ist das WICHTIGSTE Feature für das Kanban Board?', type: 'multiple', options: ['Drag & Drop', 'Realtime Updates', 'Filterung', 'Bulk Actions'] },

  // === TASK DETAIL ANSICHT (36-55) ===
  { id: 36, category: 'Task Detail', question: 'Soll die Task-Detailansicht ein Modal oder eine eigene Seite sein?', type: 'multiple', options: ['Modal/Drawer', 'Eigene Seite', 'Slide-in Panel', 'Inline-Edit'] },
  { id: 37, category: 'Task Detail', question: 'Soll es Tabs in der Detailansicht geben?', type: 'yesno' },
  { id: 38, category: 'Task Detail', question: 'Welche Tabs sollen es geben?', type: 'multiple', options: ['Übersicht', 'Code-Diffs', 'Commands', 'Events', 'Kommentare', 'Alle'] },
  { id: 39, category: 'Task Detail', question: 'Soll der Titel inline editierbar sein?', type: 'yesno' },
  { id: 40, category: 'Task Detail', question: 'Soll es ein Rich-Text Editor für Beschreibungen geben?', type: 'yesno' },
  { id: 41, category: 'Task Detail', question: 'Soll Markdown in Beschreibungen unterstützt werden?', type: 'yesno' },
  { id: 42, category: 'Task Detail', question: 'Sollen Code-Blöcke syntax-highlighted sein?', type: 'yesno' },
  { id: 43, category: 'Task Detail', question: 'Soll es ein "Copy Code" Button geben?', type: 'yesno' },
  { id: 44, category: 'Task Detail', question: 'Soll die Task-Dauer automatisch berechnet werden?', type: 'yesno' },
  { id: 45, category: 'Task Detail', question: 'Soll Token-Verbrauch pro Task angezeigt werden?', type: 'yesno' },
  { id: 46, category: 'Task Detail', question: 'Soll Token-Verbrauch grafisch dargestellt werden?', type: 'yesno' },
  { id: 47, category: 'Task Detail', question: 'Soll es ein Timeline-View für Task-Events geben?', type: 'yesno' },
  { id: 48, category: 'Task Detail', question: 'Sollen Dateiänderungen als Liste oder Baum angezeigt werden?', type: 'multiple', options: ['Liste', 'Baum-Struktur', 'Beides umschaltbar'] },
  { id: 49, category: 'Task Detail', question: 'Soll es einen "Revert Changes" Button geben?', type: 'yesno' },
  { id: 50, category: 'Task Detail', question: 'Sollen alte Dateiversionen eingesehen werden können?', type: 'yesno' },
  { id: 51, category: 'Task Detail', question: 'Soll es ein "Share Task" Feature geben?', type: 'yesno' },
  { id: 52, category: 'Task Detail', question: 'Soll ein Task als "Export to Markdown" exportierbar sein?', type: 'yesno' },
  { id: 53, category: 'Task Detail', question: 'Soll es ein "Duplicate Task" Feature geben?', type: 'yesno' },
  { id: 54, category: 'Task Detail', question: 'Soll es "Related Tasks" Vorschläge geben?', type: 'yesno' },
  { id: 55, category: 'Task Detail', question: 'Was ist das WICHTIGSTE Element in der Task-Detailansicht?', type: 'multiple', options: ['Code-Diffs', 'Commands', 'Timeline', 'Metadaten'] },

  // === CODE DIFF VIEWER (56-70) ===
  { id: 56, category: 'Code Diff Viewer', question: 'Soll der Diff-Viewer Side-by-Side oder Inline sein?', type: 'multiple', options: ['Side-by-Side', 'Inline', 'Umschaltbar'] },
  { id: 57, category: 'Code Diff Viewer', question: 'Soll Syntax-Highlighting aktiv sein?', type: 'yesno' },
  { id: 58, category: 'Code Diff Viewer', question: 'Soll Line-Numbering angezeigt werden?', type: 'yesno' },
  { id: 59, category: 'Code Diff Viewer', question: 'Soll es "Minimap" geben (Code-Übersicht rechts)?', type: 'yesno' },
  { id: 60, category: 'Code Diff Viewer', question: 'Soll es "Word Wrap" geben?', type: 'yesno' },
  { id: 61, category: 'Code Diff Viewer', question: 'Soll die Schriftgröße anpassbar sein?', type: 'yesno' },
  { id: 62, category: 'Code Diff Viewer', question: 'Soll es ein "Copy Full File" Button geben?', type: 'yesno' },
  { id: 63, category: 'Code Diff Viewer', question: 'Soll es ein "View Full File" Modal geben?', type: 'yesno' },
  { id: 64, category: 'Code Diff Viewer', question: 'Sollen unveränderte Zeiten kollabiert werden?', type: 'yesno' },
  { id: 65, category: 'Code Diff Viewer', question: 'Soll es ein "Show Whitespace" Toggle geben?', type: 'yesno' },
  { id: 66, category: 'Code Diff Viewer', question: 'Welches Theme soll der Diff-Viewer nutzen?', type: 'multiple', options: ['VS Dark', 'VS Light', 'One Dark', 'GitHub Dark', 'Monokai'] },
  { id: 67, category: 'Code Diff Viewer', question: 'Soll es Keyboard Shortcuts für Navigation geben?', type: 'yesno' },
  { id: 68, category: 'Code Diff Viewer', question: 'Soll beim Klicken auf eine Zeile die Zeilennummer kopiert werden?', type: 'yesno' },
  { id: 69, category: 'Code Diff Viewer', question: 'Soll es "Go to Definition" Support geben (wenn möglich)?', type: 'yesno' },
  { id: 70, category: 'Code Diff Viewer', question: 'Wie wichtig ist der Diff-Viewer für das MVP?', type: 'scale' },

  // === LIVE EVENT FEED (71-85) ===
  { id: 71, category: 'Live Event Feed', question: 'Soll das Event Feed eine eigene Seite oder ein Panel sein?', type: 'multiple', options: ['Eigene Seite', 'Panel rechts', 'Dashboard Widget', 'Alle'] },
  { id: 72, category: 'Live Event Feed', question: 'Wie viele Events sollen standardmäßig angezeigt werden?', type: 'multiple', options: ['10', '25', '50', 'Unbegrenzt mit Scroll'] },
  { id: 73, category: 'Live Event Feed', question: 'Sollen Events in Echtzeit erscheinen (Live-Update)?', type: 'yesno' },
  { id: 74, category: 'Live Event Feed', question: 'Soll es ein "Pause" Button für Live-Updates geben?', type: 'yesno' },
  { id: 75, category: 'Live Event Feed', question: 'Sollen Events gefiltert werden können?', type: 'yesno' },
  { id: 76, category: 'Live Event Feed', question: 'Nach was soll gefiltert werden können?', type: 'multiple', options: ['Event-Typ', 'Agent', 'Tool', 'Projekt', 'Alle'] },
  { id: 77, category: 'Live Event Feed', question: 'Sollen Events durchsuchbar sein?', type: 'yesno' },
  { id: 78, category: 'Live Event Feed', question: 'Soll jedes Event expandierbar sein für Details?', type: 'yesno' },
  { id: 79, category: 'Live Event Feed', question: 'Soll es JSON-View für Tool-Input/Output geben?', type: 'yesno' },
  { id: 80, category: 'Live Event Feed', question: 'Soll JSON formatiert/pretty-printed sein?', type: 'yesno' },
  { id: 81, category: 'Live Event Feed', question: 'Soll es ein "Copy JSON" Button geben?', type: 'yesno' },
  { id: 82, category: 'Live Event Feed', question: 'Sollen Events farbcodiert sein nach Typ?', type: 'yesno' },
  { id: 83, category: 'Live Event Feed', question: 'Soll es Sound-Benachrichtigungen geben?', type: 'yesno' },
  { id: 84, category: 'Live Event Feed', question: 'Soll es Desktop-Benachrichtigungen geben?', type: 'yesno' },
  { id: 85, category: 'Live Event Feed', question: 'Was ist das WICHTIGSTE Event-Typ?', type: 'multiple', options: ['Tool-Aufrufe', 'File Changes', 'Commands', 'Alle gleich'] },

  // === UI & DESIGN (86-100) ===
  { id: 86, category: 'UI & Design', question: 'Welches UI-Framework soll genutzt werden?', type: 'multiple', options: ['shadcn/ui', 'Radix UI direkt', 'Headless UI', 'Chakra UI', 'Eigenes'] },
  { id: 87, category: 'UI & Design', question: 'Soll es ein Design-System geben?', type: 'yesno' },
  { id: 88, category: 'UI & Design', question: 'Sollen Komponenten in Storybook dokumentiert werden?', type: 'yesno' },
  { id: 89, category: 'UI & Design', question: 'Welche Schriftart?', type: 'multiple', options: ['Inter', 'Geist', 'System Default', 'JetBrains Mono', 'Andere'] },
  { id: 90, category: 'UI & Design', question: 'Soll es Icons geben? Welche Library?', type: 'multiple', options: ['Lucide', 'Heroicons', 'Phosphor', 'Feather', 'Keine'] },
  { id: 91, category: 'UI & Design', question: 'Soll es Skeleton-Loading geben?', type: 'yesno' },
  { id: 92, category: 'UI & Design', question: 'Soll es Toast-Notifications geben?', type: 'yesno' },
  { id: 93, category: 'UI & Design', question: 'Soll es einen "Loading Spinner" oder "Progress Bar" geben?', type: 'multiple', options: ['Spinner', 'Progress Bar', 'Beides', 'Skeleton'] },
  { id: 94, category: 'UI & Design', question: 'Soll es Empty States geben (Illustrationen wenn leer)?', type: 'yesno' },
  { id: 95, category: 'UI & Design', question: 'Soll es Error States mit Illustrationen geben?', type: 'yesno' },
  { id: 96, category: 'UI & Design', question: 'Soll es Micro-Interactions geben (Button Hover, etc.)?', type: 'yesno' },
  { id: 97, category: 'UI & Design', question: 'Soll es Page Transitions geben?', type: 'yesno' },
  { id: 98, category: 'UI & Design', question: 'Soll das Design "Modern" oder "Klassisch" sein?', type: 'multiple', options: ['Modern (Glassmorphism, Gradients)', 'Klassisch (Flat, Clean)', 'Brutalist', 'Minimalistisch'] },
  { id: 99, category: 'UI & Design', question: 'Soll es ein Favicon geben?', type: 'yesno' },
  { id: 100, category: 'UI & Design', question: 'Was ist das WICHTIGSTE UI-Prinzip für AgentBoard?', type: 'multiple', options: ['Schnelligkeit', 'Übersichtlichkeit', 'Ästhetik', 'Accessibility'] },
]

export const categories = [...new Set(questions.map(q => q.category))]
