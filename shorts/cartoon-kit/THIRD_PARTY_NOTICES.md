# Third-party notices

This package preserves the user-supplied `cartoon-short-kit.zip` source code and adds Pakka Stories-specific workflow instructions and character presets.

## Three.js

- Runtime version: Three.js 0.160.0 (r160).
- Source: npm package `three@0.160.0`.
- License: MIT. The one-time setup script copies the package's `LICENSE` into each generated project at `licenses/THREE-LICENSE.txt`.

## Pen / cartoon drawing helpers (`toon.ts`)

- Source repository referenced by the supplied kit: `https://github.com/mromidev/claude-animated-shorts`.
- Source file used by setup: `templates/bridge/toon.ts`.
- The upstream repository README describes its code and docs as MIT licensed. The user-supplied ZIP did not include the upstream `LICENSE`; the one-time setup clones the repository and copies its `LICENSE` to `kit/vendor/TOON-LICENSE.txt` and each project.
- The exact cloned commit is written to `BUILD_MANIFEST.txt`.

Keep third-party license files with the installed package and generated projects. Do not remove attribution notices from fetched vendor files.
