
import { create } from 'zustand'

import type { Player, Team } from '../types/player'
import type { Tool } from '../types/tool'
import type { Ball } from '../types/ball'
import type { TacticalArrow } from '../types/arrow'
import type { BoardSnapshot } from '../types/history'

import { FORMATIONS } from '../constants/formations'
import type { Formation } from '../constants/formations'

import {
  PITCH_WIDTH,
  PITCH_HEIGHT,
} from '../constants/pitch'

const TEAM_COLORS: Record<Team, string> = {
  home: '#63B3ED',
  away: '#EF4444',
}

// 최대 저장할 작업 이력 개수
const HISTORY_LIMIT = 50

export type BoardMode = 'single' | 'match'

interface TacticsState extends BoardSnapshot {
  selectedPlayerId: string | null

  activeTeam: Team
  activeTool: Tool
  boardMode: BoardMode

  // 작업 이력
  past: BoardSnapshot[]
  future: BoardSnapshot[]

  // UI 상태 관리
  setActiveTeam: (team: Team) => void
  setActiveTool: (tool: Tool) => void
  setBoardMode: (mode: BoardMode) => void

  // 선수 관리
  addPlayer: (position?: {
    x: number
    y: number
  }) => void

  selectPlayer: (id: string | null) => void

  updatePlayer: (
    id: string,
    updates: Partial<Player>
  ) => void

  deletePlayer: (id: string) => void

  // 축구공 관리
  placeBall: (position: Ball) => void
  updateBall: (position: Ball) => void
  deleteBall: () => void

  // 화살표 관리
  addArrow: (arrow: TacticalArrow) => void
  deleteArrow: (id: string) => void

  // 전술판 관리
  resetBoard: () => void
  applyFormation: (formation: Formation) => void

  // Undo / Redo
  undo: () => void
  redo: () => void
}

// 현재 전술판 상태 복사
function getSnapshot(
  state: TacticsState
): BoardSnapshot {
  return structuredClone({
    players: state.players,
    ball: state.ball,
    arrows: state.arrows,
    formations: state.formations,
  })
}

// 작업 이력 저장
function saveHistory(state: TacticsState) {
  return {
    past: [
      ...state.past,
      getSnapshot(state),
    ].slice(-HISTORY_LIMIT),

    future: [],
  }
}

export const useTacticsStore =
  create<TacticsState>((set) => ({

    // 초기 상태
    players: [],
    ball: null,
    arrows: [],

    selectedPlayerId: null,

    activeTeam: 'home',
    activeTool: 'select',
    boardMode: 'match',

    formations: {
      home: null,
      away: null,
    },

    past: [],
    future: [],

    // 도구 선택
    setActiveTool: (tool) =>
      set({
        activeTool: tool,
        selectedPlayerId: null,
      }),

    // 전술판 모드 변경
    setBoardMode: (mode) =>
      set((state) => ({
        boardMode: mode,

        activeTeam:
          mode === 'single'
            ? 'home'
            : state.activeTeam,

        selectedPlayerId: null,
      })),

    // 팀 선택
    setActiveTeam: (team) =>
      set((state) => {
        if (
          state.boardMode === 'single' &&
          team === 'away'
        ) {
          return state
        }

        return {
          activeTeam: team,
          selectedPlayerId: null,
        }
      }),

    // 선수 추가
    addPlayer: (position) =>
      set((state) => {
        const team = state.activeTeam

        const teamPlayers =
          state.players.filter(
            (player) => player.team === team
          )

        const usedNumbers = new Set(
          teamPlayers.map(
            (player) => player.number
          )
        )

        let number = 1

        while (
          usedNumbers.has(number) &&
          number <= 99
        ) {
          number++
        }

        if (number > 99) return state

        const newPlayer: Player = {
          id: crypto.randomUUID(),
          name: `Player ${number}`,
          number,

          x:
            position?.x ??
            PITCH_WIDTH / 2,

          y:
            position?.y ??
            (
              team === 'home'
                ? PITCH_HEIGHT * 0.6
                : PITCH_HEIGHT * 0.4
            ),

          color: TEAM_COLORS[team],
          team,
        }

        return {
          ...saveHistory(state),

          players: [
            ...state.players,
            newPlayer,
          ],

          selectedPlayerId: newPlayer.id,
        }
      }),

    // 선수 선택
    selectPlayer: (id) =>
      set({
        selectedPlayerId: id,
      }),

    // 선수 정보 및 위치 변경
    updatePlayer: (id, updates) =>
      set((state) => {
        const player = state.players.find(
          (player) => player.id === id
        )

        if (!player) return state

        const updatedPlayer = {
          ...player,
          ...updates,
        }

        // 변경 사항이 없다면 기록하지 않음
        if (
          JSON.stringify(player) ===
          JSON.stringify(updatedPlayer)
        ) {
          return state
        }

        return {
          ...saveHistory(state),

          players: state.players.map(
            (player) =>
              player.id === id
                ? updatedPlayer
                : player
          ),
        }
      }),

    // 선수 삭제
    deletePlayer: (id) =>
      set((state) => {
        const exists = state.players.some(
          (player) => player.id === id
        )

        if (!exists) return state

        return {
          ...saveHistory(state),

          players: state.players.filter(
            (player) => player.id !== id
          ),

          selectedPlayerId:
            state.selectedPlayerId === id
              ? null
              : state.selectedPlayerId,
        }
      }),

    // 축구공 배치
    placeBall: (position) =>
      set((state) => {
        if (
          state.ball?.x === position.x &&
          state.ball?.y === position.y
        ) {
          return state
        }

        return {
          ...saveHistory(state),
          ball: position,
          selectedPlayerId: null,
        }
      }),

    // 축구공 이동
    updateBall: (position) =>
      set((state) => {
        if (!state.ball) return state

        if (
          state.ball.x === position.x &&
          state.ball.y === position.y
        ) {
          return state
        }

        return {
          ...saveHistory(state),
          ball: position,
        }
      }),

    // 축구공 삭제
    deleteBall: () =>
      set((state) => {
        if (!state.ball) return state

        return {
          ...saveHistory(state),
          ball: null,
        }
      }),

    // 화살표 추가
    addArrow: (arrow) =>
      set((state) => ({
        ...saveHistory(state),

        arrows: [
          ...state.arrows,
          arrow,
        ],
      })),

    // 화살표 삭제
    deleteArrow: (id) =>
      set((state) => {
        const exists = state.arrows.some(
          (arrow) => arrow.id === id
        )

        if (!exists) return state

        return {
          ...saveHistory(state),

          arrows: state.arrows.filter(
            (arrow) => arrow.id !== id
          ),
        }
      }),

    // 전술판 초기화
    resetBoard: () =>
      set((state) => {
        const isEmpty =
          state.players.length === 0 &&
          state.arrows.length === 0 &&
          state.ball === null &&
          state.formations.home === null &&
          state.formations.away === null

        return {
          ...(
            isEmpty
              ? {}
              : saveHistory(state)
          ),

          players: [],
          ball: null,
          arrows: [],

          selectedPlayerId: null,

          activeTeam: 'home',
          activeTool: 'select',
          boardMode: 'match',

          formations: {
            home: null,
            away: null,
          },
        }
      }),

    // 포메이션 적용
    applyFormation: (formation) =>
      set((state) => {
        const team = state.activeTeam

        const teamPlayers =
          state.players.filter(
            (player) => player.team === team
          )

        const otherPlayers =
          state.players.filter(
            (player) => player.team !== team
          )

        const hasOpponent =
          otherPlayers.length > 0

        const isFirstTeamFormation =
          teamPlayers.length === 0

        const newPlayers =
          FORMATIONS[formation].map(
            (position, index): Player => {
              const existingPlayer =
                teamPlayers[index]

              const baseY = hasOpponent
                ? PITCH_HEIGHT / 2 +
                  position.y / 2
                : position.y

              return {
                id:
                  existingPlayer?.id ??
                  crypto.randomUUID(),

                name:
                  existingPlayer?.name ??
                  `Player ${position.number}`,

                number:
                  existingPlayer?.number ??
                  position.number,

                color:
                  existingPlayer?.color ??
                  TEAM_COLORS[team],

                team,

                x:
                  team === 'home'
                    ? position.x
                    : PITCH_WIDTH - position.x,

                y:
                  team === 'home'
                    ? baseY
                    : PITCH_HEIGHT - baseY,
              }
            }
          )

        const adjustedOtherPlayers =
          isFirstTeamFormation && hasOpponent
            ? otherPlayers.map((player) => ({
                ...player,

                y:
                  player.team === 'home'
                    ? PITCH_HEIGHT / 2 +
                      player.y / 2
                    : player.y / 2,
              }))
            : otherPlayers

        return {
          ...saveHistory(state),

          formations: {
            ...state.formations,
            [team]: formation,
          },

          players: [
            ...adjustedOtherPlayers,
            ...newPlayers,
          ],

          selectedPlayerId: null,
        }
      }),

    // Undo
    undo: () =>
      set((state) => {
        if (state.past.length === 0) {
          return state
        }

        const previous =
          state.past[state.past.length - 1]

        return {
          ...previous,

          past: state.past.slice(0, -1),

          future: [
            getSnapshot(state),
            ...state.future,
          ],

          selectedPlayerId: null,
        }
      }),

    // Redo
    redo: () =>
      set((state) => {
        if (state.future.length === 0) {
          return state
        }

        const next = state.future[0]

        return {
          ...next,

          past: [
            ...state.past,
            getSnapshot(state),
          ].slice(-HISTORY_LIMIT),

          future: state.future.slice(1),

          selectedPlayerId: null,
        }
      }),
  }))
