import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Abandoned Cart Email Deliverability Tracker',
  description: 'Track why abandoned cart emails aren\'t reaching customers. Monitor bounce rates, spam placement, and domain reputation for your Shopify store.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c8e1a5e4-171d-46fe-badd-a8eb9a785bfb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
