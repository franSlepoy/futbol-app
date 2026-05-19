import { useRef, forwardRef } from 'react'
import PitchSVG from './PitchSVG'
import PlayerToken from './PlayerToken'
import { FORMATIONS, mirrorPositions } from '../utils/formations'

const PITCH_W = 440
const PITCH_H = 620

const PitchView = forwardRef(function PitchView({
  mode, formation1, formation2,
  team1, team2,
  players1, players2,
  customPos1, customPos2,
  onMovePlayer,
}, ref) {
  const pitchRef = useRef(null)

  const basePos1 = FORMATIONS[mode]?.[formation1] ?? []
  const basePos2 = mirrorPositions(FORMATIONS[mode]?.[formation2] ?? [])

  const pos1 = basePos1.map((p, i) => ({ ...p, ...(customPos1[i] ?? {}) }))
  const pos2 = basePos2.map((p, i) => ({ ...p, ...(customPos2[i] ?? {}) }))

  const tokenSize = mode === '11v11' ? 44 : mode === '7v7' ? 48 : 52

  return (
    <div ref={ref} style={{ background: '#0d1117', borderRadius: 12, overflow: 'hidden', display: 'inline-block' }}>
      {/* Match header */}
      <div style={{
        background: 'linear-gradient(135deg, #0d1117 0%, #1a1a2e 100%)',
        padding: '14px 20px 12px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 22 }}>⚽</span>
          <span style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 26,
            letterSpacing: 2,
            color: '#fff',
          }}>PARTIDO</span>
          <span style={{
            marginLeft: 'auto',
            background: 'rgba(255,255,255,0.08)',
            color: 'rgba(255,255,255,0.5)',
            fontSize: 11,
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: 20,
            fontFamily: 'Inter, sans-serif',
            textTransform: 'uppercase',
          }}>{mode}</span>
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {team1.details.venue && (
            <Detail icon="📍" value={team1.details.venue} />
          )}
          {team1.details.date && (
            <Detail icon="📅" value={team1.details.date} />
          )}
          {team1.details.time && (
            <Detail icon="🕐" value={team1.details.time + ' hs'} />
          )}
        </div>
      </div>

      {/* Team 1 name bar */}
      <TeamBar name={team1.name} color={team1.color} align="left" />

      {/* Pitch */}
      <div
        ref={pitchRef}
        style={{ position: 'relative', width: PITCH_W, height: PITCH_H }}
      >
        <PitchSVG width={PITCH_W} height={PITCH_H} />

        {pos1.map((p, i) => (
          <PlayerToken
            key={`t1-${i}`}
            player={players1[i] ?? {}}
            position={p}
            color={team1.color}
            pitchRef={pitchRef}
            onMove={(x, y) => onMovePlayer('team1', i, x, y)}
            size={tokenSize}
          />
        ))}

        {pos2.map((p, i) => (
          <PlayerToken
            key={`t2-${i}`}
            player={players2[i] ?? {}}
            position={p}
            color={team2.color}
            pitchRef={pitchRef}
            onMove={(x, y) => onMovePlayer('team2', i, x, y)}
            size={tokenSize}
          />
        ))}
      </div>

      {/* Team 2 name bar */}
      <TeamBar name={team2.name} color={team2.color} align="right" />
    </div>
  )
})

function Detail({ icon, value }) {
  return (
    <span style={{
      display: 'flex', alignItems: 'center', gap: 5,
      fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.75)',
      fontFamily: 'Inter, sans-serif',
    }}>
      <span>{icon}</span>
      <span>{value}</span>
    </span>
  )
}

function TeamBar({ name, color, align }) {
  return (
    <div style={{
      background: color + '22',
      borderTop: align === 'right' ? `2px solid ${color}55` : 'none',
      borderBottom: align === 'left' ? `2px solid ${color}55` : 'none',
      padding: '7px 16px',
      textAlign: align,
    }}>
      <span style={{
        color,
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 18,
        letterSpacing: 2,
        textShadow: `0 0 12px ${color}88`,
      }}>
        {name || (align === 'left' ? 'Equipo 1' : 'Equipo 2')}
      </span>
    </div>
  )
}

export default PitchView
