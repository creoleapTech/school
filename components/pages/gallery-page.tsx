"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const categories = ["All", "Campus", "Events", "Sports", "Arts", "Academics"]

const galleryImages = [
  {
    src: "/modern-school-exterior.png",
    title: "Main Campus Building",
    category: "Campus",
  },
  {
    src: "/students-in-science-lab.jpg",
    title: "Science Laboratory",
    category: "Academics",
  },
  {
    src: "/school-sports-day.png",
    title: "Annual Sports Day",
    category: "Sports",
  },
  {
    src: "/students-art-exhibition.jpg",
    title: "Art Exhibition",
    category: "Arts",
  },
  {
    src: "/school-graduation.png",
    title: "Graduation Ceremony",
    category: "Events",
  },
  {
    src: "/modern-school-library.png",
    title: "Digital Library",
    category: "Campus",
  },
  {
    src: "/students-playing-basketball.jpg",
    title: "Basketball Court",
    category: "Sports",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    title: "Music Room",
    category: "Arts",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    title: "Cultural Festival",
    category: "Events",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    title: "Computer Lab",
    category: "Academics",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    title: "Student Cafeteria",
    category: "Campus",
  },
  {
    src: "/placeholder.svg?height=600&width=800",
    title: "Science Fair",
    category: "Events",
  },
]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  const filteredImages =
    selectedCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary to-primary/95">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-up">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-balance">Photo Gallery</h1>
            <p className="text-xl text-white/90 leading-relaxed text-balance">
              Explore our vibrant campus life, academic excellence, and memorable moments through these snapshots.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredImages.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-up group"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setLightboxImage(image.src)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={image.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 text-white">
                      <h3 className="text-xl font-serif font-bold mb-1">{image.title}</h3>
                      <p className="text-sm text-white/80">{image.category}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxImage(null)}
        >
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-white" />
          </button>
          <img
            src={lightboxImage || "/placeholder.svg"}
            alt="Gallery"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}

      <Footer />
    </div>
  )
}
