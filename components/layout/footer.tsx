import Link from "next/link"
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8" />
              <span className="text-xl font-serif font-bold">Excellence Academy</span>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Nurturing young minds since 1985. We are committed to providing world-class education that prepares
              students for a bright future.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/academics"
                  className="text-sm text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Academics
                </Link>
              </li>
              <li>
                <Link
                  href="/admissions"
                  className="text-sm text-primary-foreground/80 hover:text-white transition-colors"
                >
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/faculty" className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                  Faculty
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Programs</h3>
            <ul className="space-y-3">
              <li className="text-sm text-primary-foreground/80">Kindergarten</li>
              <li className="text-sm text-primary-foreground/80">Primary School</li>
              <li className="text-sm text-primary-foreground/80">Middle School</li>
              <li className="text-sm text-primary-foreground/80">High School</li>
              <li className="text-sm text-primary-foreground/80">Advanced Placement</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  123 Education Boulevard, Knowledge City, KC 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">info@excellenceacademy.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Excellence Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
