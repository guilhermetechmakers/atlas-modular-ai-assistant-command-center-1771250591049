import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, StickyNote, Search } from 'lucide-react'

export function ResearchPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-display font-bold text-foreground">Research & Knowledge Base</h1>
        <p className="mt-1 text-muted-foreground">Clips, notes, summaries, and decisions with citations.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <StickyNote className="h-5 w-5" />
              Notes list
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Rich editor, web clipper, summarize button.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Compare view
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Side-by-side notes and citations.</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Knowledge base
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Persistent searchable research and decision history.</p>
        </CardContent>
      </Card>
    </div>
  )
}
