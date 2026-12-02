"""Single-instance configuration flow for Pinea Dashboard."""

from homeassistant import config_entries
from homeassistant.data_entry_flow import FlowResult

from .const import DOMAIN


class PineaConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Configure the sidebar panel without credentials or options."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, object] | None = None) -> FlowResult:
        """Create the only dashboard instance."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="Pinea Dashboard", data={})
        return self.async_show_form(step_id="user")
