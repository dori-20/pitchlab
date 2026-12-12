
import {
  PITCH_WIDTH,
  PITCH_HEIGHT,
} from './pitch'

export const FORMATION_OPTIONS = [
  '4-3-3',
  '4-4-2',
  '3-5-2',
  '4-2-3-1',
  '3-4-3',
  '4-1-4-1',
  '4-5-1',
  '5-3-2',
  '5-4-1',
  '4-4-1-1',
  '4-3-1-2',
  '3-4-2-1',
] as const

export type Formation = typeof FORMATION_OPTIONS[number]


interface FormationPosition {
  number: number
  x: number
  y: number
}

// 포메이션별 선수 좌표 자동 생성
function generateFormation(
  formation: Formation
): FormationPosition[] {
  const lines = formation.split('-').map(Number)

  const positions: FormationPosition[] = [
    {
      number: 1,
      x: PITCH_WIDTH / 2,
      y: PITCH_HEIGHT * 0.9,
    },
  ]

  let playerNumber = 2

  const defensiveY = PITCH_HEIGHT * 0.72
  const attackingY = PITCH_HEIGHT * 0.17

  const lineSpacing =
    (defensiveY - attackingY) /
    (lines.length - 1)

  lines.forEach((count, lineIndex) => {
    const y = defensiveY - lineIndex * lineSpacing

    const leftX = PITCH_WIDTH * 0.13
    const rightX = PITCH_WIDTH * 0.87

    for (let i = 0; i < count; i++) {
      const x =
        count === 1
          ? PITCH_WIDTH / 2
          : leftX +
            (i * (rightX - leftX)) /
              (count - 1)

      positions.push({
        number: playerNumber++,
        x,
        y,
      })
    }
  })

  return positions
}

// 전체 포메이션 데이터 생성
export const FORMATIONS = Object.fromEntries(
  FORMATION_OPTIONS.map((formation) => [
    formation,
    generateFormation(formation),
  ])
) as Record<Formation, FormationPosition[]>