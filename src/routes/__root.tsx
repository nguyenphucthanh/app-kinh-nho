import { Layout } from '#/components/shared/layout'
import { StoreProvider, store } from '#/components/shared/store'
import { Toaster } from '#/components/ui/toast'
import { TooltipProvider } from '@/components/ui/tooltip'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { useSelector } from '@tanstack/react-store'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'App Kinh Nhỏ',
      },
      {
        name: 'theme-color',
        content: '#ffffff',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'apple-touch-icon',
        href: '/apple-touch-icon.png',
        sizes: '180x180',
      },
      {
        rel: 'icon',
        type: 'image/png',
        href: '/favicon-32x32.png',
        sizes: '32x32',
      },
      {
        rel: 'icon',
        type: 'image/png',
        href: '/favicon-16x16.png',
        sizes: '16x16',
      },
      {
        rel: 'manifest',
        href: '/site.webmanifest',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function useResolvedTheme(theme: string) {
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    if (theme !== 'system') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const updateSystemTheme = () => {
      setSystemTheme(mediaQuery.matches ? 'dark' : 'light')
    }

    updateSystemTheme()
    mediaQuery.addEventListener('change', updateSystemTheme)

    return () => {
      mediaQuery.removeEventListener('change', updateSystemTheme)
    }
  }, [theme])

  if (theme === 'system') return systemTheme

  return theme === 'dark' ? 'dark' : 'light'
}

function RootDocument({ children }: { children: ReactNode }) {
  const theme = useSelector(store, (state) => state.theme)
  const fontSize = useSelector(store, (state) => state.fontSize)
  const resolvedTheme = useResolvedTheme(theme)

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute(
      'content',
      resolvedTheme === 'dark' ? '#0c0c09' : '#ffffff',
    )
  }, [resolvedTheme])

  useEffect(() => {
    import('virtual:pwa-register').then(({ registerSW }) => {
      registerSW({ immediate: true })
    })
  }, [])

  return (
    <html
      lang="en"
      className={resolvedTheme === 'dark' ? 'dark' : ''}
      style={{ colorScheme: resolvedTheme, fontSize: fontSize }}
    >
      <head>
        <HeadContent />
      </head>
      <body className="bg-white dark:bg-background">
        <StoreProvider>
          <TooltipProvider>
            <Layout>{children}</Layout>
            <Toaster />
          </TooltipProvider>
        </StoreProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
