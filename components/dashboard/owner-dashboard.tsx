'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Building2, Users, DollarSign, AlertCircle, Plus } from 'lucide-react'

interface Property {
  id: string
  address: string
  city: string
  bedrooms: number
  bathrooms: number
  rentAmount: number
  tenancies: any[]
  maintenanceJobs: any[]
}

interface Tenancy {
  id: string
  monthlyRent: number
  status: string
  property: Property
}

interface MaintenanceJob {
  id: string
  title: string
  status: string
  priority: string
  property: Property
}

const mockProperties: Property[] = [
  {
    id: '1',
    address: 'Maple Street Apartments',
    city: 'Downtown',
    bedrooms: 4,
    bathrooms: 2,
    rentAmount: 4200,
    tenancies: [],
    maintenanceJobs: []
  },
  {
    id: '2',
    address: 'Oak Avenue House',
    city: 'Uptown',
    bedrooms: 3,
    bathrooms: 1.5,
    rentAmount: 3500,
    tenancies: [],
    maintenanceJobs: []
  }
]

const mockTenancies: Tenancy[] = [
  { id: '1', monthlyRent: 4200, status: 'ACTIVE', property: mockProperties[0] },
  { id: '2', monthlyRent: 3500, status: 'ACTIVE', property: mockProperties[1] },
  { id: '3', monthlyRent: 2800, status: 'ACTIVE', property: mockProperties[0] }
]

const mockMaintenanceJobs: MaintenanceJob[] = [
  { id: '1', title: 'Fix Leaky Roof', status: 'PENDING', priority: 'HIGH', property: mockProperties[0] },
  { id: '2', title: 'HVAC Inspection', status: 'IN_PROGRESS', priority: 'MEDIUM', property: mockProperties[1] },
  { id: '3', title: 'Paint Exterior', status: 'COMPLETED', priority: 'LOW', property: mockProperties[0] }
]

export default function OwnerDashboard() {
  const [properties, setProperties] = useState<Property[]>([])
  const [tenancies, setTenancies] = useState<Tenancy[]>([])
  const [maintenanceJobs, setMaintenanceJobs] = useState<MaintenanceJob[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const propertiesRes = await fetch('/api/properties')
        const tenanciesRes = await fetch('/api/tenancies')
        const maintenanceRes = await fetch('/api/maintenance')

        if (propertiesRes.ok) {
          const data = await propertiesRes.json()
          setProperties(data.properties || mockProperties)
        } else {
          setProperties(mockProperties)
        }

        if (tenanciesRes.ok) {
          const data = await tenanciesRes.json()
          setTenancies(data.tenancies || mockTenancies)
        } else {
          setTenancies(mockTenancies)
        }

        if (maintenanceRes.ok) {
          const data = await maintenanceRes.json()
          setMaintenanceJobs(data.jobs || mockMaintenanceJobs)
        } else {
          setMaintenanceJobs(mockMaintenanceJobs)
        }
      } catch (error) {
        console.log('[v0] Using mock data due to API error')
        setProperties(mockProperties)
        setTenancies(mockTenancies)
        setMaintenanceJobs(mockMaintenanceJobs)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const totalProperties = properties.length
  const totalTenants = tenancies.length
  const totalMonthlyIncome = tenancies.reduce((sum, t) => sum + t.monthlyRent, 0)
  const pendingMaintenance = maintenanceJobs.filter((j) => j.status === 'PENDING' || j.status === 'IN_PROGRESS').length

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-muted-foreground">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="p-8 bg-background min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h3>
          <p className="text-muted-foreground">Here's your property portfolio overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Total Properties</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{totalProperties}</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Active properties</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Active Tenants</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{totalTenants}</p>
                </div>
                <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Active leases</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Monthly Revenue</p>
                  <p className="text-3xl font-bold text-foreground mt-2">${totalMonthlyIncome.toLocaleString()}</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Expected revenue</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">Pending Tasks</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{pendingMaintenance}</p>
                </div>
                <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950">
                  <AlertCircle className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Awaiting completion</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Properties */}
          <Card className="lg:col-span-2 border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-foreground">Properties</CardTitle>
                <CardDescription>Your managed properties</CardDescription>
              </div>
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {properties.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No properties yet. Add your first property to get started.</p>
                ) : (
                  properties.map((property) => (
                    <div key={property.id} className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border hover:bg-muted/70 transition">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Building2 className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{property.address}</h4>
                          <p className="text-sm text-muted-foreground">
                            {property.city} • {property.bedrooms} bed • {property.bathrooms} bath
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-primary">${property.rentAmount.toLocaleString()}/mo</span>
                        <p className="text-xs text-muted-foreground">{property.tenancies.length} tenant{property.tenancies.length !== 1 ? 's' : ''}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" size="sm">
                Add Property
              </Button>
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                View Reports
              </Button>
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                Manage Tenants
              </Button>
              <Button variant="outline" className="w-full bg-transparent" size="sm">
                Maintenance
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Maintenance Jobs */}
        <Card className="mt-6 border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Maintenance</CardTitle>
            <CardDescription>Active maintenance requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {maintenanceJobs.length === 0 ? (
                <p className="text-muted-foreground text-sm">No maintenance jobs. All systems running smoothly!</p>
              ) : (
                maintenanceJobs.slice(0, 5).map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-foreground">{job.title}</h4>
                      <p className="text-xs text-muted-foreground">{job.property?.address}</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        job.priority === 'URGENT' ? 'bg-destructive text-destructive-foreground' :
                        job.priority === 'HIGH' ? 'bg-orange-500 text-white' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {job.priority}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{job.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
