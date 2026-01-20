'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import Sidebar from '@/components/dashboard/sidebar'
import TopNav from '@/components/dashboard/top-nav'
import OwnerDashboard from '@/components/dashboard/owner-dashboard'
import TenantDashboard from '@/components/dashboard/tenant-dashboard'
import ManagerDashboard from '@/components/dashboard/manager-dashboard'
import VendorDashboard from '@/components/dashboard/vendor-dashboard'

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [loading, user, router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'OWNER':
        return <OwnerDashboard />
      case 'TENANT':
        return <TenantDashboard />
      case 'MANAGER':
        return <ManagerDashboard />
      case 'VENDOR':
        return <VendorDashboard />
      default:
        return <OwnerDashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar userRole={user.role} />
      <div className="flex-1 flex flex-col">
        <TopNav userName={user.name} userRole={user.role} />
        <main className="flex-1 overflow-auto">
          {renderDashboard()}
        </main>
      </div>
    </div>
  )
}
