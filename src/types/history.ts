import type { Player, Team } from './player'
import type { Ball } from './ball'
import type { TacticalArrow } from './arrow'
import type { Formation } from '../constants/formations'

export interface BoardSnapshot {
  players: Player[]
  ball: Ball | null
  arrows: TacticalArrow[]
  formations: Record<Team, Formation | null>
}