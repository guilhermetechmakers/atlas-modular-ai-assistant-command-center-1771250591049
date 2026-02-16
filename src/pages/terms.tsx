import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto flex h-14 items-center px-4 md:px-6">
          <Link to="/">
            <Button variant="ghost">Atlas</Button>
          </Link>
        </div>
      </header>
      <main className="container mx-auto max-w-3xl px-4 md:px-6 py-12">
        <h1 className="text-display font-bold text-foreground">Terms of Service</h1>
        <div className="mt-6 prose prose-invert max-w-none text-muted-foreground">
          <p>Terms of service content.</p>
        </div>
        <p className="mt-8">
          <Link to="/">
            <Button variant="outline">Back to home</Button>
          </Link>
        </p>
      </main>
    </div>
  )
}
