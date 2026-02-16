import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar as CalendarIcon, ListTodo, MapPin } from 'lucide-react'

export function CalendarPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-display font-bold text-foreground">Calendar & Travel</h1>
        <p className="mt-1 text-muted-foreground">Manage calendar, tasks, and trip planning.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5" />
            Calendar view
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Day / week / month views. Tasks & routines.</p>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ListTodo className="h-5 w-5" />
              Tasks & routines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Recurrence and reminders.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Trip board
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Plan trip with AI personal actions.</p>
            <Button size="sm" className="mt-2">Plan trip</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
