import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FolderGit2, Plus } from 'lucide-react'

export function ProjectsPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-display font-bold text-foreground">Projects (GitHub)</h1>
          <p className="mt-1 text-muted-foreground">Repo explorer and project management.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New issue
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FolderGit2 className="h-5 w-5" />
            Repo selector
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Select a repository to view activity, issues, and roadmap.</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Activity feed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Recent commits and PRs.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Issue list</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Open issues with filters. Click to view detail.</p>
            <div className="mt-2 flex gap-2">
              <Badge variant="default">Open</Badge>
              <Badge variant="outline">Closed</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Roadmap / Milestones</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Task board (Kanban) and AI PM actions.</p>
        </CardContent>
      </Card>
    </div>
  )
}
