"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Calendar as CalendarIcon, 
  Users, 
  AlertCircle, 
  Bell, 
  Activity,
  LineChart,
  Droplets,
  Wheat,
  Plus,
  ArrowRight,
  Stethoscope,
  ClipboardList,
  MessageSquare
} from "lucide-react"

export default function DashboardPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [timeFrame, setTimeFrame] = useState("thisMonth")

  return (
    <div className="space-y-6">
      {/* Header with Search and Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Good Morning!</h1>
          <p className="text-muted-foreground">
            Optimize Your Livestock Operations with Real-Time Insights
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select defaultValue={timeFrame} onValueChange={setTimeFrame}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time frame" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="thisWeek">This Week</SelectItem>
              <SelectItem value="thisMonth">This Month</SelectItem>
              <SelectItem value="thisYear">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-green-600 hover:bg-green-700">
            Export
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="relative overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Livestock Overview</CardTitle>
            <div className="rounded-full p-2 bg-green-50">
              <Users className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-2xl font-bold">245</div>
                <p className="text-xs text-muted-foreground">Total Animals</p>
              </div>
              <div className="flex items-center text-green-600 text-sm">
                <LineChart className="mr-1 h-4 w-4" />
                +8.5%
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Cattle</span>
                <span>120</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Sheep</span>
                <span>85</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Goats</span>
                <span>40</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Health Status</CardTitle>
            <div className="rounded-full p-2 bg-green-50">
              <Activity className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground mb-4">Overall Health Score</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Vaccinated</span>
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  235/245
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Under Treatment</span>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                  3
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Feed Management</CardTitle>
            <div className="rounded-full p-2 bg-green-50">
              <Wheat className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-2xl font-bold">2.5 tons</div>
                <p className="text-xs text-muted-foreground">Current Stock</p>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700">
                15 days left
              </Badge>
            </div>
            <div className="mt-4">
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-600 w-[85%]" />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Used: 85%</span>
                <span>Target: 100%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { title: "Total Animals", value: "245", change: "+4", icon: Users, color: "bg-blue-500" },
          { title: "Upcoming Appointments", value: "3", change: "Next: 2d", icon: CalendarIcon, color: "bg-green-500" },
          { title: "Health Alerts", value: "2", change: "Action needed", icon: AlertCircle, color: "bg-yellow-500" },
          { title: "Notifications", value: "7", change: "3 unread", icon: Bell, color: "bg-purple-500" }
        ].map((stat, index) => (
          <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-all">
            <div className={`absolute top-0 left-0 w-1 h-full ${stat.color}`} />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`rounded-full p-2 ${stat.color}/10`}>
                <stat.icon className={`h-4 w-4 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                <LineChart className="mr-1 h-3 w-3" />
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Yield Analysis and Task Management */}
      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Monthly Health Analysis</CardTitle>
                <CardDescription>Track your livestock health trends</CardDescription>
              </div>
              <Select defaultValue="cattle">
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Select animal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cattle">Cattle</SelectItem>
                  <SelectItem value="sheep">Sheep</SelectItem>
                  <SelectItem value="goats">Goats</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full bg-gradient-to-b from-green-50 to-transparent rounded-lg p-4">
              {/* Replace with actual chart component */}
              <div className="h-full w-full border-b border-l border-gray-200 relative">
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-green-100/50" />
                <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-green-200/30" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Task Management</CardTitle>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                Add Task
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "Cattle Vaccination",
                  assigned: "Dr. Smith",
                  date: "Sep 20, 2025",
                  status: "Pending"
                },
                {
                  title: "Feed Stock Check",
                  assigned: "John Doe",
                  date: "Sep 18, 2025",
                  status: "In Progress"
                },
                {
                  title: "Health Inspection",
                  assigned: "Dr. Johnson",
                  date: "Sep 22, 2025",
                  status: "Scheduled"
                }
              ].map((task, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{task.title}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {task.assigned}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant="outline"
                      className={
                        task.status === "Pending"
                          ? "bg-yellow-50 text-yellow-700"
                          : task.status === "In Progress"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-green-50 text-green-700"
                      }
                    >
                      {task.status}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">{task.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Calendar and Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader className="border-b pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Schedule</CardTitle>
                <CardDescription>Upcoming veterinary visits and tasks</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-b">
              <Calendar 
                mode="single"
                selected={date}
                onSelect={setDate}
                className="p-4"
              />
            </div>
            <div className="p-4 space-y-4">
              <h4 className="font-medium text-sm text-green-600">Upcoming Events</h4>
              {[
                {
                  time: "10:00 AM",
                  title: "Veterinary Visit",
                  description: "Routine checkup for cattle"
                },
                {
                  time: "2:30 PM",
                  title: "Feed Delivery",
                  description: "Monthly feed stock arrival"
                }
              ].map((event, index) => (
                <div key={index} className="flex gap-4 items-center p-2">
                  <div className="flex-none w-16 text-sm">{event.time}</div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Updates</CardTitle>
                <CardDescription>Latest livestock activities</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                View all
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "Health Check Completed",
                  description: "Routine inspection for Cattle Group A",
                  time: "2h ago",
                  type: "success"
                },
                {
                  title: "Vaccination Due",
                  description: "15 cattle need scheduled vaccination",
                  time: "5h ago",
                  type: "warning"
                },
                {
                  title: "Weight Recorded",
                  description: "Updated weight records for sheep flock",
                  time: "1d ago",
                  type: "info"
                }
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className={`rounded-full p-2 ${
                    activity.type === "success" ? "bg-green-100 text-green-600" :
                    activity.type === "warning" ? "bg-yellow-100 text-yellow-600" :
                    "bg-blue-100 text-blue-600"
                  }`}>
                    <Activity className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}