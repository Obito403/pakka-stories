import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
// Final delivery is H.264 yuv420p, BT.709 (see tools/cine_render.py and the bt709 check in tools/qa.py).
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
// Software WebGL works on every machine without a GPU (only the 3D bake uses WebGL; story renders use baked PNGs).
// On a Windows PC with a working GPU you may try: set PAKKA_GL=angle
Config.setChromiumOpenGlRenderer((process.env.PAKKA_GL as "swangle" | "angle" | "egl" | "swiftshader" | undefined) ?? "swangle");
// Optional: use an already installed Chrome / headless shell instead of downloading one (e.g. on Linux CI machines).
if (process.env.PAKKA_BROWSER) Config.setBrowserExecutable(process.env.PAKKA_BROWSER);
