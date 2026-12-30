import { DRIVER_INFO } from '../lib/driverData'
import { TEAM_COLORS } from '../lib/paceData'
import { driverColor } from '../lib/teamColors'

interface RaceResult {
  round: number
  flag: string
  name: string
  poleDriver: string
  fastestLap: string
  winner: string
  note?: string
}

const RESULTS: RaceResult[] = [
  { round: 1,  flag: '🇦🇺', name: 'Australia',       poleDriver: 'RUS', fastestLap: 'VER', winner: 'RUS' },
  { round: 2,  flag: '🇨🇳', name: 'China',            poleDriver: 'ANT', fastestLap: 'ANT', winner: 'ANT' },
  { round: 3,  flag: '🇯🇵', name: 'Japan',            poleDriver: 'ANT', fastestLap: 'ANT', winner: 'ANT' },
  { round: 4,  flag: '🇺🇸', name: 'Miami',            poleDriver: 'ANT', fastestLap: 'NOR', winner: 'ANT' },
  { round: 5,  flag: '🇨🇦', name: 'Canada',           poleDriver: 'RUS', fastestLap: 'ANT', winner: 'ANT' },
  { round: 6,  flag: '🇲🇨', name: 'Monaco',           poleDriver: 'ANT', fastestLap: 'ANT', winner: 'ANT' },
  { round: 7,  flag: '🇪🇸', name: 'Barcelona',        poleDriver: 'RUS', fastestLap: 'HAM', winner: 'HAM' },
  { round: 8,  flag: '🇦🇹', name: 'Austria',          poleDriver: 'RUS', fastestLap: 'ANT', winner: 'RUS' },
  { round: 9,  flag: '🇬🇧', name: 'Britain',          poleDriver: 'ANT', fastestLap: 'ANT', winner: 'LEC', note: 'ANT pole, LEC wins' },
  { round: 10, flag: '🇧🇪', name: 'Belgium',          poleDriver: 'ANT', fastestLap: 'NOR', winner: 'ANT' },
  { round: 11, flag: '🇭🇺', name: 'Hungary',          poleDriver: 'NOR', fastestLap: 'LEC', winner: 'NOR' },
  { round: 12, flag: '🇳🇱', name: 'Netherlands',      poleDriver: 'NOR', fastestLap: 'LEC', winner: 'NOR' },
  { round: 13, flag: '🇮🇹', name: 'Italy',            poleDriver: 'GAS', fastestLap: 'ANT', winner: 'ANT', note: 'GAS surprise pole' },
  { round: 14, flag: '🇪🇸', name: 'Madrid',           poleDriver: 'NOR', fastestLap: 'RUS', winner: 'ANT' },
  { round: 15, flag: '🇦🇿', name: 'Azerbaijan',       poleDriver: 'RUS', fastestLap: 'RUS', winner: 'RUS' },
  { round: 16, flag: '🇲🇾', name: 'Bahrain (Sepang)', poleDriver: 'VER', fastestLap: 'VER', winner: 'VER' },
  { round: 17, flag: '🇸🇬', name: 'Singapore',        poleDriver: 'VER', fastestLap: 'LEC', winner: 'VER' },
  { round: 18, flag: '🇺🇸', name: 'United States',    poleDriver: 'ANT', fastestLap: 'LEC', winner: 'ANT' },
  { round: 19, flag: '🇲🇽', name: 'Mexico City',      poleDriver: 'HAM', fastestLap: 'HAM', winner: 'VER', note: '🏆 ANT clinches WDC' },
  { round: 20, flag: '🇧🇷', name: 'São Paulo',        poleDriver: 'NOR', fastestLap: 'ANT', winner: 'NOR', note: 'CAM debuts' },
  { round: 21, flag: '🇺🇸', name: 'Las Vegas',        poleDriver: 'VER', fastestLap: 'LAW', winner: 'VER', note: 'ANT fastest quali, grid pen.' },
  { round: 22, flag: '🇶🇦', name: 'Qatar',            poleDriver: 'RUS', fastestLap: 'ANT', winner: 'ANT' },
  { round: 23, flag: '🇦🇪', name: 'Abu Dhabi',        poleDriver: 'HAD', fastestLap: 'VER', winner: 'VER', note: 'Season finale' },
]

const CHAMPIONSHIP: Array<{ driver: string; wins: number; poles: number; fastestLaps: number; note?: string }> = [
  { driver: 'ANT', wins: 10, poles: 7, fastestLaps: 8, note: '2026 World Champion 🏆' },
  { driver: 'VER', wins: 5,  poles: 3, fastestLaps: 3 },
  { driver: 'RUS', wins: 3,  poles: 6, fastestLaps: 2 },
  { driver: 'NOR', wins: 3,  poles: 4, fastestLaps: 2 },
  { driver: 'HAM', wins: 1,  poles: 1, fastestLaps: 2 },
  { driver: 'LEC', wins: 1,  poles: 0, fastestLaps: 4 },
  { driver: 'LAW', wins: 0,  poles: 0, fastestLaps: 1 },
]

const STORYLINES = [
  {
    title: 'Youngest World Champion',
    body: 'Kimi Antonelli, 20, became the youngest Formula 1 World Champion in history — clinching the title at Mexico City with three races still to go. His maiden full season delivered 10 wins and 7 poles.',
    tag: 'Mercedes',
  },
  {
    title: 'The Gasly Pole at Monza',
    body: 'Pierre Gasly shocked the paddock with a stunning pole position at Monza — Alpine\'s first front-row start in years. The Tifosi were silenced until Antonelli swept through to take the win.',
    tag: 'Alpine',
  },
  {
    title: 'Haas Mid-Season Chaos',
    body: 'Esteban Ocon missed the final five races after a training injury. Ryō Hirakawa filled in at Mexico, then Ferrari Academy prospect Rafael Camara made his debut at São Paulo — and impressed immediately.',
    tag: 'Haas',
  },
  {
    title: 'Bahrain Goes to Sepang',
    body: 'The Bahrain GP was relocated to Malaysia\'s Sepang circuit after the original race was cancelled. Verstappen dominated on a circuit that suited Red Bull, taking his first win of the second half of the season.',
    tag: 'Calendar',
  },
  {
    title: 'Verstappen\'s Farewell Charge',
    body: 'Max Verstappen won 5 races including the final three in a row — Las Vegas, Qatar (fastest lap), and Abu Dhabi. With the title settled, he signed off in dominant form.',
    tag: 'Red Bull',
  },
]

function driverName(code: string) {
  const d = DRIVER_INFO[code]
  return d ? `${d.firstName} ${d.lastName}` : code
}

function teamColor(driver: string) {
  const d = DRIVER_INFO[driver]
  if (!d) return '#445566'
  return TEAM_COLORS[d.team] ?? driverColor(driver)
}

export default function SeasonReview2026Page() {
  const ant = DRIVER_INFO['ANT']!

  return (
    <div className="static-page sr-page">

      {/* Hero */}
      <div className="sr-hero">
        <div className="sr-hero-eyebrow">2026 Formula 1 Season Review</div>
        <h1 className="sr-hero-title">
          <span className="sr-hero-name" style={{ color: teamColor('ANT') }}>Kimi Antonelli</span>
          <br />World Champion
        </h1>
        <div className="sr-hero-sub">
          {ant.flag} Mercedes · 23 races · 10 wins · 7 poles · Clinched Mexico City GP
        </div>
        <div className="sr-hero-trophy">🏆</div>
      </div>

      {/* Top championship summary */}
      <section className="sr-section">
        <h2 className="sr-section-title">Drivers' Championship</h2>
        <div className="sr-champ-grid">
          {CHAMPIONSHIP.map((row, i) => {
            const col = teamColor(row.driver)
            const info = DRIVER_INFO[row.driver]
            return (
              <div key={row.driver} className={`sr-champ-card ${i === 0 ? 'sr-champ-p1' : ''}`}>
                <div className="sr-champ-pos" style={{ color: col }}>P{i + 1}</div>
                <div className="sr-champ-flag">{info?.flag}</div>
                <div className="sr-champ-driver" style={{ color: col }}>{row.driver}</div>
                <div className="sr-champ-fullname">{driverName(row.driver)}</div>
                {row.note && <div className="sr-champ-note">{row.note}</div>}
                <div className="sr-champ-stats">
                  <span><strong>{row.wins}</strong> wins</span>
                  <span><strong>{row.poles}</strong> poles</span>
                  <span><strong>{row.fastestLaps}</strong> FL</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Round-by-round */}
      <section className="sr-section">
        <h2 className="sr-section-title">Round by Round</h2>
        <div className="sr-rounds">
          {RESULTS.map(r => {
            const winCol = teamColor(r.winner)
            const poleCol = teamColor(r.poleDriver)
            return (
              <div key={r.round} className="sr-round-row">
                <div className="sr-round-num">{r.round}</div>
                <div className="sr-round-flag">{r.flag}</div>
                <div className="sr-round-name">
                  {r.name}
                  {r.note && <span className="sr-round-note">{r.note}</span>}
                </div>
                <div className="sr-round-pole">
                  <span className="sr-round-label">POLE</span>
                  <span style={{ color: poleCol, fontWeight: 600 }}>{r.poleDriver}</span>
                </div>
                <div className="sr-round-winner">
                  <span className="sr-round-label">WIN</span>
                  <span style={{ color: winCol, fontWeight: 700 }}>{r.winner}</span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Storylines */}
      <section className="sr-section">
        <h2 className="sr-section-title">Season Storylines</h2>
        <div className="sr-stories">
          {STORYLINES.map(s => (
            <div key={s.title} className="sr-story-card">
              <div className="sr-story-tag">{s.tag}</div>
              <div className="sr-story-title">{s.title}</div>
              <div className="sr-story-body">{s.body}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2027 teaser */}
      <section className="sr-section sr-next-season">
        <div className="sr-next-eyebrow">Coming up</div>
        <div className="sr-next-title">2027 Season</div>
        <div className="sr-next-body">
          Antonelli defends. Verstappen on the charge. Russell hunting poles. 23 rounds begin March 2027.
        </div>
      </section>

    </div>
  )
}
