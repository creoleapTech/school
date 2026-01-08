"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FileText, Calendar, Users, CheckCircle, DollarSign, Clock } from "lucide-react"

const steps = [
  {
    icon: FileText,
    title: "Submit Application",
    description: "Complete our online application form with student information and academic history.",
  },
  {
    icon: Calendar,
    title: "Schedule Visit",
    description: "Tour our campus and meet with admissions staff to learn more about our programs.",
  },
  {
    icon: Users,
    title: "Assessment & Interview",
    description: "Student assessment and family interview to ensure the right fit for our community.",
  },
  {
    icon: CheckCircle,
    title: "Receive Decision",
    description: "Admissions committee reviews application and notifies families within 2 weeks.",
  },
]

const requirements = [
  "Completed application form",
  "Previous academic transcripts",
  "Two letters of recommendation",
  "Birth certificate copy",
  "Medical records and immunization records",
  "Recent photograph of student",
]

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">Admissions</h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              Join our community of learners and begin your journey towards excellence. We welcome students who are
              eager to grow academically and personally.
            </p>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Application Process
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Our straightforward admissions process is designed to get to know your family and student.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <Card
                  key={index}
                  className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-up relative"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-4 mt-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-primary mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{step.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Requirements & Deadlines */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Requirements */}
              <Card className="border-none shadow-xl animate-slide-in-left">
                <CardContent className="p-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6">
                    <FileText className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-primary mb-6">Application Requirements</h2>
                  <ul className="space-y-4">
                    {requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Deadlines & Tuition */}
              <div className="space-y-8">
                <Card className="border-none shadow-xl animate-slide-in-right">
                  <CardContent className="p-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-xl mb-6">
                      <Clock className="h-8 w-8 text-accent" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-primary mb-6">Important Dates</h2>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center pb-3 border-b">
                        <span className="font-medium">Application Opens</span>
                        <span className="text-muted-foreground">September 1</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b">
                        <span className="font-medium">Priority Deadline</span>
                        <span className="text-muted-foreground">December 15</span>
                      </div>
                      <div className="flex justify-between items-center pb-3 border-b">
                        <span className="font-medium">Regular Deadline</span>
                        <span className="text-muted-foreground">February 1</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Rolling Admissions</span>
                        <span className="text-muted-foreground">Until May 31</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-xl animate-slide-in-right" style={{ animationDelay: "150ms" }}>
                  <CardContent className="p-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6">
                      <DollarSign className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-primary mb-6">Tuition & Aid</h2>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Annual tuition ranges from $12,000 to $18,000 depending on grade level. Financial aid is available
                      for qualifying families.
                    </p>
                    <Button variant="outline" className="w-full bg-transparent">
                      Download Fee Structure
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12 animate-fade-up">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
                Start Your Application
              </h2>
              <p className="text-xl text-muted-foreground text-balance">
                Fill out the form below and our admissions team will contact you within 48 hours.
              </p>
            </div>

            <Card className="border-none shadow-2xl animate-fade-up">
              <CardContent className="p-10">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="parent-name">Parent/Guardian Name *</Label>
                      <Input id="parent-name" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="john@example.com" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="student-name">Student Name *</Label>
                      <Input id="student-name" placeholder="Jane Doe" required />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="grade">Grade Applying For *</Label>
                      <Input id="grade" placeholder="e.g., Grade 5" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="start-date">Intended Start Date *</Label>
                      <Input id="start-date" type="date" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Information</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your student's interests, achievements, or any questions you have..."
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    Submit Inquiry
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    By submitting this form, you agree to be contacted by our admissions team.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
