# Runtime vendor cache

The user-supplied source ZIP omitted `three.module.js` and the upstream Pen `toon.ts` file even though its original SKILL.md referred to them. `tools/setup.py` fetches and caches:

- Three.js 0.160.0 `build/three.module.js` and its package LICENSE.
- `templates/bridge/toon.ts` and LICENSE from `mromidev/claude-animated-shorts` (the cloned Git commit is recorded in the project's `BUILD_MANIFEST.txt`).

These are cached here after the first successful setup so later projects reuse the same copies. Do not replace them casually: the supplied `engine/roman.js` is designed against this Pen API.
