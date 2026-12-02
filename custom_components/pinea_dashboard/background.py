"""Optional dashboard background using the authenticated image storage path."""

from pathlib import Path

from aiohttp import web
from homeassistant.components.http.const import KEY_HASS, KEY_HASS_USER
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .floorplan import FloorplanView, TYPES


def remove_image(directory: Path) -> None:
    for ext in TYPES.values():
        (directory / f"background.{ext}").unlink(missing_ok=True)


class BackgroundView(FloorplanView):
    """Share floor-plan validation, authentication and serialized executor I/O."""

    url = "/api/pinea_dashboard/background"
    name = "api:pinea_dashboard:background"
    image_name = "background"

    async def delete(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app[KEY_HASS]
        if not request[KEY_HASS_USER].is_admin:
            raise web.HTTPForbidden()
        if not hass.data[DOMAIN].active:
            raise web.HTTPServiceUnavailable()
        async with self.lock:
            await hass.async_add_executor_job(remove_image, Path(hass.config.path(DOMAIN)))
        return web.Response(status=204)
