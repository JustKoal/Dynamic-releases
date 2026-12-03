<h1 align="center">
  <img src="docs/assets/banners/dynamic-readme-banner.webp" alt="Dynamic. Your desktop. Smarter. Simpler. Connected. The compact island, the Home panel and Dynamic Companion on a phone" width="838">
</h1>

<p align="center">
  <strong>Smart desktop assistant for Windows 11:</strong> a compact Dynamic Island for AI, local voice commands, music, calendar, notes, time, messages, file sharing and coding agents.
</p>

<p align="center">
  <a href="https://github.com/JustKoal/Dynamic-releases/releases/latest"><b>⬇️ Download for Windows</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/download/#android"><b>Download for Android</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/"><b>Official website</b></a> ·
  <a href="https://justkoal.github.io/Dynamic-releases/it/">Sito in italiano</a>
</p>

<p align="center">
  <a href="https://github.com/JustKoal/Dynamic-releases/releases/latest"><img src="https://img.shields.io/github/v/release/JustKoal/Dynamic-releases?label=version&color=0A84FF" alt="Latest version"></a>
  <img src="https://img.shields.io/badge/Windows%2011-x64-0078D4?logo=windows&logoColor=white" alt="Windows 11 x64">
  <img src="https://img.shields.io/badge/speech-local-3DDC84" alt="Speech runs locally">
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

> Dynamic is a personal Windows project. This repository hosts the public installers, the update feed and the source of the [official website](https://justkoal.github.io/Dynamic-releases/) (`website/`); release notes are available in English and Italian.
> The «Source code» archives that GitHub attaches automatically to every release contain only this README, the screenshots and the website, not the application code.
> Dynamic is available in English and Italian, including the installer, interface, local voice commands and Companion. The installer is not Authenticode-signed, so Windows SmartScreen may warn on first run.

## 0.10.1 — Companion Android

**Italiano.** **Dynamic per Android** è l’app ufficiale di Companion per Android 10 e versioni successive, in APK. Inquadri il QR di Dynamic sul PC e l’associazione parte da sola: non ci sono certificati da installare, perché l’app verifica il PC con l’impronta contenuta nel codice e si fida solo di quello. Con **Aggiungi accesso** app e browser condividono dashboard, permessi e personalizzazioni. Dal menu Condividi di Android invii file e link a Trasferimenti. L’app ha aggiornamenti propri e firmati. In Companion, **Aggiorna** rilegge la pagina corrente, le azioni personalizzate si riallineano nel Control Deck e le richieste di trasferimento con più file restano leggibili.

**English.** **Dynamic for Android** is the official Companion app for Android 10 and later, as an APK. Scan the QR code shown by Dynamic on your PC and pairing starts on its own: there is no certificate to install, because the app verifies the PC with the fingerprint in the code and trusts only that PC. With **Add access**, the app and browser share the dashboard, permissions and custom settings. Send files and links to Transfers from the Android Share menu. The app has its own signed updates. In Companion, **Refresh** syncs the current page, custom actions update in Control Deck, and multi-file transfer requests stay readable.

[Note di rilascio / Release notes](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.10.1) · [App e guida](https://justkoal.github.io/Dynamic-releases/it/companion/#android) · [App and guide](https://justkoal.github.io/Dynamic-releases/companion/#android)

<p align="center"><img src="website/src/assets/shots/v101-android-setup-en.webp" alt="Dynamic app on Android, Connect to your PC screen" width="300"></p>

## 0.10.0 — Productivity Update

**Italiano.** Command Palette 2.0 trova file e cartelle dall’indice di Windows, workspace, note e azioni, con calcolatrice e conversioni locali. I **Workspace** aprono insieme app, cartelle e siti. La **Shelf** tiene a portata di mano file, collegamenti e testi senza copiarli né spostarli. **Transfer** scambia file e testi con i dispositivi Companion associati su HTTPS locale, con conferma a ogni arrivo. Le azioni personalizzate del PC compaiono nella dashboard dei dispositivi scelti. **Backup e ripristino** esclude credenziali e associazioni. Corretti i due trattini bianchi agli angoli della notch durante il trascinamento.

**English.** Command Palette 2.0 finds files and folders from the Windows index, workspaces, notes and actions, with a local calculator and conversions. **Workspaces** open apps, folders and sites together. The **Shelf** keeps files, links and text at hand without copying or moving them. **Transfer** exchanges files and text with paired Companion devices over local HTTPS, with a confirmation for every arrival. Custom PC actions appear on the dashboard of the devices you choose. **Backup and restore** excludes credentials and pairings. The two white marks at the notch corners while dragging are gone.

[Note di rilascio / Release notes](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.10.0) · [Guida Produttività](https://justkoal.github.io/Dynamic-releases/it/docs/productivity/) · [Productivity guide](https://justkoal.github.io/Dynamic-releases/docs/productivity/)

| Command Palette | Workspaces | Shelf | Transfer |
| --- | --- | --- | --- |
| ![Command Palette with sample files](website/src/assets/shots/v100-palette-en.webp) | ![Sample workspaces](website/src/assets/shots/v100-workspaces-en.webp) | ![Shelf with sample items](website/src/assets/shots/v100-shelf-en.webp) | ![Transfers with sample data](website/src/assets/shots/v100-transfer-en.webp) |

Schermate con dati dimostrativi / Screenshots with sample data.

## 0.9.1 — Companion Revolution

**Italiano.** In **Agenti → Utilizzo**, Dynamic riconosce una status line Claude Code già collegata, mostra l’ultimo aggiornamento e mantiene le quote valide quando manca una delle due finestre. La ricezione delle quote è verificata nel terminale. Resta da verificare dopo una risposta riuscita nel pannello grafico di VS Code.

**English.** **Agents → Usage** recognizes a connected Claude Code status line, shows the last update, and keeps valid limits when a report omits a window. Quota delivery is verified in the terminal. It remains to be verified after a successful response in the graphical VS Code panel.

[Note di rilascio / Release notes](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.9.1)

## 0.9.0 — Companion Revolution

**Italiano.** Companion 2.0 aggiunge dashboard multipagina, modelli e widget modificabili. Control Deck riunisce le azioni concesse dal PC. Profili audio, Smart Profiles, cronometro e Focus rendono più rapide le attività ricorrenti. StandBy mostra orologi e widget su telefono o tablet. Il profilo Risparmio riduce il campionamento hardware a batteria.

**English.** Companion 2.0 adds multi-page dashboards, templates and editable widgets. Control Deck groups actions granted by the PC. Audio Profiles, Smart Profiles, the stopwatch and Focus make recurring tasks easier. StandBy shows clocks and widgets on phones and tablets. Power saving slows hardware sampling on battery.

[Note di rilascio / Release notes](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.9.0) · [Guida Companion](https://justkoal.github.io/Dynamic-releases/it/docs/companion/) · [Companion guide](https://justkoal.github.io/Dynamic-releases/docs/companion/)



| Gaming | Control Deck | StandBy |
| --- | --- | --- |
| ![Gaming dashboard with sample data](website/src/assets/shots/v090-gaming-en.webp) | ![Control Deck editor](website/src/assets/shots/v090-deck-en.webp) | ![StandBy in landscape](website/src/assets/shots/v090-standby-en.webp) |

Schermate di Companion con dati dimostrativi / Companion screenshots with sample data.

## 0.8.1 — Intelligence Update

**Italiano.** Corregge l’esecuzione degli hook Codex quando la shell di sessione è PowerShell e i falsi avvisi di approvazione. In **Impostazioni → Agenti AI → Verifica in Codex** puoi vedere le voci rilevate, abilitate e autorizzate, oltre all’ultimo evento ricevuto da Dynamic.

**English.** Fixes Codex hook execution when the session shell is PowerShell and removes false approval warnings. **Settings → AI Agents → Check in Codex** shows detected, enabled and trusted hooks, plus the last event received by Dynamic.

[Note di rilascio / Release notes](https://github.com/JustKoal/Dynamic-releases/releases/tag/v0.8.1)

## 0.8.0 — Intelligence Update

### Italiano

- **Utilizzo degli agenti.** Controlla quote a 5 ore e settimanali, ripristini, modello, contesto e token quando disponibili. Attiva avvisi e storico locale facoltativo. Le quote compaiono anche in Home e nel widget Agenti di Companion.
- **Dashboard GitHub.** Segui Actions, build, deployment, release, pull request e issue di un massimo di otto repository, anche privati. Accesso guidato dal browser o token personale a grana fine. Permessi di sola lettura.
- **Dynamic Dictation.** Detta offline in italiano o inglese con Ctrl+Alt+W. Rivedi il testo e scegli se inserirlo nell’app di partenza o copiarlo.

Leggi le [funzionalità e limitazioni](https://justkoal.github.io/Dynamic-releases/it/features/#usage).

| Utilizzo | GitHub | Dettatura |
| --- | --- | --- |
| ![Quote degli agenti](docs/assets/screenshots/v080-usage-it.webp) | ![Dashboard GitHub](docs/assets/screenshots/v080-github-it.webp) | ![Impostazioni della dettatura](docs/assets/screenshots/v080-dictation-it.webp) |

Schermate del simulatore con dati dimostrativi.

### English

- **Agent usage.** See five-hour and weekly quotas, reset times, model, context and tokens when available. Enable optional alerts and local history. Quotas also appear on Home and in the Companion Agents widget.
- **GitHub dashboard.** Follow Actions, builds, deployments, releases, pull requests and issues across up to eight repositories, including private ones. Use browser-based sign-in or a fine-grained personal access token. Access is read-only.
- **Dynamic Dictation.** Dictate offline in English or Italian with Ctrl+Alt+W. Edit the preview, then insert the text into the original app or copy it.

See the [features and limitations](https://justkoal.github.io/Dynamic-releases/features/#usage).

| Usage | GitHub | Dictation |
| --- | --- | --- |
| ![Agent quotas](docs/assets/screenshots/v080-usage-en.webp) | ![GitHub dashboard](docs/assets/screenshots/v080-github-en.webp) | ![Dictation settings](docs/assets/screenshots/v080-dictation-en.webp) |

Screenshots from the app simulator with demo data.

## Video di presentazione

https://github.com/user-attachments/assets/b37ec616-2c2f-47a2-8128-6f80117dc915

<p align="center">
  <a href="https://github.com/JustKoal/Dynamic-releases/releases/download/v0.3.1/Dynamic-Promo-1080p.mp4"><b>⬇️ Full presentation video (2 min 9 s)</b></a>: 1920 × 1080 · 60 fps · MP4, 48.9 MB, attached to the v0.3.1 release
</p>

A tour of Dynamic 0.3.1 (the player above is a 52-second cut): Dynamic at real size on a Windows 11 desktop, the island opening,
a local voice command that sets a timer, Home and themes, ChatGPT/Gemini chat, music and Share file by QR. The full video also covers the offline voice
assistant, productivity tools, messages and devices, and settings. The interface is recreated from the native V7 build with synthetic data.
Italian titles, original music.

## What Dynamic is

Dynamic stays at the top of the desktop as a small, low-distraction pill and opens into a wide, low panel only when you need it. It combines an AI chat
with local, deterministic actions: timers, reminders, notes, calendar, media controls and navigation work without giving the AI permission to operate
the PC. Speech recognition and synthesis run locally on the CPU; only conversational text is sent to the AI provider you choose.

**Dynamic 0.3.0 introduced the V7 interface:** a wider and lower panel with an icon bar at the bottom, a clock-first Home with three widgets, a faster
two-step opening (width, then height), twelve themes including the new smoke-grey **Glass**, horizontal Settings and the new **Share file** feature.
Your profile from 0.2.x is kept: accounts, messages, preferences, themes, notes, calendar, reminders, voice settings, shortcuts and agents.

**Dynamic 0.4.1 adds hardware monitoring and local companion controls:** a System page for CPU, GPU, RAM, network and disks, optional CPU temperature
from MSI Afterburner or HWiNFO shared memory, an expanded audio centre, gaming resource suspension and an evolving phone/tablet dashboard with eight
customisable widgets. Companion is local-network only and off by default.

**Dynamic 0.6.0 secures and expands Companion:** optional HTTPS signed by a local Dynamic CA, per-device permissions, remote volume and microphone
controls, PC timers, Do Not Disturb and quick actions. The Command Palette gains Gaming, microphone and agent actions; Companion can show concurrent
Claude Code and Codex sessions. Agent approvals remain on the PC.

## Screenshots

All screenshots are taken from the native Windows build with a separate test profile and synthetic data (test media player, sample calendar, sample
agent sessions). No personal account, conversation or device appears.

| | |
|---|---|
| ![Home](docs/assets/screenshots/v7-02-home.webp)<br>**Home** → clock, status and three live widgets | ![Chat](docs/assets/screenshots/v7-03-chat.webp)<br>**Chat** → local commands answer even with no AI connected |
| ![Music](docs/assets/screenshots/v7-04-music.webp)<br>**Music** → Windows media sessions with cover, timeline and volume | ![Calendar](docs/assets/screenshots/v7-05-calendar.webp)<br>**Calendar** → read-only ICS feeds, month and agenda |
| ![Notes](docs/assets/screenshots/v7-06-notes.webp)<br>**Notes** → local, searchable, autosaved | ![Messages](docs/assets/screenshots/v7-07-messages.webp)<br>**Messages** → WhatsApp and Telegram in one place (shown not connected) |
| ![Share file](docs/assets/screenshots/v7-08-share.webp)<br>**Share file** → send a file from the PC to your phone on the local network with a QR code | ![Time](docs/assets/screenshots/v7-09-tempo.webp)<br>**Time** → timers, alarms and reminders |
| ![Coding agents](docs/assets/screenshots/v7-10-agents.webp)<br>**Coding agents** → Claude Code and Codex sessions, observation only | ![Settings](docs/assets/screenshots/v7-11-settings.webp)<br>**Settings** → categories and search on the left, content on the right |
| ![Appearance](docs/assets/screenshots/v7-12-settings-appearance.webp)<br>**Personalisation** → twelve themes, island shape and character | ![Notification](docs/assets/screenshots/v7-13-notice.webp)<br>**Notifications** → events appear directly in the compact island |

### Compact styles

| Premium | Capsule | Indicator |
|---|---|---|
| ![Premium style](docs/assets/screenshots/v7-01-compact.webp) | ![Capsule style](docs/assets/screenshots/v7-14-notch-capsule.webp) | ![Indicator style](docs/assets/screenshots/v7-15-notch-indicator.webp) |

A fourth style, **Adaptive**, changes width with the activities in progress.

### Themes

| | | |
|---|---|---|
| ![Blue theme](docs/assets/screenshots/v7-20-theme-blue.webp)<br>Blue | ![Violet theme](docs/assets/screenshots/v7-20-theme-violet.webp)<br>Violet | ![Green theme](docs/assets/screenshots/v7-20-theme-green.webp)<br>Green |
| ![Red theme](docs/assets/screenshots/v7-20-theme-red.webp)<br>Red | ![Ocean theme](docs/assets/screenshots/v7-20-theme-ocean.webp)<br>Ocean | ![Sunset theme](docs/assets/screenshots/v7-20-theme-sunset.webp)<br>Sunset |
| ![Glass theme](docs/assets/screenshots/v7-20-theme-glass.webp)<br>Glass (the screenshot cannot show the desktop behind it) | | |

### Dynamic Companion 0.6.0

Synthetic demo data only; no account, device or hardware value from the development PC is shown. Since 0.6.2 the landscape dashboard (rotated phones and tablets) packs widgets without gaps and keeps your saved order; portrait is unchanged.

| Phone | Tablet |
|---|---|
| <img src="docs/assets/screenshots/v7-30-companion-phone.webp" alt="Dynamic Companion on a phone with HTTPS, hardware, coding agents, quick actions, audio controls, PC timers, music and batteries" width="320"> | <img src="docs/assets/screenshots/v7-31-companion-tablet.webp" alt="Dynamic Companion responsive tablet dashboard with concurrent coding agents, quick actions, audio controls and PC timers" width="640"> |

## Features

- **V7 interface** → a wide, low panel (860 × 440) that opens in two quick steps, an icon bar at the bottom with up to nine sections of your choice plus «More», search and the microphone, and a header with only the date, the eyes and the Settings gear.
- **Home** → large clock, status chips for connected wireless devices (Bluetooth or USB receivers) and the AI, and three widgets: assistant or agents, now playing, timer.
- **AI assistant** → ChatGPT through *Sign in with ChatGPT* when the account plan permits it, or Gemini through your own Google AI Studio key. No automatic paid-API fallback. The chat is temporary and kept in memory only.
- **Local voice** → Parakeet Ultra speech-to-text and Piper speech synthesis, both on the CPU. A single Parakeet model detects Italian or English automatically. Choose the UI under Settings → General and the speaking voice under Settings → Voice. Serena is included and English Kristin downloads on demand.
- **Local actions** → deterministic commands for time and dates, timers, reminders, notes, calendar, music, Windows volume, folders, devices, quiet mode, notifications and navigation. AI replies are never interpreted as commands; sensitive actions ask for confirmation.
- **Music** → Windows media sessions with cover, timeline, transport and per-player volume; can open, start and close Spotify, Apple Music or TIDAL.
- **Calendar** → read-only Google/Outlook ICS feeds with recurring events, time zones, reminders and an encrypted offline cache; the month stays visible even before a calendar is connected. Creating or editing an event opens the browser.
- **Messages** → WhatsApp Web and Telegram Web, each in its own isolated WebView2 profile, with notifications and an optional DPAPI-encrypted local history.
- **Share file** → pick a file or drag it from File Explorer, start sharing and scan the QR code with your phone on the same network. While this page is open the island stays open even if you click elsewhere, so you can drag files in.
- **System monitor** → CPU, GPU/VRAM, RAM, physical-network traffic and disks from Windows APIs, with a shared 1/2/5-second sampling interval. CPU temperature can be read from MSI Afterburner or HWiNFO when their shared-memory interface is already available; Dynamic installs no driver.
- **Dynamic Companion** → multi-page local dashboards, configurable widgets, Control Deck and StandBy on phones and tablets. On Android the official app pairs with a QR code and no certificate to install. Browsers use a local Dynamic CA installed manually on the device; authorised controls include volume, microphone mute, PC timers, Do Not Disturb and quick actions. Plain HTTP remains limited to lower-risk viewing and music on trusted networks.
- **Audio centre** → master and per-app volume, current outputs and inputs, and microphone level/mute through Windows audio sessions; Windows exposes no supported API for changing the default output.
- **Gaming resource controls** → while the existing Gaming Boost signal is active, local wake-word processing is suspended and hidden messaging WebViews are closed, then restored gradually. This reduces background processes and memory; no FPS improvement is claimed.
- **Coding agents** → optional monitoring for concurrent Claude Code and Codex sessions through local hooks; prompt and tool contents are discarded. Companion can show state and attention requests, but approvals stay on the PC.
- **Personalisation** → twelve themes (Dynamic Original, Blue, Violet, Green, Red, Midnight, Ocean, Aurora, Sunset, Emerald, Graphite, Glass), four compact styles, island characters, docking/floating modes, multi-monitor placement and configurable shortcuts.
- **Command Palette 2.0** → files and folders from the Windows index, workspaces, notes, audio profiles and automations, plus a local calculator and unit conversions.
- **Workspaces** → open apps, folders and sites together from the page, the palette, voice, Control Deck or automations.
- **Shelf** → a temporary place for files, links and text. Files stay where they are.
- **Transfer** → files, text and links between the PC and paired Companion devices over local HTTPS, confirmed on arrival.
- **Backup and restore** → selective, versioned, with a safety copy. Never credentials, keys or pairings.
- **Quick access** → Command Palette with local actions for Gaming, microphone and agents, reorderable favourites and optional shortcuts; audio centre; text-file attachments in the Chat composer.
- **Fullscreen awareness** → can hide while a fullscreen app occupies the same monitor; no overlay injection or screen capture.
- **Self-updating** → manual confirmation, minisign verification and preservation of the user profile.

## Privacy and local processing

| Data | Handling |
|---|---|
| Microphone audio | Processed locally and not written to disk. The optional wake word also runs locally. |
| Chat text | Sent only to the selected ChatGPT or Gemini provider, and only for messages that are not recognised local commands. |
| AI chat | Kept in memory only; gone when Dynamic closes or with **Nuova chat**. |
| Credentials and calendar addresses | Stored with Windows DPAPI where sensitive; never placed in screenshots or diagnostics. |
| Notes, timers and histories | Kept in the user's local profile. |
| Shared files | Read from disk in chunks while a phone downloads them; never copied or uploaded anywhere. |
| Screen and other applications | Dynamic does not capture the screen, inspect app contents or inject code. |
| Chat attachments | Only text files you pick; sent as text only when you press Send, never written to disk or logs. |
| Coding-agent hooks | Observation only; prompt and tool payloads are discarded. Dynamic never approves requests for the agent. |
| Hardware and Companion | Hardware samples stay in memory. Companion sends only selected live widgets to paired devices on the private network; HTTPS tokens and permissions are device-specific, and no cloud relay is used. |

### About Share file (QR)

- A small HTTP server starts **only** when you press «Avvia condivisione» and stops when you stop sharing, when the link expires (5–60 minutes) or when Dynamic closes.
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
2. Download **`Dynamic_x.y.z_x64-setup.exe`** (about 412 MiB; Parakeet Ultra is a separate 550 MB download from Settings → Voice).
3. Run the installer. It installs for the current user and does not require administrator rights.
4. Follow the guided setup, or postpone it and use local features first.

**Android.** Download **`Dynamic-Companion_x.y.z.apk`** from the [Download page](https://justkoal.github.io/Dynamic-releases/download/#android), open it on the phone and allow the install. Updates are under **App updates** in the app, with a separate signed feed.

**Updates.** Dynamic checks this repository's `latest.json` shortly after startup and then periodically when automatic checks are enabled. When a newer
version is available, Settings → Information shows it. Installation starts only after you choose it: the app downloads the installer, verifies its
minisign signature against the embedded public key, performs the per-user update and restarts. Settings and local data are retained — updating from
0.4.1 to 0.6.0 keeps the existing profile, settings, accounts, notes, calendars, paired devices and WebView sessions.

## Requirements

- Windows 11 x64. Windows 10 is not tested.
- A CPU with AVX2; local speech recognition is CPU-only.
- A microphone for voice features.
- Internet only for the selected AI provider, calendar downloads, updates and the optional Parakeet download.
- For conversational AI: a compatible ChatGPT account or a personal Gemini API key. Local commands work without either.
- For Share file: a phone on the same trusted local network.
- For Dynamic Companion: a phone or tablet on the same trusted private network; guest networks with client isolation will block it.
- For the Android app: Android 10 or later and Dynamic 0.10.1 on the PC.

## Known limitations

- The Windows Firewall prompt for Share file has not been observed on a clean PC.
- **Glass needs Windows transparency effects** to be translucent; with them off it uses an opaque smoke grey.
- **Codex hooks.** A real Codex CLI session verified delivery of `SessionStart`, `UserPromptSubmit` and `Stop` on Dynamic 0.8.1. **Settings → AI Agents → Check in Codex** reports detected, enabled and trusted entries separately. In `/hooks`, review definitions that changed since approval. End-to-end use in Codex Desktop and VS Code remains to be tested.
- **Hook Codex.** Una sessione reale di Codex CLI ha verificato la ricezione di `SessionStart`, `UserPromptSubmit` e `Stop` su Dynamic 0.8.1. **Impostazioni → Agenti AI → Verifica in Codex** distingue le voci rilevate, abilitate e autorizzate. Rivedi in `/hooks` le definizioni cambiate dopo l’approvazione. Restano da verificare Codex Desktop e VS Code.
- **PawnIO (experimental, optional, off by default) is not yet validated on real hardware.** If you don't use MSI Afterburner or HWiNFO, Dynamic 0.6.3 can read the CPU die temperature through [PawnIO](https://pawnio.eu/), if you installed it yourself: AMD Ryzen Zen–Zen 5 (Tctl/Tdie) and Intel (CPU Package). Dynamic never installs PawnIO and ships none of its modules: only when you press «Predisponi» does it download the pinned official namazso/PawnIO.Modules release from GitHub, used only if the SHA-256 hashes match. Windows asks once to set up a small read-only helper in Program Files and again at each authorization (shown as an unknown publisher: no Authenticode signature). Dynamic itself never runs as administrator. Some anti-cheat software may flag kernel drivers of this kind. MSI Afterburner was verified with live shared-memory data; HWiNFO parsing was verified without completing a live HWiNFO session.
- The Android app is distributed as an APK and is not on the Play Store.
- WhatsApp group and sender details depend on what WhatsApp Web puts in its notifications.
- Human-voice accuracy, wake-word false positives, suspend/hibernate, screen readers, real-game FPS/frametime, GPU usage and a clean second PC remain unverified.
- Apple Music was not exercised for real; TIDAL releases its audio output after a few minutes of pause.
- Windows offers no public API for apps to change the default audio output: Dynamic tells you which output is in use and points to Win+Ctrl+V.
- Chat attachments accept text files only and have not been sent to a real ChatGPT or Gemini account yet.
- The installer has a valid updater minisign signature but no Authenticode certificate; SmartScreen may warn.

## Novità della 0.7.0

Interfaccia e installer in italiano e inglese, lingua dell’interfaccia e della sintesi indipendenti, riconoscimento automatico del parlato e comandi locali M9 bilingue. Serena è inclusa e Kristin si scarica su richiesta. Ogni dispositivo Companion ricorda la propria lingua. [Guida in italiano](https://justkoal.github.io/Dynamic-releases/it/).

## Support

Dynamic is completely free and will stay that way. If you find it useful, you can support its development on Buy Me a Coffee. It is entirely voluntary and unlocks nothing: every feature stays available to everyone.

<a href="https://www.buymeacoffee.com/justkoal"><img src="docs/assets/support/support-dynamic.png" alt="Support Dynamic on Buy Me a Coffee" width="220" height="52"></a>

## Links

- [Official website](https://justkoal.github.io/Dynamic-releases/) · [italiano](https://justkoal.github.io/Dynamic-releases/it/)
- [Latest release and download](https://github.com/JustKoal/Dynamic-releases/releases/latest)
- [All releases, notes and checksums](https://github.com/JustKoal/Dynamic-releases/releases)
- [Android app releases](https://github.com/JustKoal/Dynamic-releases/releases/tag/android-v0.10.1)
- [Update feed (`latest.json`)](https://github.com/JustKoal/Dynamic-releases/releases/latest/download/latest.json)

---

<sub>Windows 11 x64 · Tauri 2 · Rust · React · TypeScript · Parakeet · Piper</sub>

## License / Licenza

Dynamic's original proprietary portions are licensed under the [Dynamic Proprietary Software License](LICENSE) ([Italiano](LICENSE.it.md)). Personal and internal professional use is free. Third-party components retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md). The GPL-licensed voice components and worker are not subject to the proprietary restrictions; their [corresponding source](https://github.com/JustKoal/Dynamic-releases/releases/tag/gpl-sources-tts-m2) is free to download.
