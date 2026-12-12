import {
  Stage,
  Layer,
  Group,
  Rect,
  Line,
  Circle,
} from 'react-konva'

import {
  useState,
  useRef,
  useEffect,
} from 'react'

import type { RefObject } from 'react'
import type Konva from 'konva'

import PlayerMarker from './PlayerMarker'
import BallMarker from './BallMarker'
import ArrowMarker from './ArrowMarker'

import { useTacticsStore } from '../store/useTacticsStore'
import type { TacticalArrow } from '../types/arrow'

import {
  PITCH_WIDTH,
  PITCH_HEIGHT,
  PITCH_PADDING,
  BALL_RADIUS,
} from '../constants/pitch'

const LINE_COLOR = '#FFFFFF'

const W = PITCH_WIDTH
const H = PITCH_HEIGHT
const P = PITCH_PADDING

interface FootballPitchProps {
  stageRef: RefObject<Konva.Stage | null>
}

function FootballPitch({
  stageRef,
}: FootballPitchProps) {

  // 반응형 경기장 크기
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    const updateSize = () => {
      const availableWidth = container.clientWidth

      if (availableWidth > 0) {
        setScale(Math.min(availableWidth / W, 1))
      }
    }

    updateSize()

    const observer = new ResizeObserver(updateSize)

    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  // 전술판 상태
  const players = useTacticsStore(
    (state) => state.players
  )

  const selectPlayer = useTacticsStore(
    (state) => state.selectPlayer
  )

  const boardMode = useTacticsStore(
    (state) => state.boardMode
  )

  const activeTool = useTacticsStore(
    (state) => state.activeTool
  )

  const addPlayer = useTacticsStore(
    (state) => state.addPlayer
  )

  const ball = useTacticsStore(
    (state) => state.ball
  )

  const placeBall = useTacticsStore(
    (state) => state.placeBall
  )

  const arrows = useTacticsStore(
    (state) => state.arrows
  )

  const addArrow = useTacticsStore(
    (state) => state.addArrow
  )

  const visiblePlayers = players.filter(
    (player) =>
      boardMode === 'match' ||
      player.team === 'home'
  )

  const stripeHeight = (H - P * 2) / 10

  const [draftArrow, setDraftArrow] =
    useState<TacticalArrow | null>(null)

  const drawingRef =
    useRef<TacticalArrow | null>(null)

  const isDrawingTool =
    activeTool === 'move' ||
    activeTool === 'pass'

  // 축소된 화면 좌표를 실제 경기장 좌표로 변환
  const getPitchPosition = () => {
    const stage = stageRef.current

    if (!stage) return null

    const position = stage.getPointerPosition()

    if (!position) return null

    return stage
      .getAbsoluteTransform()
      .copy()
      .invert()
      .point(position)
  }

  // 경기장 내부 좌표 가져오기
  const getDrawingPosition = () => {
    const position = getPitchPosition()

    if (!position) return null

    return {
      x: Math.max(
        P,
        Math.min(W - P, position.x)
      ),

      y: Math.max(
        P,
        Math.min(H - P, position.y)
      ),
    }
  }

  // 화살표 그리기 시작
  const handleDrawStart = () => {
    if (
      activeTool !== 'move' &&
      activeTool !== 'pass'
    ) {
      return
    }

    const position = getDrawingPosition()

    if (!position) return

    const newArrow: TacticalArrow = {
      id: crypto.randomUUID(),
      type: activeTool,

      startX: position.x,
      startY: position.y,

      endX: position.x,
      endY: position.y,
    }

    drawingRef.current = newArrow
    setDraftArrow(newArrow)
  }

  // 화살표 그리는 중
  const handleDrawMove = () => {
    const current = drawingRef.current

    if (!current) return

    const position = getDrawingPosition()

    if (!position) return

    const updatedArrow = {
      ...current,
      endX: position.x,
      endY: position.y,
    }

    drawingRef.current = updatedArrow
    setDraftArrow(updatedArrow)
  }

  // 화살표 그리기 종료
  const handleDrawEnd = () => {
    const current = drawingRef.current

    if (!current) return

    const position = getDrawingPosition()

    const finalArrow = position
      ? {
          ...current,
          endX: position.x,
          endY: position.y,
        }
      : current

    const distance = Math.hypot(
      finalArrow.endX - finalArrow.startX,
      finalArrow.endY - finalArrow.startY
    )

    if (distance >= 15) {
      addArrow(finalArrow)
    }

    drawingRef.current = null
    setDraftArrow(null)
  }

  // 그리기 취소
  const cancelDrawing = () => {
    drawingRef.current = null
    setDraftArrow(null)
  }

  // 경기장 클릭
  const handlePitchClick = () => {
    if (isDrawingTool) return

    const position = getPitchPosition()

    if (!position) return

    // 선수 배치
    if (activeTool === 'player') {
      addPlayer({
        x: Math.max(
          35,
          Math.min(W - 35, position.x)
        ),

        y: Math.max(
          35,
          Math.min(H - 50, position.y)
        ),
      })

      return
    }

    // 축구공 배치
    if (activeTool === 'ball') {
      const boundary = P + BALL_RADIUS

      placeBall({
        x: Math.max(
          boundary,
          Math.min(W - boundary, position.x)
        ),

        y: Math.max(
          boundary,
          Math.min(H - boundary, position.y)
        ),
      })

      return
    }

    // 빈 경기장 클릭 시 선택 해제
    selectPlayer(null)
  }

  return (
    <div
      ref={containerRef}
      className="responsive-pitch"
    >
      <Stage
        ref={stageRef}

        width={W * scale}
        height={H * scale}

        scaleX={scale}
        scaleY={scale}

        onClick={handlePitchClick}
        onTap={handlePitchClick}

        onMouseDown={(event) => {
          if (event.evt.button === 0) {
            handleDrawStart()
          }
        }}

        onMouseMove={handleDrawMove}
        onMouseUp={handleDrawEnd}
        onMouseLeave={cancelDrawing}

        onTouchStart={handleDrawStart}
        onTouchMove={handleDrawMove}
        onTouchEnd={handleDrawEnd}
        onTouchCancel={cancelDrawing}

        style={{
          touchAction: 'none',

          cursor:
            activeTool === 'player' ||
            activeTool === 'ball' ||
            isDrawingTool
              ? 'crosshair'
              : activeTool === 'erase'
                ? 'cell'
                : 'default',
        }}
      >
        <Layer>
          <Group listening={false}>

            {/* 경기장 배경 */}
            <Rect
              width={W}
              height={H}
              fill="#28734D"
              cornerRadius={8}
            />

            {/* 잔디 패턴 */}
            {Array.from({ length: 10 }).map(
              (_, index) => (
                <Rect
                  key={index}
                  x={P}
                  y={P + index * stripeHeight}
                  width={W - P * 2}
                  height={stripeHeight}
                  fill={
                    index % 2 === 0
                      ? '#307F55'
                      : '#28734D'
                  }
                />
              )
            )}

            {/* 경기장 외곽선 */}
            <Rect
              x={P}
              y={P}
              width={W - P * 2}
              height={H - P * 2}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            {/* 중앙선 */}
            <Line
              points={[P, H / 2, W - P, H / 2]}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            {/* 센터 서클 */}
            <Circle
              x={W / 2}
              y={H / 2}
              radius={W * 0.125}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            <Circle
              x={W / 2}
              y={H / 2}
              radius={3}
              fill={LINE_COLOR}
            />

            {/* 상단 페널티 박스 */}
            <Rect
              x={W * 0.225}
              y={P}
              width={W * 0.55}
              height={H * 0.15}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            {/* 상단 골 에어리어 */}
            <Rect
              x={W * 0.3625}
              y={P}
              width={W * 0.275}
              height={H * 0.058}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            {/* 하단 페널티 박스 */}
            <Rect
              x={W * 0.225}
              y={H - P - H * 0.15}
              width={W * 0.55}
              height={H * 0.15}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            {/* 하단 골 에어리어 */}
            <Rect
              x={W * 0.3625}
              y={H - P - H * 0.058}
              width={W * 0.275}
              height={H * 0.058}
              stroke={LINE_COLOR}
              strokeWidth={2}
            />

            {/* 페널티 스폿 */}
            <Circle
              x={W / 2}
              y={H * 0.125}
              radius={3}
              fill={LINE_COLOR}
            />

            <Circle
              x={W / 2}
              y={H * 0.875}
              radius={3}
              fill={LINE_COLOR}
            />

          </Group>

          {/* 저장된 화살표 */}
          {arrows.map((arrow) => (
            <ArrowMarker
              key={arrow.id}
              arrow={arrow}
            />
          ))}

          {/* 그리는 중인 화살표 */}
          {draftArrow && (
            <ArrowMarker
              arrow={draftArrow}
              preview
            />
          )}

          {/* 선수 객체 */}
          {visiblePlayers.map((player) => (
            <PlayerMarker
              key={player.id}
              player={player}
            />
          ))}

          {/* 축구공 */}
          {ball && <BallMarker ball={ball} />}

        </Layer>
      </Stage>
    </div>
  )
}

export default FootballPitch