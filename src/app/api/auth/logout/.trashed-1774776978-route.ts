import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getServerSession, clearServerSession } from '@/lib/session'

export async function POST() {
  const session = await getServerSession()
  
  if (session) {
    clearServerSession()
  }
  
  return NextResponse.json({ message: 'Logout berhasil' })
}