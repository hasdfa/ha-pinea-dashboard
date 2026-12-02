"""Shared dashboard layout storage and websocket commands."""

import asyncio
import json

try:
    import probatio as vol
except ImportError:
    # HA 2026.1 uses voluptuous; newer 2026 releases use probatio.
    import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import (
    DOMAIN,
    EVENT_LAYOUT_UPDATED,
    MAX_LAYOUT_BYTES,
    STORAGE_KEY,
    STORAGE_VERSION,
)


class LayoutData:
    """Serialize concurrent writes and publish only durable layouts."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.store = Store[dict[str, object]](hass, STORAGE_VERSION, STORAGE_KEY)
        self.layout: dict[str, object] | None = None
        self.active = False
        self.lock = asyncio.Lock()

    async def async_load(self) -> None:
        """Load the shared layout."""
        self.layout = await self.store.async_load()


@callback
def async_register_commands(hass: HomeAssistant) -> None:
    """Register commands once, including across entry reloads."""
    websocket_api.async_register_command(hass, websocket_get)
    websocket_api.async_register_command(hass, websocket_set)


@websocket_api.websocket_command({vol.Required("type"): "pinea_dashboard/layout/get"})
@callback
def websocket_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, object]
) -> None:
    """Return the layout to authenticated users."""
    data: LayoutData = hass.data[DOMAIN]
    if not data.active:
        connection.send_error(msg["id"], "not_loaded", "Pinea Dashboard is not loaded")
        return
    connection.send_result(msg["id"], {"layout": data.layout})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "pinea_dashboard/layout/set",
        vol.Required("layout"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def websocket_set(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, object]
) -> None:
    """Validate and persist an administrator's shared layout."""
    data: LayoutData = hass.data[DOMAIN]
    if not data.active:
        connection.send_error(msg["id"], "not_loaded", "Pinea Dashboard is not loaded")
        return
    layout = msg["layout"]
    try:
        encoded = json.dumps(layout, ensure_ascii=False, allow_nan=False).encode("utf-8")
    except (TypeError, ValueError, RecursionError):
        connection.send_error(msg["id"], "invalid_layout", "Layout must be a JSON object")
        return
    if len(encoded) > MAX_LAYOUT_BYTES:
        connection.send_error(msg["id"], "layout_too_large", "Layout exceeds 256 KiB")
        return
    async with data.lock:
        await data.store.async_save(layout)
        data.layout = layout
        hass.bus.async_fire(EVENT_LAYOUT_UPDATED)
    connection.send_result(msg["id"], {"layout": layout})
