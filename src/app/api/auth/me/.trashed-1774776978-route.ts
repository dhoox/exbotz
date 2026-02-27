import { NextResponse } from 'next/server'
import { getServerSession } from '@/lib/session'

export async function GET() {
  const session = await getServerSession()
  
  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    )
  }
  
  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.userId,
      email: session.email,
      name: session.userName
    }
  })
}