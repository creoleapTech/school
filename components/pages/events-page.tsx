"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"

const upcomingEvents = [
  {
    title: "Open House for Prospective Families",
    date: "January 15, 2025",
    time: "10:00 AM - 2:00 PM",
    location: "Main Campus",
    description: "Tour our facilities, meet faculty, and learn about our academic programs.",
    image: "/school-open-house-event.jpg",
    category: "Admissions",
  },
  {
    title: "Annual Science Fair",
    date: "February 10, 2025",
    time: "9:00 AM - 4:00 PM",
    location: "Science Building",
    description: "Students showcase innovative projects and scientific experiments.",
    image: "/school-science-fair.jpg",
    category: "Academic",
  },
  {
    title: "Spring Musical: The Sound of Music",
    date: "March 20-22, 2025",
    time: "7:00 PM",
    location: "Auditorium",
    description: "Our theater department presents this timeless classic.",
    image: "/placeholder.svg?height=400&width=600",
    category: "Arts",
  },
  {
    title: "International Food Festival",
    date: "April 5, 2025",
    time: "11:00 AM - 3:00 PM",
    location: "Campus Grounds",
    description: "Celebrate diversity with cuisine from around the world.",
    image: "/placeholder.svg?height=400&width=600",
    category: "Cultural",
  },
  {
    title: "Athletic Field Day",
    date: "May 12, 2025",
    time: "8:00 AM - 3:00 PM",
    location: "Sports Complex",
    description: "Inter-house sports competitions and team-building activities.",
    image: "/placeholder.svg?height=400&width=600",
    category: "Sports",
  },
  {
    title: "Graduation Ceremony",
    date: "June 8, 2025",
    time: "6:00 PM",
    location: "Main Auditorium",
    description: "Celebrate the achievements of our graduating class.",
    image: "/school-graduation.png",
    category: "Academic",
  },
]

const pastEvents = [
  {
    title: "Fall Harvest Festival",
    date: "October 2024",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    title: "Winter Concert",
    date: "December 2024",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    title: "Robotics Competition",
    date: "November 2024",
    image: "/placeholder.svg?height=300&width=400",
  },
]

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">
              Events & Activities
            </h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              Stay connected with our vibrant school community through exciting events, performances, and celebrations
              throughout the year.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Upcoming Events
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Mark your calendars for these exciting upcoming events.
            </p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <Card
                key={index}
                className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden animate-fade-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="grid md:grid-cols-5 gap-0">
                  <div className="md:col-span-2 relative h-64 md:h-auto">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-accent text-white text-sm font-medium rounded-full">
                        {event.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="md:col-span-3 p-8 flex flex-col justify-center">
                    <h3 className="text-2xl font-serif font-bold text-primary mb-4">{event.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{event.description}</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-foreground">
                        <Calendar className="h-5 w-5 text-accent flex-shrink-0" />
                        <span className="font-medium">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground">
                        <Clock className="h-5 w-5 text-accent flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-foreground">
                        <MapPin className="h-5 w-5 text-accent flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90 w-fit">
                      Register Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Past Events Highlights
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Relive the memorable moments from recent events.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pastEvents.map((event, index) => (
              <Card
                key={index}
                className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-fade-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 text-white w-full">
                      <h3 className="text-xl font-serif font-bold mb-2">{event.title}</h3>
                      <p className="text-sm text-white/80">{event.date}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar CTA */}
      <section className="py-24 bg-gradient-to-br from-accent to-accent/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Calendar className="h-16 w-16 text-white mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 text-balance">
              Never Miss an Event
            </h2>
            <p className="text-xl text-white/90 mb-8 text-balance">
              Subscribe to our calendar to receive notifications about upcoming events and activities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-accent hover:bg-white/90 text-lg px-8 py-6">
                Download Calendar
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white text-lg px-8 py-6"
              >
                Subscribe to Newsletter
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
