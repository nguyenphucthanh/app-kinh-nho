import { BackToTop } from '#/components/shared/back-to-top'
import { PrayerCard } from '#/components/shared/prayer-card'
import { Scroller } from '#/components/shared/scroller'
import { Button } from '#/components/ui/button'
import { Rosaries } from '#/prayers'
import { Questionnaire } from '@shadcn/react/questionnaire'
import { createFileRoute } from '@tanstack/react-router'
import { HelpCircleIcon } from 'lucide-react'
import Markdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'

import rosariesHowTo from '../prayers/rosaries-how-to.md?raw'

export const Route = createFileRoute('/rosaries')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Scroller>
      {Rosaries.map((prayer) => (
        <PrayerCard
          id={prayer.title}
          key={prayer.title}
          title={prayer.title}
          className="snap-start"
          backgroundImage={
            prayer.background ? `/backgrounds/${prayer.background}` : undefined
          }
        >
          <Markdown rehypePlugins={[rehypeRaw]}>{prayer.content}</Markdown>
        </PrayerCard>
      ))}
      <PrayerCard
        id={'how-to'}
        title={'Hướng Dẫn Lần Chuỗi Kinh Mân Côi'}
        className="snap-start"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Rosaries.map((prayer) => (
            <Button
              nativeButton={false}
              variant="outline"
              size="lg"
              render={(props) => <a href={`#${prayer.title}`} {...props} />}
              className="mix-blend-multiply bg-cover bg-center aspect-3/4 text-shadow-xs h-auto text-white! font-black px-8 text-center text-xl whitespace-pre-wrap relative overflow-hidden"
              style={{
                backgroundImage: prayer.background
                  ? `url(/backgrounds/${prayer.background})`
                  : undefined,
              }}
            >
              <span className="absolute inset-0 bg-olive-800/30 z-0"></span>
              <span className="relative z-10">{prayer.title}</span>
            </Button>
          ))}
        </div>
        <Markdown rehypePlugins={[rehypeRaw]}>{rosariesHowTo}</Markdown>
      </PrayerCard>
      <BackToTop
        anchor="#how-to"
        icon={<HelpCircleIcon className="size-6" />}
      />
    </Scroller>
  )
}
