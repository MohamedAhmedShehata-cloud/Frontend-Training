import { NavLink } from 'react-router-dom'
import type { NavItem } from '@/constants/sidebarNavigation'

export const sidebarLinkBase =
  'relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ' +
  'transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function SidebarLink({ label, to, icon: Icon, end }: NavItem) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          sidebarLinkBase,
          isActive
            ? 'bg-active text-foreground before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-full before:bg-primary'
            : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
        ].join(' ')
      }
    >
      <Icon className="size-5 shrink-0" strokeWidth={1.75} />
      <span className="truncate">{label}</span>
    </NavLink>
  )
}
