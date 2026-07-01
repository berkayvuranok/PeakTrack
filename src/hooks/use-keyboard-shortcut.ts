import * as React from 'react'

interface ShortcutOptions {
  key: string
  metaOrCtrl?: boolean
  shift?: boolean
  enabled?: boolean
}

export function useKeyboardShortcut(
  { key, metaOrCtrl = false, shift = false, enabled = true }: ShortcutOptions,
  handler: (event: KeyboardEvent) => void,
) {
  const handlerRef = React.useRef(handler)
  handlerRef.current = handler

  React.useEffect(() => {
    if (!enabled) return

    function onKeyDown(event: KeyboardEvent) {
      const matchesKey = event.key.toLowerCase() === key.toLowerCase()
      const matchesModifier = metaOrCtrl ? event.metaKey || event.ctrlKey : true
      const matchesShift = shift ? event.shiftKey : !event.shiftKey

      if (matchesKey && matchesModifier && matchesShift) {
        event.preventDefault()
        handlerRef.current(event)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key, metaOrCtrl, shift, enabled])
}
