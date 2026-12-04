---
title: Dynamic Companion and Android
description: Set up the Android app or Companion in a browser, with dashboards, Control Deck, StandBy and HTTPS on the same network as your PC.
order: 7
icon: smartphone
---

Companion is a web page served by Dynamic on your PC and opened in the browser of a phone, tablet or another computer **on the same private network**. On Android you can also use the [official app](#android-app), which is a companion to Dynamic on the PC and does not replace it. There is no cloud service. It is off by default.

## Turn it on and pair

1. On the PC, open **Settings → Phone and tablet** and turn it on. The first time, Windows Firewall may ask for access: allow **Private networks**.
2. On the phone or tablet, scan the QR code, or open the address shown and type the six-digit code. Codes expire after two minutes and work once.
3. The dashboard opens. Keep using the same address (the IP or `<pc-name>.local`) to keep your pairing and layout: for the browser each address is a different site.

**Refresh Companion** in the header syncs the dashboard, actions and transfers without leaving the page. Custom actions update in Control Deck when the catalog changes or the connection returns.

## Android app

You need Android 10 or later and Dynamic 0.10.1 or later on the PC.

1. Download the APK from the [Download page](../../download/#android) and install it.
2. On the PC, open **Settings → Phone and tablet** and choose **Connect phone**. If you already use Companion in a browser on that phone, open **Access** on that device and choose **Reconnect**: the dashboard, permissions and custom settings stay shared.
3. In the app, tap **Scan QR code** and point the camera at the code. Pairing starts on its own. There is no certificate to install.

**Without the camera**: enter the secure address and the six-digit code. The app shows the certificate fingerprint. Confirm only if it matches the one in **Settings → Phone and tablet** on the PC.

The app trusts only the certificate of the paired PC. If the certificate changes, for example after regenerating it, the app disconnects and asks you to verify it again: use **Reconnect** and scan the new QR code. Send files and links to Transfers from the Android Share menu. Check for new versions under **App updates**. Android always asks for confirmation.

## Secure connection (HTTPS)

Remote controls need HTTPS. Dynamic creates a local certificate authority (CA) that can sign only local names and private addresses.

**iPhone and iPad**

1. On the PC, open **Settings → Phone and tablet → Set up iPhone or iPad** and scan the QR code.
2. In Safari, download the profile. It contains only the public certificate.
3. In **Settings → Profile Downloaded**, compare the SHA-256 fingerprint with the one shown on the PC, then install.
4. Go to **General → About → Certificate Trust Settings** and enable full trust for your PC's Dynamic CA ([Apple guide](https://support.apple.com/en-us/102390)).
5. Open the HTTPS address shown on the PC. It should load without warnings.

**Browsers on Android and other devices**: download the `.cer` certificate from the secure-connection guide, compare the fingerprint, install it as a CA certificate in the system security settings, then open the HTTPS address.

Tapping through a browser warning does not create lasting trust. Dynamic never installs certificates or profiles for you.

## Add to the Home screen

From the HTTPS page, use **Share → Add to Home Screen** in Safari, or **Add to Home screen** from the Chrome menu on Android. A shortcut created earlier may keep the old icon.

## Pages and widgets
Open the page selector and create a dashboard, starting from a Gaming, Developer, Audio, Productivity or PC Control template if you like. In edit mode, rearrange, resize and stack widgets. Use import and export to transfer configurations. On the PC, open **Settings → Phone and tablet** to manage paired dashboards. With the same browser and address, an old layout becomes the first Dashboard page.

## Control Deck and permissions
Add buttons and folders in the **Control Deck** widget. On the PC, choose which actions each device can run. Volume, microphone, timers and other protected controls require HTTPS and the corresponding permissions. Apps, folders and sites appear only as PC-approved shortcuts. Revoke access in **Settings → Phone and tablet**.

## Custom actions on the dashboard
On the PC, open **Settings → Phone and tablet → Custom actions**, create a shortcut to an app, folder or site and choose the devices. On the dashboard use **Add → Custom actions**. Granted workspaces and audio profiles are there too. You can change name, icon, colour and size. Changes made on the PC arrive without pairing again. A deleted or revoked action stays disabled until you remove it.

## Several accesses for one device
A device can have up to four accesses, such as the browser and the app added to the Home screen. Each one is revoked on its own. From the PC you can add an access with a QR code, code or address, and merge two entries for the same device: only the permissions they share remain.

## Transfers
See the [Productivity](../productivity/) guide to exchange files, text and links.

## StandBy
Open it from the dashboard. Choose up to three widgets, clocks and Night mode. The screen can stay awake in supported browsers, subject to system limits. StandBy pauses updates while the page is hidden.

## Language
In Companion settings, choose **Language** to use English or Italian. The choice is saved on that device. Quick-action results follow the Companion language even when the PC uses the other language.

## Good to know

- Guest networks with client isolation block Companion.
- The page has no service worker, so it does not work offline.

## Agent usage

The Agents widget shows the active Claude Code and Codex limits received on the PC and hides expired windows. Check the last update and status line state under **Agents → Usage** on the PC.
