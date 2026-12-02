import { memo, useEffect, useState } from 'react'
import { Cloud, CloudDrizzle, CloudLightning, CloudRain, CloudSnow, CloudSun, Droplet, Moon, Sun, Wind } from 'lucide-react'
import { useEntity } from '@/ha/store'
import { subscribeMessage } from '@/ha/client'
import type { Widget } from '@/layout/types'
import { countRender, MissingEntity, entityName, format, humanize, Tile, unavailable } from './shared'

export function WeatherIcon({ condition }: { condition: string }) {
  const icons = { sunny: Sun, 'clear-night': Moon, partlycloudy: CloudSun, cloudy: Cloud, rainy: CloudRain, pouring: CloudRain, lightning: CloudLightning, 'lightning-rainy': CloudLightning, snowy: CloudSnow, 'snowy-rainy': CloudSnow, windy: Wind, 'windy-variant': Wind, fog: CloudDrizzle, hail: CloudSnow }
  const Component = icons[condition as keyof typeof icons] ?? CloudSun
  return <Component aria-hidden className="weather-icon" strokeWidth={1.5} />
}
interface Forecast { datetime: string; condition: string; temperature: number; templow?: number }

export const WeatherWidget = memo(function WeatherWidget({ widget }: { widget: Widget }) {
  const id = widget.entity ?? ''
  const entity = useEntity(id)
  const [forecast, setForecast] = useState<{ id: string; days: Forecast[]; error?: string }>()
  const large = widget.size === 'l'
  countRender(widget.id)
  useEffect(() => {
    if (!large || !id) return
    let active = true
    let stop: (() => void) | undefined
    void subscribeMessage<{ forecast: Forecast[] }>(message => { if (active) setForecast({ id, days: message.forecast.slice(0, 5) }) }, { type: 'weather/subscribe_forecast', entity_id: id, forecast_type: 'daily' }).then(unsubscribe => {
      if (active) stop = unsubscribe
      else unsubscribe()
    }).catch(() => { if (active) setForecast({ id, days: [], error: 'Forecast is unavailable' }) })
    return () => { active = false; stop?.() }
  }, [large, id])
  const a = entity?.attributes ?? {}
  const missing = unavailable(entity)
  if (!entity) return <MissingEntity widget={widget} />
  return <Tile widget={widget} className={`weather-tile ${missing ? 'is-unavailable' : ''}`}><div className="tile-top"><WeatherIcon condition={entity?.state ?? ''} /><span className="state-pill">{missing ? 'Unavailable' : humanize(entity!.state)}</span></div><h3 className="tile-name truncate">{entityName(entity, widget)}</h3><p className="tile-value font-light tabular-nums">{missing ? '—' : format(a.temperature)}<small>{String(a.temperature_unit ?? '°C')}</small></p>{widget.size !== 's' && <div className="weather-details"><span><Droplet className="size-4" />{missing ? '—' : format(a.humidity)}%</span><span><Wind className="size-4" />{missing ? '—' : format(a.wind_speed)} {String(a.wind_speed_unit ?? 'km/h')}</span></div>}{large && <div className="forecast">{forecast?.id === id && forecast.days.length ? forecast.days.map(day => <div key={day.datetime}><span>{new Date(day.datetime).toLocaleDateString([], { weekday: 'short' })}</span><WeatherIcon condition={day.condition} /><span className="tabular-nums">{format(day.temperature)}° <small>{day.templow !== undefined && `${format(day.templow)}°`}</small></span></div>) : <p className="text-xs text-muted-foreground">{forecast?.id === id ? forecast.error ?? 'Loading forecast…' : 'Loading forecast…'}</p>}</div>}</Tile>
})
