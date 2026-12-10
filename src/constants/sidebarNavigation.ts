import {
  BarChart3,
  LayoutDashboard,
  MessageSquare,
  Receipt,
  Settings,
  ShoppingCart,
  Tags,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { routePaths } from './routePaths'

export type NavItem = {
  label: string
  to: string
  icon: LucideIcon
  end?: boolean
}

type NavGroup = {
  title: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', to: routePaths.dashboard, icon: LayoutDashboard, end: true },
      { label: 'Customers', to: routePaths.customers, icon: Users },
      { label: 'Orders', to: routePaths.orders, icon: ShoppingCart },
      { label: 'Invoices', to: routePaths.invoices, icon: Receipt },
    ],
  },
  {
    title: 'Insights',
    items: [
      { label: 'Analytics', to: routePaths.analytics, icon: BarChart3 },
      { label: 'Segments', to: routePaths.segments, icon: Tags },
      { label: 'Feedback', to: routePaths.feedback, icon: MessageSquare },
    ],
  },
  {
    title: 'Account',
    items: [
      { label: 'Profile', to: routePaths.profile, icon: UserRound },
      { label: 'Settings', to: routePaths.settings, icon: Settings },
    ],
  },
]
