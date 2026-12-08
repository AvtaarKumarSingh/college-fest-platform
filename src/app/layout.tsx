import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'Ignitia 2026 | Annual Techno-Cultural Fest',
  description:
    'Ignitia 2026 - Experience the Carnival of Colors with electrifying performances, technical competitions, dance battles, music nights, and instant digital QR passes.',
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Berkshire+Swash&family=Calistoga&family=Inria+Sans:ital,wght@0,300;0,400;0,700;1,300;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-P5SPDFJ6"
          strategy="afterInteractive"
        />
        <Script id="google-tag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`}
        </Script>
      </head>
      <body className="bg-black text-white antialiased selection:bg-[#fb229e]/40 selection:text-white">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
