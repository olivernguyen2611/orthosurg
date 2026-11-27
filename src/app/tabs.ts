import { BookOpen, Box, ClipboardList, Repeat, Search, type LucideIcon } from 'lucide-react'

export type TabId = 'learn' | 'cases' | 'workbench' | 'review' | 'lookup'

export const TABS: { id: TabId; path: string; icon: LucideIcon }[] = [
  { id: 'learn', path: '/learn', icon: BookOpen },
  { id: 'cases', path: '/cases', icon: ClipboardList },
  { id: 'workbench', path: '/workbench', icon: Box },
  { id: 'review', path: '/review', icon: Repeat },
  { id: 'lookup', path: '/lookup', icon: Search },
]
