import { useState, useRef, useCallback, useEffect } from 'react'
import { toPng } from 'html-to-image'
import { motion, AnimatePresence } from 'framer-motion'
import PitchView from './components/PitchView'
import TeamPanel from './components/TeamPanel'
import { FORMATIONS, DEFAULT_FORMATION, MODE_COUNT, emptyPlayers } from './utils/formations'

const MODES = ['5v5', '7v7', '11v11']

export default function App() {
  const downloadRef = useRef(null)
  const [downloading, setDownloading] = useState(false)

  const [mode, setMode] = useState('7v7')

  const [details, setDetails] = useState({ venue: '', date: '', time: '' })

  const [team1, setTeam1] = useState({ name: 'Equipo Rojo', color: '#ef4444' })
  const [team2, setTeam2] = useState({ name: 'Equipo Azul', color: '#3b82f6' })

  const [formation1, setFormation1] = useState(DEFAULT_FORMATION['7v7'])
  const [formation2, setFormation2] = useState(DEFAULT_FORMATION['7v7'])

  const [players1, setPlayers1] = useState(() => emptyPlayers(MODE_COUNT['7v7']))
  const [players2, setPlayers2] = useState(() => emptyPlayers(MODE_COUNT['7v7']))

  // Custom drag positions — overrides formation defaults
  const [customPos1, setCustomPos1] = useState({})
  const [customPos2, setCustomPos2] = useState({})

  // When mode changes: reset players and positions, update default formation
  useEffect(() => {
    const count = MODE_COUNT[mode]
    setPlayers1(emptyPlayers(count))
    setPlayers2(emptyPlayers(count))
    setCustomPos1({})
    setCustomPos2({})
    setFormation1(DEFAULT_FORMATION[mode])
    setFormation2(DEFAULT_FORMATION[mode])
  }, [mode])

  // When formation changes: reset custom positions for that team
  const handleFormation1 = (f) => { setFormation1(f); setCustomPos1({}) }
  const handleFormation2 = (f) => { setFormation2(f); setCustomPos2({}) }

  const handlePlayer1 = useCallback((i, p) => {
    setPlayers1(prev => { const n = [...prev]; n[i] = p; return n })
  }, [])

  const handlePlayer2 = useCallback((i, p) => {
    setPlayers2(prev => { const n = [...prev]; n[i] = p; return n })
  }, [])

  const handleMovePlayer = useCallback((teamKey, i, x, y) => {
    if (teamKey === 'team1') {
      setCustomPos1(prev => ({ ...prev, [i]: { x, y } }))
    } else {
      setCustomPos2(prev => ({ ...prev, [i]: { x, y } }))
    }
  }, [])

  const handleDownload = async () => {
    if (!downloadRef.current || downloading) return
    setDownloading(true)
    try {
      const dataUrl = await toPng(downloadRef.current, {
        quality: 1,
        pixelRatio: 2,
        skipFonts: false,
      })
      const a = document.createElement('a')
      a.download = `partido-${team1.name}-vs-${team2.name}.png`
      a.href = dataUrl
      a.click()
    } catch (err) {
      console.error('Download error:', err)
    } finally {
      setDownloading(false)
    }
  }

  // Pass details into team1 object so PitchView can read them
  const team1WithDetails = { ...team1, details }

  return (
    <div className="app-layout">
      {/* ── LEFT PANEL ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-ball">⚽</span>
          <span className="logo-title">ARMÁ TU<br />PARTIDO</span>
        </div>

        {/* Match details */}
        <section className="sidebar-section">
          <h3 className="section-title">📋 Detalles del partido</h3>
          <label className="field-label">Cancha / Dirección</label>
          <input className="field-input" type="text" value={details.venue}
            onChange={e => setDetails(d => ({ ...d, venue: e.target.value }))}
            placeholder="ej: Complejo Sportivo, Av. Corrientes 1234" />
          <div className="row-2col">
            <div>
              <label className="field-label">Fecha</label>
              <input className="field-input" type="date" value={details.date}
                onChange={e => setDetails(d => ({ ...d, date: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Hora</label>
              <input className="field-input" type="time" value={details.time}
                onChange={e => setDetails(d => ({ ...d, time: e.target.value }))} />
            </div>
          </div>
        </section>

        {/* Mode selector */}
        <section className="sidebar-section">
          <h3 className="section-title">⚙️ Modalidad</h3>
          <div className="mode-buttons">
            {MODES.map(m => (
              <button
                key={m}
                className={`mode-btn ${mode === m ? 'mode-btn-active' : ''}`}
                onClick={() => setMode(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </section>

        {/* Team editors */}
        <TeamPanel
          teamKey="team1"
          team={team1}
          players={players1}
          formation={formation1}
          mode={mode}
          onTeamChange={setTeam1}
          onFormationChange={handleFormation1}
          onPlayerChange={handlePlayer1}
        />

        <TeamPanel
          teamKey="team2"
          team={team2}
          players={players2}
          formation={formation2}
          mode={mode}
          onTeamChange={setTeam2}
          onFormationChange={handleFormation2}
          onPlayerChange={handlePlayer2}
        />

        {/* Download button */}
        <button className="download-btn" onClick={handleDownload} disabled={downloading}>
          {downloading ? '⏳ Generando...' : '📸 Descargar imagen'}
        </button>

        <p className="drag-hint">💡 Arrastrá los jugadores en la cancha para personalizar posiciones</p>
      </aside>

      {/* ── MAIN PITCH AREA ── */}
      <main className="main-area">
        <div className="pitch-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode + formation1 + formation2}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <PitchView
                ref={downloadRef}
                mode={mode}
                formation1={formation1}
                formation2={formation2}
                team1={team1WithDetails}
                team2={team2}
                players1={players1}
                players2={players2}
                customPos1={customPos1}
                customPos2={customPos2}
                onMovePlayer={handleMovePlayer}
              />
            </motion.div>
          </AnimatePresence>

          <p className="pitch-note">
            Vista previa · Esta imagen se descarga al presionar 📸
          </p>
        </div>
      </main>
    </div>
  )
}
