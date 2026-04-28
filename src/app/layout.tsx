import type { Metadata } from 'next';
import { Inter, Syne, JetBrains_Mono } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'GovAI — Indian Government Schemes Assistant',
  description: 'Find and apply for Indian government schemes with AI assistance',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
      appearance={{
        variables: {
          colorPrimary: '#1a56ff',
          colorBackground: '#0f172a',
          colorText: '#f8fafc',
          colorInputBackground: '#1e293b',
          colorInputText: '#f8fafc',
          borderRadius: '0.75rem',
        },
        elements: {
          card: 'shadow-2xl border border-white/10',
          formButtonPrimary: 'bg-brand-600 hover:bg-brand-700',
        },
      }}
    >
      <html lang="en" className="dark">
        <body className={`${inter.variable} ${syne.variable} ${jetbrains.variable} font-sans`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
