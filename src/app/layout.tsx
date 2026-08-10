import type { Metadata } from 'next'
import { LayoutShell } from '@/components/layout/LayoutShell'
import { BackgroundEffects } from '@/components/layout/BackgroundEffects'
import { Providers } from './providers'
import './global.css'

export const metadata: Metadata = {
  title: {
    default: 'cittan',
    template: '%s — cittan',
  },
  description: '只会vibe coding的fw一个',
  metadataBase: new URL('https://cittan.blog'),
  openGraph: {
    title: 'cittan',
    description: '只会vibe coding的fw一个',
    type: 'website',
  },
  icons: {
    icon: '/api/v1/images?key=avatar/favicon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'msvalidate.01': '5E0C01F1E10A48A1FE0795716288B54E',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="msvalidate.01" content="5E0C01F1E10A48A1FE0795716288B54E" />
      </head>
      <body>
        <Providers>
          <BackgroundEffects />
          <LayoutShell>{children}</LayoutShell>
        </Providers>
      </body>
    </html>
  )
}
