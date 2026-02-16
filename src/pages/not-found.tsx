import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { FileQuestion } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <FileQuestion className="h-16 w-16 text-muted-foreground mb-6" />
      <h1 className="text-2xl font-bold text-foreground">404</h1>
      <p className="mt-2 text-muted-foreground text-center">This page could not be found.</p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Link to="/dashboard">
          <Button>Go to Dashboard</Button>
        </Link>
        <Link to="/dashboard/help">
          <Button variant="outline">Help</Button>
        </Link>
      </div>
    </div>
  )
}
