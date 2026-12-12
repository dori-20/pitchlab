import { FORMATIONS } from '../constants/formations'
import type { Formation } from '../constants/formations'
import {
  PITCH_WIDTH,
  PITCH_HEIGHT,
} from '../constants/pitch'

interface FormationPreviewProps {
  formation: Formation
}

function FormationPreview({
  formation,
}: FormationPreviewProps) {
  const positions = FORMATIONS[formation]

  return (
    <svg
      className="formation-preview"
      viewBox="0 0 400 600"
      aria-hidden="true"
    >
      {/* 경기장 배경 */}
      <rect
        width="400"
        height="600"
        rx="12"
        className="preview-background"
      />

      {/* 경기장 라인 */}
      <g className="preview-lines">
        <rect
          x="15"
          y="15"
          width="370"
          height="570"
        />

        <line
          x1="15"
          y1="300"
          x2="385"
          y2="300"
        />

        <circle cx="200" cy="300" r="50" />

        <rect
          x="90"
          y="15"
          width="220"
          height="90"
        />

        <rect
          x="90"
          y="495"
          width="220"
          height="90"
        />
      </g>

      {/* 선수 배치 */}
      {positions.map((player) => (
        <circle
          key={player.number}
          cx={(player.x / PITCH_WIDTH) * 400}
          cy={(player.y / PITCH_HEIGHT) * 600}
          r="19"
          className="preview-player"
        />
      ))}
    </svg>
  )
}

export default FormationPreview