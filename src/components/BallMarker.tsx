
import {
  Group,
  Circle,
  RegularPolygon,
  Line,
} from 'react-konva'

import type { Ball } from '../types/ball'
import { useTacticsStore } from '../store/useTacticsStore'

import {
  PITCH_WIDTH,
  PITCH_HEIGHT,
  PITCH_PADDING,
  BALL_RADIUS,
} from '../constants/pitch'

interface BallMarkerProps {
  ball: Ball
}

function BallMarker({ ball }: BallMarkerProps) {
  const activeTool = useTacticsStore(
    (state) => state.activeTool
  )

  const updateBall = useTacticsStore(
    (state) => state.updateBall
  )

  const deleteBall = useTacticsStore(
    (state) => state.deleteBall
  )

  const handleBallClick = () => {
    if (activeTool === 'erase') {
      deleteBall()
    }
  }

  const boundary = PITCH_PADDING + BALL_RADIUS

  return (
    <Group
      x={ball.x}
      y={ball.y}

      draggable={activeTool === 'select'}
      listening={
        activeTool !== 'move' &&
        activeTool !== 'pass'
        }
      onClick={(event) => {
        event.cancelBubble = true
        handleBallClick()
      }}

      onTap={(event) => {
        event.cancelBubble = true
        handleBallClick()
      }}

      onDragEnd={(event) => {
        updateBall({
          x: event.target.x(),
          y: event.target.y(),
        })
      }}

      dragBoundFunc={(pos) => ({
        x: Math.max(
          boundary,
          Math.min(PITCH_WIDTH - boundary, pos.x)
        ),

        y: Math.max(
          boundary,
          Math.min(PITCH_HEIGHT - boundary, pos.y)
        ),
      })}
    >
      {/* 축구공 외곽 */}
      <Circle
        radius={BALL_RADIUS}
        fill="#FFFFFF"
        stroke="#101C2C"
        strokeWidth={1.5}
        shadowColor="#000000"
        shadowBlur={5}
        shadowOpacity={0.3}
      />

      {/* 중앙 오각형 */}
      <RegularPolygon
        sides={5}
        radius={5}
        fill="#101C2C"
      />

      {/* 축구공 무늬 */}
      {Array.from({ length: 5 }).map((_, index) => (
        <Group
          key={index}
          rotation={index * 72}
        >
          <Line
            points={[0, -5, 0, -9]}
            stroke="#101C2C"
            strokeWidth={1.2}
          />

          <Line
            points={[-4, -10.5, 0, -8, 4, -10.5]}
            fill="#101C2C"
            closed
          />
        </Group>
      ))}
    </Group>
  )
}

export default BallMarker
