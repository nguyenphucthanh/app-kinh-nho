import { Button } from '@/components/ui/button'
import { ChevronUp } from 'lucide-react'
import type { FC } from 'react'

export const BackToTop: FC<{
  anchor: string
}> = ({ anchor }) => {
  return (
    <Button
      variant="outline"
      className="fixed bottom-28 right-4 shadow opacity-70 backdrop-blur-md"
      size="icon-lg"
      nativeButton={false}
      render={(props) => <a href={anchor} {...props} />}
    >
      <ChevronUp className="w-6 h-6" />
    </Button>
  )
}
