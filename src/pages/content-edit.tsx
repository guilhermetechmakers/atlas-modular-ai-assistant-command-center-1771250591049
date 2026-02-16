import { Link, useParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function ContentEditPage() {
  const { id } = useParams<{ id: string }>()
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
        <h1 className="text-display font-bold text-foreground">Edit content</h1>
        <p className="mt-1 text-muted-foreground">Draft #{id} — version history and scheduling.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Editor</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">WYSIWYG/Markdown editor with version diffs and schedule controls.</p>
        </CardContent>
      </Card>
    </div>
  )
}
