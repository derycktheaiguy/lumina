# Lumina

Lumina is a local-first personal-assistant fork built on the open-source Leon
project. `Lumina` is the suggested first-run name, not a name imposed on the
owner. After connecting an AI provider, onboarding asks the owner what they
want to call their assistant and stores that choice in the local profile.

## Current foundation

- Telemetry is disabled by default, including during installation.
- The assistant name and interface colors are profile settings.
- ChatGPT/Codex authorization, API providers, OpenRouter, llama.cpp and SGLang
  model paths remain available through the inherited provider architecture.
- The animated orb uses profile-configured primary and accent colors.
- Browser, shell and computer-use tool foundations remain available.

## Compatibility

Lumina stores its runtime data in `~/.lumina` by default. `LUMINA_HOME` can
override that location. The legacy `LEON_HOME` variable and a limited number of
internal Leon protocol names remain compatible so upstream tools and migrations
continue to work; they are not part of the user-facing identity.

## Project status

This is an active development branch. The onboarding, privacy defaults,
identity propagation and browser build have targeted automated coverage. A
separate installation and end-to-end verification of optional desktop, browser
and shell dependencies is still required before calling Lumina ready for daily
use.

## Upstream and license

Lumina is based on [Leon](https://github.com/leon-ai/leon) and retains Leon's
MIT license and upstream attribution. Lumina-specific changes should remain
clearly separated so upstream fixes can be merged safely.
