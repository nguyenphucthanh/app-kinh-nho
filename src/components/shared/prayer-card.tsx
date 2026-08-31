import { cn } from '#/lib/utils'
import { motion, useMotionValue, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { FC, PropsWithChildren } from 'react'

// full range of thresholds so the observer reports fine-grained intersection ratios
const INTERSECTION_THRESHOLDS = Array.from({ length: 101 }, (_, i) => i / 100)

export const PrayerCard: FC<
  PropsWithChildren<
    {
      title: string
      backgroundImage?: string
    } & React.HTMLAttributes<HTMLDivElement>
  >
> = ({ children, title, className, backgroundImage, ...props }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const intersectionRatio = useMotionValue(0)

  const backdropBlur = useTransform(
    intersectionRatio,
    [0.5, 1],
    ['blur(0px)', 'blur(4px)'],
  )

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => intersectionRatio.set(entry.intersectionRatio),
      { threshold: INTERSECTION_THRESHOLDS },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [intersectionRatio])

  return (
    <div
      ref={containerRef}
      className={cn('relative overflow-hidden', className)}
      {...props}
    >
      {backgroundImage && (
        <motion.div
          aria-hidden
          className="absolute inset-0 bottom-1/2 -z-10 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            // opacity: backgroundOpacity,
          }}
        />
      )}
      <div
        data-card-content
        className="z-1 font-serif min-h-screen pt-[40svh] flex flex-col justify-end"
      >
        <motion.div
          className="bg-linear-180 min-h-[70vh] via-10% from-amber-50/80 via-amber-50 to-amber-100 dark:from-olive-900/85 dark:via-olive-900 dark:to-olive-950 flex flex-col items-stretch gap-4 p-8 pb-24"
          style={{
            backdropFilter: backdropBlur,
            WebkitBackdropFilter: backdropBlur,
          }}
        >
          <h3 className="font-semibold font-heading uppercase text-xl italic text-amber-700 dark:text-amber-300 text-center">
            {title}
          </h3>
          <div className="text-justify prose dark:prose-strong:text-white dark:prose-headings:text-white prose-strong:font-bold dark:text-white ">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
