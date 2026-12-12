export type Team = 'home' | 'away'

export interface Player {
  id: string
  name: string
  number: number
  x: number
  y: number
  color: string
  team: Team
}