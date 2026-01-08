"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    details: "123 Education Boulevard, Knowledge City, KC 12345",
  },
  {
    icon: Phone,
    title: "Phone",
    details: "+1 (555) 123-4567",
  },
  {
    icon: Mail,
    title: "Email",
    details: "info@excellenceacademy.edu",
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: "Monday - Friday: 8:00 AM - 5:00 PM",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">Contact Us</h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              We'd love to hear from you. Get in touch with us for inquiries, campus tours, or any questions you may
              have.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-serif font-bold text-primary mb-2">{info.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{info.details}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="border-none shadow-2xl animate-slide-in-left">
              <CardContent className="p-10">
                <h2 className="text-3xl font-serif font-bold text-primary mb-6">Send Us a Message</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First Name *</Label>
                      <Input id="first-name" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last Name *</Label>
                      <Input id="last-name" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" placeholder="john@example.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input id="subject" placeholder="What is this regarding?" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea id="message" placeholder="Tell us how we can help you..." rows={6} required />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Map & Additional Info */}
            <div className="space-y-8">
              {/* Map */}
              <Card className="border-none shadow-2xl overflow-hidden animate-slide-in-right">
                <div className="h-80 bg-muted relative">
                  <img src="/school-campus-map-location.jpg" alt="Campus Location" className="w-full h-full object-cover" />
                </div>
              </Card>

              {/* Visit Us Card */}
              <Card className="border-none shadow-xl animate-slide-in-right" style={{ animationDelay: "150ms" }}>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">Visit Our Campus</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Experience Excellence Academy firsthand. Schedule a campus tour to explore our facilities, meet our
                    faculty, and see our students in action.
                  </p>
                  <Button className="w-full bg-accent hover:bg-accent/90">Schedule a Tour</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 animate-fade-up">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground text-balance">Quick answers to common questions.</p>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "What are your admission requirements?",
                  answer:
                    "Admission requirements vary by grade level but generally include an application form, previous academic records, recommendations, and an interview.",
                },
                {
                  question: "Do you offer financial aid?",
                  answer:
                    "Yes, we offer need-based financial aid to qualifying families. Please contact our admissions office for more information.",
                },
                {
                  question: "What is your student-teacher ratio?",
                  answer: "We maintain a 15:1 student-teacher ratio to ensure personalized attention for each student.",
                },
                {
                  question: "Do you offer after-school programs?",
                  answer:
                    "Yes, we offer a variety of after-school programs including sports, arts, academic enrichment, and supervised study halls.",
                },
              ].map((faq, index) => (
                <Card
                  key={index}
                  className="border-none shadow-lg animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-primary mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
