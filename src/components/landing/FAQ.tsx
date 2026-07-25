'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: 'What is LeadDesk Mini?',
    answer: 'LeadDesk Mini is a modern lead management platform that helps businesses capture, track, and convert leads. It features a beautiful public form, secure admin dashboard, and powerful analytics.',
  },
  {
    question: 'How secure is the platform?',
    answer: 'We implement enterprise-grade security including rate limiting, input sanitization, CSRF protection, encrypted authentication, and secure API routes. All data is stored in a PostgreSQL database hosted on Supabase.',
  },
  {
    question: 'Can I export my leads?',
    answer: 'Yes! You can export all your leads to CSV format directly from the admin dashboard with a single click. The export includes all lead details, status, and timestamps.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'LeadDesk Mini is an open-source project built as a demonstration. You can deploy it to your own infrastructure using Vercel and Supabase for free.',
  },
  {
    question: 'What technologies power LeadDesk Mini?',
    answer: 'LeadDesk Mini is built with Next.js 15, TypeScript, Tailwind CSS, Prisma ORM, PostgreSQL (Supabase), NextAuth, Framer Motion, and Recharts. It follows clean architecture principles with proper separation of concerns.',
  },
  {
    question: 'Can I customize the lead form fields?',
    answer: 'The current version includes Name, Email, Budget, and Message fields. The codebase is designed to be easily extensible — you can add custom fields by updating the Prisma schema and Zod validation.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 px-6 relative">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-blue-400 tracking-wider uppercase">FAQ</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about LeadDesk Mini.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-accent/50 transition-colors"
              >
                <span className="font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-200',
                    openIndex === index && 'rotate-180'
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
