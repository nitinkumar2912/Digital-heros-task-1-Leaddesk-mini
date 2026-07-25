import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'LeadDesk Mini — Modern Lead Management',
    template: '%s | LeadDesk Mini',
  },
  description:
    'LeadDesk Mini is a modern, fast, and secure lead management platform. Capture, track, and convert leads with a beautiful dashboard.',
  keywords: ['lead management', 'CRM', 'dashboard', 'leads', 'analytics'],
  authors: [{ name: 'LeadDesk Mini' }],
  openGraph: {
    title: 'LeadDesk Mini — Modern Lead Management',
    description:
      'Capture, track, and convert leads with a beautiful, modern dashboard.',
    url: 'https://leaddesk-mini.vercel.app',
    siteName: 'LeadDesk Mini',
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LeadDesk Mini — Modern Lead Management',
    description:
      'Capture, track, and convert leads with a beautiful, modern dashboard.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                color: 'hsl(var(--foreground))',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
