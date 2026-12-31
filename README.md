# Darshan Ponikar

Product engineer. I build agents, realtime backends and mobile apps, and I work close to the people who have the problem. Five years, mostly at venture-backed startups.

[Portfolio](https://www.ponikar.com) · [LinkedIn](https://www.linkedin.com/in/ponikar) · [Writing](https://dev.to/ponikar) · [Email](mailto:itsponikar@gmail.com)

## Hard problems I have worked on

### Who owns this deal? · Corgi (YC S24)

*Member of Technical Staff · London · Sep to Oct 2026*

Several sales teams worked the same broker, every one claimed the deal at close, and commission was settled by argument.

- Led the build of one shared CRM that replaced HubSpot for **20+ sales teams**, and personally onboarded about **200 people**.
- An event-driven agent reads Gmail, Calendar and dialer signals to decide which team owns each broker. **Models classify, rules decide**, so every ownership change can be explained and reproduced.
- Classifier guardrails: schema-validated output, prompt-injection defence, a fallback model and a fail-safe default.
- Idempotent receipts, advisory locks, versioned writes, retries and a dead-letter queue keep the CRM and Corgi's Go insurance platform consistent.
- Merged four HubSpot portals through a staged ELT pipeline and removed **12,000+ duplicate records**.
- Built the coding-agent harness: a git worktree per task, a branch guard and a test gate. On a diff with 8 planted bugs, two AI reviewers missed every pure logic bug, so the test gate replaced the review loop.

### 1M+ events a day · Huddle01 Terminal

*Founding Engineer · Jun 2024 to Jul 2026*

A realtime Solana trading and token-discovery product. One server parsed, stored, broadcast and ranked, so any slowdown stopped everything. I owned the infrastructure and the indexer, in a backend team of two.

```text
pump.fun / PumpSwap events
  → Redis Stream (consumer groups, at-least-once)
  → bounded Bun parser pool (80k job cap, 5 s timeout)
  → independent consumers: ClickHouse writer, token ranking
  → Redis Pub/Sub → WebSockets → Next.js
```

- Split it into independent services. The capped parser pool turns overload into **backpressure** instead of memory growth.
- **500 to 600 events a second** at peak, parsing under **7 ms p95**, ranking under **400 ms p95**, about **99% uptime**.
- Critical trading data in the web app went from about **15 s to 200 ms** by removing fetch waterfalls and adding indexes and caching.

### Crashes and 30-second boots · Huddle01 Meet

- Led three mobile engineers. The app reached **100,000+ downloads** across Android and iOS.
- Crash-free sessions went from roughly **60 to 70% up to about 99.99%**, and Android boot from about **30 s to 200 ms**.
- Migrated to React Native's New Architecture, wrote Kotlin and Swift audio modules, and maintained the React RTC SDK.
- Built payments with Apple in-app purchases and Stripe, including receipt validation and idempotent webhooks.

## Side projects

- **[Phone for AI Agent](https://github.com/ponikar/phone-for-ai-agent)** gives an AI agent a real Android phone: taps and swipes through the Accessibility Service, relayed over WebSocket. *Kotlin, Node.js*
- **[AI Buyer Watchdog](https://github.com/ponikar/hack)** replays the journeys AI shoppers attempt on a store and shows the step that fails. The LLM only writes the search query, so runs repeat. *TypeScript, Playwright, Postgres*
- **[Audit Reliability Lab](https://github.com/ponikar/elm-eval)** grades an AI auditing agent against human-verified cases with a deterministic matcher, no LLM judge, and blocks versions that regress. *TypeScript, Gemini*
- **[Picknick](https://github.com/ponikar/picknick.ios)** is on-device photo search for iOS: MobileCLIP embeddings, Vision labels and offline place names in one SQLite file. *Swift, Core ML*
- **[Video generation pipeline](https://github.com/ponikar/vide-gen-pipeline)** takes JSON and returns a finished short video: Kokoro voices, captions and one FFmpeg pass behind a job queue. *TypeScript*
- **React Native:** [Flappy Bird on Skia](https://github.com/ponikar/try-flappy-bird-2D), [headphone detection](https://github.com/ponikar/react-native-headphone-detect-v2), [Turbo video](https://github.com/ponikar/react-native-turbo-video)

## Earlier

- **Nintee** · Senior Software Engineer I · 2023 to 2024. One of the first three engineers. Led mobile from the first codebase to the Android and iOS launch, and prototyped RAG, tool calling and generative UI.
- **GeekyAnts** · Software Engineer I · 2021 to 2023. React Native, React and TypeScript apps for fintech and consumer clients.

## Writing

- [Building an AI Agent That Commits and Raises PRs from Your Phone](https://dev.to/ponikar/building-an-ai-agent-that-commits-and-raises-prs-from-your-phone-1n78)
- [OTA Updates in React Native](https://dev.to/ponikar/ota-updates-in-react-native-1pbo)
- [React Native is Multi-Threaded](https://dev.to/ponikar/react-native-is-multi-threaded-44aj)
