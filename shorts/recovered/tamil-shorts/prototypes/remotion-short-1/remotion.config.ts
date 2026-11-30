import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setConcurrency(2);
// Use the Chrome binary that already belongs to the long-form Remotion project (read-only use, avoids a new download).
Config.setBrowserExecutable("~/Pakka Stories/Videos/node_modules/.remotion/chrome-headless-shell/linux64/chrome-headless-shell-linux64/chrome-headless-shell");
