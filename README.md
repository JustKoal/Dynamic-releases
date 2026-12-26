<h1 align="center">
  <img src="docs/assets/readme/banner.png" alt="Dynamic: a Dynamic Island for Windows 11. The Home panel of the island, shown in the OLED theme" width="900">
</h1>

<p align="center">
  <strong>A Dynamic Island for Windows 11.</strong><br>
  Local voice, music, files, coding agents and PC monitoring in one small island at the top of your screen. Free, with a companion for Android and the web.
</p>

<p align="center">
  <a href="https://justkoal.github.io/Dynamic-releases/download/#windows"><b>Download for Windows</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/download/#android"><b>Download for Android</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/">Website</a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/it/">🇮🇹 Sito in italiano</a>
</p>

<p align="center">
  <a href="https://github.com/JustKoal/Dynamic-releases/releases/latest"><img src="https://img.shields.io/github/v/release/JustKoal/Dynamic-releases?label=version&color=0A84FF" alt="Latest version"></a>
  <img src="https://img.shields.io/badge/Windows%2011-x64-0078D4?logo=windows&logoColor=white" alt="Windows 11 x64">
  <img src="https://img.shields.io/badge/Android-10%2B-3DDC84?logo=android&logoColor=white" alt="Android 10 and later">
  <img src="https://img.shields.io/badge/speech-local-0A84FF" alt="Speech runs locally">
  <img src="https://img.shields.io/badge/updates-minisign%20verified-8A63D2" alt="Signed updates">
</p>

<p align="center">
  <a href="#the-product">Product</a> ·
  <a href="#download-and-install">Install</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#performance">Performance</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#support-and-security">Support</a> ·
  <a href="#roadmap">Roadmap</a>
</p>

![Six screens of Dynamic 0.14.0 in the OLED theme with synthetic demo data: Home, Monitor, Music player, Coding agents, Messages, Timers and calendar](docs/assets/readme/overview.png)

## The product

**Latest: 0.14.1**, a maintenance update that fixes WhatsApp notifications which could fail to arrive, and the ChatGPT status in Overview. [Release notes](https://github.com/JustKoal/Dynamic-releases/releases/latest).

Dynamic stays at the top of your desktop as a small, low-distraction pill and opens into a wide, low panel when you need it. Timers, notes, media controls and navigation are deterministic local actions, so they work without giving an AI permission to operate your PC. Speech recognition and synthesis run on your CPU. Only the conversational text you choose to send leaves the machine, and only to the AI provider you pick.

![Windows app, Companion for Android and Companion Web](docs/assets/readme/platforms.png)

| | What it is | Get it |
|---|---|---|
| **Windows app** | The complete product. Windows 11 x64, native interface. | [Download](https://justkoal.github.io/Dynamic-releases/download/#windows) · [Windows page](https://justkoal.github.io/Dynamic-releases/windows/) |
| **Companion for Android** | The official app. It connects to Dynamic on your PC and does not replace it. Android 10+. | [Download](https://justkoal.github.io/Dynamic-releases/download/#android) · [Android page](https://justkoal.github.io/Dynamic-releases/android/) |
| **Companion Web** | A dashboard for iPhone, iPad, Android and any browser, served by your PC on the local network. | [How it works](https://justkoal.github.io/Dynamic-releases/companion/) |

### What it does

- **Home and island.** A compact pill that shows activity (listening, music, timers, notifications) and opens to an 800 × 460 px Home panel with a clock, weather and quick actions. The extended panel (800 × 720 px) adds every destination.
- **Local voice.** Wake word, commands and offline dictation. Speech recognition and synthesis run on the CPU, in English or Italian.
- **Music and audio.** A player for any Windows media session, with cover art, an adaptive background, a wavy progress bar and media controls, plus a mixer with per-app volume and saved audio profiles.
- **Monitor.** A simple view with CPU, GPU, memory, disk and network gauges, and an advanced view with the details.
- **Coding agents.** Read-only monitoring of Claude Code and Codex sessions, quotas and attention requests. Approvals stay on the PC.
- **Messages.** WhatsApp and Telegram notifications and recent messages, with a local history you control.
- **Files, calendar, notes, workspaces.** A Command Palette over the Windows index, read-only calendar feeds, local notes, one-click workspaces and QR file sharing.
- **Personalisation.** Fifteen themes, each in dark, OLED, light or automatic mode, four compact styles, docking or floating, multi-monitor placement.
- **Updates you can verify.** Manual confirmation, minisign signature check, your profile is kept.

The complete tour, with screenshots of every area, is on the [website](https://justkoal.github.io/Dynamic-releases/features/).

## Download and install

**Windows**

1. Open the [latest release](https://github.com/JustKoal/Dynamic-releases/releases/latest) or the [Download page](https://justkoal.github.io/Dynamic-releases/download/#windows) (size and SHA-256 are listed there).
2. Download `Dynamic_x.y.z_x64-setup.exe` and run it. It installs for the current user and needs no administrator rights.
3. Follow the guided setup, or skip it and start with the local features.

The installer is not Authenticode-signed, so Windows SmartScreen may warn on the first run. Updates are signed with minisign and verified against the public key embedded in the app.

**Android.** Download `Dynamic-Companion_x.y.z.apk` from the [Download page](https://justkoal.github.io/Dynamic-releases/download/#android) and open it on the phone. It is not on the Play Store. Updates come from the app itself, with a separate signed feed.

**Updates.** Dynamic checks this repository's [`latest.json`](https://github.com/JustKoal/Dynamic-releases/releases/latest/download/latest.json) after startup. Installation starts only when you choose it. See the [Updates page](https://justkoal.github.io/Dynamic-releases/updates/).

### Requirements

| | |
|---|---|
| **Windows app** | Windows 11 x64 (Windows 10 is not tested), a CPU with AVX2, a microphone for voice. |
| **AI chat** | Optional: a compatible ChatGPT account or your own Gemini API key. Local commands need neither. |
| **Internet** | Only for the online services you use: the AI provider you choose, WhatsApp Web and Telegram, weather (Open-Meteo), calendar feeds, GitHub (agents and update checks) and the optional speech-model download (about 550 MB). Local commands, speech, notes, timers and the PC monitor work offline. |
| **Companion** | A phone or tablet on the same trusted private network. Android app: Android 10+ and Dynamic 0.10.1 or later on the PC. |

## Privacy

Dynamic collects **no analytics or telemetry**.

| Data | Handling |
|---|---|
| Microphone audio | Processed locally, not written to disk. The optional wake word runs locally too. |
| Chat text | Sent only to the AI provider you selected, and only for messages that are not local commands. |
| Credentials | Stored with Windows DPAPI where sensitive. Never in screenshots or diagnostics. |
| Screen and other apps | Dynamic does not capture the screen, inspect app contents or inject code. |
| Coding agents | Observation only. Prompts and tool payloads are discarded. |
| Companion | Off by default. Local network only, no cloud relay. Pairing by QR, revocable per device. |

Details: [privacy page](https://justkoal.github.io/Dynamic-releases/privacy/) and [`SECURITY.md`](SECURITY.md).

## Performance

Fresh benchmarks of the native 0.12 app, compared with the 0.11.8 build, are in preparation and will be published on the [Performance page](https://justkoal.github.io/Dynamic-releases/performance/) with build, hardware and method. Until then this repository makes no performance claims for 0.12.

## FAQ

**Is it free?** Yes. Personal and internal professional use is free under the [Dynamic Proprietary Software License](LICENSE).

**Does it send my voice to the cloud?** No. Speech recognition and synthesis run on your CPU.

**Do I need an AI account?** No. Timers, notes, music, volume, folders, calendar and navigation work locally. The AI chat is optional.

**Why does SmartScreen warn me?** The installer has a valid update signature but no Authenticode certificate yet.

**Does the phone app replace the PC app?** No. The Companion shows and controls Dynamic running on your PC.

**Windows 10?** It is not tested.

More answers: [FAQ](https://justkoal.github.io/Dynamic-releases/faq/) · [Troubleshooting](https://justkoal.github.io/Dynamic-releases/docs/troubleshooting/).

## Support and security

- **Bug or idea:** open a [Bug report](https://github.com/JustKoal/Dynamic-releases/issues/new?template=bug_report.yml) or a [Feedback request](https://github.com/JustKoal/Dynamic-releases/issues/new?template=feature_request.yml). Include your Dynamic version (Settings → About) and Windows build.
- **Security vulnerabilities:** never open a public issue. Follow [`SECURITY.md`](SECURITY.md).
- **Help and guides:** [Support page](https://justkoal.github.io/Dynamic-releases/support/) · [Documentation](https://justkoal.github.io/Dynamic-releases/docs/).

Dynamic is free and stays free. If you find it useful you can [buy me a coffee](https://www.buymeacoffee.com/justkoal); it unlocks nothing.

## Roadmap

Next: more performance and stability work, then 1.0. The public plan and the release notes are on the [What's new page](https://justkoal.github.io/Dynamic-releases/changelog/) and in [Releases](https://github.com/JustKoal/Dynamic-releases/releases), with notes in English and Italian.

## What this repository contains

Public installers, the Android APK, the signed update feeds, and the source of the [official website](https://justkoal.github.io/Dynamic-releases/) (`website/`). The «Source code» archives GitHub attaches to every release contain only this README, the images and the website, not the application code.

## Licence

Dynamic's original proprietary portions are licensed under the [Dynamic Proprietary Software License](LICENSE) ([Italiano](LICENSE.it.md)). Third-party components keep their own licences, see the [third-party notices](THIRD_PARTY_NOTICES.md). The GPL-licensed voice components are not subject to the proprietary restrictions; their [corresponding source](https://github.com/JustKoal/Dynamic-releases/releases/tag/gpl-sources-tts-m2) is free to download.

<sub>Windows 11 x64 · native WinUI 3 (NativeAOT) · Rust · Parakeet · Piper · TDLib</sub>
