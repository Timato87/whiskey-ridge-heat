# Whiskey Ridge Heat — simulation only

This directory is an isolated browser prototype. It does not connect to or operate any physical heater. No GPIO, BLE, MQTT, fuel, ignition, fan actuation or real device interface is implemented. Do not flash upstream experimental combustion firmware onto a heater for occupied-space use.

Run tests: node --test simulator.test.mjs
Preview locally: python -m http.server 8080 from this directory, then open http://localhost:8080.

Features: independent simulated heaters, manual logical levels 1–10, thermostat, daily start and stop. Schedules are in browser-local time and only checked while the page is open. No persistence or missed-event reconciliation. Thermal behavior is fictitious, not a combustion model.

Planned: authenticated Wi-Fi/MQTT hub and BLE for local provisioning/control, device identity and permissions, dashboard integration. No network integration yet. A qualified combustion-controls engineer must establish heater-specific compatibility, independent protections and supervised validation before real heater operation. No universal compatibility claimed. Existing factory controllers should remain intact. No deployment to live Whiskey Ridge OS.

Upstream: https://github.com/zorrobyte/esp32-universal-diesel-heater-controller (experimental, primarily hydronic); additional reference https://community.home-assistant.io/t/diesel-heater-controller/1018293. No upstream combustion logic reused in this isolated simulation.
