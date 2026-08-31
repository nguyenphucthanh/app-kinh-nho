import { PrayerCard } from '#/components/shared/prayer-card'
import { Scroller } from '#/components/shared/scroller'
import { VEYM } from '#/prayers'
import { createFileRoute } from '@tanstack/react-router'
import Markdown from 'react-markdown'

export const Route = createFileRoute('/veym')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Scroller>
      {VEYM.map((prayer) => (
        <PrayerCard
          key={prayer.title}
          title={prayer.title}
          className="snap-start"
          backgroundImage={
            prayer.background ? `/backgrounds/${prayer.background}` : undefined
          }
        >
          <Markdown>{prayer.content}</Markdown>
        </PrayerCard>
      ))}
    </Scroller>
  )
}
