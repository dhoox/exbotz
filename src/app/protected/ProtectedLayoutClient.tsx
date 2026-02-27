'use client'

import { ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export default function ProtectedLayoutClient({ children }: Props) {
  return <>{children}</>
}