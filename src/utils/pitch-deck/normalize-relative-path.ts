/**
 * Collapses `.` / `..` segments in a slash path (no leading slash).
 */
export const normalizeRelativePath = (path: string): string => {
  const parts = path.replace(/\\/g, '/').split('/').filter(Boolean);
  const stack: string[] = [];
  for (const part of parts) {
    if (part === '.') {
      continue;
    }
    if (part === '..') {
      stack.pop();
      continue;
    }
    stack.push(part);
  }
  return stack.join('/');
};
