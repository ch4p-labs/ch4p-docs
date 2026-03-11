---
title: ch4p Documentation
description: Security-first, multi-channel, programmable AI assistant platform. One agent across 16 messaging channels, 6 LLM providers, and 10 trait interfaces.
---

# ch4p Documentation

ch4p is a personal AI assistant platform. Security-first, multi-channel, programmable — built on trait interfaces so every component is replaceable.

## Quick Facts

| | |
|---|---|
| **Channels** | 16 messaging adapters (CLI, Telegram, Discord, Slack, Matrix, WhatsApp, Signal, iMessage, Teams, Google Chat, Zalo, IRC, WebChat, macOS Native, BlueBubbles) |
| **Providers** | 6 LLM backends (Anthropic, OpenAI, Google, Ollama, Bedrock, OpenRouter) |
| **Interfaces** | 10 trait interfaces (IProvider, IChannel, ITool, IVerifier, IMemoryBackend, IEngine, ISecurityPolicy, IObserver, ITunnelProvider, IIdentityProvider) |
| **Security** | 9 defense layers, all ON by default |
| **License** | Apache 2.0 |

## Install

```bash
npm install -g @ch4p/cli
ch4p onboard
ch4p agent
```

## Where to Start

**New to ch4p?** Start with the [Getting Started](/getting-started) tutorial — install, configure, and send your first message in under 10 minutes.

**Connecting a messaging app?** Follow [First Channel](/first-channel) to wire up Telegram.

**Looking for config reference?** The [Configuration](/configuration) page documents every field in `config.json`.

**Want to understand the design?** Read the [Architecture](/architecture) explanation.

## Documentation Structure

This documentation follows the Diataxis framework:

- **Tutorials** — Step-by-step learning guides for newcomers
- **How-to Guides** — Goal-oriented instructions for specific tasks
- **Reference** — Complete technical specifications
- **Explanation** — Design rationale and architectural context
