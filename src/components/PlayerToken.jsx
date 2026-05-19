import { useRef, useCallback } from 'react'

function initials(name) {
  if (!name?.trim()) return '?'
  return name.trim().split(/\s+/).map(w => w[0].toUpperCase()).slice(0, 2).join('')
}

export default function PlayerToken({
  player,       // { name, photo }
  position,     // { x, y, pos } – percentages
  color,        // team color
  pitchRef,     // ref to pitch container for drag math
  onMove,       // (newX, newY) => void
  size = 52,    // token diameter in px
}) {
  const dragging = useRef(false)
  const startMouse = useRef({ x: 0, y: 0 })
  const startPos = useRef({ x: 0, y: 0 })

  const onMouseDown = useCallback((e) => {
    e.preventDefault()
    dragging.current = true
    startMouse.current = { x: e.clientX, y: e.clientY }
    startPos.current = { x: position.x, y: position.y }

    const onMove_ = (mv) => {
      if (!dragging.current || !pitchRef.current) return
      const rect = pitchRef.current.getBoundingClientRect()
      const dx = ((mv.clientX - startMouse.current.x) / rect.width) * 100
      const dy = ((mv.clientY - startMouse.current.y) / rect.height) * 100
      const nx = Math.max(3, Math.min(97, startPos.current.x + dx))
      const ny = Math.max(3, Math.min(97, startPos.current.y + dy))
      onMove(nx, ny)
    }

    const onUp = () => {
      dragging.current = false
      window.removeEventListener('mousemove', onMove_)
      window.removeEventListener('mouseup', onUp)
    }

    window.addEventListener('mousemove', onMove_)
    window.addEventListener('mouseup', onUp)
  }, [position, pitchRef, onMove])

  const half = size / 2
  const borderColor = '#fff'
  const hasPhoto = !!player?.photo
  const label = player?.name?.trim() ? player.name.trim().split(/\s+/)[0] : position.pos

  return (
    <div
      onMouseDown={onMouseDown}
      style={{
        position: 'absolute',
        left: `calc(${position.x}% - ${half}px)`,
        top:  `calc(${position.y}% - ${half}px)`,
        width: size,
        height: size,
        cursor: 'grab',
        userSelect: 'none',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Circle */}
      <div style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `2.5px solid ${borderColor}`,
        boxShadow: `0 2px 8px rgba(0,0,0,0.5), 0 0 0 1.5px ${color}`,
        overflow: 'hidden',
        background: hasPhoto ? 'transparent' : color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        {hasPhoto
          ? <img src={player.photo} alt={player.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <span style={{ color: '#fff', fontSize: size * 0.28, fontWeight: 800, fontFamily: 'Inter, sans-serif', letterSpacing: '-0.02em' }}>
              {initials(player?.name)}
            </span>
        }
      </div>

      {/* Name tag */}
      <div style={{
        marginTop: 3,
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(4px)',
        color: '#fff',
        fontSize: 10,
        fontWeight: 700,
        fontFamily: 'Inter, sans-serif',
        padding: '1px 5px',
        borderRadius: 4,
        whiteSpace: 'nowrap',
        maxWidth: 70,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        border: `1px solid ${color}55`,
        lineHeight: 1.4,
      }}>
        {label}
      </div>
    </div>
  )
}
