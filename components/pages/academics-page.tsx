"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BookOpen, Beaker, Palette, Music, Globe, Calculator, Languages, Trophy, ArrowRight } from "lucide-react"

const programs = [
  {
    icon: BookOpen,
    title: "Kindergarten",
    age: "Ages 4-5",
    description: "Play-based learning that builds foundational skills in literacy, numeracy, and social development.",
  },
  {
    icon: Calculator,
    title: "Primary School",
    age: "Grades 1-5",
    description:
      "Core curriculum focusing on reading, mathematics, science, and social studies with hands-on learning.",
  },
  {
    icon: Beaker,
    title: "Middle School",
    age: "Grades 6-8",
    description: "Advanced coursework with electives in STEM, arts, and humanities to explore interests.",
  },
  {
    icon: Trophy,
    title: "High School",
    age: "Grades 9-12",
    description: "College preparatory curriculum with AP courses, honors programs, and career pathways.",
  },
]

const subjects = [
  {
    icon: Calculator,
    name: "Mathematics",
    description: "From algebra to calculus, building problem-solving skills.",
  },
  {
    icon: Beaker,
    name: "Sciences",
    description: "Biology, Chemistry, Physics with state-of-the-art labs.",
  },
  {
    icon: Languages,
    name: "Languages",
    description: "English, Spanish, French, and Mandarin programs.",
  },
  {
    icon: Globe,
    name: "Social Studies",
    description: "History, geography, economics, and civic education.",
  },
  {
    icon: Palette,
    name: "Visual Arts",
    description: "Drawing, painting, sculpture, and digital art.",
  },
  {
    icon: Music,
    name: "Performing Arts",
    description: "Music, drama, dance, and theater productions.",
  },
]

const features = [
  "Advanced Placement (AP) courses",
  "Honors programs for gifted students",
  "STEM-focused curriculum",
  "International Baccalaureate option",
  "Project-based learning",
  "Technology integration",
  "Small class sizes (15:1 ratio)",
  "Personalized learning plans",
]

export default function AcademicsPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">
              Academic Programs
            </h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              A comprehensive curriculum designed to challenge minds, inspire creativity, and prepare students for
              success in college and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Programs by Level
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Age-appropriate curriculum tailored to each stage of development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {programs.map((program, index) => {
              const Icon = program.icon
              return (
                <Card
                  key={index}
                  className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-xl mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-primary mb-2">{program.title}</h3>
                    <p className="text-sm text-accent font-medium mb-3">{program.age}</p>
                    <p className="text-muted-foreground leading-relaxed">{program.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Core Subjects & Electives
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              A balanced curriculum that nurtures both academic and creative abilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {subjects.map((subject, index) => {
              const Icon = subject.icon
              return (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mb-4">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-primary mb-2">{subject.name}</h3>
                    <p className="text-muted-foreground leading-relaxed">{subject.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-left">
                <img
                  src="/students-in-science-lab-conducting-experiments.jpg"
                  alt="Academic Excellence"
                  className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-slide-in-right">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 text-balance">
                  Academic Excellence
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Our rigorous academic program combines traditional scholarship with innovative teaching methods to
                  create an engaging and challenging learning environment.
                </p>
                <ul className="grid grid-cols-2 gap-4 mb-8">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="/admissions">
                    Learn About Admissions
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-accent to-accent/90">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 text-balance">
              Discover Your Child's Potential
            </h2>
            <p className="text-xl text-white/90 mb-8 text-balance">
              Schedule a campus tour to see our academic programs in action.
            </p>
            <Button asChild size="lg" className="bg-white text-accent hover:bg-white/90 text-lg px-8 py-6">
              <Link href="/contact">
                Schedule a Tour
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
