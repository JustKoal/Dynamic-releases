# Dynamic — Third-party notices / Componenti di terze parti

The Dynamic Proprietary Software License covers only Dynamic's own material. The components below keep their own licenses, which prevail
for them. Full texts: `THIRD-PARTY-LICENSES.txt` (published as `THIRD_PARTY_LICENSES.txt`) and, in the installation folder,
`resources/piper/licenses`.

La licenza proprietaria di Dynamic riguarda soltanto il materiale proprio di Dynamic. I componenti elencati qui sotto mantengono le
rispettive licenze, che per essi prevalgono. Testi integrali: `THIRD-PARTY-LICENSES.txt` (pubblicato come `THIRD_PARTY_LICENSES.txt`)
e, nella cartella di installazione, `resources/piper/licenses`.

## 1. Compiled into Dynamic / Compilati in Dynamic

About 290 Rust crates and 4 JavaScript packages under MIT, Apache-2.0, BSD, ISC, Zlib, Unicode, Unlicense, CC0/MIT-0, BSL-1.0 and MPL-2.0
terms. Each one is listed with its exact version, next to its license text, in `THIRD-PARTY-LICENSES.txt`.

Circa 290 crate Rust e 4 pacchetti JavaScript con licenze MIT, Apache-2.0, BSD, ISC, Zlib, Unicode, Unlicense, CC0/MIT-0, BSL-1.0 e
MPL-2.0. Ognuno è elencato con la versione esatta, accanto al testo della licenza, in `THIRD-PARTY-LICENSES.txt`.

The native edition (WinUI 3) also includes the .NET runtime (MIT, compiled into the executable by NativeAOT), the Windows App SDK and
Windows ML runtimes (Microsoft Software License Terms, redistributable files), the WebView2 SDK (BSD-3-Clause) and the Windows SDK WinRT
projection (`Microsoft.Windows.SDK.NET.Ref`, © Microsoft Corporation, distributed under the Distributable Code terms of the Microsoft Windows SDK license and its REDIST.TXT list; full terms in `THIRD-PARTY-LICENSES.txt`). Versions and full texts are in `THIRD-PARTY-LICENSES.txt`.

L'edizione nativa (WinUI 3) include anche il runtime .NET (MIT, compilato nell'eseguibile da NativeAOT), i runtime di Windows App SDK e
Windows ML (condizioni di licenza Microsoft, file ridistribuibili), l'SDK di WebView2 (BSD-3-Clause) e la proiezione WinRT dell'SDK di
Windows (`Microsoft.Windows.SDK.NET.Ref`, © Microsoft Corporation, distribuita secondo le condizioni «Distributable Code» della licenza del Windows SDK e il suo elenco REDIST.TXT; termini integrali in `THIRD-PARTY-LICENSES.txt`). Versioni e testi integrali sono in `THIRD-PARTY-LICENSES.txt`.

| Component / Componente | Version | License / Licenza | Notes / Note |
| --- | --- | --- | --- |
| Tauri (wry, tao, updater, single-instance) | 2 | MIT OR Apache-2.0 | https://github.com/tauri-apps/tauri |
| React, React DOM, scheduler, `@tauri-apps/api` | 19 / 2 | MIT; Apache-2.0 OR MIT | interface / interfaccia |
| MPL-2.0 crates: `cssparser`, `dtoa-short`, `selectors`, `option-ext` | see texts | MPL-2.0 | unmodified; source at the crates.io address shown in the texts / non modificati; sorgente all'indirizzo crates.io indicato nei testi |
| whisper.cpp / ggml | 1.8.3 | MIT | compute engine for Silero VAD only; no Whisper model is distributed / solo motore di calcolo per Silero VAD; nessun modello Whisper distribuito |
| Microsoft WebView2 SDK loader | 1.0.3800.47 | BSD-3-Clause | Copyright (C) Microsoft Corporation |
| Microsoft Visual C++ runtime | MSVC 14 | Microsoft terms / condizioni Microsoft | statically linked / collegato staticamente |
| `hidapi` (native Windows backend) | 2.6 | MIT | read-only battery level of Logitech devices / lettura della batteria |
| logitray | 0.4.0 | MIT, Copyright (c) 2026 Ithilias | one adapted function (`src/hid/scanner.rs`) and its tests / una funzione adattata e i relativi test |
| Simple Icons | — | CC0-1.0 | vector outlines of service marks, used only to identify them; names and marks belong to their owners, no affiliation / tracciati dei marchi dei servizi, usati solo per indicarli; nomi e marchi restano dei titolari, nessuna affiliazione |
| `qrcodegen` | 1.8 | MIT, Copyright (c) Project Nayuki | local QR codes / codici QR locali |

The HID++ 2.0 and CPU temperature formats follow public specifications. No code from GPL projects (for example LogitechBatteryMonitor,
k10temp) or from LibreHardwareMonitor is included. / I formati HID++ 2.0 e della temperatura CPU seguono specifiche pubbliche. Nessun
codice di progetti GPL o di LibreHardwareMonitor è incluso.

Dynamic Companion for Android includes Kotlin, AndroidX, JSpecify and ZXing under Apache-2.0. Exact runtime versions and attributions are included in the APK assets. / Dynamic Companion per Android include Kotlin, AndroidX, JSpecify e ZXing con licenza Apache-2.0. Versioni e attribuzioni sono negli asset dell’APK.

## 2. Voice runtime, a separate program / Runtime vocale, programma separato

| Component / Componente | Version | License / Licenza | Text / Testo |
| --- | --- | --- | --- |
| Piper (`piper-tts`) | 1.8.0 | GPL-3.0-or-later | `piper/licenses/piper_tts/COPYING` |
| eSpeak NG, inside Piper / incluso in Piper | `724808c5a83f9ef95fdd0db886ba7ba537ff224a` | GPL-3.0-or-later | `piper/licenses/piper_tts/COPYING` |
| Dynamic voice worker / Worker vocale di Dynamic | M2 | GPL-3.0-or-later | `piper/worker/dynamic_tts_worker.py` (source / sorgente) |
| g2pW port, libtashkeel maps, nakdimon code, inside Piper / inclusi in Piper | Piper 1.8.0 | Apache-2.0; MIT; MIT | `piper/licenses/piper_tts/licenses`, `THIRD-PARTY-LICENSES.txt` |
| ONNX Runtime | 1.31.1 | MIT | `piper/licenses/onnxruntime` |
| NumPy, with OpenBLAS and GCC runtime / con OpenBLAS e runtime GCC | 2.5.4 | BSD-3-Clause and others; GPL-3.0 WITH GCC-exception-3.1 | `piper/licenses/numpy` |
| CPython (python-build-standalone 20260901), with libffi and Microsoft runtime | 3.14.7 | PSF-2.0 and others / e altre | `piper/licenses/CPython-LICENSE.txt`, `THIRD-PARTY-LICENSES.txt` |

**Corresponding source of the GPL components / Sorgente corrispondente dei componenti GPL.** Free download, for as long as these versions
are offered / scaricabile gratuitamente finché queste versioni sono offerte:
<https://github.com/JustKoal/Dynamic-releases/releases/tag/gpl-sources-tts-m2>. It contains the exact sources of Piper 1.8.0 and eSpeak NG,
the worker, the assembly script and a tested offline build. It applies to every Dynamic version published so far. / Contiene i sorgenti
esatti di Piper 1.8.0 ed eSpeak NG, il worker, lo script di assemblaggio e una compilazione offline collaudata. Vale per tutte le versioni
di Dynamic pubblicate finora.

Dynamic does not modify Piper or eSpeak NG. It starts the worker as a separate process and exchanges text (standard input) and PCM audio
(standard output). You may use, study, modify, replace and redistribute these components under the GPL; nothing in Dynamic's license
restricts that, and Dynamic does not check them by signature or hash. / Dynamic non modifica Piper né eSpeak NG. Avvia il worker come
processo separato e scambia testo (standard input) e audio PCM (standard output). Puoi usare, studiare, modificare, sostituire e
redistribuire questi componenti secondo la GPL; nulla nella licenza di Dynamic lo limita e Dynamic non ne controlla firma o hash.

## 3. Voice models / Modelli vocali

- **Silero VAD 6.2** (`ggml-silero-v6.2.0.bin`, included / incluso) — MIT, https://github.com/snakers4/silero-vad.
- **Serena** (`it_IT-serena-high`, included / inclusa) — `rhasspy/piper-voices`, revision `b4e358ffcb232591bf73a540e70f7de528e4174a`,
  MIT repository / repository MIT. Training dataset / dataset di addestramento: «serena-synthetic-it-27h» by / di Committa
  (https://huggingface.co/datasets/committa/serena-synthetic-it-27h), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  Synthetic audio generated with Qwen3-TTS-1.7B-Base (Apache-2.0); about 90% of the sentences are adapted by the dataset author from
  [Tatoeba](https://tatoeba.org), [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/). / Audio sintetico generato con
  Qwen3-TTS-1.7B-Base (Apache-2.0); circa il 90% delle frasi è adattato dall'autore del dataset da Tatoeba, CC BY 2.0 FR.
  Model card / scheda: `voice/serena/MODEL_CARD`. Dynamic distributes the model unchanged / Dynamic distribuisce il modello senza modifiche.
- **Kristin** (`en_US-kristin-medium`, optional download / download facoltativo) — `rhasspy/piper-voices`, revision `bae641d`, MIT repository;
  trained from scratch on public-domain LibriVox recordings / addestrata da zero su registrazioni LibriVox di pubblico dominio.
  [Model card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_US/kristin/medium/MODEL_CARD).
- **Parakeet Ultra Q5_K_M** (optional download / download facoltativo) — port of / port di `moondream/parakeet-ultra` (`73175eb`), GGUF
  `handy-computer/parakeet-ultra-gguf` revision `39eeb55181f0d354fd934f06e92fd8d5037fed8e`,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Runtime [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp)
  0.4.1, MIT; its notices stay in the downloaded folder / le sue note restano nella cartella scaricata.

## 4. Installer and system components / Installer e componenti di sistema

- **Microsoft Edge WebView2 Runtime** offline installer, run only when the runtime is missing, under the Microsoft Software License Terms. /
  Installer offline, eseguito solo se il runtime manca, con le condizioni di licenza Microsoft.
- **NSIS**, zlib/libpng license; LZMA module under CPL-1.0 with the NSIS exception. / licenza zlib/libpng; modulo LZMA CPL-1.0 con eccezione NSIS.
- **Microsoft runtime components** may not be used on platforms other than Microsoft's, altered or misrepresented. / I componenti runtime
  Microsoft non possono essere usati su piattaforme diverse da quelle Microsoft, alterati o presentati in modo ingannevole.

## 5. Not distributed / Non distribuiti

- **PawnIO** — driver (GPL-2.0 with an exception for programs that only use its device-control interface), PawnIOLib (LGPL-2.1) and modules
  (`namazso/PawnIO.Modules`, LGPL-2.1-or-later, Copyright (C) namazso). Users install PawnIO themselves from https://pawnio.eu. Only on
  request Dynamic downloads the official, unmodified modules release 0.2.12 and checks its SHA-256; it talks to the driver through
  `DeviceIoControl` only. / L'utente installa PawnIO da sé. Solo su richiesta Dynamic scarica la release ufficiale 0.2.12 dei moduli, non
  modificata, e ne verifica lo SHA-256; comunica con il driver solo tramite `DeviceIoControl`.
- Claude Code, Codex, GitHub, ChatGPT, Gemini, WhatsApp, Telegram and other services keep their own terms. All trademarks belong to their
  owners. / Questi servizi mantengono le proprie condizioni. I marchi appartengono ai rispettivi titolari.

## 6. Website / Sito

Astro 7 (MIT) and Marked 18 (MIT) build the site; the published pages contain Lucide icons (ISC, portions from Feather, MIT) and the Inter
font (SIL OFL 1.1). Texts / testi: <https://justkoal.github.io/Dynamic-releases/third-party-licenses.txt>.

Questions about these notices or the corresponding source / Domande su questi avvisi o sul sorgente corrispondente:
<https://github.com/JustKoal/Dynamic-releases/issues>.
