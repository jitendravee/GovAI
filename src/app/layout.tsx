import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

export const metadata: Metadata = {
  title: 'GovAI — Indian Government Schemes Assistant',
  description: 'Find and apply for Indian government schemes with AI assistance',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
      appearance={{
        variables: {
          colorPrimary: '#FF6B00',
          colorBackground: '#0D1117',
          colorText: '#F0F4FF',
          colorInputBackground: '#161B27',
          colorInputText: '#F0F4FF',
          borderRadius: '0.75rem',
        },
        elements: {
          card: 'shadow-2xl border border-white/10',
          formButtonPrimary: 'bg-orange-600 hover:bg-orange-500',
        },
      }}
    >
      <html lang="en" className="dark">
        <body style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
