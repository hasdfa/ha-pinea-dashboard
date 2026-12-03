"""Pinea Dashboard sidebar panel."""

import inspect
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from .const import DOMAIN, PANEL_PATH, STATIC_PATH
from .websocket import LayoutData, async_register_commands
from .floorplan import FloorplanView
from .background import BackgroundView


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Register the panel and storage once per HA process."""
    if DOMAIN not in hass.data:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_PATH, str(Path(__file__).parent / "frontend"), True)]
        )
        hass.data[DOMAIN] = LayoutData(hass)
        async_register_commands(hass)
        hass.http.register_view(FloorplanView())
        hass.http.register_view(BackgroundView())

    data: LayoutData = hass.data[DOMAIN]
    await data.async_load()
    integration = await async_get_integration(hass, DOMAIN)
    # We pad for notches ourselves; HA's own container padding shows as grey bands.
    extra = {"handle_safe_area": True} if "handle_safe_area" in inspect.signature(panel_custom.async_register_panel).parameters else {}
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="pinea-dashboard-panel",
        module_url=f"{STATIC_PATH}/pinea-dashboard.js?v={integration.version}",
        sidebar_title="Pinea",
        sidebar_icon="mdi:pine-tree",
        embed_iframe=False,
        require_admin=False,
        **extra,
    )
    data.active = True
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove the panel; static routes cannot be unregistered from aiohttp."""
    hass.data[DOMAIN].active = False
    frontend.async_remove_panel(hass, PANEL_PATH)
    return True
