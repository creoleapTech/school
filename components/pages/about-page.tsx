"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Target, Heart, Lightbulb, Users } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for the highest standards in everything we do, from academics to character development.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We cultivate honesty, responsibility, and ethical behavior in all our students and staff.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace new ideas and creative approaches to prepare students for a changing world.",
  },
  {
    icon: Users,
    title: "Community",
    description: "We foster a supportive environment where everyone feels valued, respected, and included.",
  },
]

const milestones = [
  { year: "1985", event: "Excellence Academy founded with 100 students" },
  { year: "1995", event: "Expanded to include high school program" },
  { year: "2005", event: "Achieved international accreditation" },
  { year: "2015", event: "Opened state-of-the-art science and technology center" },
  { year: "2020", event: "Launched comprehensive online learning platform" },
  { year: "2024", event: "Celebrating 40 years of educational excellence" },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">
              About Excellence Academy
            </h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              For nearly four decades, we have been committed to nurturing young minds and shaping future leaders
              through world-class education.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-none shadow-xl animate-slide-in-left">
              <CardContent className="p-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-xl mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-4">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To provide a transformative educational experience that empowers students to achieve academic
                  excellence, develop strong character, and become compassionate global citizens who make positive
                  contributions to society.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl animate-slide-in-right">
              <CardContent className="p-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-xl mb-6">
                  <Lightbulb className="h-8 w-8 text-accent" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-primary mb-4">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To be the leading educational institution that inspires lifelong learning, fosters innovation, and
                  cultivates future leaders who are prepared to thrive in an interconnected and rapidly changing world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              These principles guide everything we do and shape the culture of our school community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card
                  key={index}
                  className="border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-full mb-4">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-primary mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 text-balance">Our Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              A legacy of excellence spanning nearly four decades.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">{milestone.year}</span>
                    </div>
                  </div>
                  <Card className="flex-1 border-none shadow-lg">
                    <CardContent className="p-6">
                      <p className="text-lg text-foreground leading-relaxed">{milestone.event}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-in-left text-white">
                <h2 className="text-4xl font-serif font-bold mb-6 text-balance">Leadership & Administration</h2>
                <p className="text-lg text-white/90 mb-6 leading-relaxed">
                  Our experienced leadership team brings together decades of educational expertise, innovative thinking,
                  and a deep commitment to student success.
                </p>
                <p className="text-lg text-white/90 leading-relaxed">
                  Led by our visionary principal Dr. Amanda Foster, our administration works tirelessly to create an
                  environment where every student can thrive academically, socially, and emotionally.
                </p>
              </div>
              <div className="animate-slide-in-right">
                <img
                  src="/school-principal-professional-portrait.jpg"
                  alt="Leadership Team"
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
