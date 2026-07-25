import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { Testimonials } from '@/components/landing/Testimonials'
import { FAQ } from '@/components/landing/FAQ'
import { LeadForm } from '@/components/landing/LeadForm'
import { Footer } from '@/components/landing/Footer'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { Boxes } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-600 to-blue-500">
              <Boxes className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">LeadDesk Mini</span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#features" className="hover:text-foreground transition-colors">Features</a>
              <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
              <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
            </div>
            <ThemeToggle />
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              Admin
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <Features />
      <Testimonials />
      <LeadForm />
      <FAQ />
      <Footer />
    </main>
  )
}
