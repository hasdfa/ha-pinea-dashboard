import { memo, useEffect, useState } from 'react'
import { useEntity, hassStore } from '@/ha/store'
import { PersonChip } from '@/widgets/Actions'
import { WeatherIcon } from '@/widgets/Weather'
import { humanize } from '@/widgets/shared'

const Clock = memo(function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(timer)
  }, [])
  const timeZone = hassStore.getHass().config.time_zone
  return <div className="clock"><time dateTime={now.toISOString()}>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone })}</time><span>{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', timeZone })}</span></div>
})

const Weather = memo(function Weather() {
  const entity = useEntity('weather.home')
  if (!entity) return null
  const a = entity.attributes
  return <div className="weather-summary"><WeatherIcon condition={entity.state} /><div><strong>{String(a.temperature ?? '—')}<small>{String(a.temperature_unit ?? '°C')}</small> · {humanize(entity.state)}</strong><span>Humidity {String(a.humidity ?? '—')}% · Wind {String(a.wind_speed ?? '—')} {String(a.wind_speed_unit ?? 'km/h')}</span></div></div>
})

export const Header = memo(function Header({ people, settings }: { people: string[]; settings: React.ReactNode }) {
  return <header className="app-header"><div className="header-top"><Clock />{settings}</div><div className="header-summary"><Weather /><div className="presence-list">{people.map(id => <PersonChip key={id} id={id} />)}</div></div></header>
})
