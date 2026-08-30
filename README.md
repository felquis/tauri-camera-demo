<p align="center">
  <img src="./src-tauri/icons/icon.png" alt="App icon" width="128" height="128" />
</p>

# Tauri Camera Demo

A minimal desktop app that requests access to the computer's camera and renders
the live feed full screen, with a custom draggable titlebar.

## Stack

- **[Tauri 2](https://v2.tauri.app/)** — wraps a native Rust shell (`src-tauri/`) around a webview, producing lightweight
  macOS/Windows/Linux desktop binaries without an Electron/Chromium runtime.
- **Rust** — the native backend (`src-tauri/src`), currently just the default Tauri scaffolding plus
  the `tauri-plugin-opener` plugin; no custom commands are needed since the camera is accessed directly
  from the webview.
- **Vanilla HTML/CSS/JS** (`src/`) — no frontend framework or bundler. `index.html` is served as-is by
  Tauri's built-in dev server, `main.js` calls the browser `navigator.mediaDevices.getUserMedia` API to
  capture the camera stream and pipes it into a fullscreen `<video>` element.
- **GitHub Actions** (`.github/workflows/release.yml`) — builds signed-free macOS and Windows installers
  with [`tauri-action`](https://github.com/tauri-apps/tauri-action) and attaches them to a GitHub release
  whenever a `v*` tag is pushed.

## Demo

| Camera permission prompt | Live camera feed |
| --- | --- |
| ![Camera permission prompt](./screenshots/screenshot-demo-camera-request.jpg) | ![Live camera feed fullscreen](./screenshots/screenshot-demo-live.jpg) |

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)

