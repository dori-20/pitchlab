
import FootballPitch from './FootballPitch'
import './TacticsEditor.css'
import { useTacticsStore } from '../store/useTacticsStore'
import PlayerInfo from './PlayerInfo'
import { FORMATION_OPTIONS } from '../constants/formations' 
import { useRef } from 'react'
import type Konva from 'konva'
import FormationPreview from './FormationPreview'
import TacticsToolbar from './TacticsToolbar'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'

function TacticsEditor() {
  useKeyboardShortcuts()
  const players = useTacticsStore((state) => state.players)
  const addPlayer = useTacticsStore((state) => state.addPlayer)
  const resetBoard = useTacticsStore((state) => state.resetBoard)
  const activeTeam = useTacticsStore(
  (state) => state.activeTeam
)

const setActiveTeam = useTacticsStore(
  (state) => state.setActiveTeam
)

const formations = useTacticsStore(
  (state) => state.formations
)

const formation = formations[activeTeam]

const homeCount = players.filter(
  (player) => player.team === 'home'
).length

const awayCount = players.filter(
  (player) => player.team === 'away'
).length

  const applyFormation = useTacticsStore(
    (state) => state.applyFormation
  )
  const stageRef = useRef<Konva.Stage>(null)   
  
  const handleExport = () => {
  const stage = stageRef.current

  if (!stage) return

  // 캔버스를 PNG 이미지 데이터로 변환
  const dataURL = stage.toDataURL({
    mimeType: 'image/png',
    pixelRatio: 3,
  })

  // 다운로드용 링크 생성
  const link = document.createElement('a')

  link.href = dataURL
  link.download = 'pitchlab-tactics.png'

  // 다운로드 실행
  document.body.appendChild(link)
  link.click()

  // 사용한 링크 제거
  link.remove()
}
  const boardMode = useTacticsStore(
  (state) => state.boardMode
)

const setBoardMode = useTacticsStore(
  (state) => state.setBoardMode
)
  return (
    <section id="editor" className="editor">

      {/* 편집기 제목 */}
      <div className="editor-header">
        <div>
          <p className="editor-label">
            YOUR TACTICAL WORKSPACE
          </p>
          <h2>TACTICS BOARD</h2>
          <p className="editor-description">
            Create, customize and organize your team.
          </p>
        </div>

        <button
            className="export-button"
            onClick={handleExport}
          >
            EXPORT PNG ↗
          </button>
      </div>

      {/* 편집기 작업 영역 */}
      <div className="editor-layout">

        {/* 왼쪽 패널 */}
        <aside className="editor-panel">
          <h3>TEAM</h3>

        <div className="team-selector">
          <button
            className={`team-option ${
              activeTeam === 'home' ? 'active' : ''
            }`}
            aria-pressed={activeTeam === 'home'}
            onClick={() => setActiveTeam('home')}
          >
            <span className="team-dot home" />

            <div>
              <strong>MY TEAM</strong>
              <small>{homeCount} players</small>
            </div>
          </button>

          <button
            className={`team-option ${
              activeTeam === 'away' ? 'active' : ''
            }`}
            aria-pressed={activeTeam === 'away'}
            onClick={() => setActiveTeam('away')}
            disabled={boardMode === 'single'}
          >
            <span className="team-dot away" />

            <div>
              <strong>OPPONENT</strong>
              <small>{awayCount} players</small>
            </div>
          </button>
        </div>

        <hr />
          <h3>FORMATION</h3>

          <div className="formation-header">
  <h3>FORMATION</h3>
  <span>{FORMATION_OPTIONS.length} presets</span>
</div>

<div className="formation-grid">
  {FORMATION_OPTIONS.map((option) => (
    <button
      key={option}
      className={`formation-card ${
        formation === option ? 'active' : ''
      }`}
      aria-pressed={formation === option}
      onClick={() => applyFormation(option)}
    >
      <FormationPreview formation={option} />

      <span>{option}</span>
    </button>
  ))}
</div>

          <hr />

          <h3>PLAYERS</h3>
          <button
              className={`add-button ${activeTeam}`}
              onClick={() => addPlayer()}
            >
              + Add {activeTeam === 'home'
                ? 'my team'
                : 'opponent'} player
            </button>
          <button onClick={resetBoard}>
            Reset board
          </button>
        </aside>

        {/* 가운데 경기장 */}
        <div className="editor-canvas">
          <div className="canvas-header">
            <div className="canvas-header">
  <strong>Tactical Board</strong>

  <div className="canvas-team-count">

    <span>
      <i className="team-dot home" />
      {homeCount}
    </span>

    {boardMode === 'match' && (
      <>
        <span>VS</span>

        <span>
          <i className="team-dot away" />
          {awayCount}
        </span>
      </>
    )}

  </div>
</div>
          </div>
          <div className="board-toolbar">
  <div className="board-mode-selector">

    <button
      className={
        boardMode === 'single' ? 'active' : ''
      }
      aria-pressed={boardMode === 'single'}
      onClick={() => setBoardMode('single')}
    >
      Single Team
    </button>

    <button
      className={
        boardMode === 'match' ? 'active' : ''
      }
      aria-pressed={boardMode === 'match'}
      onClick={() => setBoardMode('match')}
    >
      Match Mode
    </button>

  </div>
</div>
        <TacticsToolbar />
          <div className="pitch-container">
            <FootballPitch stageRef={stageRef} />
          </div>  
        </div>

        {/* 오른쪽 패널 */}
        <PlayerInfo />

      </div>
    </section>
  )
}

export default TacticsEditor