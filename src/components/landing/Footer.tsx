import { Boxes } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-600 to-blue-500">
              <Boxes className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">LeadDesk Mini</span>
          </div>

          <nav className="flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
            <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
            <Link href="/login" className="hover:text-foreground transition-colors">Admin</Link>
          </nav>

          <p className="text-sm text-muted-foreground">
            Built for{' '}
            <a
              href="https://digitalheroes.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Digital Heroes
            </a>{' '}
            Internship Task
          </p>
        </div>
      </div>
    </footer>
  )
}
