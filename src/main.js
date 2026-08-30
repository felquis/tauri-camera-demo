window.addEventListener("DOMContentLoaded", () => {
  const videoEl = document.querySelector("#camera-feed");
  const errorEl = document.querySelector("#camera-error");

  navigator.mediaDevices
    .getUserMedia({ video: true, audio: false })
    .then((stream) => {
      videoEl.srcObject = stream;
    })
    .catch((err) => {
      errorEl.textContent = `Unable to access camera: ${err.message}`;
    });

  // native title bar only exists on macOS; draw custom controls on Windows/Linux
  if (!navigator.userAgent.includes("Macintosh")) {
    document.body.classList.add("platform-windows");

    const appWindow = window.__TAURI__.window.getCurrentWindow();
    document
      .querySelector("#titlebar-minimize")
      .addEventListener("click", () => appWindow.minimize());
    document
      .querySelector("#titlebar-maximize")
      .addEventListener("click", () => appWindow.toggleMaximize());
    document
      .querySelector("#titlebar-close")
      .addEventListener("click", () => appWindow.close());
  }
});
