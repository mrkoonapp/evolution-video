import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// WebGL for @remotion/effects (light leaks) — see remotion-markup/effects.md
Config.setChromiumOpenGlRenderer("angle");
Config.setConcurrency(4);
Config.setCrf(18);
