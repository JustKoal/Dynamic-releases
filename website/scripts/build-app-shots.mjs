// Builds src/assets/app/<lang>/<name>.webp from the captures of a smoke run (desktop/native/tests/smoke.ps1 -Level Macrophase).
//   node scripts/build-app-shots.mjs <smoke-output-folder> <en|it> [--neutral]
// Besides src/assets/app/<lang>/<name>.webp (native size, lossless) and <name>@<w>.webp (responsive, lossless), it writes the lossless
// transparent PNG masters to masters/<lang>/<name>.png (git-ignored: kept in the private evidence branch).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const [src, lang, ...flags] = process.argv.slice(2);
if (!src || !["en", "it"].includes(lang)) throw new Error("usage: build-app-shots.mjs <folder> <en|it>");
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "src", "assets", "app", lang);
const masters = join(here, "..", "masters", lang);
mkdirSync(out, { recursive: true });
mkdirSync(masters, { recursive: true });
const names = [
  "musicPage", "musicPagePaused",
  "compact", "homeTall", "wide_home", "pcHardware", "pcSummary", "audioCenter", "audioProfiles", "agentsSessions", "agentsUsage", "agentsGithub",
  "messagesTg", "messagesWa", "settingsGeneral", "settingsAppearance", "settingsVoice", "settingsCompanion", "settingsAlerts",
  "themeAgentsOled", "themeAgentsLight", "themeMixerLight", "themeMixerOled", "themePcOled", "themePcLight", "themeMessagesLight", "themeTempoOled",
  "calendarMonth", "paletteSearch", "tempoMany", "filesWorkspace", "filesTransfers", "devicesPage", "premium", "capsule", "indicator", "adaptive", "notice", "lookThemes", "lookPreset", "settingsAutomations", "settingsPrivacy", "aboutSettings", "chatLocalReply", "dictationReview", "wide_chat", "voiceDictation", "generalGaming", "moreOpen", "voiceFormListening", "voiceFormThinking", "replySpeaking",
];
for (const n of names) {
  const input = join(src, `${n}.png`);
  if (!existsSync(input)) { console.warn(`skip ${n} (not captured)`); continue; }
  execFileSync("node", [join(here, "keyshot.mjs"), input, join(out, `${n}.webp`), "--master", join(masters, `${n}.png`), "--widths", "480,800,1200", ...flags], { stdio: "inherit" });
}
