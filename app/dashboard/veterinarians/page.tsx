"use client"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  MapPin, Phone, Mail, Star, Search, Filter, 
  Calendar, Users, Stethoscope, Clock 
} from "lucide-react"

// Sample data - replace with real API call
const veterinarians = [
  {
    id: 1,
    name: "Dr. Sarah Smith",
    specialty: "Large Animal Medicine",
    experience: "8 years",
    rating: 4.8,
    location: "Downtown Veterinary Clinic",
    phone: "+1 234-567-8900",
    email: "dr.smith@vetclinic.com",
    image: "/vet.jpg",
    availability: "Mon-Fri, 9:00 AM - 5:00 PM",
    reviews: 124,
    specializations: ["Cattle", "Horses", "Sheep"],
    nextAvailable: "Tomorrow, 10:00 AM",
    services: ["Health Checks", "Vaccinations", "Emergency Care"]
  },
  {
    id: 2,
    name: "Dr. Michael Johnson",
    specialty: "Livestock Specialist",
    experience: "12 years",
    rating: 4.9,
    location: "Rural Animal Hospital",
    phone: "+1 234-567-8901",
    email: "dr.johnson@vetclinic.com",
    image: "/vet2.jpg",
    availability: "Mon-Sat, 8:00 AM - 6:00 PM",
    reviews: 156,
    specializations: ["Dairy Cattle", "Poultry", "Swine"],
    nextAvailable: "Today, 3:30 PM",
    services: ["Livestock Care", "Nutrition Consulting", "Preventive Care"]
  },
  {
    id: 3,
    name: "Dr. Emily Chen",
    specialty: "Livestock Specialist",
    experience: "15 years",
    rating: 4.95,
    location: "Valley Veterinary Center",
    phone: "+1 234-567-8902",
    email: "dr.chen@vetclinic.com",
    image: "/vet.jpg",
    availability: "Tue-Sat, 9:00 AM - 7:00 PM",
    reviews: 189,
    specializations: ["Cattle", "Goats", "Sheep"],
    nextAvailable: "Tomorrow, 2:00 PM",
    services: ["Health Checks", "Surgery", "Emergency Care"]
  }
]

export default function VeterinariansPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedVet, setSelectedVet] = useState<typeof veterinarians[0] | null>(null)

  

  const [filterSpecialty, setFilterSpecialty] = useState("all")
  const [filterAvailability, setFilterAvailability] = useState("all")

  const filteredVets = veterinarians.filter(vet => {
    const matchesSearch = 
      vet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vet.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vet.location.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesSpecialty = filterSpecialty === "all" || vet.specialty === filterSpecialty
    const matchesAvailability = filterAvailability === "all" || vet.availability.includes(filterAvailability)
    
    return matchesSearch && matchesSpecialty && matchesAvailability
  })

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Veterinarians</h2>
          <p className="text-muted-foreground">
            Find and connect with qualified veterinarians
          </p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search veterinarians..."
              className="pl-8 min-w-[250px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select defaultValue={filterSpecialty} onValueChange={setFilterSpecialty}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by specialty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Specialties</SelectItem>
              <SelectItem value="Large Animal Medicine">Large Animal Medicine</SelectItem>
              <SelectItem value="Livestock Specialist">Livestock Specialist</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue={filterAvailability} onValueChange={setFilterAvailability}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Days</SelectItem>
              <SelectItem value="Mon">Monday</SelectItem>
              <SelectItem value="Tue">Tuesday</SelectItem>
              <SelectItem value="Wed">Wednesday</SelectItem>
              <SelectItem value="Thu">Thursday</SelectItem>
              <SelectItem value="Fri">Friday</SelectItem>
              <SelectItem value="Sat">Saturday</SelectItem>
              <SelectItem value="Sun">Sunday</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredVets.map((vet) => (
          <Card key={vet.id} className="overflow-hidden group hover:shadow-lg transition-all">
            <CardHeader className="border-b border-gray-200 p-0">
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <Image
                  src={vet.image}
                  alt={vet.name}
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  width={400}
                  height={300}
                />
                <div className="absolute top-4 right-4 z-20">
                  <Badge className="bg-white/90 text-green-600 hover:bg-white">
                    {vet.experience}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-xl">{vet.name}</h3>
                  <p className="text-sm text-muted-foreground">{vet.specialty}</p>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1 text-sm font-medium">{vet.rating}</span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                  {vet.location}
                </div>
                <div className="flex flex-wrap gap-2">
                  {vet.specializations.map((spec) => (
                    <Badge key={spec} variant="secondary">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t border-gray-200 p-6">
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    className="w-full bg-green-950 hover:bg-green-900"
                    onClick={() => setSelectedVet(vet)}
                  >
                    View Profile
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px]">
                  <DialogHeader>
                    <DialogTitle>Veterinarian Profile</DialogTitle>
                    <DialogDescription>
                      Detailed information and contact options
                    </DialogDescription>
                  </DialogHeader>
                  {selectedVet && (
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={selectedVet.image} />
                          <AvatarFallback>{selectedVet.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-xl">{selectedVet.name}</h3>
                          <p className="text-sm text-muted-foreground">{selectedVet.specialty}</p>
                          <div className="mt-1 flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="ml-1 text-sm font-medium">
                              {selectedVet.rating} ({selectedVet.reviews} reviews)
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">Contact Information</h4>
                          <div className="space-y-2">
                            <div className="flex items-center text-sm">
                              <Phone className="h-4 w-4 text-muted-foreground mr-2" />
                              {selectedVet.phone}
                            </div>
                            <div className="flex items-center text-sm">
                              <Mail className="h-4 w-4 text-muted-foreground mr-2" />
                              {selectedVet.email}
                            </div>
                            <div className="flex items-center text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground mr-2" />
                              {selectedVet.location}
                            </div>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Availability</h4>
                          <p className="text-sm">{selectedVet.availability}</p>
                        </div>

                        <div>
                          <h4 className="font-medium mb-2">Specializations</h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedVet.specializations.map((spec) => (
                              <Badge key={spec} variant="secondary">
                                {spec}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button className="flex-1 bg-green-950 hover:bg-green-900">
                          Schedule Appointment
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Send Message
                        </Button>
                      </div>
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}