import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Slider } from '@/components/ui/slider'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useSelector } from '@tanstack/react-store'
import { MoonIcon, SettingsIcon, SunIcon, SunMoonIcon } from 'lucide-react'
import type { FC } from 'react'

import { store } from './store'

export const ConfigDialog: FC = () => {
  const theme = useSelector(store, (state) => state.theme)
  const fontSize = useSelector(store, (state) => state.fontSize)
  const snapping = useSelector(store, (state) => state.snapping)
  const setTheme = (value: string) => {
    store.setState((state) => ({ ...state, theme: value }))
  }

  const setFontSize = (value: number) => {
    store.setState((state) => ({ ...state, fontSize: value }))
  }

  const setSnapping = (value: boolean) => {
    store.setState((state) => ({ ...state, snapping: value }))
  }

  return (
    <Dialog>
      <DialogTrigger
        render={(props) => (
          <Button
            variant="outline"
            {...props}
            size="icon-lg"
            className="opacity-70 backdrop-blur-lg"
          />
        )}
      >
        <SettingsIcon />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tùy chỉnh</DialogTitle>
          <DialogDescription>Thiết lập cho giao diện</DialogDescription>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel>Giao diện</FieldLabel>
            <ToggleGroup
              value={[theme]}
              onValueChange={(value) => setTheme(value[0])}
              variant="outline"
              spacing={2}
              size="lg"
            >
              <ToggleGroupItem
                value="system"
                aria-label="System"
                className="flex size-16 flex-col items-center justify-center rounded-xl"
              >
                <SunMoonIcon className="size-6" />
                <span className="text-xs text-muted-foreground">System</span>
              </ToggleGroupItem>
              <ToggleGroupItem
                value="light"
                aria-label="Light"
                className="flex size-16 flex-col items-center justify-center rounded-xl"
              >
                <SunIcon className="size-6" />
                <span className="text-xs text-muted-foreground">Light</span>
              </ToggleGroupItem>
              <ToggleGroupItem
                value="dark"
                aria-label="Dark"
                className="flex size-16 flex-col items-center justify-center rounded-xl"
              >
                <MoonIcon className="size-6" />
                <span className="text-xs text-muted-foreground">Dark</span>
              </ToggleGroupItem>
            </ToggleGroup>
          </Field>
          <Field>
            <FieldLabel className="flex items-center justify-between">
              <span>Kích thước chữ</span>
              <span style={{ fontSize: fontSize }}>Sample</span>
            </FieldLabel>
            <Slider
              min={16}
              max={24}
              step={1}
              value={fontSize}
              onValueChange={(value) =>
                setFontSize(typeof value === 'number' ? value : value[0])
              }
            />
            <FieldDescription className="flex items-center justify-between">
              <span>16px</span>
              <span>24px</span>
            </FieldDescription>
          </Field>
          <Field>
            <FieldLabel>Cuộn dính</FieldLabel>
            <FieldContent>
              <ToggleGroup
                value={[snapping ? 'on' : 'off']}
                onValueChange={(value) => {
                  const selectedValue =
                    typeof value === 'string' ? value : value[0]
                  setSnapping(selectedValue === 'on')
                }}
              >
                <ToggleGroupItem value={'on'}>Bật</ToggleGroupItem>
                <ToggleGroupItem value={'off'}>Tắt</ToggleGroupItem>
              </ToggleGroup>
            </FieldContent>
          </Field>
        </FieldGroup>
      </DialogContent>
    </Dialog>
  )
}
