
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

const GAME_URL = 'https://aether-grid-eta.vercel.app/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 650,
    minWidth: 800,
    minHeight: 500,
    backgroundColor: '#030308',
    autoHideMenuBar: true,
    icon: path.join(__dirname, '../dist/pwa-512x512.png'),

    webPreferences: {
      // Keep website data, service workers and caches between launches.
      partition: 'persist:aether-grid',

      // Keep the remote website isolated from Electron's Node.js APIs.
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,

      autoplayPolicy: 'no-user-gesture-required'
    }
  });

  Menu.setApplicationMenu(null);

  // Load the live website.
  win.loadURL(GAME_URL);

  // Log loading failures without replacing the service-worker fallback.
  win.webContents.on(
    'did-fail-load',
    (event, errorCode, errorDescription, validatedURL, isMainFrame) => {
      if (isMainFrame && errorCode !== -3) {
        console.warn('Aether Grid loading issue:', errorDescription);
        console.warn('URL:', validatedURL);
      }
    }
  );
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
