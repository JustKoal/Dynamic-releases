---
title: Troubleshooting
description: Solutions to the most common problems with installation, voice, AI, Companion and updates.
order: 10
icon: wrench
---

## Installation

- **SmartScreen blocks the installer**: choose **More info → Run anyway**. The installer has no Authenticode certificate yet. If you want, compare its SHA-256 with the Download page first.
- **I can't find the island**: press <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>D</kbd>, or use the Dynamic icon in the notification area. With several monitors, check **Settings → General → Monitor and position**.

## Voice

- **Dynamic doesn't hear me**: check the microphone in **Settings → Voice → Microphone** with the level test, and make sure Windows allows microphone access for desktop apps.
- **Speech recognition is unavailable**: download Parakeet Ultra in **Settings → Voice**. It requires a CPU with AVX2.
- **The wake word doesn't react during a game**: that is Gaming mode. Listening resumes when the fullscreen app closes.

## AI

- **ChatGPT is connected but cannot be used**: OpenAI did not grant plan usage to Dynamic for your account. Dynamic shows this in **Settings → AI and Chat**; you can use Gemini with your own key instead.
- **Agent sessions don't appear**: open **Settings → AI agents** and run the connection test. After an update, Codex may need `/hooks` to re-approve changed hooks.

## Companion

- **The phone can't open the page**: make sure both devices are on the same private network (not a guest network with client isolation), Companion is on, and Windows Firewall allows Dynamic on **Private networks**.
- **The browser shows a certificate warning**: complete the HTTPS steps in the [Companion guide](../companion/), including full trust on iPhone and iPad.
- **The Android app says the certificate changed**: if you regenerated the certificate, use **Add another access** on the PC and scan the new QR code. Otherwise stop and make sure you are on your own network.
- **The Android app rejects the QR code**: update Dynamic on the PC to 0.10.1 or later and create a new QR code. Codes expire after two minutes.
- **My layout disappeared**: each address (IP or `.local`) is a separate site for the browser. Open the address you used before.

## Audio

- **I can't change the default output from Dynamic**: Windows offers no supported API for that. Use <kbd>Win</kbd> <kbd>Ctrl</kbd> <kbd>V</kbd>.

## Updates

- **No update is offered**: check **Settings → About**. Updates come from the official feed on GitHub and always wait for your confirmation.

## Still stuck?

**Settings → Connections** can copy a diagnostic report of the connections. Open an issue on the [GitHub repository](https://github.com/JustKoal/Dynamic-releases/issues) and paste it after checking it contains no personal data.
