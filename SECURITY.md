# Security Policy / Sicurezza

## Reporting a Vulnerability (Private Disclosure)

**Please do not report security vulnerabilities via public GitHub issues, discussions, or pull requests.**

Report vulnerabilities privately using GitHub **Private Vulnerability Reporting**:

- 👉 **[Open a private Security Advisory](https://github.com/JustKoal/Dynamic-releases/security/advisories/new)**

When reporting, please include (without attaching personal secrets or tokens):

- Affected component and version (e.g., Windows installer `v0.11.4`, Companion HTTPS server, Android APK, updater feed).
- Clear steps or minimal proof of concept to reproduce the issue.
- Potential impact (e.g., authentication/pairing bypass, TLS/CA validation, file transfer path/permission issue, local IPC escalation).

I aim to acknowledge private reports promptly and work on a verified fix before any public advisory is disclosed.

---

## Segnalazione di vulnerabilità (Italiano)

**Non pubblicare vulnerabilità di sicurezza tramite Issue pubbliche, discussioni o commenti.**

Invia qualsiasi segnalazione in modo riservato tramite **GitHub Security Advisories**:

- 👉 **[Invia una segnalazione privata di sicurezza](https://github.com/JustKoal/Dynamic-releases/security/advisories/new)**

## Scope & Security Design Notes

- **Windows updates:** signed via **minisign** (Ed25519 key embedded in the app) and fetched over HTTPS from `JustKoal/Dynamic-releases`. *Note: the NSIS installer currently has no Authenticode certificate; Windows SmartScreen warnings alone are expected and are documented.*
- **Android APK updates:** verified against the installed APK RSA certificate signature (`android-feed`) and HTTPS-pinned to official release hosts.
- **Dynamic Companion:** local LAN only (`localhost`/RFC 1918), HTTPS-required for device permissions/transfers/Control Deck, single-use pairing QR secrets with brute-force lockout, and SHA-256 hashed device tokens.
- **PawnIO (optional, off by default):** requires explicit user consent and Administrator elevation outside Dynamic; kernel module downloads are pinned by SHA-256.
