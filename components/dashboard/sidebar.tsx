'use client'

import { Building2, Users, Wrench, Briefcase, Home, BarChart3, MessageSquare, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { UserRole } from '@prisma/client'
import { useState } from 'react'

interface SidebarProps {
  userRole: UserRole
}

const navigationItems = [
  { label: 'Overview', icon: BarChart3, href: '#' },
  { label: 'Messages', icon: MessageSquare, href: '#' },
  { label: 'Settings', icon: Settings, href: '#' }
]

const getRoleIcon = (role: UserRole) => {
  switch (role) {
    case 'OWNER':
      return Building2
    case 'TENANT':
      return Home
    case 'MANAGER':
      return Users
    case 'VENDOR':
      return Briefcase
    default:
      return Building2
  }
}

export default function Sidebar({ userRole }: SidebarProps) {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(true)

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  const RoleIcon = getRoleIcon(userRole)

  return (
    <aside
      className={cn(
        'bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col',
        isOpen ? 'w-64' : 'w-20'
      )}
    >
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-sidebar-primary-foreground" />
          </div>
          {isOpen && (
            <div>
              <h1 className="font-bold text-sidebar-foreground text-lg">PropFlow</h1>
              <p className="text-xs text-sidebar-accent-foreground">Property Management</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-3 space-y-2">
        <div className={cn('px-3 py-2', !isOpen && 'hidden')}>
          <h3 className="text-xs font-semibold text-sidebar-accent-foreground uppercase tracking-wider">
            Your Role
          </h3>
        </div>

        <div className="px-3 py-3 bg-sidebar-accent rounded-lg">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-sidebar-primary rounded flex items-center justify-center flex-shrink-0">
              <RoleIcon className="w-4 h-4 text-sidebar-primary-foreground" />
            </div>
            {isOpen && (
              <div>
                <div className="font-medium text-sm text-sidebar-foreground">{userRole}</div>
                <div className="text-xs text-sidebar-accent-foreground">{user?.name || 'User'}</div>
              </div>
            )}
          </div>
        </div>

        <div className={cn('px-3 py-2 mt-6', !isOpen && 'hidden')}>
          <h3 className="text-xs font-semibold text-sidebar-accent-foreground uppercase tracking-wider">
            Navigation
          </h3>
        </div>

        {navigationItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.label}
              variant="ghost"
              className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              title={item.label}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm">{item.label}</span>}
            </Button>
          )
        })}
      </div>

      <div className="border-t border-sidebar-border p-3 space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span className="text-sm">Logout</span>}
        </Button>
      </div>
    </aside>
  )
}
