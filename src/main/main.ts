/**
 * Electron main process
 */

import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { TheoremProvingEngine } from '../core/engine';

let mainWindow: BrowserWindow | null = null;
const engine = new TheoremProvingEngine();

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    backgroundColor: '#f3f3f3',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    titleBarStyle: 'default',
    icon: path.join(__dirname, '../assets/icon.png')
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, 'renderer/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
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

// IPC handlers
ipcMain.handle('prove-theorem', async (event, premises: string[], conclusion: string) => {
  try {
    const result = engine.proveFromStrings(premises, conclusion);
    return result;
  } catch (error) {
    return {
      isProvable: false,
      message: `Error: ${error instanceof Error ? error.message : String(error)}`,
      timeMs: 0
    };
  }
});

ipcMain.handle('check-tautology', async (event, formula: string) => {
  try {
    return engine.checkTautology(formula);
  } catch (error) {
    return {
      isProvable: false,
      message: `Error: ${error instanceof Error ? error.message : String(error)}`,
      timeMs: 0
    };
  }
});

ipcMain.handle('check-satisfiability', async (event, formula: string) => {
  try {
    return engine.checkSatisfiability(formula);
  } catch (error) {
    return {
      satisfiable: false,
      message: `Error: ${error instanceof Error ? error.message : String(error)}`
    };
  }
});

ipcMain.handle('save-file', async (event, content: string) => {
  try {
    const result = await dialog.showSaveDialog(mainWindow!, {
      title: 'Save Theorem Prover File',
      defaultPath: 'theorem.atp',
      filters: [
        { name: 'Theorem Prover Files', extensions: ['atp'] },
        { name: 'JSON Files', extensions: ['json'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });

    if (!result.canceled && result.filePath) {
      fs.writeFileSync(result.filePath, content, 'utf-8');
      return { success: true, path: result.filePath };
    }

    return { success: false };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
});

ipcMain.handle('open-file', async () => {
  try {
    const result = await dialog.showOpenDialog(mainWindow!, {
      title: 'Open Theorem Prover File',
      filters: [
        { name: 'Theorem Prover Files', extensions: ['atp'] },
        { name: 'JSON Files', extensions: ['json'] },
        { name: 'All Files', extensions: ['*'] }
      ],
      properties: ['openFile']
    });

    if (!result.canceled && result.filePaths.length > 0) {
      const content = fs.readFileSync(result.filePaths[0], 'utf-8');
      return { success: true, content, path: result.filePaths[0] };
    }

    return { success: false };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error)
    };
  }
});
