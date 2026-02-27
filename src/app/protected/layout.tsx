import { redirect } from 'next/navigation'
import { getServerSession } from '@/lib/session'
import { AuthProvider } from '@/components/AuthProvider'
import ProtectedLayoutClient from './ProtectedLayoutClient'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession()
  
  if (!session) {
    redirect('/login')
  }
  
  return (
    <AuthProvider initialUser={session.user}>
      <ProtectedLayoutClient>{children}</ProtectedLayoutClient>
    </AuthProvider>
  )
}