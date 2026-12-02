"""Authenticated floor-plan storage, never exposed through the static route."""

import asyncio
import os
import time
from pathlib import Path
from xml.etree import ElementTree

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.const import KEY_HASS, KEY_HASS_USER
from homeassistant.core import HomeAssistant

from .const import DOMAIN

MAX_BYTES = 5 * 1024 * 1024
TYPES = {"image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/svg+xml": "svg"}


def valid_image(body: bytes, mime: str) -> bool:
    """Check the declared type against the file signature or SVG root."""
    if mime == "image/png":
        return body.startswith(b"\x89PNG\r\n\x1a\n")
    if mime == "image/jpeg":
        return body.startswith(b"\xff\xd8\xff")
    if mime == "image/webp":
        return body.startswith(b"RIFF") and body[8:12] == b"WEBP"
    if mime == "image/svg+xml":
        if b"<!DOCTYPE" in body.upper() or b"<!ENTITY" in body.upper():
            return False
        try:
            return ElementTree.fromstring(body).tag in {"svg", "{http://www.w3.org/2000/svg}svg"}
        except ElementTree.ParseError:
            return False
    return False


def write_image(directory: Path, body: bytes, ext: str, stem: str = "floorplan") -> int:
    directory.mkdir(parents=True, exist_ok=True)
    target = directory / f"{stem}.{ext}"
    temporary = directory / f"{stem}.upload"
    temporary.write_bytes(body)
    os.replace(temporary, target)
    for other in TYPES.values():
        if other != ext:
            (directory / f"{stem}.{other}").unlink(missing_ok=True)
    return time.time_ns() // 1_000_000


def read_image(directory: Path, stem: str = "floorplan") -> tuple[bytes, str] | None:
    for mime, ext in TYPES.items():
        path = directory / f"{stem}.{ext}"
        if path.is_file():
            return path.read_bytes(), mime
    return None


class FloorplanView(HomeAssistantView):
    """Read for authenticated users; replace for administrators only."""

    url = "/api/pinea_dashboard/floorplan"
    name = "api:pinea_dashboard:floorplan"
    requires_auth = True
    image_name = "floorplan"

    def __init__(self) -> None:
        self.lock = asyncio.Lock()

    async def get(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app[KEY_HASS]
        if not hass.data[DOMAIN].active:
            raise web.HTTPServiceUnavailable()
        async with self.lock:
            image = await hass.async_add_executor_job(read_image, Path(hass.config.path(DOMAIN)), self.image_name)
        if image is None:
            raise web.HTTPNotFound()
        body, mime = image
        return web.Response(body=body, content_type=mime, headers={"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"})

    async def post(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app[KEY_HASS]
        if not request[KEY_HASS_USER].is_admin:
            raise web.HTTPForbidden()
        if not hass.data[DOMAIN].active:
            raise web.HTTPServiceUnavailable()
        mime = request.content_type
        if mime not in TYPES:
            raise web.HTTPUnsupportedMediaType(text="Use PNG, JPEG, WebP or SVG")
        if request.content_length is not None and request.content_length > MAX_BYTES:
            raise web.HTTPRequestEntityTooLarge(max_size=MAX_BYTES, actual_size=request.content_length)
        body = bytearray()
        async for chunk in request.content.iter_chunked(64 * 1024):
            body.extend(chunk)
            if len(body) > MAX_BYTES:
                raise web.HTTPRequestEntityTooLarge(max_size=MAX_BYTES, actual_size=len(body))
        payload = bytes(body)
        if not payload or not await hass.async_add_executor_job(valid_image, payload, mime):
            raise web.HTTPUnsupportedMediaType(text="Invalid image data")
        async with self.lock:
            version = await hass.async_add_executor_job(write_image, Path(hass.config.path(DOMAIN)), payload, TYPES[mime], self.image_name)
        return web.json_response({"version": version})
