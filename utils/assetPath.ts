/**
 * Helper function to generate correct asset paths for both web and Electron
 * In Electron/static export, we need relative paths starting with ./
 * In development, we use absolute paths starting with /
 */
export function getAssetPath(path: string): string {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // In production (static export), use relative path
  // The build process will set NODE_ENV to 'production'
  if (process.env.NODE_ENV === 'production') {
    return `./${cleanPath}`;
  }

  // In development, use absolute path
  return `/${cleanPath}`;
}
