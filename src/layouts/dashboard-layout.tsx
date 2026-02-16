import * as React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  BookOpen,
  Calendar,
  Wallet,
  Bot,
  Settings,
  HelpCircle,
  Shield,
  Menu,
  Search,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'

const SIDEBAR_STORAGE_KEY = 'atlas_sidebar_collapsed'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/dashboard/content', label: 'Content Pipeline', icon: FileText },
  { to: '/dashboard/research', label: 'Research & KB', icon: BookOpen },
  { to: '/dashboard/calendar', label: 'Calendar & Travel', icon: Calendar },
  { to: '/dashboard/finance', label: 'Finance Cockpit', icon: Wallet },
  { to: '/dashboard/agents', label: 'Agent Builder', icon: Bot },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
  { to: '/dashboard/help', label: 'About & Help', icon: HelpCircle },
  { to: '/dashboard/admin', label: 'Admin', icon: Shield },
] as const

export function DashboardLayout() {
  const location = useLocation()
  const [collapsed, setCollapsed] = React.useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SIDEBAR_STORAGE_KEY) ?? 'false')
    } catch {
      return false
    }
  })
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify(collapsed))
  }, [collapsed])

  const NavContent = () => (
    <nav className="flex flex-col gap-1 p-3">
      {navItems.map(({ to, label, icon: Icon }) => {
        const isActive = location.pathname === to || (to !== '/dashboard' && location.pathname.startsWith(to))
        return (
          <Link
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/15 text-primary border-l-2 border-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <div className="flex min-h-screen bg-background">
        {/* Desktop sidebar */}
        <aside
          className={cn(
            'hidden md:flex flex-col border-r border-border bg-card transition-[width] duration-300 ease-in-out',
            collapsed ? 'w-[72px]' : 'w-56'
          )}
        >
          <div className="flex h-14 items-center border-b border-border px-3">
            {!collapsed && (
              <Link to="/dashboard" className="font-bold text-foreground">
                Atlas
              </Link>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="ml-auto shrink-0"
              onClick={() => setCollapsed((c: boolean) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
          <NavContent />
        </aside>

        {/* Mobile drawer */}
        <SheetContent side="left" className="w-64 p-0 md:hidden">
          <div className="flex h-14 items-center border-b border-border px-4">
            <span className="font-bold text-foreground">Atlas</span>
          </div>
          <NavContent />
        </SheetContent>

        <div className="flex flex-1 flex-col min-w-0">
          {/* Top bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-background/95 px-4 md:px-6">
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
          <div className="flex-1 flex items-center gap-2 max-w-2xl">
            <Search className="h-4 w-4 text-muted-foreground shrink-0" />
            <input
              type="search"
              placeholder="Search repos, notes, events..."
              className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Global search"
            />
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
    </Sheet>
  )
}
