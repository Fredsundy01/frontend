

-------------------------------------- Edited version -------------------------------------- 
## TAPU (tesla android pi4 unleashed) addition :

frontend: same-origin endpoints and smoother video rendering

Modifications

Les endpoints API et WebSocket utilisent maintenant l’origine de la page, avec les bons protocoles HTTP/HTTPS et WS/WSS.
Ajout de la configuration window.TAHTML_CONFIG pour personnaliser les endpoints.
Conservation du fallback HTTPS de production pour localhost et file://.
Files H.264 réduites et demande automatique de keyframe lorsque le décodeur est saturé.
Propagation du refresh rate jusqu’aux timestamps WebCodecs.
Correction du renderer MJPEG : l’image courante reste visible jusqu’au chargement de la nouvelle frame.
Documentation mise à jour dans README.md.

Fichiers principaux : js/core/shared.js, display-renderer-manager.js, h264WebCodecs.js, h264WebCodecsWorker.js, mjpeg.js.

Validation : tests de syntaxe et tests comportementaux JavaScript réussis.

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
