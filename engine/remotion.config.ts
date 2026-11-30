import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
// Software WebGL works on every machine without a GPU (only the 3D bake uses WebGL; story renders use baked PNGs).
// On a Windows PC with a working GPU you may try: set PAKKA_GL=angle
Config.setChromiumOpenGlRenderer((process.env.PAKKA_GL as "swangle" | "angle" | "egl" | "swiftshader" | undefined) ?? "swangle");
