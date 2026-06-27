import { normalizeRelativePath } from './normalize-relative-path';

const RELATIVE_IMPORT_LINE =
  /^import\s+(?!type\s)(?:\{[^}]+\}|\*\s+as\s+\w+|\w+)\s+from\s+['"](\.[^'"]+)['"]\s*;?\s*$/;
const TYPE_IMPORT_LINE = /^import\s+type\s+.+\s+from\s+['"][^'"]+['"]\s*;?\s*$/;
const USE_CLIENT_LINE = /^['"]use client['"]\s*;?\s*$/;

const stripUseClientDirective = (source: string): string =>
  source
    .split('\n')
    .filter((line) => !USE_CLIENT_LINE.test(line.trim()))
    .join('\n');

const stripImportLines = (source: string): string =>
  source
    .split('\n')
    .filter((line) => {
      const t = line.trim();
      if (TYPE_IMPORT_LINE.test(t)) {
        return false;
      }
      if (/^import\s+/.test(t)) {
        return false;
      }
      return true;
    })
    .join('\n');

const stripRelativeImportLines = (source: string): string =>
  source
    .split('\n')
    .filter((line) => !RELATIVE_IMPORT_LINE.test(line.trim()))
    .join('\n');

const transformExportsToLocals = (source: string): string =>
  source
    .split('\n')
    .map((line) => {
      const t = line.trim();
      if (/^export\s+default\s+function\s/.test(t)) {
        return line.replace(/^\s*export\s+default\s+/, '');
      }
      if (/^export\s+default\s+/.test(t)) {
        return line.replace(/^\s*export\s+default\s+/, '');
      }
      if (/^export\s+const\s/.test(t)) {
        return line.replace(/^\s*export\s+/, '');
      }
      if (/^export\s+function\s/.test(t)) {
        return line.replace(/^\s*export\s+/, '');
      }
      return line;
    })
    .join('\n');

const findRelativeImportSpecifiers = (source: string): string[] => {
  const specs: string[] = [];
  for (const line of source.split('\n')) {
    const match = line.trim().match(RELATIVE_IMPORT_LINE);
    if (match?.[1]) {
      specs.push(match[1]);
    }
  }
  return specs;
};

const resolveRelativeTsxPath = (
  fromFilePath: string,
  specifier: string,
  fileMap: Map<string, string>,
): string | null => {
  const fromDir = fromFilePath.replace(/\/[^/]+$/, '');
  const joined = normalizeRelativePath(`${fromDir}/${specifier}`);
  const candidates = [`${joined}.tsx`, `${joined}.ts`, `${joined}/index.tsx`];
  for (const candidate of candidates) {
    if (fileMap.has(candidate)) {
      return candidate;
    }
  }
  for (const key of fileMap.keys()) {
    if (key.endsWith(`/${specifier}.tsx`) || key.endsWith(`/${specifier}/index.tsx`)) {
      return key;
    }
  }
  return null;
};

const collectDependencyOrder = (
  entryPath: string,
  fileMap: Map<string, string>,
): { order: string[] } | { error: string } => {
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const order: string[] = [];

  const visit = (filePath: string): { ok: true } | { error: string } => {
    if (visited.has(filePath)) {
      return { ok: true };
    }
    if (visiting.has(filePath)) {
      return { error: `Circular import detected at ${filePath}` };
    }
    const content = fileMap.get(filePath);
    if (!content) {
      return { error: `Missing file in upload: ${filePath}` };
    }

    visiting.add(filePath);
    for (const specifier of findRelativeImportSpecifiers(content)) {
      const depPath = resolveRelativeTsxPath(filePath, specifier, fileMap);
      if (!depPath) {
        return { error: `Cannot resolve import "${specifier}" from ${filePath}` };
      }
      const depResult = visit(depPath);
      if ('error' in depResult) {
        return depResult;
      }
    }
    visiting.delete(filePath);
    visited.add(filePath);
    order.push(filePath);
    return { ok: true };
  };

  const result = visit(entryPath);
  if ('error' in result) {
    return result;
  }
  return { order };
};

const inlineModule = (source: string): string => {
  const withoutClient = stripUseClientDirective(source);
  const withoutImports = stripImportLines(withoutClient);
  return transformExportsToLocals(withoutImports).trim();
};

/**
 * Inlines relative `.` / `..` TSX imports so Graphics Studio iframe preview can compile.
 */
export const bundleRelativeImportsInIntroDeckTsx = (
  entryTsx: string,
  entryPath: string,
  fileMap: Map<string, string>,
): { tsx: string } | { error: string } => {
  const trimmedEntry = entryTsx.trim();
  if (!trimmedEntry) {
    return { error: 'Empty TSX' };
  }

  const normalizedEntryPath = entryPath.replace(/\\/g, '/');
  if (!fileMap.has(normalizedEntryPath)) {
    fileMap.set(normalizedEntryPath, trimmedEntry);
  }

  const orderResult = collectDependencyOrder(normalizedEntryPath, fileMap);
  if ('error' in orderResult) {
    return orderResult;
  }

  const dependencyPaths = orderResult.order.filter((p) => p !== normalizedEntryPath);
  const dependencyChunks = dependencyPaths.map((path) => {
    const content = fileMap.get(path);
    if (!content?.trim()) {
      return { error: `Missing file in upload: ${path}` } as const;
    }
    return inlineModule(content);
  });

  for (const chunk of dependencyChunks) {
    if (typeof chunk === 'object' && 'error' in chunk) {
      return chunk;
    }
  }

  const entryBody = inlineModule(stripRelativeImportLines(trimmedEntry));
  const bundled = [...(dependencyChunks as string[]), entryBody].filter(Boolean).join('\n\n');
  return { tsx: bundled };
};
