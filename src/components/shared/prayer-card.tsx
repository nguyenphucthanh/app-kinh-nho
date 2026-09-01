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
    <div
      className={cn(
        'relative md:static overflow-hidden md:overflow-visible md:flex md:flex-row md:items-stretch',
        className,
      )}
      {...props}
    >
      {backgroundImage && (
        <div className="">
          <div
            data-image
            className="absolute md:sticky top-0 left-0 right-0 h-[40vh] md:h-dvh md:left-auto md:right-auto md:w-90 lg:w-100 md:min-w-90 lg:min-w-100 bg-cover bg-top md:bg-center flex items-center justify-center"
            style={{
              backgroundImage: `url(${backgroundImage})`,
            }}
          ></div>
        </div>
      )}
      <div
        data-card-content
        className="relative z-2 font-serif min-h-dvh flex flex-col justify-end md:grow"
      >
        <div
          className={cn(
            'bg-amber-50 dark:bg-olive-800 flex flex-col items-stretch gap-4 p-8 pb-[30dvh] relative md:shadow-2xl',
            backgroundImage
              ? 'mt-[40vh] md:mt-0 min-h-[70dvh] md:min-h-dvh pt-4 md:pt-16'
              : 'min-h-dvh pt-20 md:pl-90 lg:pl-100',
          )}
        >
          {backgroundImage && (
            <div className="absolute left-0 right-0 h-10 -top-10 bg-amber-50 dark:bg-olive-800 rounded-t-2xl z-0 md:hidden"></div>
          )}
          <h3 className="font-semibold font-heading uppercase text-xl italic text-amber-700 dark:text-amber-300 text-center">
            {title}
          </h3>
          <div className="text-justify w-full prose dark:prose-strong:text-white dark:prose-headings:text-white prose-strong:font-bold dark:text-white mx-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
