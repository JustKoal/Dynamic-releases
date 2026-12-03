---
title: Dynamic Companion 2.0
description: Configura dashboard, Control Deck, StandBy e HTTPS su telefono o tablet nella stessa rete del PC.
order: 7
icon: smartphone
---

Nelle impostazioni di Companion scegli **Lingua** per usare italiano o inglese. La scelta viene salvata sul dispositivo. Gli esiti delle azioni rapide seguono la lingua di Companion anche se il PC usa l’altra.

Companion è una pagina web servita da Dynamic sul tuo PC e aperta nel browser di uno smartphone, di un tablet o di un altro computer **sulla stessa rete privata**. Su Android puoi usare anche l’[app ufficiale](#app-per-android). Nessun servizio cloud. È spento di default.

## Attivazione e associazione

1. Sul PC apri **Impostazioni → Companion** e attivalo. La prima volta Windows Firewall può chiedere l'accesso: consenti le **reti private**.
2. Sullo smartphone o sul tablet inquadra il QR, oppure apri l'indirizzo mostrato e digita il codice a sei cifre. I codici scadono dopo due minuti e valgono una sola volta.
3. Si apre la dashboard. Usa sempre lo stesso indirizzo (l'IP o `<nome-del-pc>.local`) per conservare associazione e layout: per il browser ogni indirizzo è un sito diverso.

**Aggiorna Companion** nell’intestazione rilegge dashboard, azioni e trasferimenti senza uscire dalla pagina. Le azioni personalizzate si aggiornano nel Control Deck quando cambia il catalogo o torna la connessione.

## App per Android

Serve Android 10 o successivo e Dynamic 0.10.1 sul PC.

1. Scarica l’APK dalla [pagina Download](../../download/#android) e installalo.
2. Sul PC apri **Impostazioni → Companion** e premi **Associa un dispositivo**. Se usi già Companion nel browser dello stesso telefono, scegli **Aggiungi accesso** su quel dispositivo: dashboard, permessi e personalizzazioni restano condivisi.
3. Nell’app tocca **Scansiona QR** e inquadra il codice. L’associazione parte da sola. Non ci sono certificati da installare.

**Senza fotocamera**: scrivi l’indirizzo sicuro e il codice a sei cifre. L’app mostra l’impronta del certificato. Confermala solo se è identica a quella in **Impostazioni → Companion** sul PC.

L’app si fida soltanto del certificato del PC associato. Se il certificato cambia, per esempio dopo una rigenerazione, interrompe il collegamento e chiede una nuova verifica: usa **Aggiungi accesso** e inquadra il nuovo QR. Dal menu Condividi di Android invii file e link a Trasferimenti. Le nuove versioni si controllano in **Aggiornamenti app** e Android chiede sempre conferma.

## Connessione sicura (HTTPS)

I controlli remoti richiedono HTTPS. Dynamic crea un'autorità di certificazione (CA) locale che può firmare solo nomi locali e indirizzi privati.

**iPhone e iPad**

1. Sul PC apri **Impostazioni → Companion → Configura iPhone o iPad** e inquadra il QR.
2. In Safari scarica il profilo. Contiene solo il certificato pubblico.
3. In **Impostazioni → Profilo scaricato** confronta l'impronta SHA-256 con quella mostrata sul PC, poi installa.
4. Vai in **Generali → Info → Attendibilità certificati** e abilita l'attendibilità completa per la CA di Dynamic del tuo PC ([guida Apple](https://support.apple.com/it-it/102390)).
5. Apri l'indirizzo HTTPS mostrato sul PC. Deve aprirsi senza avvisi.

**Browser su Android e altri dispositivi**: scarica il certificato `.cer` dalla guida alla connessione sicura, confronta l'impronta, installalo come certificato CA dalle impostazioni di sicurezza del sistema, poi apri l'indirizzo HTTPS.

Proseguire oltre un avviso del browser non crea una fiducia duratura. Dynamic non installa mai certificati o profili al posto tuo.

## Aggiungere alla schermata Home

Dalla pagina HTTPS usa **Condividi → Aggiungi alla schermata Home** in Safari, oppure **Aggiungi a schermata Home** dal menu di Chrome su Android. Una scorciatoia creata in precedenza può mantenere l'icona vecchia.

## Pagine e widget
Apri il selettore delle pagine e crea una dashboard, anche da un modello Gaming, Developer, Audio, Produttività o Controllo PC. In modalità modifica riordina e ridimensiona i widget o impilali. Usa importazione ed esportazione per spostare le configurazioni. Da **Impostazioni → Companion** sul PC puoi gestire le dashboard dei dispositivi associati. Con lo stesso browser e indirizzo, un vecchio layout diventa la prima pagina Dashboard.

## Control Deck e permessi
Aggiungi pulsanti e cartelle al widget **Control Deck**. Sul PC scegli le azioni da concedere a ogni dispositivo. Per volume, microfono, timer e altri controlli protetti servono HTTPS e i relativi permessi. App, cartelle e siti sono disponibili solo come collegamenti approvati sul PC. Revoca l’accesso da **Impostazioni → Companion**.

## Azioni personalizzate nella dashboard
Sul PC apri **Impostazioni → Companion → Azioni personalizzate**, crea un collegamento ad app, cartelle o siti e scegli i dispositivi. Nella dashboard usa **Aggiungi → Azioni personalizzate**. Ci trovi anche i workspace e i profili audio concessi. Puoi cambiare nome, icona, colore e dimensione. Le modifiche fatte sul PC arrivano senza riassociare. Un’azione eliminata o revocata resta disattivata finché la togli.

## Più accessi per lo stesso dispositivo
Un dispositivo può avere fino a quattro accessi, per esempio il browser e l’app aggiunta alla Home. Ognuno si revoca da solo. Dal PC puoi aggiungere un accesso con QR, codice o indirizzo e unire due voci dello stesso dispositivo: restano solo i permessi comuni.

## Trasferimenti
File, testi e collegamenti si scambiano dalla guida [Produttività](../productivity/).

## StandBy
Aprilo dalla dashboard. Scegli fino a tre widget, gli orologi e la modalità notte. Lo schermo può restare acceso nei browser compatibili, salvo limitazioni del sistema. StandBy mette in pausa gli aggiornamenti quando la pagina è nascosta.

## Da sapere

- Le reti ospiti con isolamento dei client bloccano Companion.
- La pagina non usa un service worker, quindi non funziona offline.

## Utilizzo degli agenti

Controlla quote a 5 ore e settimanali, ripristini, modello, contesto e token quando disponibili. Attiva avvisi e storico locale facoltativo. Le quote compaiono anche in Home e nel widget Agenti di Companion.

Il widget Agenti mostra le quote attive ricevute sul PC da Claude Code e Codex. Dynamic 0.9.1 esclude le finestre scadute. Controlla l’ultimo aggiornamento e lo stato della status line in **Agenti → Utilizzo** sul PC.
