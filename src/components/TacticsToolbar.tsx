
import {
  MousePointer2,
  UserPlus,
  CircleDot,
  MoveUpRight,
  ArrowUpRight,
  Eraser,
  Undo2,
  Redo2,
} from 'lucide-react'

import { useTacticsStore } from '../store/useTacticsStore'
import type { Tool } from '../types/tool'

import './TacticsToolbar.css'

const TOOLS = [
  {
    id: 'select',
    label: 'Select',
    icon: MousePointer2,
    description: 'Select and move players.',
    enabled: true,
  },
  {
    id: 'player',
    label: 'Player',
    icon: UserPlus,
    description: 'Click the pitch to add a player.',
    enabled: true,
  },
  {
    id: 'ball',
    label: 'Ball',
    icon: CircleDot,
    description: 'Place a football on the pitch.',
    enabled: true,
  },
  {
    id: 'move',
    label: 'Move',
    icon: MoveUpRight,
    description: 'Click and drag to draw a movement arrow.',
    enabled: true,
  },
  {
    id: 'pass',
    label: 'Pass',
    icon: ArrowUpRight,
    description: 'Click and drag to draw a passing arrow.',
    enabled: true,
  },
  {
    id: 'erase',
    label: 'Erase',
    icon: Eraser,
    description: 'Click an object to remove it.',
    enabled: true,
  },
] as const

function TacticsToolbar() {
  const activeTool = useTacticsStore(
    (state) => state.activeTool
  )

  const setActiveTool = useTacticsStore(
    (state) => state.setActiveTool
  )

  const undo = useTacticsStore(
    (state) => state.undo
  )

  const redo = useTacticsStore(
    (state) => state.redo
  )

  const canUndo = useTacticsStore(
    (state) => state.past.length > 0
  )

  const canRedo = useTacticsStore(
    (state) => state.future.length > 0
  )

  const selectedTool = TOOLS.find(
    (tool) => tool.id === activeTool
  )

  return (
    <div className="tactics-toolbar">

      {/* 작업 이력 버튼 */}
      <div className="history-toolbar">

        <span className="history-label">
          EDIT HISTORY
        </span>

        <div className="history-actions">

          <button
            className="history-button"
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl / Cmd + Z)"
            aria-label="Undo"
          >
            <Undo2 size={18} />
            <span>Undo</span>
          </button>

          <button
            className="history-button"
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl / Cmd + Shift + Z)"
            aria-label="Redo"
          >
            <Redo2 size={18} />
            <span>Redo</span>
          </button>

        </div>
      </div>

      {/* 전술 편집 도구 */}
      <div className="toolbar-tools">
        {TOOLS.map((tool) => {
          const Icon = tool.icon

          return (
            <button
              key={tool.id}

              className={`tool-button ${
                activeTool === tool.id
                  ? 'active'
                  : ''
              }`}

              title={tool.description}

              disabled={!tool.enabled}

              aria-pressed={
                activeTool === tool.id
              }

              onClick={() =>
                setActiveTool(tool.id as Tool)
              }
            >
              <Icon
                size={20}
                strokeWidth={1.8}
              />

              <span>{tool.label}</span>
            </button>
          )
        })}
      </div>

      <p className="tool-description">
        {selectedTool?.description}
      </p>

    </div>
  )
}

export default TacticsToolbar
