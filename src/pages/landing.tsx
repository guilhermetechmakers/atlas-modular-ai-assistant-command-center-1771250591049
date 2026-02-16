import { Link } from 'react-router-dom'
import { ArrowRight, Github, Calendar, Bot, Shield, FileText, BookOpen, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <header className="border-b border-border bg-background/80 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <span className="font-bold text-foreground text-xl">Atlas</span>
          <nav className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Log in
            </Link>
            <Link to="/signup">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-6 py-20 md:py-32">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-hero font-bold tracking-tight text-foreground">
              Your unified command center for projects, content, and growth
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
              Atlas brings GitHub, calendar, content pipeline, research, and finance into one searchable workspace—powered by domain-specific AI agents you control.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/signup">
                <Button size="lg" className="min-w-[160px]">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href="#self-host" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
                Self-host Guide
              </a>
            </div>
          </div>
        </section>

        {/* Feature grid - Bento-style */}
        <section className="container mx-auto px-4 md:px-6 py-16">
          <h2 className="text-display font-bold text-foreground mb-10">One workspace, every domain</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Github, title: 'GitHub-first PM', desc: 'Repos, issues, roadmaps, and AI PM actions in one place.' },
              { icon: Calendar, title: 'Calendar & Travel', desc: 'Schedule, tasks, and trip planning with agent support.' },
              { icon: FileText, title: 'Content Pipeline', desc: 'Ideas → drafts → schedule → publish with repurpose tools.' },
              { icon: BookOpen, title: 'Research & KB', desc: 'Clips, notes, summaries, and citations you can search.' },
              { icon: Wallet, title: 'Finance Cockpit', desc: 'Ledger, budgets, runway, and AI-powered analysis.' },
              { icon: Bot, title: 'Agent Builder', desc: 'Custom agents and skills with approvals and audit logs.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className={cn(
                  'rounded-card-lg border border-border bg-card p-6 transition-all duration-200 hover:shadow-card-hover hover:border-primary/30',
                  i === 0 && 'md:col-span-2 md:row-span-1'
                )}
              >
                <Icon className="h-8 w-8 text-primary mb-3" />
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section id="self-host" className="container mx-auto px-4 md:px-6 py-20 border-t border-border">
          <div className="max-w-2xl mx-auto text-center">
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground">Self-host friendly</h2>
            <p className="mt-2 text-muted-foreground">
              Deploy with Docker. Your data stays yours. Human-in-the-loop approvals and immutable audit logs.
            </p>
            <Link to="/signup" className="mt-6 inline-block">
              <Button size="lg">Get Started</Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 md:px-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">© Atlas</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">Terms</Link>
            <Link to="/dashboard/help" className="text-sm text-muted-foreground hover:text-foreground">Help</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
