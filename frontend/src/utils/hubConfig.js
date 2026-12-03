
import {
  LayoutDashboard,
  Users,
  MessageCircle,
  Globe,
  Gamepad2,
  Music,
  Clapperboard,
  Code2,
  ListChecks,
  GraduationCap,
  Sparkles,
  FolderOpen,
  BookOpen,
  CalendarDays,
} from 'lucide-react'

const definitions = [
  ['workspace', 'Workspace', LayoutDashboard, '#dc143c',
    'Your unified digital workspace.',
    ['Application launcher', 'Connected services', 'Favorites', 'Recently visited']],

  ['social', 'Social', Users, '#ec4899',
    'Connect, express and discover.',
    ['Social feed', 'Pulse activity', 'Quick Thoughts',
     'Social Circles', 'LinkSpace', 'Watch Together',
     'Mood Status', 'Anonymous Corner', 'Daily Challenges',
     'Digital Identity', 'Mini Polls']],

  ['communication', 'Communication', MessageCircle, '#3b82f6',
    'Stay connected with everyone.',
    ['Direct messages', 'Group conversations', 'Voice rooms', 'Media sharing']],

  ['community', 'Community', Globe, '#8b5cf6',
    'Discover people with shared interests.',
    ['Public communities', 'Private communities', 'Channels', 'Roles and permissions']],

  ['gaming', 'Gaming', Gamepad2, '#22c55e',
    'Your gaming universe.',
    ['Gaming profiles', 'Game library', 'Tournaments', 'Leaderboards', 'Matchmaking']],

  ['music', 'Music', Music, '#10b981',
    'Discover and share your sound.',
    ['Music discovery', 'Playlists', 'Supported music embeds', 'Music communities']],

  ['creator', 'Creator', Clapperboard, '#f97316',
    'Create, organize and publish.',
    ['Content planner', 'Script editor', 'Media library', 'Creator analytics']],

  ['developer', 'Developer', Code2, '#06b6d4',
    'Build something extraordinary.',
    ['Code snippets', 'API collections', 'GitHub integration', 'Developer resources']],

  ['productivity', 'Productivity', ListChecks, '#eab308',
    'Organize your life and achieve more.',
    ['Task management', 'Notes', 'Calendar', 'Kanban boards', 'Goals', 'Focus timer']],

  ['learning', 'Learning', GraduationCap, '#6366f1',
    'Learn something new every day.',
    ['Courses', 'Flashcards', 'Quizzes', 'Learning progress']],

  ['ai', 'AI', Sparkles, '#a855f7',
    'Intelligence at your fingertips.',
    ['AI conversations', 'Text summarization', 'Writing assistant', 'Knowledge search']],

  ['files', 'Files', FolderOpen, '#f59e0b',
    'Your digital files in one place.',
    ['File uploads', 'Folders', 'File previews', 'Secure sharing']],

  ['knowledge', 'Knowledge', BookOpen, '#14b8a6',
    'Build your personal knowledge base.',
    ['Bookmarks', 'Articles', 'Knowledge collections', 'Personal notes']],

  ['events', 'Events', CalendarDays, '#f43f5e',
    'Discover experiences and opportunities.',
    ['Event discovery', 'Event creation', 'Registration', 'Reminders']],
]

export const hubs = definitions.map(
  ([id, name, icon, color, description, features]) => ({
    id,
    name,
    path: `/${id}`,
    icon,
    color,
    description,
    features,
  })
)

export const getHubById = (id) =>
  hubs.find((hub) => hub.id === id)

export const getHubByPath = (path) =>
  hubs.find(
    (hub) =>
      path === hub.path ||
      path.startsWith(`${hub.path}/`)
  )

export const searchHubs = (query = '') => {
  const term = query.trim().toLowerCase()

  if (!term) return hubs

  return hubs.filter((hub) =>
    [hub.name, hub.description, ...hub.features]
      .some((value) =>
        value.toLowerCase().includes(term)
      )
  )
}
