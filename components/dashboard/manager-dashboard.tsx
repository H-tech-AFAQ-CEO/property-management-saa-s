'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, AlertCircle, CheckCircle, Clock, Building2, TrendingUp } from 'lucide-react'

export default function ManagerDashboard() {
  return (
    <div className="p-8 bg-background min-h-full">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-2">Property Management</h3>
          <p className="text-muted-foreground">Oversee assigned properties and tenant relations</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Properties Managed', value: '8', icon: Building2, color: 'bg-blue-50 dark:bg-blue-950' },
            { label: 'Total Tenants', value: '32', icon: Users, color: 'bg-green-50 dark:bg-green-950' },
            { label: 'Occupancy Rate', value: '95%', icon: TrendingUp, color: 'bg-emerald-50 dark:bg-emerald-950' },
            { label: 'Maintenance Tasks', value: '5', icon: AlertCircle, color: 'bg-orange-50 dark:bg-orange-950' }
          ].map((metric, idx) => {
            const Icon = metric.icon
            return (
              <Card key={idx} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                      <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                    </div>
                    <div className={`p-2 rounded-lg ${metric.color}`}>
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tenant Management */}
          <Card className="lg:col-span-2 border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Managed Properties</CardTitle>
              <CardDescription>Overview of all assigned properties</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 bg-muted rounded-lg border border-border hover:border-primary transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">Downtown Towers Unit {i}</h4>
                        <p className="text-sm text-muted-foreground">245 Main St, Suite {i}00</p>
                      </div>
                      <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">Occupied</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Tenant</p>
                        <p className="font-medium text-foreground">Sarah Johnson</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Rent</p>
                        <p className="font-medium text-foreground">$2,500</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Lease Expires</p>
                        <p className="font-medium text-foreground">Jun 2025</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Task Priority */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Task Priority</CardTitle>
              <CardDescription>Action items needing attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-900 rounded-lg">
                <div className="flex gap-2 mb-1">
                  <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 flex-shrink-0" />
                  <p className="text-sm font-semibold text-red-700 dark:text-red-300">Urgent</p>
                </div>
                <p className="text-xs text-red-600 dark:text-red-400">Roof leak - Unit 204</p>
              </div>

              <div className="p-3 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-900 rounded-lg">
                <div className="flex gap-2 mb-1">
                  <Clock className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                  <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">Pending</p>
                </div>
                <p className="text-xs text-yellow-600 dark:text-yellow-400">Tenant complaint - Noise</p>
              </div>

              <div className="p-3 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-900 rounded-lg">
                <div className="flex gap-2 mb-1">
                  <Clock className="w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
                  <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-300">Pending</p>
                </div>
                <p className="text-xs text-yellow-600 dark:text-yellow-400">Lease renewal - Unit 101</p>
              </div>

              <div className="p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-900 rounded-lg">
                <div className="flex gap-2 mb-1">
                  <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                  <p className="text-sm font-semibold text-green-700 dark:text-green-300">Completed</p>
                </div>
                <p className="text-xs text-green-600 dark:text-green-400">Painting finished - 305</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Maintenance Schedule */}
        <Card className="mt-6 border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Maintenance Schedule</CardTitle>
            <CardDescription>Upcoming maintenance and inspections</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-4 bg-muted rounded-lg border border-border">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-foreground">HVAC Inspection</h4>
                    <span className="text-xs text-muted-foreground">Jan 25</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Unit 102 • Scheduled</p>
                  <button className="text-sm text-primary font-medium hover:underline">Reschedule</button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
