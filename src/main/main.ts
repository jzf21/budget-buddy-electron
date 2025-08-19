/* eslint global-require: off, no-console: off, promise/always-return: off */

/**
 * This module executes inside of electron's main process. You can start
 * electron renderer process from here and communicate with the other processes
 * through IPC.
 *
 * When running `npm run build` or `npm run build:main`, this file is compiled to
 * `./src/main.js` using webpack. This gives us some performance wins.
 */
import path from 'path';
import { app, BrowserWindow, shell, ipcMain, Tray, Menu, screen } from 'electron';
import { autoUpdater } from 'electron-updater';
import log from 'electron-log';
import MenuBuilder from './menu';
import { resolveHtmlPath } from './util';

class AppUpdater {
  constructor() {
    log.transports.file.level = 'info';
    autoUpdater.logger = log;
    autoUpdater.checkForUpdatesAndNotify();
  }
}

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;

ipcMain.on('ipc-example', async (event, arg) => {
  const msgTemplate = (pingPong: string) => `IPC test: ${pingPong}`;
  console.log(msgTemplate(arg));
  event.reply('ipc-example', msgTemplate('pong'));
});

if (process.env.NODE_ENV === 'production') {
  const sourceMapSupport = require('source-map-support');
  sourceMapSupport.install();
}

const isDebug =
  process.env.NODE_ENV === 'development' || process.env.DEBUG_PROD === 'true';

if (isDebug) {
  require('electron-debug').default();
}

const installExtensions = async () => {
  const installer = require('electron-devtools-installer');
  const forceDownload = !!process.env.UPGRADE_EXTENSIONS;
  const extensions = ['REACT_DEVELOPER_TOOLS'];

  return installer
    .default(
      extensions.map((name) => installer[name]),
      forceDownload,
    )
    .catch(console.log);
};

const createTray = () => {
  const RESOURCES_PATH = app.isPackaged
    ? path.join(process.resourcesPath, 'assets')
    : path.join(__dirname, '../../assets');

  const getAssetPath = (...paths: string[]): string => {
    return path.join(RESOURCES_PATH, ...paths);
  };

  // Create tray icon (use a smaller icon for better appearance in system tray)
  const trayIconPath = process.platform === 'darwin' 
    ? getAssetPath('icons', '16x16.png')  // macOS prefers 16x16 for menu bar
    : getAssetPath('icons', '24x24.png'); // Windows/Linux can use slightly larger
    
  tray = new Tray(trayIconPath);
  
  tray.setToolTip('Electron React Boilerplate');
  
  // Toggle window on tray click
  tray.on('click', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide();
      } else {
        showWindow();
      }
    }
  });

  // Create context menu for tray
  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show App',
      click: () => {
        showWindow();
      },
    },
    {
      label: 'Quit',
      click: () => {
        app.quit();
      },
    },
  ]);
  
  tray.setContextMenu(contextMenu);
};

const showWindow = () => {
  if (mainWindow) {
    const bounds = tray?.getBounds();
    const windowBounds = mainWindow.getBounds();
    
    if (bounds) {
      // Position window near tray icon
      let x = Math.round(bounds.x + (bounds.width / 2) - (windowBounds.width / 2));
      let y = Math.round(bounds.y + bounds.height + 4);
      
      // Handle different platforms and screen boundaries
      if (process.platform === 'darwin') {
        y = Math.round(bounds.y + bounds.height + 4);
      } else if (process.platform === 'win32') {
        y = Math.round(bounds.y - windowBounds.height - 4);
      }
      
      // Ensure window doesn't go off screen
      const display = screen.getDisplayNearestPoint({ x: bounds.x, y: bounds.y });
      
      x = Math.max(display.workArea.x, Math.min(x, display.workArea.x + display.workArea.width - windowBounds.width));
      y = Math.max(display.workArea.y, Math.min(y, display.workArea.y + display.workArea.height - windowBounds.height));
      
      mainWindow.setPosition(x, y, false);
    }
    
    mainWindow.show();
    mainWindow.focus();
  }
};

const createWindow = async () => {
  if (isDebug) {
    await installExtensions();
  }

  const RESOURCES_PATH = app.isPackaged
    ? path.join(process.resourcesPath, 'assets')
    : path.join(__dirname, '../../assets');

  const getAssetPath = (...paths: string[]): string => {
    return path.join(RESOURCES_PATH, ...paths);
  };

  mainWindow = new BrowserWindow({
    show: false,
    width: 370,
    height: 750,
    icon: getAssetPath('icon.png'),
    resizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    transparent: true,
    frame: false,
    backgroundColor: 'rgba(5, 5, 5, 0)',
    webPreferences: {
      preload: app.isPackaged
        ? path.join(__dirname, 'preload.js')
        : path.join(__dirname, '../../.erb/dll/preload.js'),
    },
  });

  mainWindow.loadURL(resolveHtmlPath('index.html'));

  mainWindow.on('ready-to-show', () => {
    if (!mainWindow) {
      throw new Error('"mainWindow" is not defined');
    }
    // Don't show the window automatically for menubar apps
    // if (process.env.START_MINIMIZED) {
    //   mainWindow.minimize();
    // } else {
    //   mainWindow.show();
    // }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Hide window when it loses focus (typical menubar behavior)
  mainWindow.on('blur', () => {
    if (mainWindow && !mainWindow.webContents.isDevToolsOpened()) {
      mainWindow.hide();
    }
  });

  const menuBuilder = new MenuBuilder(mainWindow);
  menuBuilder.buildMenu();

  // Open urls in the user's browser
  mainWindow.webContents.setWindowOpenHandler((edata) => {
    shell.openExternal(edata.url);
    return { action: 'deny' };
  });

  // Remove this if your app does not use auto updates
  // eslint-disable-next-line
  new AppUpdater();

  // Create system tray
  createTray();
};

/**
 * Add event listeners...
 */

app.on('window-all-closed', () => {
  // For menubar apps, we usually don't quit when all windows are closed
  // The app should continue running in the system tray
  // Uncomment the next line if you want traditional behavior:
  // if (process.platform !== 'darwin') {
  //   app.quit();
  // }
});

// Hide dock icon on macOS for a true menubar app experience
if (process.platform === 'darwin') {
  app.dock.hide();
}

app
  .whenReady()
  .then(() => {
    createWindow();
    app.on('activate', () => {
      // On macOS it's common to re-create a window in the app when the
      // dock icon is clicked and there are no other windows open.
      // However, for menubar apps, we might want to show the existing window instead
      if (mainWindow === null) {
        createWindow();
      } else {
        showWindow();
      }
    });
  })
  .catch(console.log);
