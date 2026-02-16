import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft } from 'lucide-react'

export function ContentCreatePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center gap-4">
        <Link to="/dashboard/content">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </Link>
      </div>
      <div>
        <h1 className="text-display font-bold text-foreground">Create content</h1>
        <p className="mt-1 text-muted-foreground">Quick capture for ideas or drafts.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick capture</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title / idea</Label>
            <Input id="title" placeholder="Enter title or idea" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="body">Body</Label>
            <textarea
              id="body"
              className="flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Notes or draft..."
            />
          </div>
          <div className="flex gap-2">
            <Button>Save draft</Button>
            <Button variant="outline">Attach asset</Button>
            <Button variant="outline">Schedule</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
