'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Home, DollarSign, Wrench, FileText, AlertCircle, Clock } from 'lucide-react'

export default function TenantDashboard() {
  return (
    <div className="p-8 bg-background min-h-full">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-2">Your Rental Home</h3>
          <p className="text-muted-foreground">Manage your lease and request maintenance</p>
        </div>

        {/* Property Card */}
        <Card className="mb-6 border-border">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Home className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-foreground">Unit 4B - Oak Street</h4>
                  <p className="text-muted-foreground">2 Bed • 1 Bath • 850 sqft</p>
                  <p className="text-sm text-muted-foreground mt-2">Lease expires: Dec 31, 2025</p>
                </div>
              </div>
              <button className="px-4 py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors">
                View Lease
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <DollarSign className="w-5 h-5 text-primary" />
                <p className="text-sm text-muted-foreground">Rent Payment</p>
              </div>
              <p className="text-2xl font-bold text-foreground">$1,500</p>
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">Due: 15th each month</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-orange-500" />
                <p className="text-sm text-muted-foreground">Lease Status</p>
              </div>
              <p className="text-2xl font-bold text-foreground">Active</p>
              <p className="text-xs text-muted-foreground mt-2">423 days remaining</p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3 mb-3">
                <Wrench className="w-5 h-5 text-blue-500" />
                <p className="text-sm text-muted-foreground">Open Requests</p>
              </div>
              <p className="text-2xl font-bold text-foreground">2</p>
              <p className="text-xs text-muted-foreground mt-2">1 pending, 1 completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Maintenance Requests */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Maintenance Requests</CardTitle>
              <CardDescription>Report and track issues</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-4 bg-muted rounded-lg border border-orange-200 dark:border-orange-900">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">Leaky Faucet - Kitchen</h4>
                  <span className="text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded">Pending</span>
                </div>
                <p className="text-sm text-muted-foreground">Reported 2 days ago</p>
              </div>

              <div className="p-4 bg-muted rounded-lg border border-green-200 dark:border-green-900">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">Door Lock Repair</h4>
                  <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">Completed</span>
                </div>
                <p className="text-sm text-muted-foreground">Fixed 3 days ago</p>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Request Maintenance
              </button>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Documents</CardTitle>
              <CardDescription>Lease and receipts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Lease Agreement</p>
                    <p className="text-xs text-muted-foreground">Signed Jan 2024</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">PDF</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Rent Receipt - December</p>
                    <p className="text-xs text-muted-foreground">$1,500</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">PDF</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-muted rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium text-foreground text-sm">Move-in Inspection</p>
                    <p className="text-xs text-muted-foreground">Jan 2024</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">PDF</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notices */}
        <Card className="mt-6 border-border border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-foreground mb-1">Upcoming Rent Increase Notice</h4>
                <p className="text-sm text-muted-foreground">Your landlord has notified you of a 2% rent increase effective Feb 1, 2026. Review details in your lease.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
