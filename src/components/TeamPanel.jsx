import { useRef } from 'react'
import { FORMATIONS } from '../utils/formations'

function initials(name) {
  if (!name?.trim()) return '?'
  return name.trim().split(/\s+/).map(w => w[0].toUpperCase()).slice(0, 2).join('')
}

function PlayerRow({ index, player, posLabel, color, onChange }) {
  const fileRef = useRef(null)

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => onChange(index, { ...player, photo: ev.target.result })
    reader.readAsDataURL(file)
  }

  return (
    <div className="player-row">
      <button
        className="photo-thumb"
        style={{ background: player.photo ? 'transparent' : color }}
        onClick={() => fileRef.current.click()}
        title="Subir foto"
      >
        {player.photo
          ? <img src={player.photo} alt="" />
          : <span>{initials(player.name) || posLabel}</span>
        }
      </button>
      <input type="file" ref={fileRef} accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
      <input
        className="player-name-input"
        type="text"
        value={player.name}
        onChange={e => onChange(index, { ...player, name: e.target.value })}
        placeholder={`Jugador (${posLabel})`}
        maxLength={22}
      />
      <span className="pos-badge" style={{ color, borderColor: color + '55' }}>{posLabel}</span>
    </div>
  )
}

export default function TeamPanel({
  teamKey,
  team,
  players,
  formation,
  mode,
  onTeamChange,
  onFormationChange,
  onPlayerChange,
}) {
  const positions = FORMATIONS[mode]?.[formation] ?? []
  const isTeam2 = teamKey === 'team2'

  const COLOR_PRESETS = [
    '#ef4444', '#f97316', '#eab308', '#22c55e',
    '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899',
    '#ffffff', '#64748b',
  ]

  return (
    <div className="team-panel">
      <div className="team-header" style={{ borderLeftColor: team.color }}>
        <div className="team-header-top">
          <input
            className="team-name-input"
            type="text"
            value={team.name}
            onChange={e => onTeamChange({ ...team, name: e.target.value })}
            placeholder={isTeam2 ? 'Equipo 2' : 'Equipo 1'}
          />
        </div>

        {/* Color picker */}
        <div className="color-row">
          <span className="color-label">Color:</span>
          <div className="color-swatches">
            {COLOR_PRESETS.map(c => (
              <button
                key={c}
                className={`swatch ${team.color === c ? 'swatch-active' : ''}`}
                style={{ background: c }}
                onClick={() => onTeamChange({ ...team, color: c })}
                title={c}
              />
            ))}
          </div>
        </div>

        {/* Formation selector */}
        <div className="formation-row">
          <span className="color-label">Formación:</span>
          <select
            className="formation-select"
            value={formation}
            onChange={e => onFormationChange(e.target.value)}
          >
            {Object.keys(FORMATIONS[mode] ?? {}).map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="players-list">
        {positions.map((pos, i) => (
          <PlayerRow
            key={i}
            index={i}
            player={players[i] ?? { name: '', photo: null }}
            posLabel={pos.pos}
            color={team.color}
            onChange={onPlayerChange}
          />
        ))}
      </div>
    </div>
  )
}
