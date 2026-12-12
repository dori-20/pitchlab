export type ArrowType = 'move' | 'pass'

export interface TacticalArrow {
  id: string
  type: ArrowType

  startX: number
  startY: number

  endX: number
  endY: number
}