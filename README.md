

-------------------------------------- Edited version -------------------------------------- 
## TAPU (tesla android pi4 unleashed) addition :

Frontend: same-origin endpoints and smoother video rendering

Modifications

API and WebSocket endpoints now use the page's origin, with the appropriate HTTP/HTTPS and WS/WSS protocols.
Added `window.TAHTML_CONFIG` configuration to allow for endpoint customization.
Maintained the production HTTPS fallback for `localhost` and `file://` contexts.
Reduced H.264 file sizes and implemented automatic keyframe requests for cases where the decoder becomes saturated.
Propagated the refresh rate to WebCodecs timestamps.
Fixed the MJPEG renderer: the current image now remains visible until the new frame has loaded.
Updated documentation in `README.md`.

Key files: `js/core/shared.js`, `display-renderer-manager.js`, `h264WebCodecs.js`, `h264WebCodecsWorker.js`, `mjpeg.js`.

Validation: Syntax checks and JavaScript behavioral tests passed.

-------------------------------------- Base version -------------------------------------- 
# Tesla Android Web Frontend (HTML + JavaScript)

This directory contains the new JavaScript-based HTML frontend for Tesla Android.

It is intended to replace the remaining Flutter-side frontend logic with a modular web implementation while preserving the existing Tesla Android backend APIs, websocket transport, and UX behavior.

## Purpose

- Provide a standalone web frontend for Tesla Android display/touchscreen/control flows.
- Keep feature parity with the Flutter frontend where possible.
- Maintain compatibility with existing backend services on `device.teslaandroid.com`.

## Tech Stack

- Plain HTML/CSS/JavaScript (no framework runtime).
- Modular feature-oriented JS structure.
- WebSocket transport for display/audio/gps/touchscreen.
- Multiple display renderers:
  - Motion JPEG
  - h264 (WebCodecs)
  - h264 (legacy Broadway)

## Backend Integration

By default, the frontend uses the same origin as the page:

- HTTPS page: `https://<host>/api` and `wss://<host>/sockets/*`
- HTTP page: `http://<host>/api` and `ws://<host>/sockets/*`

This lets a Raspberry Pi serve the frontend and proxy the local Android services
without depending on the production `device.teslaandroid.com` endpoint. The
production HTTPS fallback is retained for `localhost` and `file://` previews.

For a custom deployment, define `window.TAHTML_CONFIG` before `app.js` runs:

```html
<script>
  window.TAHTML_CONFIG = {
    domain: "tesla-android.local", // optional host override
    secure: true,                  // optional protocol override
    // apiBaseUrl: "https://api.tesla-android.local/api",
    // displayWebSocket: "wss://tesla-android.local/sockets/display"
  };
</script>
```

Individual API and WebSocket URLs can also be overridden. TLS verification is
never disabled; a local HTTPS deployment needs a certificate trusted by the
Tesla browser.

## Running Locally

Use an HTTP server (not `file://`) so workers, modules, and websocket behavior work correctly.

Example:

```bash
php -S 0.0.0.0:8000
```

Then open:

`http://localhost:8000/index.html`
