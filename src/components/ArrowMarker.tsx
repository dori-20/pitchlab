
import { Arrow } from 'react-konva'
import type { TacticalArrow } from '../types/arrow'
import { useTacticsStore } from '../store/useTacticsStore'

interface ArrowMarkerProps {
  arrow: TacticalArrow
  preview?: boolean
}

function ArrowMarker({
  arrow,
  preview = false,
}: ArrowMarkerProps) {
  const activeTool = useTacticsStore(
    (state) => state.activeTool
  )

  const deleteArrow = useTacticsStore(
    (state) => state.deleteArrow
  )

  const isPass = arrow.type === 'pass'

  const color = isPass
    ? '#FFFFFF'
    : '#FACC15'

  const handleArrowClick = () => {
    if (!preview && activeTool === 'erase') {
      deleteArrow(arrow.id)
    }
  }

  return (
    <Arrow
      points={[
        arrow.startX,
        arrow.startY,
        arrow.endX,
        arrow.endY,
      ]}

      stroke={color}
      fill={color}

      strokeWidth={isPass ? 3 : 4}

      pointerLength={12}
      pointerWidth={12}

      dash={isPass ? [10, 7] : []}

      lineCap="round"
      lineJoin="round"

      opacity={preview ? 0.65 : 1}

      hitStrokeWidth={18}

      listening={
        !preview && activeTool === 'erase'
      }

      onClick={(event) => {
        event.cancelBubble = true
        handleArrowClick()
      }}

      onTap={(event) => {
        event.cancelBubble = true
        handleArrowClick()
      }}
    />
  )
}

export default ArrowMarker
