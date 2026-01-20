'use client'

import { Bell, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UserRole } from '@prisma/client'

interface TopNavProps {
  userName: string
  userRole: UserRole
}

export default function TopNav({ userName, userRole }: TopNavProps) {
  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-foreground">
              Welcome back, {userName}
            </h2>
            <p className="text-sm text-muted-foreground">
              {userRole === 'OWNER' && 'Manage your properties and tenants'}
              {userRole === 'TENANT' && 'View your lease and payment information'}
              {userRole === 'MANAGER' && 'Oversee properties and maintenance'}
              {userRole === 'VENDOR' && 'Track your maintenance jobs'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-muted rounded-lg px-3 py-2 w-64">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent ml-2 outline-none text-sm w-full text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
          >
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Button>
        </div>
      </div>
    </header>
  )
}
