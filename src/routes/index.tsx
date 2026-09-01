import { BackToTop } from '#/components/shared/back-to-top'
import { PrayerCard } from '#/components/shared/prayer-card'
import { Scroller } from '#/components/shared/scroller'
import { KinhNguyen } from '#/prayers'
import { createFileRoute } from '@tanstack/react-router'
import { ListIcon } from 'lucide-react'
import Markdown from 'react-markdown'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <Scroller>
      <PrayerCard
        title="Dấu Thánh Giá"
        className="snap-start"
        backgroundImage="/backgrounds/trinity-3.jpg"
      >
        <div className="text-center">
          Nhân Danh Cha, và Con, và Thánh Thần. Amen.
        </div>
      </PrayerCard>
      {KinhNguyen.map((prayer) => (
        <PrayerCard
          id={prayer.title}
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
      <PrayerCard id="muc-luc" title="Mục Lục" className="snap-start">
        <ol className="flex flex-col">
          {KinhNguyen.map((prayer) => (
            <li key={prayer.title} className="my-0.5!">
              <a
                href={`#${prayer.title}`}
                className="text-primary hover:underline"
              >
                {prayer.title}
              </a>
            </li>
          ))}
        </ol>
      </PrayerCard>
      <BackToTop anchor="#muc-luc" icon={<ListIcon className="size-6" />} />
    </Scroller>
  )
}
