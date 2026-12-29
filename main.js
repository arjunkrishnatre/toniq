
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 820,
    minWidth: 900,
    minHeight: 620,
    title: 'Toniq',

    autoHideMenuBar: true,
    show: false,
    backgroundColor: '#101014',

    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true
    }
  });

  // Show window when the page is ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Load Toniq interface
  mainWindow.loadFile(
    path.join(__dirname, 'tonedex.html')
  ).catch((error) => {
    console.error('Failed to load Toniq:', error);
  });

  // Handle external links safely
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url);
    }

    return { action: 'deny' };
  });

  // Prevent accidental window reference retention
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Start application
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
}).catch((error) => {
  console.error('Toniq failed to start:', error);
  app.quit();
});

// Close application on Windows and Linux
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Handle unexpected errors
process.on('uncaughtException', (error) => {
  console.error('Unexpected Toniq error:', error);
});
