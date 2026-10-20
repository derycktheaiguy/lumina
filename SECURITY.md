# Lumina Security

Lumina is pre-release software with privileged automation capabilities. Do not
use it with sensitive client data or expose it outside a trusted test machine
until the controls below are implemented and independently reviewed.

## Current trust boundary

Lumina runs with the permissions of the operating-system account that starts it.
Shell, browser, file, and computer-use tools may therefore read data or perform
actions available to that account. Model output is untrusted input to the tool
layer and must not be treated as inherently safe.

The web server binds to `127.0.0.1` by default. Setting
`LUMINA_ALLOW_REMOTE_ACCESS=true` deliberately expands the network boundary and
is not recommended during this testing phase.

Lumina has no outbound product telemetry path. Hosted model providers, browser
tools, search tools, and commands launched through the shell may still transmit
data as part of their requested function; those requests are not telemetry.

## Credentials

Provider credentials are encrypted with AES-256-GCM in per-profile connection
files. Files are written with owner-only permissions where the platform supports
them. The encryption key is currently stored in the same profile's `.env` file,
so this protects against accidental disclosure of a connection file but not an
attacker who can read the full profile directory.

Do not commit `~/.lumina`, profile `.env` files, connection records, OAuth URLs,
tokens, API keys, or diagnostic logs containing private data.

## Safe testing

- Use a dedicated non-administrator operating-system account or disposable VM.
- Keep port 5366 bound to loopback.
- Use test accounts and non-sensitive files.
- Keep computer-use and shell tools disabled unless the current test requires
  them.
- Review every external provider's data policy before connecting it.
- Stop Lumina immediately if it performs an unexpected action.

## Required controls before public release

- Per-tool `read-only`, `ask-first`, and `auto` policies
- Local immutable action audit records with secret redaction
- Emergency stop for all active tool and computer-use processes
- OS-keychain-backed credential storage where available
- Enforceable air-gapped mode and network-denial tests
- Authenticated, reviewed remote-access configuration
- Encrypted profile export/import
- Repeatable dependency, secret, and network-egress audits

## Reporting

This repository is private during testing. Report a suspected vulnerability
directly to the repository owner and do not include live credentials or private
client data in the report.
