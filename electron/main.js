const { app, BrowserWindow, protocol } = require('electron');
const path = require('path');
const fs = require('fs');

// Check if we're in development mode
const isDev = !app.isPackaged;

function createWindow() {
  // Create the browser window
  const mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false, // Allow loading local files
    },
    icon: path.join(__dirname, '../app/icon.png'),
  });

  // Load the app
  if (isDev) {
    // In development, load from Next.js dev server
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    // In production, load from the out directory
    const indexPath = path.join(__dirname, '../out/index.html');
    mainWindow.loadURL(`file://${indexPath}`);

    // Open DevTools for debugging (remove this in final build if needed)
    // mainWindow.webContents.openDevTools();
  }

  // Remove menu bar
  mainWindow.setMenuBarVisibility(false);
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
