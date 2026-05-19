// Positions as [x%, y%] on the full pitch (0–100).
// Team 1 occupies y: 3–49 (top half), Team 2 is auto-mirrored to y: 51–97.
// x: 0=left edge, 100=right edge.  y: 0=top, 100=bottom.

function spread(xs, y, pos) {
  return xs.map(x => ({ x, y, pos }))
}

const F5 = {
  '1-1-2-1': [
    { x: 50, y: 7,  pos: 'POR' },
    { x: 50, y: 23, pos: 'DEF' },
    ...spread([28, 72], 37, 'MED'),
    { x: 50, y: 47, pos: 'DEL' },
  ],
  '1-2-1-1': [
    { x: 50, y: 7,  pos: 'POR' },
    ...spread([30, 70], 23, 'DEF'),
    { x: 50, y: 37, pos: 'MED' },
    { x: 50, y: 47, pos: 'DEL' },
  ],
}

const F7 = {
  '1-2-3-1': [
    { x: 50, y: 6,  pos: 'POR' },
    ...spread([28, 72], 21, 'DEF'),
    ...spread([16, 50, 84], 35, 'MED'),
    { x: 50, y: 46, pos: 'DEL' },
  ],
  '1-2-2-2': [
    { x: 50, y: 6,  pos: 'POR' },
    ...spread([28, 72], 21, 'DEF'),
    ...spread([30, 70], 35, 'MED'),
    ...spread([28, 72], 46, 'DEL'),
  ],
  '1-3-2-1': [
    { x: 50, y: 6,  pos: 'POR' },
    ...spread([20, 50, 80], 21, 'DEF'),
    ...spread([30, 70], 35, 'MED'),
    { x: 50, y: 46, pos: 'DEL' },
  ],
  '1-3-1-2': [
    { x: 50, y: 6,  pos: 'POR' },
    ...spread([20, 50, 80], 21, 'DEF'),
    { x: 50, y: 33, pos: 'MED' },
    ...spread([28, 72], 45, 'DEL'),
  ],
}

const F11 = {
  '1-4-4-2': [
    { x: 50, y: 5,  pos: 'POR' },
    ...spread([10, 35, 65, 90], 18, 'DEF'),
    ...spread([10, 35, 65, 90], 32, 'MED'),
    ...spread([35, 65], 44, 'DEL'),
  ],
  '1-4-3-3': [
    { x: 50, y: 5,  pos: 'POR' },
    ...spread([10, 35, 65, 90], 18, 'DEF'),
    ...spread([22, 50, 78], 32, 'MED'),
    ...spread([15, 50, 85], 44, 'DEL'),
  ],
  '1-4-2-3-1': [
    { x: 50, y: 5,  pos: 'POR' },
    ...spread([10, 35, 65, 90], 17, 'DEF'),
    ...spread([32, 68], 28, 'MED'),
    ...spread([15, 50, 85], 38, 'MED'),
    { x: 50, y: 46, pos: 'DEL' },
  ],
  '1-3-5-2': [
    { x: 50, y: 5,  pos: 'POR' },
    ...spread([22, 50, 78], 17, 'DEF'),
    ...spread([8, 27, 50, 73, 92], 31, 'MED'),
    ...spread([35, 65], 44, 'DEL'),
  ],
  '1-5-3-2': [
    { x: 50, y: 5,  pos: 'POR' },
    ...spread([8, 27, 50, 73, 92], 17, 'DEF'),
    ...spread([22, 50, 78], 32, 'MED'),
    ...spread([35, 65], 44, 'DEL'),
  ],
}

export const FORMATIONS = { '5v5': F5, '7v7': F7, '11v11': F11 }

export const DEFAULT_FORMATION = { '5v5': '1-1-2-1', '7v7': '1-2-3-1', '11v11': '1-4-4-2' }

export const MODE_COUNT = { '5v5': 5, '7v7': 7, '11v11': 11 }

// Mirror team-1 positions to team-2's half (y: 100-y, x: same)
export function mirrorPositions(positions) {
  return positions.map(p => ({ ...p, y: 100 - p.y }))
}

export function emptyPlayers(count) {
  return Array.from({ length: count }, () => ({ name: '', photo: null }))
}
