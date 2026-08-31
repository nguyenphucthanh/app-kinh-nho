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
    [0.5, 0.8],
    ['blur(16px)', 'blur(0px)'],
  )

  const backgroundOpacity = useTransform(intersectionRatio, [0.7, 1], [1, 0.75])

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
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            opacity: backgroundOpacity,
          }}
        />
      )}
      <motion.div
        data-card-content
        className="z-1 min-h-screen flex flex-col items-stretch justify-center gap-4 p-8 font-serif pt-28 pb-56 bg-amber-50/85 dark:bg-amber-950/85"
        style={{
          backdropFilter: backdropBlur,
          WebkitBackdropFilter: backdropBlur,
        }}
      >
        <h3 className="font-semibold font-heading uppercase text-xl italic text-amber-700 dark:text-amber-300 text-center">
          {title}
        </h3>
        <div className="text-justify prose dark:prose-strong:text-white prose-strong:font-bold dark:text-white ">
          {children}
        </div>
      </motion.div>
    </div>
  )
}
