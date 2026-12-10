import { Outlet } from "react-router-dom"
import {
  ArrowRightIcon,
  Bell,
  LogOut,
  Menu,
  Search,
  UserRound,
  X,
} from "lucide-react"
import { navGroups } from "@/constants/sidebarNavigation"
import { SidebarLink, sidebarLinkBase } from "@/helpers/SidebarLink"
import { useState } from "react"

function AppLayout() {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative flex h-screen gap-2 overflow-hidden p-2">
      <button
        type="button"
        aria-label="Close sidebar"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* ───────── Sidebar ───────── */}
      <aside
        className={`fixed inset-y-2 left-0 z-40 w-72 overflow-hidden rounded-2xl bg-surface transition-transform duration-300 ease-in-out md:relative md:inset-auto md:left-auto md:h-full md:shrink-0 md:translate-x-0 md:transition-[width] md:overflow-visible ${
          open
            ? "translate-x-0 md:w-72"
            : "-translate-x-full md:w-20"
        }`}
      >
        <div
          className={`flex h-full flex-col ${
            open
              ? "w-72 gap-6 p-4 md:transition-[width,padding] md:duration-300"
              : "w-72 gap-4 p-4 md:w-20 md:gap-4 md:p-2 md:transition-[width,padding] md:duration-300"
          }`}
        >
          {/* Logo (fixed top) */}
          <div className={`shrink-0 ${open ? "px-3" : "flex justify-center md:px-0"}`}>
            {open ? (
              <>
                <div className="flex items-start justify-between gap-2">
                  <h2 className="min-w-0 wrap-break-word text-xl font-semibold leading-tight text-foreground">
                    Customers Dashboard.
                  </h2>
                  <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={() => setOpen(false)}
                    className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-foreground outline-none transition-colors hover:bg-border focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                  >
                    <X className="size-5" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground">Your way to manage</p>
              </>
            ) : (
              <div
                aria-label="Customers Dashboard"
                title="Customers Dashboard"
                className="hidden size-10 place-items-center rounded-xl bg-primary text-primary-foreground md:grid"
              >
                <UserRound className="size-5" />
              </div>
            )}
          </div>

          {/* Nav */}
          <nav
            aria-label="Main"
            className={`custom-scroll flex min-h-0 flex-1 flex-col overflow-y-auto ${
              open ? "-mr-2 gap-6 pr-2" : "gap-4 md:gap-3"
            }`}
          >
            {navGroups.map((group) => (
              <div key={group.title}>
                <p
                  className={`mb-2 px-3 text-xs font-medium tracking-wide text-muted-foreground ${
                    open ? "" : "md:hidden"
                  }`}
                >
                  {group.title}
                </p>
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <SidebarLink {...item} collapsed={!open} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Bottom section  */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              aria-label="Logout"
              title={!open ? "Logout" : undefined}
              className={`${sidebarLinkBase} text-muted-foreground hover:bg-secondary hover:text-destructive ${
                open ? "" : "md:justify-center md:px-0"
              }`}
            >
              <LogOut className="size-5 shrink-0" strokeWidth={1.75} />
              {open && <span>Logout</span>}
            </button>

            <div className={`rounded-2xl bg-accent p-4 text-accent-foreground ${open ? "" : "hidden"}`}>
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
        <button
          type="button"
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={open}
          onClick={() => setOpen((isOpen) => !isOpen)}
          className="absolute right-0 top-8 z-50 hidden size-8 translate-x-1/2 place-items-center rounded-full border border-border bg-secondary text-foreground shadow-md outline-none transition-colors hover:bg-border focus-visible:ring-2 focus-visible:ring-ring md:grid"
        >
          <ArrowRightIcon
            className={`size-4 transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </aside>

      {/* ───────── Content ───────── */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <header className="flex items-center justify-between gap-4 rounded-2xl bg-surface px-4 py-3">
          <button
            type="button"
            aria-label={open ? "Close sidebar" : "Open sidebar"}
            aria-expanded={open}
            onClick={() => setOpen((isOpen) => !isOpen)}
            className={`relative z-50 grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-foreground outline-none transition-colors hover:bg-border focus-visible:ring-2 focus-visible:ring-ring md:static md:z-auto md:hidden ${
              open ? "hidden" : ""
            }`}
          >
            <Menu className="size-5" />
          </button>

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