"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  AlertCircle, 
  Plus,
  UserCheck,
  Filter,
  CheckCircle,
  XCircle,
  ArrowRight,
  Users
} from "lucide-react"

// Sample data - replace with real API call
const appointments = [
  {
    id: 1,
    date: "2025-09-18",
    time: "10:00 AM",
    type: "Vaccination",
    status: "upcoming",
    veterinarian: {
      name: "Dr. Sarah Smith",
      image: "/vet.jpg",
      specialty: "Large Animal Medicine"
    },
    location: "Farm Visit",
    notes: "Annual vaccination for dairy cattle",
    animals: ["Dairy Cattle (12)"],
    urgency: "normal"
  },
  {
    id: 2,
    date: "2025-09-20",
    time: "2:30 PM",
    type: "Health Check",
    status: "upcoming",
    veterinarian: {
      name: "Dr. Michael Johnson",
      image: "/vet2.jpg",
      specialty: "Livestock Specialist"
    },
    location: "Rural Animal Hospital",
    notes: "Regular health check-up for sheep",
    animals: ["Sheep (8)"],
    urgency: "low"
  },
  {
    id: 3,
    date: "2025-09-15",
    time: "11:00 AM",
    type: "Emergency",
    status: "completed",
    veterinarian: {
      name: "Dr. Sarah Smith",
      image: "/vet.jpg",
      specialty: "Large Animal Medicine"
    },
    location: "Farm Visit",
    notes: "Emergency treatment for injured cow",
    animals: ["Cow (1)"],
    urgency: "high"
  }
]

export default function AppointmentsPage() {
  const [selectedTab, setSelectedTab] = useState("upcoming")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedAppointment, setSelectedAppointment] = useState<typeof appointments[0] | null>(null)

  const filteredAppointments = appointments.filter(appointment => {
    if (selectedTab === "all") return true
    return appointment.status === selectedTab
  })

  const getStatusBadge = (status: string, urgency: string) => {
    if (status === "completed") {
      return <Badge variant="secondary">Completed</Badge>
    }
    if (urgency === "high") {
      return <Badge variant="destructive">Urgent</Badge>
    }
    if (status === "upcoming") {
      return <Badge variant="default" className="bg-green-950">Upcoming</Badge>
    }
    return <Badge variant="outline">Scheduled</Badge>
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Appointments</h2>
          <p className="text-muted-foreground">
            Manage your veterinary appointments
          </p>
        </div>
        <div className="flex gap-4">
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="h-4 w-4 mr-2" />
            New Appointment
          </Button>
          <Select defaultValue="today">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select view" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Calendar */}
        <Card className="col-span-3">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Calendar</CardTitle>
                <CardDescription>Select a date to view appointments</CardDescription>
              </div>
              <Select defaultValue="week">
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="Select view" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="border-b">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="p-4"
              />
            </div>
            <div className="p-4">
              <h4 className="text-sm font-medium text-green-600 mb-3">Today's Schedule</h4>
              {[
                {
                  time: "10:00 AM",
                  title: "Cattle Vaccination",
                  vet: "Dr. Sarah Smith"
                },
                {
                  time: "2:30 PM",
                  title: "Health Check",
                  vet: "Dr. Michael Johnson"
                }
              ].map((event, index) => (
                <div key={index} className="flex items-center gap-4 p-2 rounded-lg hover:bg-gray-50">
                  <div className="flex-none text-sm font-medium">{event.time}</div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.vet}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <Card className="col-span-4">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <CardTitle>Appointments</CardTitle>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </div>
            <Tabs defaultValue="upcoming" className="w-full" onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-4 bg-green-50">
                <TabsTrigger value="upcoming" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                  Upcoming
                </TabsTrigger>
                <TabsTrigger value="today" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                  Today
                </TabsTrigger>
                <TabsTrigger value="completed" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                  Completed
                </TabsTrigger>
                <TabsTrigger value="all" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                  All
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-12">
                  <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-semibold text-gray-900">No appointments</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Get started by creating a new appointment
                  </p>
                  <div className="mt-6">
                    <Button className="bg-green-600 hover:bg-green-700">
                      <Plus className="h-4 w-4 mr-2" />
                      New Appointment
                    </Button>
                  </div>
                </div>
              ) : (
                filteredAppointments.map((appointment) => (
                  <Dialog key={appointment.id}>
                    <DialogTrigger asChild>
                      <div
                        className="flex items-start space-x-4 rounded-lg border p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                        onClick={() => setSelectedAppointment(appointment)}
                      >
                        <div className={`rounded-full p-2 ${
                          appointment.status === "completed" 
                            ? "bg-green-50 text-green-600"
                            : appointment.urgency === "high"
                            ? "bg-red-50 text-red-600"
                            : "bg-blue-50 text-blue-600"
                        }`}>
                          {appointment.status === "completed" 
                            ? <CheckCircle className="h-4 w-4" />
                            : appointment.urgency === "high"
                            ? <AlertCircle className="h-4 w-4" />
                            : <CalendarIcon className="h-4 w-4" />
                          }
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium">{appointment.type}</p>
                            {getStatusBadge(appointment.status, appointment.urgency)}
                          </div>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={appointment.veterinarian.image} />
                              <AvatarFallback>{appointment.veterinarian.name[0]}</AvatarFallback>
                            </Avatar>
                            <p className="text-sm text-muted-foreground">
                              {appointment.veterinarian.name}
                            </p>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="mr-1 h-4 w-4" />
                              {appointment.date}, {appointment.time}
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <MapPin className="mr-1 h-4 w-4" />
                              {appointment.location}
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <DialogTitle>Appointment Details</DialogTitle>
                            <DialogDescription>
                              View complete appointment information
                            </DialogDescription>
                          </div>
                          {getStatusBadge(selectedAppointment?.status || "", selectedAppointment?.urgency || "")}
                        </div>
                      </DialogHeader>
                      {selectedAppointment && (
                        <div className="space-y-6">
                          <div className="flex items-start space-x-4">
                            <Avatar className="h-16 w-16">
                              <AvatarImage src={selectedAppointment.veterinarian.image} />
                              <AvatarFallback>{selectedAppointment.veterinarian.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="space-y-1">
                              <h3 className="font-semibold text-xl">{selectedAppointment.type}</h3>
                              <div className="flex items-center gap-2">
                                <UserCheck className="h-4 w-4 text-green-600" />
                                <p className="text-sm text-muted-foreground">
                                  {selectedAppointment.veterinarian.name}
                                </p>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {selectedAppointment.veterinarian.specialty}
                              </p>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium mb-2">Schedule</h4>
                              <div className="space-y-2">
                                <div className="flex items-center text-sm">
                                  <CalendarIcon className="h-4 w-4 text-green-600 mr-2" />
                                  {selectedAppointment.date}
                                </div>
                                <div className="flex items-center text-sm">
                                  <Clock className="h-4 w-4 text-green-600 mr-2" />
                                  {selectedAppointment.time}
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Location</h4>
                              <div className="flex items-center text-sm">
                                <MapPin className="h-4 w-4 text-green-600 mr-2" />
                                {selectedAppointment.location}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Animals</h4>
                              <div className="flex flex-wrap gap-2">
                                {selectedAppointment.animals.map((animal) => (
                                  <Badge key={animal} variant="secondary" className="bg-green-50 text-green-600">
                                    <Users className="h-3 w-3 mr-1" />
                                    {animal}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Notes</h4>
                              <p className="text-sm text-gray-600">
                                {selectedAppointment.notes}
                              </p>
                            </div>
                          </div>

                          {selectedAppointment.status === "upcoming" && (
                            <div className="flex gap-4">
                              <Button 
                                variant="destructive" 
                                className="flex-1 bg-red-600 hover:bg-red-700"
                              >
                                <XCircle className="h-4 w-4 mr-2" />
                                Cancel Appointment
                              </Button>
                              <Button 
                                variant="outline" 
                                className="flex-1 border-green-600 text-green-600 hover:bg-green-50"
                              >
                                <Clock className="h-4 w-4 mr-2" />
                                Reschedule
                              </Button>
                            </div>
                          )}
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}