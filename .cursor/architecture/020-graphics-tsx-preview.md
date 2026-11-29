# 020 — Graphics TSX preview and PNG export

## Status

Accepted

## Context

Graphics studio compiles operator TSX in the browser and renders a live preview inside a sandboxed iframe. PNG export uses html2canvas on the preview mount node.

## Decision

### Pipeline (`src/packages/graphics-studio/utils/`)

1. `strip-react-imports-from-image-studio-tsx.ts` — remove imports the iframe cannot resolve
2. `compile-image-studio-tsx.ts` — Babel in-browser TSX → CommonJS
3. `build-tsx-react-preview-src-doc.ts` — iframe HTML (Tailwind CDN + React UMD + boot script)
4. `studio-iframe-src-doc.ts` — wire compile output to `srcDoc`
5. `download-graphic-preview-png-thunk.ts` — html2canvas on `#root` inside preview iframe

### Preview security

Treat pasted TSX as **trusted operator input** (admin CRM). Preview runs in isolated `srcDoc` iframe, not server-side.

### Styling exception

Only `src/packages/graphics-studio/builder-column/index.tsx` may use inline `style` for runtime preview scale (`width`, `height`, `transform`) from measured layout. Do not copy this pattern elsewhere.

### PNG capture rules

- Capture `#root` (`IMAGE_STUDIO_PREVIEW_ROOT_ELEMENT_ID`), not `body`
- `foreignObjectRendering: true` for text fidelity
- `onclone` normalizes font-smoothing on cloned document

## References

- code-your-resume `src/utils/image-creation-studio/README.md`
- code-your-resume ADR 007 — studio preview PNG export
