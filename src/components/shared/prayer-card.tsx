import { cn } from '#/lib/utils'
import type { FC, PropsWithChildren } from 'react'

export const PrayerCard: FC<
  PropsWithChildren<
    {
      title: string
      backgroundImage?: string
    } & React.HTMLAttributes<HTMLDivElement>
  >
> = ({ children, title, className, backgroundImage, ...props }) => {
  return (
    <div className={cn('relative overflow-hidden', className)} {...props}>
      {backgroundImage && (
        <div
          className="absolute top-0 left-0 right-0 h-[40vh] bg-cover bg-top flex items-center justify-center"
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        ></div>
      )}
      <div
        data-card-content
        className="z-1 font-serif min-h-dvh flex flex-col justify-end"
      >
        <div
          className={cn(
            'bg-amber-50 dark:bg-olive-900 flex flex-col items-stretch gap-4 p-8 pt-12 pb-[30dvh] relative',
            backgroundImage ? 'mt-[40vh] min-h-[70dvh]' : 'min-h-dvh pt-20',
          )}
        >
          {backgroundImage && (
            <div className="absolute left-0 right-0 h-10 -top-10 bg-linear-180 from-transparent to-amber-50 dark:to-olive-900"></div>
          )}
          <h3 className="font-semibold font-heading uppercase text-xl italic text-amber-700 dark:text-amber-300 text-center">
            {title}
          </h3>
          <div className="text-justify prose dark:prose-strong:text-white dark:prose-headings:text-white prose-strong:font-bold dark:text-white ">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
