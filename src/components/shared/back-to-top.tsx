import { Button } from '@/components/ui/button'
import { ChevronUp } from 'lucide-react'
import type { FC, ReactNode } from 'react'

export const BackToTop: FC<{
  anchor: string
  icon?: ReactNode
}> = ({ anchor, icon }) => {
  return (
    <Button
      variant="secondary"
      className="fixed z-20 md:bottom-4 bottom-28 right-4 shadow opacity-70 backdrop-blur-xl"
      size="icon-lg"
      nativeButton={false}
      render={(props) => <a href={anchor} {...props} />}
    >
      {icon ?? <ChevronUp className="w-6 h-6" />}
    </Button>
  )
}
