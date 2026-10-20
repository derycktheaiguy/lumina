# Lumina Fork Record

This file records the intentional differences between Lumina and upstream Leon.
It is a maintenance aid for audits, rebases, and future contributors.

## Upstream base

- Project: `leon-ai/leon`
- Line: `develop` / Leon 2.0 Developer Preview
- Base commit: `54611cb27cc3da785738e0219da2cb9926b4b847`
- Base subject: `fix(agent mode): retain failures through finalization`
- First Lumina commit: `b6ad4ff8`

## Intentional Lumina changes

### Identity and interface

- Suggested assistant name changed to Lumina.
- First-run onboarding asks the owner to name the assistant.
- Assistant name propagates into the persona, browser title, greeting, mood,
  and visible product surfaces.
- Primary and accent orb colors are profile settings.
- User-facing Leon labels are being removed. Machine-facing protocol values,
  SDK names, and selected `LEON_*` environment variables remain temporarily
  compatible to reduce merge risk.

### Privacy and networking

- Outbound product telemetry code and its upstream endpoint are removed.
- Legacy telemetry configuration is forced to false.
- Install identity metadata is generated locally without a network request.
- Automatic upstream update checks are removed.
- Main HTTP server binds to `127.0.0.1` by default.
- Remote binding requires `LUMINA_ALLOW_REMOTE_ACCESS=true`.

### Runtime isolation

- Default runtime home changed from `~/.leon` to `~/.lumina`.
- `LUMINA_HOME` takes precedence over legacy `LEON_HOME`.
- New instance metadata is stored as `lumina.json`.

### Provider direction

- Local llama.cpp and SGLang paths remain supported.
- Hosted API providers remain optional owner choices.
- ChatGPT plan access is experimental pending migration to OpenAI's documented
  open-source Sign in with ChatGPT flow.

## Compatibility debt

The following names may still appear internally and should not be mass-renamed
without tests because they are protocol or SDK contracts:

- Socket event names such as `leon:init`
- Message roles such as `who: "leon"`
- SDK imports such as `@sdk/leon`
- Selected `LEON_*` environment variables
- Source filenames and class names used by upstream tooling

These identifiers must not appear as end-user branding. Replace them gradually
only when a migration layer and regression tests exist.

## Rebase procedure

1. Fetch upstream and record the new upstream commit here.
2. Review privacy, server binding, telemetry, updater, credential storage, and
   provider-auth changes before merging.
3. Re-run the visible-brand audit for `Leon` strings.
4. Run relevant unit/integration tests and the browser app build.
5. Perform a clean install with an empty temporary `LUMINA_HOME`.
6. Record skipped optional dependencies and untested integrations honestly.
