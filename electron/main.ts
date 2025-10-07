import { app, BrowserWindow } from 'electron';
import * as path from 'path';

let mainWindow: BrowserWindow | null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  const indexHtml = path.join(__dirname, '..', 'dist', 'ElectronTest', 'browser', 'index.html');
  mainWindow
    .loadFile(indexHtml)
    .catch((err) => {
      // eslint-disable-next-line no-console
      console.error('Failed to load index.html:', err);
    });

  // mainWindow.webContents.openDevTools(); // Uncomment if needed during development

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (mainWindow === null) createWindow();
});
