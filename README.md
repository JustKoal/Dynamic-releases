<h1 align="center">
  <img src="docs/assets/banners/dynamic-readme-banner-0112.webp" alt="Dynamic. Your desktop. Smarter. Simpler. Connected. The compact island, the Home panel and Dynamic Companion on a phone" width="838">
</h1>

<p align="center">
  <strong>A Dynamic Island for Windows 11, with its companion app for Android:</strong> local voice, search, files, music, coding agents, monitoring and automations in one place.
</p>

<p align="center">
  <a href="https://justkoal.github.io/Dynamic-releases/download/#windows"><b>⬇️ Download for Windows</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/download/#android"><b>⬇️ Download for Android</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/"><b>Official website</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/it/">Sito in italiano</a>
</p>

<p align="center">
  <a href="https://github.com/JustKoal/Dynamic-releases/releases/latest"><img src="https://img.shields.io/github/v/release/JustKoal/Dynamic-releases?label=version&color=0A84FF" alt="Latest version"></a>
  <img src="https://img.shields.io/badge/Windows%2011-x64-0078D4?logo=windows&logoColor=white" alt="Windows 11 x64">
  <img src="https://img.shields.io/badge/Android-10%2B-3DDC84?logo=android&logoColor=white" alt="Android 10 and later">
  <img src="https://img.shields.io/badge/speech-local-0A84FF" alt="Speech runs locally">
  <img src="https://img.shields.io/badge/updates-minisign%20verified-8A63D2" alt="Signed updates">
  <img src="https://img.shields.io/github/downloads/JustKoal/Dynamic-releases/total?label=downloads&color=blueviolet" alt="Downloads">
</p>

<p align="center">
  <a href="#video-di-presentazione">Video</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#privacy-and-local-processing">Privacy</a> ·
  <a href="#installation-and-updates">Install</a> ·
  <a href="#known-limitations">Known limitations</a> ·
  <a href="#support">Support</a>
</p>

> Dynamic is a personal Windows project. This repository hosts the public installers, the Android app, the update feeds and the source of the [official website](https://justkoal.github.io/Dynamic-releases/) (`website/`); release notes are available in English and Italian.
> The «Source code» archives that GitHub attaches automatically to every release contain only this README, the screenshots and the website, not the application code.
> Dynamic is available in English and Italian, including the installer, interface, local voice commands and Companion. The installer is not Authenticode-signed, so Windows SmartScreen may warn on first run.

## What Dynamic is

Dynamic is a Dynamic Island for Windows 11. It stays at the top of the desktop as a small, low-distraction pill and opens into a wide, low panel only when
you need it. It brings together local voice commands and dictation, a Command Palette, workspaces, unified music and audio controls, calendar, notes, timers,
messages, coding agents, AI quotas, GitHub, hardware monitoring and automations. Timers, notes, media controls and navigation are deterministic local
actions: they work without giving an AI permission to operate the PC. Speech recognition and synthesis run on the CPU, and only conversational text is
sent to the AI provider you choose.

| Platform | What it is | Get it |
|---|---|---|
| **Windows 11 x64** | The complete app | [Download for Windows](https://justkoal.github.io/Dynamic-releases/download/#windows) |
| **Android 10+** | The official [companion app](https://justkoal.github.io/Dynamic-releases/android/). It connects to Dynamic on the PC and does not replace it | [Download for Android](https://justkoal.github.io/Dynamic-releases/download/#android) |
| **iPhone, iPad, Android, browsers** | [Companion Web / PWA](https://justkoal.github.io/Dynamic-releases/companion/), served by the PC on the local network | No download |

## Video di presentazione

[Watch the 68-second tour with English subtitles](https://justkoal.github.io/Dynamic-releases/#demo) · [Guarda il video in italiano](https://justkoal.github.io/Dynamic-releases/it/#demo) · [Full presentation, 2 min 53 s](https://justkoal.github.io/Dynamic-releases/media/dynamic-promo-1080p.mp4)

The 68-second tour showcases Dynamic 0.11.3 in the OLED theme (recorded 5 December 2026; earlier clips are from Dynamic 0.11.2, 4 December 2026) at real scale on a Windows 11 desktop. It shows a local voice timer, themes, AI Chat, music controls, coding agents and the Android app with its Dashboard and Control Deck. Italian titles, English subtitles for the tour, original music and demo data.

[Historical 0.3.1 presentation (published 13 November 2026)](https://github.com/JustKoal/Dynamic-releases/releases/download/v0.3.1/Dynamic-Promo-1080p.mp4)

## Latest release: 0.11.6 — Simplification & Efficiency Update

**English.** Dynamic 0.11.6 focuses on simplification, clarity and runtime efficiency ahead of `1.0`. It retires *Shelf* cleanly (idempotent, zero-truncation migration of `shelf.json` into *Notes* with backup, native OLE drag-out moved to *Transfers*, and optional Note saving for incoming texts confirmed only once saved), merges *Music* and *Audio center* into one two-tab view (*Now playing* | *Mixer & profiles*, preserving `Ctrl+Alt+U` and fixing the English mixer “All” label), and consolidates *Connections* into *Settings → Overview*. Lazy-loading, CSS pruning (`248.57 kB`), SVG eye caching, a `0 Hz` `Condvar` voice janitor and `(hwnd, exe)` caching cut warm `compactVisible` CPU by `17.4%` and GPU by `60.9%` vs `0.11.5`. Obsolete local Whisper `.bin` files were removed, and **Dynamic for Android 0.11.6** (`versionCode 11006`) is aligned.

**Italiano.** Dynamic 0.11.6 punta su semplificazione, leggerezza ed efficienza in vista della `1.0`. Ritira *Shelf* senza perdite (migrazione automatica idempotente e senza troncamenti di `shelf.json` nelle *Note* con backup `.bak`, drag-out OLE nativo recuperato in *Trasferimenti* e salvataggio su *Note* opzionale per i testi ricevuti, confermato solo a scrittura riuscita), unifica *Musica* e *Centro audio* in due schede (*In riproduzione* | *Mixer e profili*, mantenendo `Ctrl+Alt+U` e correggendo *Tutto → All* in inglese) e accorpa *Connessioni* in *Impostazioni → Panoramica*. Caricamento dinamico, CSS ridotto (`248,57 kB`), cache SVG, janitor vocale a `0 Hz` su `Condvar` e cache `(hwnd, exe)` riducono a caldo del `17,4%` la CPU e del `60,9%` la GPU su `compactVisible` rispetto alla `0.11.5`. Rimossi i vecchi `.bin` Whisper locali inutilizzati; allineata **Dynamic per Android 0.11.6** (`versionCode 11006`).

[Windows 0.11.6](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.11.6) · [Android 0.11.6](https://github.com/JustKoal/Dynamic-releases/releases/tag/android-v0.11.6) · [Island guide](https://justkoal.github.io/Dynamic-releases/docs/island/) · [Guida all’isola](https://justkoal.github.io/Dynamic-releases/it/docs/island/) · [Android guide](https://justkoal.github.io/Dynamic-releases/android/)

<p align="center"><img src="website/src/assets/shots/v112-android-en-light.webp" alt="Dynamic app on Android, Connect to your PC screen" width="300"></p>

**Earlier releases / Versioni precedenti**

| Version | Highlights |
|---|---|
| [0.11.5 — Consolidation & Reliability Update](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.11.5) · [Android 0.11.5](https://github.com/JustKoal/Dynamic-releases/releases/tag/android-v0.11.5) | `Condvar` cursor/visibility sync, cross-DPI multi-monitor drag, 4-step tour onboarding, flat empty states, mid-transfer Companion revocation, Rust/Android CI |
| [0.11.4 — Stability & Quality Update](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.11.4) · [Android 0.11.4](https://github.com/JustKoal/Dynamic-releases/releases/tag/android-v0.11.4) | Refined 5+5 bottom bar, flat minimal Companion Web/PWA & Android with OLED theme, atomic Companion persistence, `Condvar` idle cursor wait |
| [0.11.3](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.11.3) · [0.11.2](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.11.2) · [0.11.0](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.11.0) | Dynamic Signature, 800×460 Home, 5+5 bar, full-bleed Music covers, OLED theme, multi-monitor pre-warming |
| [0.10.1](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.10.1) · [0.10.0 — Productivity Update](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.10.0) | Dynamic for Android APK, Command Palette 2.0, Workspaces, Shelf, Transfer, custom actions, backup & restore |
| [0.9.1](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.9.1) · [0.9.0 — Companion Revolution](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.9.0) | Multi-page dashboards, Control Deck, StandBy, Audio Profiles, Smart Profiles, stopwatch and Focus |
| [0.8.1](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.8.1) · [0.8.0 — Intelligence Update](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.8.0) | Agent usage, GitHub dashboard, offline dictation |
| [0.7.0 — International Update](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.7.0) | Interface, installer, voice commands and Companion in English and Italian |

The full history is in [What’s new](https://justkoal.github.io/Dynamic-releases/changelog/) · [Novità](https://justkoal.github.io/Dynamic-releases/it/changelog/).

## Screenshots

Windows screenshots use an isolated build with demo data. The Companion Web gallery uses a demonstration dashboard and the Android pairing screen comes from the signed app running in an emulator.

| | |
|---|---|
| ![Home](website/src/assets/shots/v112-en-light-home.webp)<br>**Home** with Today and quick actions | ![AI chat](website/src/assets/shots/v112-en-dark-chat.webp)<br>**AI chat** with local command suggestions |
| ![Music and Audio center](website/src/assets/shots/v116-en-oled-music-player.webp)<br>**Music & Audio** → Windows media sessions, cover, master & app volume | ![Calendar](website/src/assets/shots/v112-en-dark-calendar.webp)<br>**Calendar** → read-only ICS feeds, month and agenda |
| ![Notes](website/src/assets/shots/v112-en-light-files-notes.webp)<br>**Notes** → local, searchable, autosaved | ![Messages](website/src/assets/shots/v112-en-dark-messages.webp)<br>**Messages** → recent WhatsApp and Telegram messages with demo data |
| ![Transfers](website/src/assets/shots/v116-en-oled-transfers.webp)<br>**Transfers** → exchange files and text with paired devices or via QR | ![Today](website/src/assets/shots/v112-en-dark-day.webp)<br>**Today** → the timeline, appointments and quick timers |
| ![Coding agents](website/src/assets/shots/v112-en-dark-agents.webp)<br>**Coding agents** → Claude Code and Codex sessions, observation only | ![Settings](website/src/assets/shots/v112-en-dark-settings.webp)<br>**Settings** → categories and search on the left, content on the right |
| ![Home and bar](website/src/assets/shots/v112-en-dark-homebar.webp)<br>**Home and bar** with widget, quick actions and navigation choices | ![Notification](website/src/assets/shots/v112-notice.webp)<br>**Notifications** → events appear directly in the compact island |

![Expanded Home with destinations, agent sessions and recent demo messages](website/src/assets/shots/v112-en-dark-expanded.webp)

### Search and productivity

| Command Palette | Workspaces | Mixer & Profiles |
| --- | --- | --- |
| ![Command Palette with sample files](website/src/assets/shots/v112-en-dark-palette.webp) | ![Sample workspaces](website/src/assets/shots/v112-en-dark-workspaces.webp) | ![Music Mixer and Audio Profiles](website/src/assets/shots/v116-en-oled-music-audio.webp) |

### Agent usage, GitHub and dictation

| Usage | GitHub | Dictation |
| --- | --- | --- |
| ![Agent quotas](website/src/assets/shots/v112-en-dark-usage.webp) | ![GitHub dashboard](website/src/assets/shots/v112-en-dark-github.webp) | ![Dictation settings](website/src/assets/shots/v112-en-dark-dictation.webp) |

### Compact styles

| Premium | Capsule | Indicator |
|---|---|---|
| ![Premium style](website/src/assets/shots/v112-compact-premium.webp) | ![Capsule style](website/src/assets/shots/v112-compact-capsule.webp) | ![Indicator style](website/src/assets/shots/v112-compact-indicator.webp) |

A fourth style, **Adaptive**, changes width with the activities in progress.

### Themes

| | | |
|---|---|---|
| ![Blue theme](website/src/assets/shots/v112-it-dark-theme-blue.webp)<br>Blue | ![Violet theme](website/src/assets/shots/v112-it-dark-theme-violet.webp)<br>Violet | ![Green theme](website/src/assets/shots/v112-it-dark-theme-green.webp)<br>Green |
| ![Red theme](website/src/assets/shots/v112-it-dark-theme-red.webp)<br>Red | ![Ocean theme](website/src/assets/shots/v112-it-dark-theme-ocean.webp)<br>Ocean | ![Sunset theme](website/src/assets/shots/v112-it-dark-theme-sunset.webp)<br>Sunset |
| ![Glass theme](website/src/assets/shots/v112-it-dark-theme-glass.webp)<br>Glass (the screenshot cannot show the desktop behind it) | | |

### Dynamic Companion

Sample data only. No account, device or hardware value from a personal PC is shown.

| Gaming | Control Deck | StandBy |
| --- | --- | --- |
| ![Gaming dashboard with sample data](website/src/assets/shots/v112-companion-gaming-en.webp) | ![Control Deck editor](website/src/assets/shots/v112-companion-deck-en.webp) | ![StandBy in landscape](website/src/assets/shots/v112-companion-standby-landscape-en.webp) |

| Phone | Tablet |
|---|---|
| <img src="website/src/assets/shots/v112-companion-productivity-en.webp" alt="Productivity dashboard on a phone with clocks, timers and calendar" width="300"> | <img src="website/src/assets/shots/v112-companion-tablet-en.webp" alt="Productivity dashboard on a tablet in landscape" width="620"> |

## Features

- **The island** → a wide, low panel (800 × 460) that opens in two quick steps, a symmetric 5+5 bottom icon bar with Talk centred (Home, four chosen destinations, «More», search, Settings, expand and menu), and a header with only the date, the eyes and the Settings gear.
- **Home** → large clock, status chips for connected wireless devices (Bluetooth or USB receivers) and the AI, and three widgets: assistant or agents, now playing, timer.
- **AI assistant** → ChatGPT through *Sign in with ChatGPT* when the account plan permits it, or Gemini through your own Google AI Studio key. No automatic paid-API fallback. The chat is temporary and kept in memory only.
- **Local voice** → Parakeet Ultra speech-to-text and Piper speech synthesis, both on the CPU. A single Parakeet model detects Italian or English automatically. Choose the UI under Settings → General and the speaking voice under Settings → Voice. Serena is included and English Kristin downloads on demand.
- **Local actions** → deterministic commands for time and dates, timers, reminders, notes, calendar, music, Windows volume, folders, devices, quiet mode, notifications and navigation. AI replies are never interpreted as commands; sensitive actions ask for confirmation.
- **Music** → Windows media sessions with cover, timeline, transport and per-player volume; can open, start and close Spotify, Apple Music or TIDAL.
- **Calendar** → read-only Google/Outlook ICS feeds with recurring events, time zones, reminders and an encrypted offline cache; the month stays visible even before a calendar is connected. Creating or editing an event opens the browser.
- **Messages** → WhatsApp Web and Telegram Web, each in its own isolated WebView2 profile, with notifications and an optional DPAPI-encrypted local history.
- **Share files** → pick a file or drag it from File Explorer, start sharing and scan the QR code with your phone on the same network. While this page is open the island stays open even if you click elsewhere, so you can drag files in.
- **System monitor** → CPU, GPU/VRAM, RAM, physical-network traffic and disks from Windows APIs, with a shared 1/2/5-second sampling interval. CPU temperature can be read from MSI Afterburner or HWiNFO when their shared-memory interface is already available; Dynamic installs no driver.
- **Dynamic Companion** → multi-page local dashboards, configurable widgets, Control Deck and StandBy on phones and tablets. On Android the official app pairs with a QR code and no certificate to install. Browsers use a local Dynamic CA installed manually on the device; authorised controls include volume, microphone mute, PC timers, Do Not Disturb and quick actions. Plain HTTP remains limited to lower-risk viewing and music on trusted networks.
- **Music, Audio center and Profiles** → unified view (*Now playing* | *Mixer & profiles*, `Ctrl+Alt+U`) for Windows media sessions, cover art and transport controls, master and per-app volume, current outputs and inputs, microphone level/mute and saved Audio Profiles; Windows exposes no supported API for changing the default output.
- **Gaming mode** → during a fullscreen app or manual Gaming mode, local wake-word processing is suspended and hidden messaging WebViews are closed, then restored gradually. This reduces background processes and memory; no FPS improvement is claimed.
- **Coding agents** → optional monitoring for concurrent Claude Code and Codex sessions through local hooks; prompt and tool contents are discarded. Companion can show state and attention requests, but approvals stay on the PC.
- **Personalisation** → thirteen themes (Dynamic Original, Blue, Violet, Green, Red, Midnight, Ocean, Aurora, Sunset, Emerald, Graphite, Glass, OLED), four compact styles, island characters, docking/floating modes, multi-monitor placement and configurable shortcuts.
- **Command Palette 2.0** → files and folders from the Windows index, workspaces, notes, audio profiles and automations, plus a local calculator and unit conversions.
- **Workspaces** → open apps, folders and sites together from the page, the palette, voice, Control Deck or automations.
- **Transfer** → files, text and links between the PC and paired Companion devices over local HTTPS, confirmed on arrival; received files support direct drag-out to other apps, and received text can be copied in one click or saved to Notes.
- **Backup and restore** → selective, versioned, with a safety copy. Never credentials, keys or pairings.
- **Quick access** → Command Palette with local actions for Gaming, microphone and agents, reorderable favourites and optional shortcuts; audio centre; text-file attachments in the Chat composer.
- **Fullscreen awareness** → can hide while a fullscreen app occupies the same monitor; no overlay injection or screen capture.
- **Offline dictation** → Ctrl+Alt+W, in English or Italian, with a preview before inserting or copying the text.
- **Agent usage and GitHub** → Claude Code and Codex quotas and reset times, plus read-only Actions, builds, releases, pull requests and issues for up to eight repositories.
- **Smart Profiles** → link Focus, Gaming, apps, schedules or battery power to audio profiles, themes, Do Not Disturb and local actions.
- **Time** → timers, alarms, reminders, stopwatch with laps and Focus sessions.
- **Clipboard** → optional text history, kept in memory only and off by default.
- **Languages** → interface, speaking voice and each Companion device, independently in English or Italian.
- **Self-updating** → manual confirmation, minisign verification and preservation of the user profile.

## Privacy and local processing

| Data | Handling |
|---|---|
| Microphone audio | Processed locally and not written to disk. The optional wake word also runs locally. |
| Chat text | Sent only to the selected ChatGPT or Gemini provider, and only for messages that are not recognised local commands. |
| AI chat | Kept in memory only; gone when Dynamic closes or with **New chat**. |
| Credentials and calendar addresses | Stored with Windows DPAPI where sensitive; never placed in screenshots or diagnostics. |
| Notes, timers and histories | Kept in the user's local profile. |
| Shared files | Read from disk in chunks while a phone downloads them; never copied or uploaded anywhere. |
| Screen and other applications | Dynamic does not capture the screen, inspect app contents or inject code. |
| Chat attachments | Only text files you pick; sent as text only when you press Send, never written to disk or logs. |
| Coding-agent hooks | Observation only; prompt and tool payloads are discarded. Dynamic never approves requests for the agent. |
| Hardware and Companion | Hardware samples stay in memory. Companion sends only selected live widgets to paired devices on the private network; HTTPS tokens and permissions are device-specific, and no cloud relay is used. |

### About Share file (QR)

- A small HTTP server starts **only** when you press **Start sharing** and stops when you stop sharing, when the link expires (5–60 minutes) or when Dynamic closes.
- It listens only on the PC's private network address, serves one file at an unguessable 128-bit link, and accepts at most three connections.
- **The connection is plain HTTP, not encrypted.** Use it only on networks you trust (home or office), not on public Wi-Fi.
- There is no cloud relay: the phone must be on the same network. Guest networks with client isolation block it.
- The first time, Windows Firewall may ask for access: allow **Private networks**.

### About Dynamic Companion

- Companion is **off by default** and starts only when enabled in Settings → Companion. It binds to the PC's private LAN address on port 47613; there is no Internet exposure, UPnP or cloud relay.
- The Android app reads the fingerprint of the PC’s CA from the pairing QR (or asks you to compare it when you type a code) and trusts only that CA, for that PC. If it changes, the app disconnects until you verify it again. QR frames are decoded in memory and never saved.
- In browsers, HTTPS is configured manually: install Dynamic's public local CA on the phone/tablet, compare its fingerprint with the PC, then use the secure QR. Dynamic never installs a certificate or profile automatically.
- Pairing uses a short-lived QR secret or six-digit code. The device token is stored only as a SHA-256 hash on the PC, is bound to HTTP or HTTPS, and can be revoked immediately.
- Remote controls require HTTPS plus explicit per-device permissions. Commands use one-time identifiers; no shell, filesystem, credentials or arbitrary command execution is exposed.
- The dashboard subscribes only to data required by its current widgets and renews the live stream every five minutes. Layouts stay on the device and can be synced to the paired PC. The browser remembers the theme.
- Plain HTTP remains available on trusted networks for lower-risk information and music control; sensitive controls and PC timers are absent.

Third-party licence notices, voice attribution and the corresponding Piper source references are included with the installer.

## Installation and updates

1. Open the [latest release](https://github.com/JustKoal/Dynamic-releases/releases/latest).
2. Download **`Dynamic_x.y.z_x64-setup.exe`** (size and SHA-256 are on the [Download page](https://justkoal.github.io/Dynamic-releases/download/); Parakeet Ultra is a separate download of about 550 MB from Settings → Voice).
3. Run the installer. It installs for the current user and does not require administrator rights.
4. Follow the guided setup, or postpone it and use local features first.

**Android.** Download **`Dynamic-Companion_x.y.z.apk`** from the [Download page](https://justkoal.github.io/Dynamic-releases/download/#android), open it on the phone and allow the install. Updates are under **App updates** in the app, with a separate signed feed.

**Updates.** Dynamic checks this repository's `latest.json` shortly after startup and then periodically when automatic checks are enabled. When a newer
version is available, **Settings → About** shows it. Installation starts only after you choose it: the app downloads the installer, verifies its
minisign signature against the embedded public key, performs the per-user update and restarts. Settings and local data are retained:
profile, accounts, notes, calendars, paired devices and WebView sessions.

## Requirements

- Windows 11 x64. Windows 10 is not tested.
- A CPU with AVX2; local speech recognition is CPU-only.
- A microphone for voice features.
- Internet only for the selected AI provider, calendar downloads, updates and the optional Parakeet download.
- For conversational AI: a compatible ChatGPT account or a personal Gemini API key. Local commands work without either.
- For Share file: a phone on the same trusted local network.
- For Dynamic Companion: a phone or tablet on the same trusted private network; guest networks with client isolation will block it.
- For the Android app: Android 10 or later and Dynamic 0.10.1 or later on the PC.

## Known limitations

- The Windows Firewall prompt for Share file has not been observed on a clean PC.
- **Glass needs Windows transparency effects** to be translucent; with them off it uses an opaque smoke grey.
- **Codex hooks.** A real Codex CLI session verified delivery of `SessionStart`, `UserPromptSubmit` and `Stop` on Dynamic 0.8.1. **Settings → AI agents → Check in Codex** reports detected, enabled and trusted entries separately. In `/hooks`, review definitions that changed since approval. End-to-end use in Codex Desktop and VS Code remains to be tested. ([Guida in italiano](https://justkoal.github.io/Dynamic-releases/it/docs/troubleshooting/))
- **PawnIO (experimental, optional, off by default) is not yet validated on real hardware.** If you don't use MSI Afterburner or HWiNFO, Dynamic can read the CPU die temperature through [PawnIO](https://pawnio.eu/), if you installed it yourself: AMD Ryzen Zen–Zen 5 (Tctl/Tdie) and Intel (CPU Package). Dynamic never installs PawnIO and ships none of its modules: only when you press **Prepare** does it download the pinned official namazso/PawnIO.Modules release from GitHub, used only if the SHA-256 hashes match. Windows asks once to set up a small read-only helper in Program Files and again at each authorization (shown as an unknown publisher: no Authenticode signature). Dynamic itself never runs as administrator. Some anti-cheat software may flag kernel drivers of this kind. MSI Afterburner was verified with live shared-memory data; HWiNFO parsing was verified without completing a live HWiNFO session.
- The Android app is distributed as an APK and is not on the Play Store.
- WhatsApp group and sender details depend on what WhatsApp Web puts in its notifications.
- Human-voice accuracy, wake-word false positives, suspend/hibernate, screen readers, real-game FPS/frametime, GPU usage and a clean second PC remain unverified.
- Apple Music was not exercised for real; TIDAL releases its audio output after a few minutes of pause.
- Windows offers no public API for apps to change the default audio output: Dynamic tells you which output is in use and points to Win+Ctrl+V.
- Chat attachments accept text files only and have not been sent to a real ChatGPT or Gemini account yet.
- The installer has a valid updater minisign signature but no Authenticode certificate; SmartScreen may warn.

## Feedback & Security

Dynamic collects **no background analytics or telemetry**. Feedback stays voluntary:

- **Report a bug:** open a [Bug report](https://github.com/JustKoal/Dynamic-releases/issues/new?template=bug_report.yml) with your Dynamic version (`Settings -> About`), OS build, and steps to reproduce.
- **Share feedback or ideas:** open a [Feedback / feature request](https://github.com/JustKoal/Dynamic-releases/issues/new?template=feature_request.yml).
- **Security vulnerabilities:** **never** open a public issue — report privately via [`SECURITY.md`](SECURITY.md).

## Support

Dynamic is completely free and will stay that way. If you find it useful, you can support its development on Buy Me a Coffee. It is entirely voluntary and unlocks nothing: every feature stays available to everyone.

<a href="https://www.buymeacoffee.com/justkoal"><img src="docs/assets/support/support-dynamic.png" alt="Support Dynamic on Buy Me a Coffee" width="220" height="52"></a>

## Links

- [Official website](https://justkoal.github.io/Dynamic-releases/) · [italiano](https://justkoal.github.io/Dynamic-releases/it/)
- [Latest release and download](https://github.com/JustKoal/Dynamic-releases/releases/latest)
- [All releases, notes and checksums](https://github.com/JustKoal/Dynamic-releases/releases)
- [Android app releases](https://github.com/JustKoal/Dynamic-releases/releases/tag/android-v0.11.4)
- [Windows update feed (`latest.json`)](https://github.com/JustKoal/Dynamic-releases/releases/latest/download/latest.json)

---

<sub>Windows 11 x64 · Tauri 2 · Rust · React · TypeScript · Parakeet · Piper</sub>

## License / Licenza

Dynamic's original proprietary portions are licensed under the [Dynamic Proprietary Software License](LICENSE) ([Italiano](LICENSE.it.md)). Personal and internal professional use is free. Third-party components retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md). The GPL-licensed voice components and worker are not subject to the proprietary restrictions; their [corresponding source](https://github.com/JustKoal/Dynamic-releases/releases/tag/gpl-sources-tts-m2) is free to download.
