'use client'

import { useAuth } from './AuthProvider'

export default function UserMenu() {
  const { user, logout } = useAuth()
  
  return (
    <div className="flex items-center gap-3">
      <div className="text-right">
        <div className="font-medium text-white">{user?.name}</div>
        <div className="text-sm text-gray-400">{user?.email}</div>
      </div>
      <button
        onClick={logout}
        className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
        title="Logout"
      >
        Logout
      </button>
    </div>
  )
}