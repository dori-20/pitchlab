import { Group, Circle, Text } from 'react-konva'
import type { Player } from '../types/player'
import { useTacticsStore } from '../store/useTacticsStore'
import {
  PITCH_WIDTH,
  PITCH_HEIGHT,
  PLAYER_RADIUS,
} from '../constants/pitch'

interface PlayerMarkerProps {
  player: Player
}

function getTextColor(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const brightness =
    (r * 299 + g * 587 + b * 114) / 1000

  return brightness > 150 ? '#101C2C' : '#FFFFFF'

}

function PlayerMarker({ player }: PlayerMarkerProps) {
  const selectedPlayerId = useTacticsStore(
    (state) => state.selectedPlayerId
  )

  const selectPlayer = useTacticsStore(
    (state) => state.selectPlayer
  )

  const updatePlayer = useTacticsStore(
    (state) => state.updatePlayer
  )

  const isSelected = selectedPlayerId === player.id

  const handlePlayerClick = () => {
  if (activeTool === 'erase') {
    deletePlayer(player.id)
    return
  }

  if (activeTool === 'select') {
    selectPlayer(player.id)
  }
}

const activeTool = useTacticsStore(
    (state) => state.activeTool
  )

  const deletePlayer = useTacticsStore(
    (state) => state.deletePlayer
  )
  return (
    <Group
  x={player.x}
  y={player.y}

  draggable={activeTool === 'select'}
  listening={
      activeTool !== 'move' &&
      activeTool !== 'pass'
    }

  onClick={(event) => {
    event.cancelBubble = true
    handlePlayerClick()
  }}

  onTap={(event) => {
    event.cancelBubble = true
    handlePlayerClick()
  }}

  onDragStart={() => {
    selectPlayer(player.id)
  }}

  onDragEnd={(event) => {
    updatePlayer(player.id, {
      x: event.target.x(),
      y: event.target.y(),
    })
  }}

  dragBoundFunc={(pos) => ({
    x: Math.max(
      35,
      Math.min(PITCH_WIDTH - 35, pos.x)
    ),

    y: Math.max(
      35,
      Math.min(PITCH_HEIGHT - 50, pos.y)
    ),
  })}
>
      {/* 선수 원형 마커 */}
      <Circle
        radius={PLAYER_RADIUS}
        fill={player.color}
        stroke={isSelected ? '#FFFFFF' : '#101C2C'}
        strokeWidth={isSelected ? 3 : 2}
        shadowColor="#000000"
        shadowBlur={5}
        shadowOpacity={0.2}
      />

      {/* 등번호 */}
      <Text
        text={String(player.number)}
        x={-20}
        y={-20}
        width={40}
        height={40}
        align="center"
        verticalAlign="middle"
        fontSize={16}
        fontStyle="bold"
        fill={getTextColor(player.color)}
      />

      {/* 선수 이름 */}
      <Text
        text={player.name}
        x={-50}
        y={26}
        width={100}
        align="center"
        fontSize={12}
        fontStyle="bold"
        fill="#FFFFFF"
      />
    </Group>
  )

}

export default PlayerMarker