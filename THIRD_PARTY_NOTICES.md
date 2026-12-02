# Dynamic — Third-party notices / Licenze di terze parti

The Dynamic Proprietary Software License applies only to original proprietary material. Third-party components retain their own licenses. / La licenza proprietaria Dynamic si applica soltanto al materiale originale proprietario. I componenti di terze parti mantengono le rispettive licenze.

## Application / Applicazione

The following identifies key components in the v0.9.1 distribution configuration; it is not an exhaustive inventory of the installer. / Elenco dei principali componenti nella configurazione di distribuzione v0.9.1; non è un inventario esaustivo dell'installer.

| Component / Componente | Version | License / Licenza | Upstream / Fonte |
| --- | --- | --- | --- |
| Tauri | 2 | MIT OR Apache-2.0 | https://github.com/tauri-apps/tauri |
| React | 19 | MIT | https://github.com/facebook/react |
| whisper.cpp / ggml | 1.8.3 | MIT | https://github.com/ggml-org/whisper.cpp |
| Silero VAD | 6.2 | MIT | https://github.com/snakers4/silero-vad |
| Piper | 1.8.0 | GPL-3.0-or-later | https://github.com/OHF-Voice/piper1-gpl |
| eSpeak NG | bundled with Piper | GPL-3.0-or-later | https://github.com/espeak-ng/espeak-ng |
| Dynamic TTS worker | M2 | GPL-3.0-or-later | Worker source included with the TTS runtime / sorgente incluso nel runtime TTS |
| ONNX Runtime | 1.31.1 | MIT | https://github.com/microsoft/onnxruntime |
| NumPy | 2.5.4 | BSD-3-Clause and other bundled licenses | https://github.com/numpy/numpy |
| CPython | 3.14.7 | PSF-2.0 | https://www.python.org/ |
| qrcodegen | 1.8 | MIT | https://www.nayuki.io/page/qr-code-generator-library |
| hidapi (Rust, Windows native backend) | 2.6.7 | MIT | https://github.com/ruabmbua/hidapi-rs |
| logitray (adapted HID identification code) | 0.4.0 | MIT, Copyright (c) Ithilias | https://github.com/Ithilias/logitray |

The distribution configuration includes notices under `resources/licenses` and `resources/piper/licenses`. The GPL components and Dynamic's GPL worker are not subject to proprietary redistribution restrictions. Corresponding source for Piper 1.8.0 is referenced at https://github.com/OHF-Voice/piper1-gpl (tag v1.8.0); corresponding source availability for the exact distributed package must be verified for each release. / La configurazione di distribuzione include gli avvisi in tali cartelle. Le restrizioni proprietarie non si applicano ai componenti GPL e al worker GPL di Dynamic. Per ogni release va verificata la disponibilità del codice sorgente corrispondente al pacchetto effettivamente distribuito.

## Voice models and optional downloads / Modelli vocali e download opzionali

- Serena (`it_IT-serena-high`): [Piper voices](https://huggingface.co/rhasspy/piper-voices); training dataset / dataset di addestramento [serena-synthetic-it-27h by Committa](https://huggingface.co/datasets/committa/serena-synthetic-it-27h), CC BY 4.0. Synthetic audio generated with Qwen3-TTS-1.7B-Base (Apache-2.0); adapted sentences include material from Tatoeba (CC BY 2.0 FR). The model card accompanies the voice. / La scheda accompagna la voce.
- Kristin (`en_US-kristin-medium`): optional download / download opzionale; see the [model card](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/en/en_US/kristin/medium/MODEL_CARD). The repository declares MIT; recordings are described as LibriVox public-domain recordings. / Il repository dichiara MIT; le registrazioni sono indicate come di pubblico dominio.
- Parakeet Ultra Q5_K_M: [GGUF distribution](https://huggingface.co/handy-computer/parakeet-ultra-gguf), CC BY 4.0; optional download / download opzionale. Runtime [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp) 0.4.1 (MIT, bundled dependency notices).
- PawnIO is not bundled by the current distribution configuration. The user may obtain it separately from https://pawnio.eu/ and request optional official modules. / PawnIO non è incluso nella configurazione attuale; l'utente può installarlo separatamente e richiedere i moduli ufficiali opzionali.

## Website / Sito

| Component / Componente | Version | License / Licenza |
| --- | --- | --- |
| Astro | 7.4.13 | MIT |
| Marked | 18.3.0 | MIT |
| Lucide Static | 1.80.0 | ISC |
| Inter (Fontsource) | 5.3.0 | OFL-1.1 |

The [website lockfile](website/package-lock.json) identifies exact versions and declared licenses of dependencies, including build tools. It is not a substitute for the applicable full license and attribution texts. / Il lockfile identifica versioni e licenze dichiarate, inclusi gli strumenti di build, ma non sostituisce i testi e le attribuzioni richiesti.

License references / Riferimenti: [GPLv3](https://www.gnu.org/licenses/gpl-3.0.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [SIL OFL](https://openfontlicense.org/).

For questions about third-party notices or corresponding source, contact the project maintainer through this repository. / Per informazioni sulle licenze di terze parti o sul codice sorgente corrispondente, contattare il manutentore tramite questo repository.
