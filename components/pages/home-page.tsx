"use client"

import { useEffect, useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Award, Users, BookOpen, Trophy, Globe, ArrowRight, Star } from "lucide-react"

const stats = [
  { icon: Users, value: "2,500+", label: "Students" },
  { icon: Award, value: "150+", label: "Faculty Members" },
  { icon: Trophy, value: "50+", label: "Awards Won" },
  { icon: Globe, value: "40+", label: "Countries" },
]

const features = [
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description: "Rigorous curriculum designed to challenge and inspire students to reach their full potential.",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Passionate educators with decades of experience and commitment to student success.",
  },
  {
    icon: Trophy,
    title: "Holistic Development",
    description: "Focus on academics, sports, arts, and character building for well-rounded individuals.",
  },
  {
    icon: Globe,
    title: "Global Perspective",
    description: "International curriculum and exchange programs that prepare students for a connected world.",
  },
]

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Parent",
    content:
      "Excellence Academy has transformed my daughter's life. The teachers are caring, and the curriculum is outstanding.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Alumni, Class of 2020",
    content:
      "The education I received prepared me perfectly for university. I'm grateful for the foundation Excellence Academy provided.",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Parent",
    content:
      "The holistic approach to education here is remarkable. My son has grown not just academically but also as a person.",
    rating: 5,
  },
]

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          />
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"
            style={{ transform: `translateY(${scrollY * 0.3}px)`, animationDelay: "1s" }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-up">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 text-balance">
                Shaping Tomorrow's Leaders Today
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed text-balance">
                Excellence Academy provides world-class education that nurtures academic achievement, character
                development, and lifelong learning.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg px-8 py-6">
                  <Link href="/admissions">
                    Apply for Admission
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30 text-lg px-8 py-6"
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card
                  key={index}
                  className="text-center border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="pt-8 pb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</h3>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Why Choose Excellence Academy?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              We provide a comprehensive education that goes beyond textbooks to shape well-rounded individuals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-primary mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-slide-in-left">
              <img
                src="/modern-school-campus-students.png"
                alt="School Campus"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="animate-slide-in-right">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 text-balance">
                A Campus Designed for Learning
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our state-of-the-art facilities provide students with the perfect environment to explore, learn, and
                grow. From modern classrooms to advanced science labs, sports complexes to creative arts studios.
              </p>
              <ul className="space-y-4 mb-8">
                {["Smart Classrooms", "Advanced Science Labs", "Olympic-Size Pool", "Digital Library"].map(
                  (item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <Star className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-foreground font-medium">{item}</span>
                    </li>
                  ),
                )}
              </ul>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/gallery">
                  View Campus Gallery
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 text-balance">
              What Our Community Says
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto text-balance">
              Hear from parents, students, and alumni about their experience at Excellence Academy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-none shadow-xl animate-fade-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 text-balance">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl text-white/90 mb-8 text-balance">
              Start your journey towards excellence today. Applications are now open for the upcoming academic year.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-accent hover:bg-white/90 text-lg px-8 py-6">
                <Link href="/admissions">
                  Start Application
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white text-lg px-8 py-6"
              >
                <Link href="/contact">Schedule a Tour</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
