import type { ComponentType } from 'react'
import { type Widget, type WidgetType } from '@/layout/types'
import { EntityTile } from './EntityTile'
import { Climate } from './Climate'
import { EnergySummary, PowerWidget, Sensor } from './Readings'
import { WeatherWidget } from './Weather'
import { Action, Holiday, Presence } from './Actions'

export type WidgetProps = { widget: Widget }
export const widgetRegistry: Record<WidgetType, ComponentType<WidgetProps>> = {
  climate: Climate, light: EntityTile, switch: EntityTile, toggle: EntityTile,
  automation: EntityTile, power: PowerWidget, 'energy-summary': EnergySummary,
  weather: WeatherWidget, sensor: Sensor, script: Action, scene: Action,
  holiday: Holiday, presence: Presence,
}

export function getWidgetComponent(type: string): ComponentType<WidgetProps> {
  return widgetRegistry[type as WidgetType] ?? EntityTile
}
