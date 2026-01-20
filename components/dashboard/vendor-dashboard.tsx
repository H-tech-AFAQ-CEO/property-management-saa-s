'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Briefcase, Clock, CheckCircle, AlertCircle, DollarSign, Star } from 'lucide-react'

export default function VendorDashboard() {
  return (
    <div className="p-8 bg-background min-h-full">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-foreground mb-2">Service Portal</h3>
          <p className="text-muted-foreground">View and manage your job assignments</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Active Jobs', value: '3', icon: Clock, color: 'bg-blue-50 dark:bg-blue-950' },
            { label: 'Completed This Month', value: '12', icon: CheckCircle, color: 'bg-green-50 dark:bg-green-950' },
            { label: 'Rating', value: '4.8★', icon: Star, color: 'bg-yellow-50 dark:bg-yellow-950' },
            { label: 'Earnings (Month)', value: '$3,450', icon: DollarSign, color: 'bg-emerald-50 dark:bg-emerald-950' }
          ].map((stat, idx) => {
            const Icon = stat.icon
            return (
              <Card key={idx} className="border-border">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`p-2 rounded-lg ${stat.color}`}>
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Jobs */}
          <Card className="lg:col-span-2 border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Your Jobs</CardTitle>
              <CardDescription>Active and assigned maintenance requests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Active Job */}
              <div className="p-4 bg-muted rounded-lg border border-blue-200 dark:border-blue-900">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">Fix Leaky Kitchen Faucet</h4>
                    <p className="text-sm text-muted-foreground">Unit 4B - Oak Street</p>
                  </div>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">In Progress</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div>
                    <p className="text-muted-foreground">Tenant</p>
                    <p className="font-medium text-foreground">Sarah Anderson</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Schedule</p>
                    <p className="font-medium text-foreground">Today, 2:00 PM</p>
                  </div>
                </div>
                <button className="text-sm text-primary font-medium hover:underline">Update Status</button>
              </div>

              {/* Scheduled Jobs */}
              {[1, 2].map((i) => (
                <div key={i} className="p-4 bg-muted rounded-lg border border-border hover:border-primary transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground">HVAC Inspection #{i}</h4>
                      <p className="text-sm text-muted-foreground">Downtown Towers Unit {i}0{i}</p>
                    </div>
                    <span className="text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded">Scheduled</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                    <div>
                      <p className="text-muted-foreground">Manager</p>
                      <p className="font-medium text-foreground">James Wilson</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium text-foreground">Jan 25, 10:00 AM</p>
                    </div>
                  </div>
                  <button className="text-sm text-primary font-medium hover:underline">Accept Job</button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Access */}
          <div className="space-y-6">
            {/* Documents & Forms */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Forms & Documents</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-foreground">
                  Invoice Template
                </button>
                <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-foreground">
                  Work Order Form
                </button>
                <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted transition-colors text-sm text-foreground">
                  Safety Guidelines
                </button>
              </CardContent>
            </Card>

            {/* Payment Info */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Payment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Pending Payment</p>
                  <p className="text-2xl font-bold text-foreground mt-1">$850</p>
                  <p className="text-xs text-muted-foreground mt-1">5 completed jobs</p>
                </div>
                <button className="w-full px-3 py-2 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors">
                  View Invoices
                </button>
              </CardContent>
            </Card>

            {/* Ratings */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Recent Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="pb-3 border-b border-border">
                  <div className="flex gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">"Professional and quick!"</p>
                  <p className="text-xs text-muted-foreground">- Building Manager</p>
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(4)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">"Good work, minor delay"</p>
                  <p className="text-xs text-muted-foreground">- Property Owner</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
