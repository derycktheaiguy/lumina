# Lumina

Lumina is a local-first personal assistant that lets its owner choose its name,
appearance, AI model, and tools. It is built for people who want one assistant
that can use local models or selected hosted providers without silently enabling
telemetry.

> **Development status:** Lumina is an actively tested fork, not a daily-use or
> production release. Shell, browser, and computer-use capabilities can act with
> your operating-system permissions. Review [SECURITY.md](./SECURITY.md) before
> enabling those tools.

## Why Lumina exists

Lumina turns Leon's capable agent foundation into an owner-controlled assistant:

- outbound product telemetry and automatic upstream update checks are removed;
- runtime data is isolated under `~/.lumina`;
- the owner names the assistant during onboarding;
- the animated orb uses owner-selected primary and accent colors;
- local llama.cpp and SGLang endpoints remain first-class options;
- hosted model providers can be selected when the owner accepts their privacy
  tradeoffs;
- user-facing product branding is Lumina while selected internal Leon protocol
  identifiers remain temporarily compatible with upstream.

The intended difference is simple: **Lumina makes local ownership and explicit
provider choice the default, while still allowing the owner to add cloud
capabilities deliberately.**

## Provenance

Lumina was forked from Leon's `develop` line (Leon 2.0 Developer Preview) at:

```text
54611cb27cc3da785738e0219da2cb9926b4b847
fix(agent mode): retain failures through finalization
```

The first Lumina foundation commit is `b6ad4ff8`. See [FORK.md](./FORK.md) for
the maintained difference list. Leon remains credited under its MIT license;
see [LICENSE.md](./LICENSE.md) and [Upstream credit](#upstream-credit).

## Requirements

- Node.js 24 or newer
- pnpm
- Linux, macOS, or Windows
- Enough disk space for the selected local runtimes and models

Optional local speech, computer-use, browser-use, and inference components have
additional dependencies and are not yet covered by a one-command supported
installer in this fork.

## Install from source

The GitHub repository is private during testing. After access is granted:

```sh
git clone https://github.com/derycktheaiguy/lumina.git
cd lumina
npm install --global pnpm@latest
pnpm install
pnpm build
pnpm start
```

On first setup, choose an AI provider and name the assistant. Lumina is the
suggested name, but it is not required.

By default:

- the web app is available at `http://localhost:5366`;
- the server binds only to `127.0.0.1`;
- runtime data is stored in `~/.lumina`;
- outbound product telemetry is not implemented;
- no automatic update check contacts the upstream project.

Use `LUMINA_HOME=/another/path` to choose another runtime directory. The legacy
`LEON_HOME` variable remains a lower-priority compatibility fallback.

## What "local-first" means

Local-first does **not** yet mean air-gapped. Lumina keeps its profiles, memory,
settings, logs, and tool runtime on the owner's machine, but selected providers
and tools may make network requests.

| Choice | What can leave the machine |
| --- | --- |
| llama.cpp or SGLang on localhost | Model prompts stay local. A web, browser, or other network tool can still send its own requests when used. |
| Hosted API provider | Prompts and the context included in a request are sent to that provider under its terms and settings. |
| OpenRouter | Prompts and request context are sent through OpenRouter and may be routed to the selected model provider. |
| ChatGPT plan sign-in | The current connector is experimental and must be migrated to OpenAI's documented open-source sign-in flow before release. Do not treat it as production-ready. |
| Search or browser tools | Queries, visited URLs, form data, and page interactions may be sent to the sites or services being used. |
| Shell and local file tools | Data stays local unless the command itself invokes a network service or another tool sends the result elsewhere. |

An enforceable air-gapped mode is planned but not implemented. Until then,
network isolation must be enforced outside Lumina, such as with a firewall or
container policy.

## Security model today

- The main web server binds to loopback by default. Remote binding requires the
  explicit `LUMINA_ALLOW_REMOTE_ACCESS=true` environment variable.
- Remote access is not considered production-ready. Do not expose port 5366 to
  a LAN or the internet without profile authentication and a reviewed network
  boundary.
- Provider credentials are encrypted in per-profile connection files with
  AES-256-GCM. The local encryption key is stored in the profile `.env` file;
  it is **not yet stored in the operating-system keychain**.
- Connection directories and secret files are created with owner-only Unix
  permissions where supported.
- Per-tool `read-only`, `ask-first`, and `auto` permission tiers are not yet
  implemented. Treat shell, browser, and computer-use tools as privileged.
- There is not yet a global emergency-stop hotkey for computer use.
- Lumina has no outbound product telemetry path, but provider and web requests are not
  telemetry and can still transmit data as described above.

See [SECURITY.md](./SECURITY.md) for the threat model, safe testing guidance,
and the security milestones required before a public release.

## Provider status

Lumina inherits a broad provider architecture, including local OpenAI-compatible
endpoints and hosted APIs. Availability varies by provider and model.

OpenAI's current official documentation supports ChatGPT plan usage in eligible
open-source and locally hosted apps through its dedicated Sign in with ChatGPT
flow. Lumina's inherited connector currently predates that documented flow, so
it remains experimental until it uses dynamic client registration, protected
credential storage, the documented scopes, and the public Responses API.

## Verify the build

```sh
pnpm run check
pnpm test
pnpm run build:app
```

Some optional native tools require additional binaries before the full server
build or end-to-end suite can pass. Test results must state exactly which suites
ran and which optional dependencies were absent.

## Roadmap before daily use

1. Complete a clean install and launch from `~/.lumina`.
2. Add enforceable air-gapped mode.
3. Add per-tool permission tiers and a local action audit log.
4. Add an emergency stop for computer use.
5. Move secrets to an OS keychain where supported.
6. Migrate ChatGPT plan access to the official open-source sign-in flow.
7. Add color contrast validation.
8. Add encrypted profile export and import.
9. Publish network-monitor verification steps and repeatable security tests.

Jev/Laya-style decision grading is intentionally outside this first milestone.
It should be evaluated in a separate test environment before being considered
for Lumina.

## Upstream credit

Lumina is based on [Leon](https://github.com/leon-ai/leon), created by Louis
Grenard and contributors. Leon's original MIT license and attribution are
preserved. Lumina-specific changes are tracked separately so upstream fixes can
be reviewed and merged responsibly.
