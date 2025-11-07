# Electron Build Fixes

This document describes the fixes applied to make the Electron build work correctly.

## Issues Fixed

### 1. Missing electron-is-dev Module
**Problem**: The packaged app crashed with "Cannot find module 'electron-is-dev'"

**Solution**: Replaced `electron-is-dev` dependency with Electron's built-in `app.isPackaged` property
- File: `electron/main.js`
- Changed: `const isDev = require('electron-is-dev')` → `const isDev = !app.isPackaged`

### 2. CSS/JS Assets Not Loading
**Problem**: HTML loaded but no styles or JavaScript were applied

**Solution**: Configured Next.js to use relative paths for static export
- File: `next.config.ts`
- Added: `assetPrefix: '.'` - Makes all Next.js-generated asset paths relative
- Added: `trailingSlash: true` - Ensures proper URL resolution
- Result: Changed `/_next/static/...` → `./_next/static/...`

### 3. Public Folder Images Not Loading
**Problem**: Images from the public folder (gazelle.png, Logo_Kereval_WR.png) were not displaying

**Solution**: Changed image references from Next.js Image component with absolute paths to regular img tags with relative paths
- Files modified:
  - `components/slides/IntroSlide.tsx`
  - `components/Footer.tsx`
- Changed:
  - From: `<Image src="/gazelle.png" ... />`
  - To: `<img src="./gazelle.png" ... />`
- Reason: Next.js Image component doesn't apply `assetPrefix` to public folder assets in static exports

### 4. File Protocol Loading
**Problem**: Electron needs to load from file:// protocol

**Solution**: Updated Electron main process to use proper file URL loading
- File: `electron/main.js`
- Changed: `mainWindow.loadFile(...)` → `mainWindow.loadURL('file://...')`
- Added: `webSecurity: false` to allow loading local resources

## Files Modified

1. `electron/main.js` - Electron main process configuration
2. `next.config.ts` - Next.js build configuration
3. `components/slides/IntroSlide.tsx` - Gazelle image reference
4. `components/Footer.tsx` - Kereval logo reference
5. `package.json` - Build configuration and metadata

## Build Output

The following binaries are generated in the `dist/` directory:
- `WebSocket Presentation-0.1.0.AppImage` (210 MB) - Universal Linux binary
- `websocket-presentation_0.1.0_amd64.deb` (129 MB) - Debian/Ubuntu package

## Testing

To test the Electron app locally before building:
1. Start dev server: `npm run dev`
2. In another terminal: `npm run electron`

To build the production binaries:
```bash
npm run dist:linux  # Linux binaries
npm run dist:win    # Windows binaries (requires Windows or Wine)
npm run dist:mac    # macOS binaries (requires macOS)
```

## Key Learnings

1. **Relative Paths are Critical**: File-based protocols (file://) require relative paths, not absolute paths
2. **assetPrefix Configuration**: Next.js needs explicit configuration to generate relative paths
3. **Public Folder Handling**: Next.js Image component doesn't respect assetPrefix for public assets in static exports
4. **Electron Built-in APIs**: Use Electron's built-in APIs (like `app.isPackaged`) instead of external dependencies when possible

## Future Improvements

If you need to add more public assets:
1. Place them in the `public/` folder
2. Reference them with relative paths: `./filename.ext`
3. Use regular `<img>` tags instead of Next.js `<Image>` component for static exports
