import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'

export function ServerErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <AlertCircle className="h-16 w-16 text-destructive mb-6" />
      <h1 className="text-2xl font-bold text-foreground">500</h1>
      <p className="mt-2 text-muted-foreground text-center">Something went wrong on our side.</p>
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Button onClick={() => window.location.reload()}>Retry</Button>
        <Link to="/dashboard">
          <Button variant="outline">Go to Dashboard</Button>
        </Link>
        <Link to="/dashboard/help">
          <Button variant="ghost">Report issue</Button>
        </Link>
      </div>
    </div>
  )
}
