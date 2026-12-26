---
title: Assistente vocale
description: Configura il microfono, il modello vocale locale e la parola di attivazione «Ehi Dynamic» o «Hey Dynamic».
order: 4
icon: mic
---

Riconoscimento e sintesi vocale funzionano in locale sulla CPU. L'audio del microfono non viene mai salvato su disco. I comandi vocali sono disponibili in italiano e inglese. Un unico modello Parakeet riconosce automaticamente la lingua parlata.

## Configurazione

1. Apri **Impostazioni → Voce**.
2. In **Microfono** scegli il microfono e usa la prova del livello.
3. In **Riconoscimento vocale** scarica **Parakeet Ultra** (circa 550 MB, da Hugging Face). Funziona sulla CPU e richiede AVX2.
4. Facoltativo: attiva la parola di attivazione **«Ehi Dynamic»** in **Attivazione vocale**. Puoi dire anche **«Hey Dynamic»**. Entrambe le frasi vengono elaborate in locale.
5. In **Impostazioni → Voce** scegli la sintesi indipendentemente dall’interfaccia. Serena (italiano) è inclusa. Scarica Kristin (inglese) su richiesta. Dynamic verifica i file e consente di rimuovere la voce scaricata.

## Parlare con Dynamic

- Premi il microfono nella barra di icone, usa <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>V</kbd> dopo averla attivata, oppure di' «Ehi Dynamic».
- I comandi locali (timer, promemoria, note, calendario, musica, volume, cartelle, dispositivi, modalità silenziosa e navigazione) sono gestiti da Dynamic e non vengono mai inviati a un'AI.
- Tutto il resto va al provider AI scelto, solo come testo.
- Tutto avviene nella notch: ascolto, revisione, conferma e risposta. L’app che stai usando mantiene il focus.
- Le frasi sentite bene partono da sole. Se qualcosa non è chiaro, Dynamic indica la parola meno certa e ti lascia correggere o annullare.
- Le azioni sensibili chiedono conferma.
- Per annullare una richiesta premi **Annulla** o usa di nuovo la scorciatoia dell’ascolto, anche da un’altra app. Un’azione già partita non si può ritirare.
- Il riconoscimento può sbagliare: il risultato dipende da voce, microfono e rumore.

Esempi: «Imposta un timer di 10 minuti», «Metti in pausa la musica», «Apri le note».

## Memoria e giochi

I modelli vocali vengono rilasciati quando l'ascolto è in pausa. Durante un gioco a schermo intero la parola di attivazione va in pausa da sola e il microfono si chiude (vedi [Modalità Gaming](../gaming-mode/)).

## Dynamic Dictation

Detta offline in italiano o inglese con Ctrl+Alt+W. Rivedi il testo e scegli se inserirlo nell’app di partenza o copiarlo.

Attiva la funzione in Impostazioni → Voce. L’inserimento è disponibile una volta per anteprima entro dieci minuti, nelle app compatibili. Nelle app elevate, usa Copia. La dettatura è sospesa in gioco. A capo e Tab diventano spazi nell’inserimento diretto.
