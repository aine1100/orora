"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Bell,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Package,
  MessageSquare,
  Clock,
  CheckCircle,
  X
} from "lucide-react"

// Sample notifications data
const notifications = [
  {
    id: 1,
    type: "appointment",
    title: "Upcoming Appointment",
    message: "Vaccination appointment with Dr. Sarah Smith tomorrow at 10:00 AM",
    time: "1 hour ago",
    read: false,
    icon: Calendar,
    action: "View Appointment"
  },
  {
    id: 2,
    type: "alert",
    title: "Health Alert",
    message: "Possible health issue detected in Cattle #123",
    time: "2 hours ago",
    read: false,
    icon: AlertCircle,
    urgent: true,
    action: "View Details"
  },
  {
    id: 3,
    type: "inventory",
    title: "Low Stock Alert",
    message: "Cattle feed stock is running low. Consider reordering soon.",
    time: "3 hours ago",
    read: true,
    icon: Package,
    action: "Order Now"
  },
  {
    id: 4,
    type: "message",
    title: "New Message",
    message: "Dr. Johnson sent you a message regarding last week's check-up",
    time: "1 day ago",
    read: true,
    icon: MessageSquare,
    action: "Read Message"
  },
  {
    id: 5,
    type: "system",
    title: "System Update",
    message: "New features have been added to your dashboard",
    time: "2 days ago",
    read: true,
    icon: CheckCircle2,
    action: "Learn More"
  }
]

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground">
            Stay updated with important information about your farm
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <Select defaultValue="7days">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2 border-green-600 text-green-600 hover:bg-green-50">
            <CheckCircle className="h-4 w-4" />
            Mark all as read
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="bg-green-50 p-1">
          <TabsTrigger 
            value="all" 
            className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
          >
            All
          </TabsTrigger>
          <TabsTrigger 
            value="unread" 
            className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
          >
            Unread
            <Badge className="ml-2 bg-green-600 text-white">2</Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="alerts" 
            className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
          >
            Alerts
          </TabsTrigger>
          <TabsTrigger 
            value="appointments" 
            className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
          >
            Appointments
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Notifications</CardTitle>
              <CardDescription>
                Your latest updates and alerts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start space-x-4 rounded-lg border p-4 ${
                    !notification.read ? "bg-gray-50" : ""
                  }`}
                >
                  <div className={`rounded-full p-2 ${
                    notification.urgent
                      ? "bg-red-100 text-red-600"
                      : "bg-green-50 text-green-950"
                  }`}>
                    <notification.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">
                        {notification.title}
                        {!notification.read && (
                          <Badge variant="secondary" className="ml-2">
                            New
                          </Badge>
                        )}
                      </p>
                      <button className="text-gray-400 hover:text-gray-500">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="mr-1 h-4 w-4" />
                        {notification.time}
                      </div>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-green-950 hover:text-green-900"
                      >
                        {notification.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="unread">
          <Card>
            <CardContent className="space-y-4 pt-6">
              {notifications.filter(n => !n.read).map((notification) => (
                <div
                  key={notification.id}
                  className="flex items-start space-x-4 rounded-lg border p-4 bg-gray-50"
                >
                  <div className={`rounded-full p-2 ${
                    notification.urgent
                      ? "bg-red-100 text-red-600"
                      : "bg-green-50 text-green-950"
                  }`}>
                    <notification.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">
                        {notification.title}
                        <Badge variant="secondary" className="ml-2">
                          New
                        </Badge>
                      </p>
                      <button className="text-gray-400 hover:text-gray-500">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="mr-1 h-4 w-4" />
                        {notification.time}
                      </div>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-green-950 hover:text-green-900"
                      >
                        {notification.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Similar content for other tabs */}
        <TabsContent value="alerts">
          <Card>
            <CardContent className="space-y-4 pt-6">
              {notifications.filter(n => n.type === "alert").map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start space-x-4 rounded-lg border p-4 ${
                    !notification.read ? "bg-gray-50" : ""
                  }`}
                >
                  {/* Similar notification content structure */}
                  <div className="rounded-full p-2 bg-red-100 text-red-600">
                    <notification.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">
                        {notification.title}
                        {!notification.read && (
                          <Badge variant="secondary" className="ml-2">
                            New
                          </Badge>
                        )}
                      </p>
                      <button className="text-gray-400 hover:text-gray-500">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="mr-1 h-4 w-4" />
                        {notification.time}
                      </div>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-green-950 hover:text-green-900"
                      >
                        {notification.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments">
          <Card>
            <CardContent className="space-y-4 pt-6">
              {notifications.filter(n => n.type === "appointment").map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start space-x-4 rounded-lg border p-4 ${
                    !notification.read ? "bg-gray-50" : ""
                  }`}
                >
                  {/* Similar notification content structure */}
                  <div className="rounded-full p-2 bg-green-50 text-green-950">
                    <notification.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">
                        {notification.title}
                        {!notification.read && (
                          <Badge variant="secondary" className="ml-2">
                            New
                          </Badge>
                        )}
                      </p>
                      <button className="text-gray-400 hover:text-gray-500">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="mr-1 h-4 w-4" />
                        {notification.time}
                      </div>
                      <Button
                        variant="link"
                        className="h-auto p-0 text-green-950 hover:text-green-900"
                      >
                        {notification.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}