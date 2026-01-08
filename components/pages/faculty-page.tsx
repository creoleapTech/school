"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Mail } from "lucide-react"

const facultyMembers = [
  {
    name: "Dr. Amanda Foster",
    role: "Principal",
    department: "Administration",
    qualification: "Ed.D. in Educational Leadership",
    image: "/professional-woman-principal.jpg",
  },
  {
    name: "Prof. Robert Chen",
    role: "Head of Sciences",
    department: "Science Department",
    qualification: "Ph.D. in Physics, MIT",
    image: "/male-science-teacher.png",
  },
  {
    name: "Ms. Sarah Williams",
    role: "Mathematics Teacher",
    department: "Mathematics",
    qualification: "M.S. in Mathematics Education",
    image: "/female-math-teacher.png",
  },
  {
    name: "Mr. James Martinez",
    role: "English Literature Teacher",
    department: "Humanities",
    qualification: "M.A. in English Literature",
    image: "/male-english-teacher.jpg",
  },
  {
    name: "Dr. Emily Thompson",
    role: "Director of Arts",
    department: "Arts Department",
    qualification: "Ph.D. in Fine Arts",
    image: "/female-arts-teacher.jpg",
  },
  {
    name: "Coach Michael Brown",
    role: "Physical Education Director",
    department: "Athletics",
    qualification: "M.S. in Sports Science",
    image: "/male-sports-coach.jpg",
  },
  {
    name: "Ms. Lisa Anderson",
    role: "World Languages Coordinator",
    department: "Languages",
    qualification: "M.A. in Applied Linguistics",
    image: "/female-language-teacher.jpg",
  },
  {
    name: "Dr. David Kumar",
    role: "Technology Integration Specialist",
    department: "Technology",
    qualification: "Ph.D. in Computer Science",
    image: "/male-technology-teacher.jpg",
  },
]

export default function FacultyPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">Our Faculty</h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              Meet our dedicated team of educators who bring passion, expertise, and innovation to the classroom every
              day.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our faculty members are the heart of Excellence Academy. With an average of 15 years of teaching
              experience and advanced degrees from prestigious institutions, they are committed to nurturing each
              student's unique talents and potential.
            </p>
          </div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-16 pb-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {facultyMembers.map((faculty, index) => (
              <Card
                key={index}
                className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-fade-up group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={faculty.image || "/placeholder.svg"}
                    alt={faculty.name}
                    className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold text-primary mb-1">{faculty.name}</h3>
                  <p className="text-accent font-medium mb-2">{faculty.role}</p>
                  <p className="text-sm text-muted-foreground mb-3">{faculty.department}</p>
                  <div className="flex items-start gap-2 mb-3">
                    <Award className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-foreground leading-relaxed">{faculty.qualification}</span>
                  </div>
                  <button className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors">
                    <Mail className="h-4 w-4" />
                    Contact
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white text-center mb-16 text-balance">
              Faculty Excellence
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-none shadow-xl text-center">
                <CardContent className="p-8">
                  <p className="text-5xl font-bold text-primary mb-2">95%</p>
                  <p className="text-muted-foreground">Faculty with Advanced Degrees</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-xl text-center">
                <CardContent className="p-8">
                  <p className="text-5xl font-bold text-primary mb-2">15:1</p>
                  <p className="text-muted-foreground">Student-Teacher Ratio</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-xl text-center">
                <CardContent className="p-8">
                  <p className="text-5xl font-bold text-primary mb-2">20+</p>
                  <p className="text-muted-foreground">Years Average Experience</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
