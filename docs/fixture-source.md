# Real entities of the target home (HA 2026.11.2, tz Europe/Lisbon, °C)

Use these to build `frontend/dev/fixtures/*.json`. Fill missing attributes plausibly.

Areas (no floors): living_room "Living Room" mdi:sofa · kitchen "Kitchen" mdi:stove (empty)
· bedroom "Bedroom" mdi:bed · kids_room "Kid’s room" mdi:mushroom · office "Office"
mdi:laptop · balcony "Balcony" mdi:balcony

## Climate (LG SmartThinQ, one device per room; area in parentheses)
climate.living_room_living_room_ac (living_room) off — full attributes:
  hvac_modes [off, heat, dry, cool, fan_only, heat_cool], min_temp 16, max_temp 30,
  target_temp_step 0.5, fan_modes [low, LOW_MID, medium, MID_HIGH, high, diffuse],
  swing_modes [Off, Top, MiddleTop1, MiddleTop2, MiddleBottom2, MiddleBottom1, Bottom, Swing],
  swing_horizontal_modes [Off, Left, MiddleLeft, Center, MiddleRight, Right, LeftHalf, RightHalf, Swing],
  current_temperature 26.5, temperature 26, fan_mode high, swing_mode Swing,
  swing_horizontal_mode Swing, friendly_name "Living Room AC", supported_features 937
climate.bedroom_bedroom_ac (bedroom) off, "Bedroom AC"
climate.kids_room_kids_room_ac (kids_room) off, "Kid’s room AC"
climate.office_office_ac (office) heat, "Office AC"
Per AC device (prefix living_room / bedroom / kids_room / office):
  sensor.<p>_ac_energy_current (W; 5,5,5,508 for office), sensor.<p>_ac_filter_remaining_life (0),
  sensor.<p>_ac_sleep_time (0), sensor.<p>_ac_ssid "Sweet Home" (diagnostic),
  switch.<p>_ac_jet_mode (office off, others unavailable), switch.<p>_ac_display_light off (config)

## Tapo plugs (exposed both as light.* and switch.*)
light.living_room_christmas_tree on (onoff only), "Christmas Tree", living_room
switch.living_room_christmas_tree on
sensor.living_room_christmas_tree_current_consumption 18.6 W
sensor.living_room_christmas_tree_today_s_consumption 0.096 kWh
sensor.living_room_christmas_tree_this_month_s_consumption 0.338 kWh
sensor.living_room_christmas_tree_voltage 236.0 V, _current 0.14 A, _signal_level 2 (diagnostic)
switch.living_room_christmas_tree_led on, _auto_off_enabled off, _auto_update_enabled on (config)
number.living_room_christmas_tree_turn_off_in 120, _power_protection 0 (config)
binary_sensor.living_room_christmas_tree_cloud_connection on, _overloaded off (diagnostic)
Same set for balcony: light.balcony_balcony_led_strip off, "Balcony Led Strip", power 0.0 W,
today 0.0, month 0.127, voltage 235.8

## Other
weather.home sunny, 15.3 °C, humidity 67, wind 8.3 km/h bearing 48.6, pressure 1027.4 hPa, uv 1.6
person.admin home ("Admin"); device_tracker.iphone_x home; device_tracker.ipad home
sensor.iphone_x_battery_level 80 %
sun.sun above_horizon
input_boolean.holiday_mode off "Holiday mode"
input_datetime.holiday_start 2026-11-26 00:00:00, holiday_end 2026-11-29 00:00:00,
  holiday_return 2026-11-29 12:00:00 (has_date+has_time)
script.bedroom_cool_then_dry "Bedroom: back to dry after 30 min"
script.office_top_then_swing "Office: swing after 30 min"
script.bedroom_top_after_cooling "Bedroom: vane to Top when cooling ends"
automation.christmas_tree_on_10_00_off_23_00 on, automation.holiday_mode_on_off_by_dates on,
automation.holiday_mode_climate on, automation.bedroom_ac_back_to_fan_after_cooling_one_shot off,
automation.smartthinq_reload_if_acs_unavailable_after_start on
todo.shopping_list 0
Ignore: hemma_* helpers, sensor.<count> system sensors (sensor.lights, sensor.switches…),
backup/sun sensors, cloud switches, update.*.
