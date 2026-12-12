import { useTacticsStore } from '../store/useTacticsStore'
import './PlayerInfo.css'

const PLAYER_COLORS = [
  '#63B3ED', // Sky Blue
  '#2563EB', // Royal Blue
  '#EF4444', // Red
  '#F97316', // Orange
  '#FACC15', // Yellow
  '#22C55E', // Green
  '#14B8A6', // Teal
  '#A855F7', // Purple
  '#EC4899', // Pink
  '#FFFFFF', // White
  '#94A3B8', // Gray
  '#101C2C', // Navy
]

function PlayerInfo() {
  const players = useTacticsStore((state) => state.players)

  const selectedPlayerId = useTacticsStore(
    (state) => state.selectedPlayerId
  )

  const updatePlayer = useTacticsStore(
    (state) => state.updatePlayer
  )

  const deletePlayer = useTacticsStore(
    (state) => state.deletePlayer
  )

  const selectedPlayer = players.find(
    (player) => player.id === selectedPlayerId
  )

  // 선택된 선수가 없는 경우
  if (!selectedPlayer) {
    return (
      <aside className="editor-panel">
        <h3>PLAYER INFO</h3>
        <p className="empty-message">
          Select a player to edit their information.
        </p>
      </aside>
    )
  }

  return (
    <aside className="editor-panel player-info">
      <h3>PLAYER INFO</h3>
            <div className="player-team-label">
        <span
          className={`team-dot ${selectedPlayer.team}`}
        />

        <span>
          {selectedPlayer.team === 'home'
            ? 'MY TEAM'
            : 'OPPONENT'}
        </span>
      </div>

      <hr />

      {/* 선수 이름 */}
      <div className="player-field">
        <label htmlFor="player-name">Player name</label>

        <input
          id="player-name"
          type="text"
          maxLength={20}
          value={selectedPlayer.name}
          onChange={(event) =>
            updatePlayer(selectedPlayer.id, {
              name: event.target.value,
            })
          }
        />
      </div>

      {/* 등번호 */}
      <div className="player-field">
        <label htmlFor="player-number">Shirt number</label>

        <input
          id="player-number"
          type="number"
          min={0}
          max={99}
          value={selectedPlayer.number}
          onChange={(event) =>
            updatePlayer(selectedPlayer.id, {
              number: Math.max(
                0,
                Math.min(99, Math.trunc(Number(event.target.value)))
              ),
            })
          }
        />
      </div>

      {/* 색상 팔레트 */}
      <div className="player-field">
        <label>Player color</label>

        <div className="color-palette">
          {PLAYER_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`color-option ${
                selectedPlayer.color === color ? 'active' : ''
              }`}
              style={{ backgroundColor: color }}
              title={color}
              aria-label={`Select color ${color}`}
              aria-pressed={selectedPlayer.color === color}
              onClick={() =>
                updatePlayer(selectedPlayer.id, { color })
              }
            />
          ))}
        </div>
      </div>

      {/* 사용자 지정 색상 */}
      <div className="player-field">
        <label htmlFor="custom-color">Custom color</label>

        <div className="custom-color">
          <input
            id="custom-color"
            type="color"
            value={selectedPlayer.color}
            onChange={(event) =>
              updatePlayer(selectedPlayer.id, {
                color: event.target.value,
              })
            }
          />

          <span>{selectedPlayer.color.toUpperCase()}</span>
        </div>
      </div>

      <hr />

      {/* 선수 삭제 */}
      <button
        className="delete-button"
        onClick={() => deletePlayer(selectedPlayer.id)}
      >
        Delete player
      </button>
    </aside>
  )
}

export default PlayerInfo