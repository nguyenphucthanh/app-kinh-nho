import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import {
  BabyIcon,
  BookOpen,
  FlowerIcon,
  LinkIcon,
  SparklesIcon,
} from 'lucide-react'
import type { FC, PropsWithChildren } from 'react'

import { Button } from '../ui/button'
import { ConfigDialog } from './config-dialog'

export const Layout: FC<PropsWithChildren> = ({ children }) => {
  const pathname = useLocation({
    select: (state) => state.pathname,
  })
  const navigate = useNavigate()

  const onChangeTab = (value: string) => {
    navigate({ to: value === '/' ? '/' : value })
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground relative">
      <header className="fixed top-0 left-0 w-full z-10 py-2 p-4 flex flex-row justify-end gap-2">
        <Button
          nativeButton={false}
          variant="outline"
          className="opacity-70 backdrop-blur-lg"
          size="lg"
          render={(props) => (
            <Link to="/external-links" {...props}>
              <LinkIcon />
              Các liên kết
            </Link>
          )}
        ></Button>
        <ConfigDialog />
      </header>
      {children}
      <div className="fixed bottom-0 left-0 w-full md:w-fit flex flex-row p-4 z-10">
        <Tabs
          defaultValue={pathname || '/'}
          value={pathname || '/'}
          onValueChange={onChangeTab}
          className="grow md:grow-0 items-stretch min-h-fit"
        >
          <TabsList className="min-h-16.5 h-fit rounded-xl shadow-lg w-full *:data-[slot=tabs-trigger]:flex *:data-[slot=tabs-trigger]:flex-col *:data-[slot=tabs-trigger]:items-center *:data-[slot=tabs-trigger]:justify-center *:data-[slot=tabs-trigger]:gap-1 *:data-[slot=tabs-trigger]:rounded-lg *:data-[slot=tabs-trigger]:h-fit *:data-active:shadow-lg *:data-active:text-amber-700 dark:*:data-active:text-amber-400 bg-olive-100 dark:bg-olive-700">
            <TabsTrigger value="/" className="text-xs">
              <BookOpen className="size-6" />
              Kinh
            </TabsTrigger>
            <TabsTrigger value="/rosaries" className="text-xs">
              <FlowerIcon className="size-6" />
              Mân côi
            </TabsTrigger>
            <TabsTrigger value="/prayers" className="text-xs">
              <SparklesIcon className="size-6" />
              Lời nguyện
            </TabsTrigger>
            <TabsTrigger value="/veym" className="text-xs">
              <BabyIcon className="size-6" />
              TNTT
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  )
}
