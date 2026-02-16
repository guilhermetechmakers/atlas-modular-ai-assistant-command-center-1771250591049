import { Link } from 'react-router-dom'
import { FolderGit2, FileText, Wallet, Bot, ClipboardList } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function DashboardPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-display font-bold text-foreground">Command Center</h1>
        <p className="mt-1 text-muted-foreground">Your daily summary and agent prompts.</p>
      </div>

      {/* Today panel */}
      <Card>
        <CardHeader>
          <CardTitle>Today</CardTitle>
          <CardContent className="pt-0 text-sm text-muted-foreground">
            Calendar events, tasks, and suggested focus.
          </CardContent>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="transition-all duration-200 hover:shadow-card-hover hover:border-primary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">GitHub summary</CardTitle>
            <FolderGit2 className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Repo activity and open issues.</p>
            <Link to="/dashboard/projects">
              <Button variant="ghost" size="sm" className="mt-2">View projects</Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-card-hover hover:border-primary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Content pipeline</CardTitle>
            <FileText className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Drafts and scheduled content.</p>
            <Link to="/dashboard/content">
              <Button variant="ghost" size="sm" className="mt-2">View pipeline</Button>
            </Link>
          </CardContent>
        </Card>
        <Card className="transition-all duration-200 hover:shadow-card-hover hover:border-primary/30">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base">Finance snapshot</CardTitle>
            <Wallet className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Runway and recent transactions.</p>
            <Link to="/dashboard/finance">
              <Button variant="ghost" size="sm" className="mt-2">View finance</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Agent activity & Quick actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              Agent activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Recent agent suggestions and pending approvals.</p>
            <Link to="/dashboard/agents">
              <Button variant="outline" size="sm" className="mt-3">Agent Builder</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Quick actions
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button size="sm">What should I do today?</Button>
            <Button size="sm" variant="outline">Summarize my repos</Button>
            <Link to="/dashboard/admin">
              <Button size="sm" variant="ghost">Audit log</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
