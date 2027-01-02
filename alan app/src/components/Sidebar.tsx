import { useEffect, useRef } from 'react'
import Icon, { type IconName } from './Icon'

type AppView = 'telemetry' | 'standings' | 'calendar' | 'results' | 'drivers' | 'teams' | 'circuits' | 'pace' | 'pace2' | 'championship' | 'insights' | 'blogs' | 'games' | 'historicalraces' | 'socials' | 'changelog' | 'contracts' | 'seasonreview'

interface Props {
  active: AppView
  onNav: (v: AppView) => void
}

const NAV: Array<{ heading: string; items: Array<{ id: AppView; icon: IconName; label: string; title: string }> }> = [
  { heading: 'Race', items: [
    { id: 'telemetry', icon: 'track', label: 'Telemetry', title: 'Telemetry replay' },
    { id: 'results', icon: 'results', label: 'Results', title: 'Race results' },
    { id: 'standings', icon: 'standings', label: 'Standings', title: 'Championship standings' },
    { id: 'calendar', icon: 'calendar', label: 'Calendar', title: 'Race calendar' },
  ] },
  { heading: 'Explore', items: [
    { id: 'drivers', icon: 'drivers', label: 'Drivers', title: 'Drivers' },
    { id: 'teams', icon: 'teams', label: 'Teams', title: 'Teams' },
    { id: 'circuits', icon: 'circuits', label: 'Circuits', title: 'Circuits' },
    { id: 'blogs', icon: 'book', label: 'Blogs', title: 'Blogs' },
    { id: 'insights', icon: 'insights', label: 'Insights', title: 'Race insights' },
    { id: 'games', icon: 'games', label: 'Games', title: 'F1 games' },
    { id: 'contracts', icon: 'contract', label: 'Driver Market', title: '2026 driver contracts & silly season' },
  ] },
  { heading: 'Analysis', items: [
    { id: 'pace', icon: 'pace', label: 'Pace analysis', title: 'Pace analysis' },
    { id: 'pace2', icon: 'predict', label: 'Predictions', title: 'Predictions' },
    { id: 'championship', icon: 'standings', label: 'Championship', title: 'Drivers’ championship forecast' },
    { id: 'historicalraces', icon: 'classics', label: 'Classic races', title: 'Historic race replays' },
  ] },
  { heading: 'More', items: [
    { id: 'seasonreview', icon: 'standings', label: '2026 Season', title: '2026 season review' },
    { id: 'socials', icon: 'socials', label: 'Community', title: 'Community' },
    { id: 'changelog', icon: 'updates', label: 'Updates', title: 'Product updates' },
  ] },
]

export default function Sidebar({ active, onNav }: Props) {
  const currentTab = useRef<HTMLButtonElement>(null)

  // Deep links can land on an off-screen tab in the horizontal mobile bar.
  useEffect(() => {
    const bar = window.matchMedia('(max-width: 768px)')
    const revealTab = () => {
      if (bar.matches) currentTab.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
    }
    revealTab()
    bar.addEventListener('change', revealTab)
    return () => bar.removeEventListener('change', revealTab)
  }, [active])

  return (
    <nav className="sidebar" aria-label="Main navigation">
      {NAV.map(({ heading, items }) => (
        <div className="sidebar-group" key={heading} data-group={heading}>
          <span className="sidebar-heading">{heading}</span>
          {items.map(({ id, icon, label, title }) => (
            <button
              key={id}
              ref={active === id ? currentTab : null}
              className={`sidebar-btn ${active === id ? 'active' : ''}`}
              title={title}
              onClick={() => onNav(id)}
              aria-current={active === id ? 'page' : undefined}
            >
              <span className="sidebar-icon"><Icon name={icon} size={18} /></span>
              <span className="sidebar-label">{label}</span>
            </button>
          ))}
        </div>
      ))}
    </nav>
  )
}

export type { AppView }
