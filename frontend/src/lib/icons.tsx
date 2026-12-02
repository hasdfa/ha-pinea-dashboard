import { Map, BedDouble, Zap, CalendarDays, CircleHelp, House, Lamp, Laptop, Leaf, Lightbulb, Play, Power, Settings2, Sofa, Sprout, Sun, Thermometer, TreePine, UserRound, Wind, type LucideIcon } from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  'mdi:home': House, 'mdi:sofa': Sofa, 'mdi:bed': BedDouble, 'mdi:mushroom': Sprout,
  'mdi:laptop': Laptop, 'mdi:balcony': Leaf, 'mdi:pine-tree': TreePine,
  'mdi:lightbulb': Lightbulb, 'mdi:power': Power, 'mdi:thermometer': Thermometer,
  'mdi:weather-sunny': Sun, 'mdi:account': UserRound, 'mdi:flash': Zap,
  map: Map, 'mdi:map': Map, climate: Wind, light: Lightbulb, switch: Power, toggle: Power, automation: Settings2,
  holiday: CalendarDays, sensor: Thermometer, power: Zap, 'energy-summary': Zap,
  weather: Sun, presence: UserRound, script: Play, scene: Lamp,
}

export function Icon({ name, className }: { name?: string; className?: string }) {
  const Component = icons[name ?? ''] ?? CircleHelp
  return <Component aria-hidden="true" className={className ?? 'size-5'} strokeWidth={1.6} />
}
