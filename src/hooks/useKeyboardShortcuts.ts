
import { useEffect } from 'react'
import { useTacticsStore } from '../store/useTacticsStore'

export function useKeyboardShortcuts() {
  const undo = useTacticsStore(
    (state) => state.undo
  )

  const redo = useTacticsStore(
    (state) => state.redo
  )

  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      const target = event.target

      // 입력창에서는 기본 키보드 기능 유지
      if (
        target instanceof HTMLElement &&
        (
          target.closest(
            'input, textarea, select'
          ) ||
          target.isContentEditable
        )
      ) {
        return
      }

      const isModifierPressed =
        event.metaKey || event.ctrlKey

      if (!isModifierPressed) return

      const key = event.key.toLowerCase()

      // Undo
      if (
        key === 'z' &&
        !event.shiftKey
      ) {
        event.preventDefault()
        undo()
        return
      }

      // Redo
      if (
        (key === 'z' && event.shiftKey) ||
        key === 'y'
      ) {
        event.preventDefault()
        redo()
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [undo, redo])
}
