import type { Metadata } from 'next'
import { LayoutShell } from '@/components/layout/LayoutShell'
import { BackgroundEffects } from '@/components/layout/BackgroundEffects'
import { Providers } from './providers'
import './global.css'

const siteDescription = 'cittan 的个人博客，记录前端开发、TypeScript、Next.js、Cloudflare、动漫与日常思考。'

export const metadata: Metadata = {
  title: {
    default: 'cittan 的个人博客 - 前端开发、TypeScript、Next.js 与动漫日常',
    template: '%s — cittan',
  },
  description: siteDescription,
  metadataBase: new URL('https://www.cittan.top'),
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  openGraph: {
    title: 'cittan 的个人博客 - 前端开发、TypeScript、Next.js 与动漫日常',
    description: siteDescription,
    type: 'website',
    url: '/',
    siteName: 'cittan',
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary',
    title: 'cittan 的个人博客 - 前端开发、TypeScript、Next.js 与动漫日常',
    description: siteDescription,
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
