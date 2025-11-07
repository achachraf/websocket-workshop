# Building Electron Binary

This project can be packaged as a standalone desktop application using Electron.

## Latest Build (Fixed Asset Loading)

The latest build (v0.1.0) includes fixes for proper CSS/JS asset loading:
- Next.js configured with relative paths (`assetPrefix: '.'`)
- Electron using `file://` protocol with proper path resolution
- All static assets properly bundled and loaded

## Generated Binaries

The build process creates the following binaries in the `dist/` directory:

### Linux
- **AppImage**: `WebSocket Presentation-0.1.0.AppImage` (114 MB)
  - Universal Linux binary that runs on most distributions
  - No installation required - just make it executable and run
  - Usage: `chmod +x "WebSocket Presentation-0.1.0.AppImage" && ./WebSocket\ Presentation-0.1.0.AppImage`

- **DEB Package**: `websocket-presentation_0.1.0_amd64.deb` (79 MB)
  - For Debian/Ubuntu-based distributions
  - Installation: `sudo dpkg -i websocket-presentation_0.1.0_amd64.deb`

## Building from Source

### Prerequisites
- Node.js and npm installed
- All project dependencies: `npm install`

### Build Commands

1. **Build for Linux** (creates AppImage and .deb):
   ```bash
   npm run dist:linux
   ```

2. **Build for Windows** (creates installer and portable exe):
   ```bash
   npm run dist:win
   ```

3. **Build for macOS** (creates .dmg and .zip):
   ```bash
   npm run dist:mac
   ```

4. **Build for all platforms**:
   ```bash
   npm run dist
   ```

### Development Mode

To test the Electron app during development:

1. Start the Next.js dev server:
   ```bash
   npm run dev
   ```

2. In another terminal, start Electron:
   ```bash
   npm run electron
   ```

## Distribution

The built binaries can be distributed to users who can run them without needing Node.js or any other dependencies installed. The application is completely self-contained.

### For Users

#### Linux (AppImage)
1. Download the AppImage file
2. Make it executable: `chmod +x WebSocket\ Presentation-0.1.0.AppImage`
3. Double-click to run, or execute from terminal: `./WebSocket\ Presentation-0.1.0.AppImage`

#### Linux (DEB)
1. Download the .deb file
2. Install: `sudo dpkg -i websocket-presentation_0.1.0_amd64.deb`
3. Run from applications menu or terminal: `websocket-presentation`

## Configuration

The build configuration is in `package.json` under the `"build"` section. You can customize:
- App name and ID
- Icons
- Build targets
- File inclusions/exclusions
- Platform-specific settings

For more information, see the [electron-builder documentation](https://www.electron.build/).
