# Shared runtime cache (created on first project setup)

`kit/tools/setup.py` creates this directory and installs one shared Playwright package here. Chromium binaries are stored in the standard `%LOCALAPPDATA%\ms-playwright\` directory. These are setup-time caches, not source files; the setup script records exact package versions in each project manifest.
