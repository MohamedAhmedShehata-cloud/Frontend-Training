import { NavLink, Outlet } from "react-router-dom"
import {
  BarChart3,
  Bell,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Receipt,
  Search,
  Settings,
  ShoppingCart,
  Tags,
  Users,
  type LucideIcon,
} from "lucide-react"
import { routePaths } from "@/app/routePaths"

type NavItem = { label: string; to: string; icon: LucideIcon; end?: boolean }
type NavGroup = { title: string; items: NavItem[] }

const navGroups: NavGroup[] = [
  {
    title: "Main",
    items: [
      { label: "Dashboard", to: routePaths.dashboard, icon: LayoutDashboard, end: true },
      { label: "Customers", to: routePaths.customers, icon: Users },
      { label: "Orders", to: routePaths.orders, icon: ShoppingCart },
      { label: "Invoices", to: routePaths.invoices, icon: Receipt },
    ],
  },
  {
    title: "Insights",
    items: [
      { label: "Analytics", to: routePaths.analytics, icon: BarChart3 },
      { label: "Segments", to: routePaths.segments, icon: Tags },
      { label: "Feedback", to: routePaths.feedback, icon: MessageSquare },
    ],
  },
  {
    title: "Account",
    items: [{ label: "Settings", to: routePaths.settings, icon: Settings }],
  },
]

const linkBase =
  "relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium " +
  "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"

function SidebarLink({ label, to, icon: Icon, end }: NavItem) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          linkBase,
          isActive
            ? // Active: background + left bar
            "bg-active text-foreground before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-full before:bg-primary"
            : // Default + hover
            "text-muted-foreground hover:bg-secondary hover:text-foreground",
        ].join(" ")
      }
    >
      <Icon className="size-5 shrink-0" strokeWidth={1.75} />
      <span className="truncate">{label}</span>
    </NavLink>
  )
}

function AppLayout() {
  return (
    <div className="flex h-screen gap-2 p-2">
      {/* ───────── Sidebar ───────── */}
      <aside className="h-full w-72 shrink-0 rounded-2xl bg-surface">
        <div className="flex h-full flex-col gap-6 p-4">
          {/* Logo (fixed top) */}
          <div className="px-3">
            <h2 className="text-xl font-semibold text-nowrap text-foreground">
              Customers Dashboard.
            </h2>
            <p className="text-sm text-muted-foreground">Your way to manage</p>
          </div>

          {/* Nav (the only part that scrolls) */}
          <nav
            aria-label="Main"
            className="custom-scroll -mr-2 flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pr-2"
          >
            {navGroups.map((group) => (
              <div key={group.title}>
                <p className="mb-2 px-3 text-xs font-medium tracking-wide text-muted-foreground">
                  {group.title}
                </p>
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <SidebarLink {...item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Bottom section (fixed bottom) */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              className={`${linkBase} text-muted-foreground hover:bg-secondary hover:text-destructive`}
            >
              <LogOut className="size-5 shrink-0" strokeWidth={1.75} />
              Logout
            </button>

            <div className="rounded-2xl bg-accent p-4 text-accent-foreground">
              <h3 className="text-lg font-semibold">Customer limit</h3>
              <p className="mb-3 text-sm opacity-80">
                1,240 of 5,000 customers used
              </p>

              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={25}
                className="mb-4 h-2 w-full overflow-hidden rounded-full bg-black/30"
              >
                <div className="h-full w-1/4 rounded-full bg-foreground" />
              </div>

              <button
                type="button"
                className="w-full rounded-lg bg-foreground px-3 py-2 text-sm font-semibold text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring"
              >
                Upgrade plan
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ───────── Content ───────── */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <header className="flex items-center justify-between gap-4 rounded-2xl bg-surface px-4 py-3">
          <label className="relative w-full max-w-md">
            <span className="sr-only">Search</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              strokeWidth={1.75}
            />
            <input
              type="search"
              placeholder="Search customers, orders or invoices"
              className="w-full rounded-xl bg-secondary py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="grid size-10 place-items-center rounded-full bg-secondary text-foreground outline-none transition-colors hover:bg-border focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Bell className="size-5" strokeWidth={1.75} />
            </button>
            <div
              aria-hidden
              className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
            >
              M
            </div>
          </div>
        </header>

        <main className="custom-scroll min-h-0 flex-1 overflow-y-auto rounded-2xl bg-surface p-4">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export { AppLayout }