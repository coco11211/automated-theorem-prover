# Build Instructions for Windows 11

This guide will walk you through building the Automated Theorem Prover application on Windows 11.

## Prerequisites

### Required Software

1. **Node.js 18 or higher**
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/

3. **Visual Studio Build Tools** (for native modules)
   - Download from: https://visualstudio.microsoft.com/downloads/
   - Install "Desktop development with C++" workload
   - OR install via npm: `npm install --global windows-build-tools`

### System Requirements

- Windows 11 (or Windows 10 version 1809+)
- 4GB RAM minimum (8GB recommended)
- 2GB free disk space
- Internet connection for dependency download

## Build Steps

### 1. Clone or Extract the Project

If using Git:
```bash
git clone <repository-url>
cd automated-theorem-prover
```

If using ZIP file:
- Extract the archive to your desired location
- Open Command Prompt or PowerShell
- Navigate to the extracted folder

### 2. Install Dependencies

```bash
npm install
```

This will download and install:
- Electron and its dependencies
- React and React DOM
- TypeScript compiler
- Webpack and loaders
- electron-builder for packaging
- All other required packages

**Expected time**: 2-5 minutes depending on internet speed

### 3. Build the Application

#### Development Build (for testing)

```bash
npm run build
```

This compiles:
- TypeScript to JavaScript
- React components
- Main process and renderer process
- Output: `dist/` directory

#### Test the Development Build

```bash
npm start
```

This launches the application in development mode.

### 4. Create Production Package

#### Create Windows Installer

```bash
npm run package
```

This will:
1. Build optimized production bundles
2. Package the Electron application
3. Create NSIS installer
4. Create portable executable
5. Output to `release/` directory

**Output files**:
- `Automated Theorem Prover Setup 1.0.0.exe` - Full installer
- `Automated Theorem Prover 1.0.0.exe` - Portable version
- `win-unpacked/` - Unpacked application files

**Expected time**: 3-7 minutes

#### Create Unpacked Distribution (faster, for testing)

```bash
npm run package:dir
```

This creates an unpacked version in `release/win-unpacked/` without creating installers.

## Development Workflow

### Running in Development Mode

For active development with hot reload:

**Terminal 1** - Build main process with watch mode:
```bash
npm run dev:main
```

**Terminal 2** - Start renderer dev server:
```bash
npm run dev:renderer
```

**Terminal 3** - Launch Electron:
```bash
npm start
```

Changes to renderer code will hot-reload automatically.
Changes to main process require restarting Electron.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Launch the application |
| `npm run dev` | Run both dev servers concurrently |
| `npm run dev:main` | Build main process with watch mode |
| `npm run dev:renderer` | Start renderer dev server with hot reload |
| `npm run build` | Build production bundles |
| `npm run build:main` | Build main process only |
| `npm run build:renderer` | Build renderer process only |
| `npm run package` | Create Windows installer and portable exe |
| `npm run package:dir` | Create unpacked distribution |
| `npm run dist` | Full distribution build |

## Troubleshooting

### Issue: npm install fails with network errors

**Solution**:
- Check internet connection
- Try using a different network
- Set npm registry: `npm config set registry https://registry.npmjs.org/`
- Clear npm cache: `npm cache clean --force`

### Issue: Python or Visual Studio errors during install

**Solution**:
```bash
npm install --global windows-build-tools
```

Or install Visual Studio Build Tools manually with C++ workload.

### Issue: Electron download fails with 403

**Solution**:
- Check if behind corporate firewall
- Set electron mirror: `npm config set electron_mirror https://npmmirror.com/mirrors/electron/`
- Or download manually and set: `npm config set electron_custom_dir /path/to/electron`

### Issue: TypeScript compilation errors

**Solution**:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Issue: Build succeeds but app won't launch

**Solution**:
- Check Windows Defender or antivirus
- Run installer as administrator
- Check Windows Event Viewer for errors
- Verify Visual C++ Redistributables are installed

### Issue: Package command fails

**Solution**:
```bash
# Ensure clean build
npm run build
# Try unpacked first
npm run package:dir
# Then full package
npm run package
```

## Build Output Structure

After successful build:

```
automated-theorem-prover/
├── dist/                          # Compiled JavaScript
│   ├── main.js                   # Main process
│   └── renderer/                 # Renderer process
│       ├── index.html
│       └── renderer.js
├── release/                       # Packaged application
│   ├── Automated Theorem Prover Setup 1.0.0.exe
│   ├── Automated Theorem Prover 1.0.0.exe
│   └── win-unpacked/             # Unpacked app
│       ├── Automated Theorem Prover.exe
│       ├── resources/
│       └── ...
└── node_modules/                  # Dependencies
```

## Installer Features

The NSIS installer includes:

- **Custom installation directory** selection
- **Desktop shortcut** creation option
- **Start menu integration**
- **File association** for .atp files
- **Uninstaller** with clean removal
- **Auto-update** support (configurable)
- **Admin privileges** request (for system-wide install)

## Distribution

### Installer Size
- Installer: ~150-200 MB
- Installed: ~200-250 MB

### Minimum Requirements (for end users)
- Windows 11 or Windows 10 (1809+)
- 2GB RAM
- 250MB disk space
- No additional dependencies required

### Testing the Installer

1. Build the installer: `npm run package`
2. Locate in `release/` directory
3. Run the installer on a clean Windows machine
4. Verify:
   - Application launches correctly
   - Desktop shortcut works
   - Start menu entry exists
   - .atp files open with the app
   - Uninstaller removes all files

## Customization

### Changing Application Icon

Replace files in `assets/`:
- `icon.png` - 256x256 or larger PNG
- `icon.ico` - Multi-size ICO (16, 32, 48, 256)

Use tools like:
- https://icoconvert.com/
- https://convertio.co/png-ico/

### Changing Application Name

Edit `package.json`:
```json
{
  "name": "your-app-name",
  "productName": "Your App Display Name",
  "build": {
    "productName": "Your App Display Name"
  }
}
```

### Changing Version

Edit `package.json`:
```json
{
  "version": "1.0.1"
}
```

## Code Signing (Optional)

For production distribution:

1. Obtain a code signing certificate
2. Configure in `package.json`:
```json
{
  "build": {
    "win": {
      "certificateFile": "path/to/certificate.pfx",
      "certificatePassword": "your-password"
    }
  }
}
```

3. Build with signing:
```bash
npm run package
```

## Publishing Updates

### Manual Distribution
1. Upload installer to your website/server
2. Users download and install manually

### Auto-Update Setup
1. Set up update server (e.g., GitHub Releases)
2. Configure `package.json`:
```json
{
  "build": {
    "publish": {
      "provider": "github",
      "owner": "your-username",
      "repo": "your-repo"
    }
  }
}
```

3. Publish release:
```bash
npm run dist
```

## Performance Optimization

The production build includes:

- **Code minification** via Webpack
- **Tree shaking** to remove unused code
- **Asset optimization**
- **Source maps** for debugging (can be disabled)
- **Compression** in installer

To disable source maps (smaller build):

Edit `webpack.*.config.js`:
```javascript
module.exports = {
  // Remove or set to false:
  devtool: false
  // instead of:
  // devtool: 'source-map'
};
```

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/build.yml`:

```yaml
name: Build

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: windows-latest

    steps:
    - uses: actions/checkout@v3

    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'

    - name: Install dependencies
      run: npm install

    - name: Build
      run: npm run build

    - name: Package
      run: npm run package

    - name: Upload artifacts
      uses: actions/upload-artifact@v3
      with:
        name: installer
        path: release/*.exe
```

## Support

For build issues:
- Check this document first
- Review error messages carefully
- Search GitHub issues
- Create new issue with:
  - Error message
  - Node.js version (`node --version`)
  - npm version (`npm --version`)
  - Windows version
  - Build command used

---

**Happy Building! 🚀**
