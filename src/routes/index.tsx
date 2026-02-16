import { createBrowserRouter, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/dashboard-layout'

import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/login'
import { SignupPage } from '@/pages/signup'
import { PasswordResetPage } from '@/pages/password-reset'
import { EmailVerificationPage } from '@/pages/email-verification'
import { DashboardPage } from '@/pages/dashboard'
import { ProjectsPage } from '@/pages/projects'
import { ContentPipelinePage } from '@/pages/content-pipeline'
import { ResearchPage } from '@/pages/research'
import { CalendarPage } from '@/pages/calendar'
import { FinancePage } from '@/pages/finance'
import { AgentBuilderPage } from '@/pages/agent-builder'
import { SettingsPage } from '@/pages/settings'
import { HelpPage } from '@/pages/help'
import { AdminPage } from '@/pages/admin'
import { ContentCreatePage } from '@/pages/content-create'
import { ContentEditPage } from '@/pages/content-edit'
import { PrivacyPage } from '@/pages/privacy'
import { TermsPage } from '@/pages/terms'
import { NotFoundPage } from '@/pages/not-found'
import { ServerErrorPage } from '@/pages/server-error'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/password-reset', element: <PasswordResetPage /> },
  { path: '/email-verification', element: <EmailVerificationPage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'projects', element: <ProjectsPage /> },
      { path: 'content', element: <ContentPipelinePage /> },
      { path: 'content/new', element: <ContentCreatePage /> },
      { path: 'content/:id', element: <ContentEditPage /> },
      { path: 'research', element: <ResearchPage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'finance', element: <FinancePage /> },
      { path: 'agents', element: <AgentBuilderPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'help', element: <HelpPage /> },
      { path: 'admin', element: <AdminPage /> },
    ],
  },
  { path: '/404', element: <NotFoundPage /> },
  { path: '/500', element: <ServerErrorPage /> },
  { path: '*', element: <Navigate to="/404" replace /> },
])
