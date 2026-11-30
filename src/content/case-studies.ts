import type { DiagramId } from "./diagrams";

export type Section = {
  heading?: string;
  paragraphs: string[];
  diagram?: DiagramId;
  items?: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  when: string;
  sections: Section[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "building-a-realtime-trading-backend",
    title: "Building a realtime trading backend",
    summary:
      "How we took a realtime Solana trading backend from a single overloaded server to separate services, and what I learned running it.",
    when: "2026",
    sections: [
      {
        paragraphs: [
          "Terminal was a realtime trading and token-discovery product for Solana. I worked on the backend and infrastructure with one other backend engineer, and we used AI agents heavily to move fast. The first production version took under three months.",
          "My part was the indexer: the service that reads blockchain events and turns them into trades, token stats, rankings and live updates in the browser. I also looked after the infrastructure it ran on.",
        ],
      },
      {
        heading: "The problem",
        paragraphs: [
          "New tokens on pump.fun and PumpSwap appear faster than anyone can read them, and most are spam. Users needed to see which ones had real activity right now, and they needed to see it without delay. On a trading screen, late data is wrong data.",
          "We were processing over a million events a day, with peaks around 500 to 600 a second.",
        ],
      },
      {
        heading: "One server doing everything",
        paragraphs: [
          "The first version was a single server. For every trade it parsed the transaction, wrote to the database, broadcast to users and recalculated rankings. It could not keep up, even after we scaled it, and when it stopped, everything stopped with it.",
          "So I split it into separate services: the indexer, a writer that stores trades, a ranking service, and a socket server that talks to browsers. Each one scales on its own, and one failing no longer takes down the rest. Postgres holds the main data, ClickHouse holds trade history, and Redis moves updates between services.",
        ],
      },
      {
        heading: "How an event moves through the pipeline",
        paragraphs: [
          "Every swap, token launch and migration on pump.fun and PumpSwap arrives as a raw Solana transaction. The indexer turns each one into a priced, typed event. Click a step, or watch it run.",
        ],
        diagram: "event-pipeline",
      },
      {
        heading: "Why parsing is the hard part",
        paragraphs: [
          "A transaction is not a trade. One transaction can hold a swap routed through several programs, a token creation, and a migration. The parser has to work out which program handled it, which side is the token and which is the quote asset (SOL, USDC or USDT), and whether the user bought or sold.",
          "Price comes from reserves. For a PumpSwap pool we read the reserves from the token balances in the transaction. For a pump.fun bonding curve we also decode the binary trade event the program writes to its logs, because the curve prices tokens from virtual reserves, not the real ones. Real reserves tell us liquidity and virtual reserves tell us price, and mixing them up gives wrong numbers.",
          "Then the edge cases. A migration can show up as two different events, so we dedupe it by transaction and token. Copycat launchpads reuse PumpSwap, so a new pool only counts if pump.fun was actually called in the same transaction.",
        ],
      },
      {
        heading: "Enrichment and trusting the numbers",
        paragraphs: [
          "Prices use decimal arithmetic, not floats. SOL's USD price comes from a live Binance stream, and USDC and USDT count as $1. For each trade we compute two prices: a spot price from the reserves after the trade, and an execution price from what the trader actually paid. If the two differ by more than 1.5x, or the reserves are missing, the trade is flagged and falls back to the execution price with a lower confidence. If no valid price can be computed, the trade is dropped rather than shown wrong.",
          "Every trade gets an ID built from its transaction, index, log index and token, so a replayed or duplicated message always has the same identity.",
          "Token metadata (name, symbol, image) is fetched only when a token is created, which is rare compared to trades. Trades never wait for it. A token with missing metadata is still tracked, and the details are filled in later.",
        ],
      },
      {
        heading: "Keep the hot path light",
        paragraphs: [
          "The code that runs for every event has to be fast and bounded. It should not call a database, wait on an external API, or grow memory without a limit. Anything slower runs in the background.",
          "I wrote this down as a rule and applied it in code review. Parsing and enrichment stayed under 7 ms at p95. Two early incidents taught us the rule: data loss when ClickHouse writes failed, and memory growing until the indexer fell over. Both were fixed by putting limits on buffers and caches.",
        ],
      },
      {
        heading: "Ranking",
        paragraphs: [
          "Tokens are ranked from real trading activity. Each trade is folded into signals that decay over 10, 30 and 120 seconds, so recent activity counts more and old activity fades on its own. The signals live in bounded memory, so ranking never touches a database.",
          "About every 500 ms the ranking service rebuilds the lists. A token first has to pass quality gates on trades, volume, liquidity and market cap. Then it is scored. Top favours sustained buying volume and activity. Trending favours how fast volume and trades are arriving. Surge looks for sudden spikes. Scoring stayed under 400 ms at p95. It shows what has live momentum. It does not predict price.",
        ],
      },
      {
        heading: "A slow page",
        paragraphs: [
          "One important page took about 15 seconds to show useful data on a cold load. The causes were ordinary: missing database indexes, slow queries, and requests that waited on each other. I fixed those, loaded only what was needed first, and added caching. The critical data now arrives in about 200 ms.",
        ],
      },
      {
        heading: "Keeping it running",
        paragraphs: [
          "The indexer runs all the time, so we built for failure: duplicate-event protection, heartbeats, structured logs, Slack alerts and phone escalation for serious incidents. Availability settled at about 99%, and most incidents were fixed in 30 to 45 minutes.",
          "When something broke, I looked for the first stage where the data went missing or wrong, instead of patching what the user saw. For anything that depended on real traffic, I replayed real events through the system to check the fix.",
        ],
      },
      {
        heading: "Working with AI agents",
        paragraphs: [
          "With two engineers and little time for meetings, agents kept losing context. I wrote the architecture, the hot-path rule, and the debugging steps as skills stored in the repository, so any agent could read them before touching code. They work with Claude Code, Codex and opencode.",
          "That let agents do a large share of the implementation without breaking the rules above. I haven't measured how much time it saved, so I won't put a number on it.",
        ],
      },
    ],
  },
  {
    slug: "building-the-huddle01-mobile-app",
    title: "Building Huddle01's mobile app",
    summary:
      "What I worked on across Huddle01's React Native apps and the backend behind them: startup time, crashes, native modules, payments and releases.",
    when: "2024 to 2026",
    sections: [
      {
        paragraphs: [
          "Huddle01 is a WebRTC video conferencing app for the web3 community. I joined as a Founding Engineer in June 2024 to work on mobile, and I worked directly with a founder. Later I led a team of three mobile engineers while staying hands-on across web, backend and payments. Huddle01 Meet, the main app, reached more than 100,000 downloads across Android and iOS.",
        ],
      },
      {
        heading: "What was wrong",
        paragraphs: [
          "A meeting app gets judged in the first few seconds. Is it open yet? Does it hold up? Can I pay without friction? When I started working on it, the Android app took about 30 seconds to boot, crash-free sessions were somewhere around 60 to 70 percent, and payments were not a smooth part of the experience on either platform. Each of those cost us users before a meeting even began.",
        ],
      },
      {
        heading: "Getting the app open",
        paragraphs: [
          "The Android boot path went from about 30 seconds to about 200 ms. I got there by rethinking how the app initialises and what has to finish before the first screen. That is the time to open the app, not the full time to join a meeting. Around the same time I updated outdated libraries and migrated the app to React Native's New Architecture.",
        ],
      },
      {
        heading: "Crashes",
        paragraphs: [
          "I investigated production crashes and fixed them, and I owned releases and incident response for the mobile apps. Crash-free sessions went from roughly 60 to 70 percent to about 99.99 percent.",
        ],
      },
      {
        heading: "Where React Native was not enough",
        paragraphs: [
          "Most of the app was React Native, but realtime audio and video needed the platform. I wrote native modules in Kotlin and Swift for audio, built Picture-in-Picture, and wrote Objective-C and Metal code for video processing. For FarHouse, a realtime social spaces app that passed 50,000 downloads, I built the native audio and push notifications.",
          "In the Huddle01 React Native app I also used Solana web3.js, ethers.js and React Query.",
        ],
      },
      {
        heading: "Payments, across the app and the backend",
        paragraphs: [
          "Payments were one of the biggest gaps. I built them end to end. On iOS the app uses Apple in-app purchases. On Android it uses Stripe, not Google Play Billing. The backend handles the webhooks and validates receipts.",
          "A purchase touches a store, a payment provider and our backend, and each of them can report the same event twice, late or out of order. So the backend handles events idempotently, ignores duplicates and retries failures, so a repeated event does not apply twice.",
        ],
      },
      {
        heading: "Shipping",
        paragraphs: [
          "I set up GitHub Actions and Fastlane to build, sign and release the Android and iOS apps, and CodePush to send JavaScript updates without a new store release. I don't have a measured number for the time this saved.",
        ],
      },
      {
        heading: "Working with the team and users",
        paragraphs: [
          "With three mobile engineers, my job was to break the work into tasks, review pull requests, and coordinate with design, product and backend. I used tRPC for the product and backend APIs I worked on, and I maintained Huddle01's React RTC SDK, including support for Huddle01's dRTC infrastructure through declarative React patterns.",
          "I also sat in user interviews, answered user questions and shipped features people asked for. That is how most of the problems above showed up in the first place.",
        ],
      },
    ],
  },
  {
    slug: "building-picknick-on-device-photo-search",
    title: "How I built Picknick, on-device photo search for iOS",
    summary:
      "A Swift library that searches an iPhone's photo library by meaning, text, place and people without anything leaving the device. How it works, what I measured, and what I changed.",
    when: "November 2026",
    sections: [
      {
        paragraphs: [
          "Picknick is a Swift library that searches an iPhone's photo library by meaning, text, place and people. You type \"dog on a beach\" and it finds the photos. Nothing leaves the device. It has no third-party dependencies, and the code is public at github.com/ponikar/picknick.ios.",
          "I wrote the architecture in September. The repo history runs from 7 to 9 November, 26 commits, built with Claude Code agents working in parallel. This is what I decided, what I measured, and what I changed along the way.",
        ],
      },
      {
        heading: "Privacy by structure",
        paragraphs: [
          "The rule was that no photo data leaves the phone. I wanted that to be a property of the code, not a promise, so the package has no network code at all. I searched it for URLSession and found none.",
          "The one way out is a broker module. A remote AI can ask a question, the broker runs the search and builds a text summary of the matches, you review it, and only then does your app send it. The broker never holds pixels or photo ids, and the sending is the app's job, not the library's.",
        ],
      },
      {
        heading: "How a photo becomes searchable",
        paragraphs: [
          "The library is ten small modules that only talk through a shared core of protocols. That is what made it possible to build them in parallel.",
        ],
        diagram: "picknick-index",
      },
      {
        heading: "Why one embedding model",
        paragraphs: [
          "Apple's Vision framework can compare two photos, but its fingerprint is not aligned with text, so it cannot answer \"red bike\". MobileCLIP puts text and photos in the same space, so it can.",
          "Meaning alone misses things, though. The words on a receipt or the name of a city are not something an embedding is good at, so Vision labels, text inside photos and place names each cover one of those gaps.",
        ],
      },
      {
        heading: "How a query is answered",
        paragraphs: [
          "The first version merged the four signals by rank. It looked fine until I typed \"vietnam\" into a test app and got random photos back. Ranking only says which photo is best, never whether any photo is good, so it always returns something.",
          "So I changed what a score means. Each signal now gives a probability. Meaning scores come from a logistic fit of the MobileCLIP similarity on 298 labelled photos. Labels use Vision's confidence. An exact text or place hit scores 0.99. They combine with a noisy-OR, and a search takes a top N and a minimum probability.",
        ],
        diagram: "picknick-search",
      },
      {
        paragraphs: [
          "Well-known places answer from GPS only, so \"vietnam\" with no photos there now returns nothing. It is not perfect. A nonsense word like \"xqzvbt\" can still score around 0.9, and the probabilities were calibrated on those 298 photos, so a real library may score differently.",
        ],
      },
      {
        heading: "Building it in parallel",
        paragraphs: [
          "I split the build along module boundaries. Five of the six pieces did not depend on each other: the CLIP encoder, Vision labels, Vision text, search and place names. Agents built them at the same time, with at most three running at once. Each reviewed its own code, then everything merged into one branch before the next round started. The broker had to wait, because it needs search to exist first.",
        ],
      },
      {
        heading: "Evals before opinions",
        paragraphs: [
          "I did not want to judge search by trying a few queries. So I built an eval first: an iOS app that loads 298 COCO photos (each with five human captions), 8 screenshots with known text and 20 photos given GPS in 9 cities into the simulator, indexes them with the real models, and runs 67 queries. Each kind of query has its own pass rule. Meaning needs 3 of the top 5 to be relevant, text needs the right screenshot at rank 1, places need exactly the tagged photos, and gibberish must return nothing.",
          "On the first run about 4 of the top 5 results were right for meaning searches. It also found real bugs. A similarity floor of 0.2 dropped about half the relevant hits, so I lowered it to 0.12. Text search now requires every query word. And \"new york\" matched New South Wales until places were matched longest phrase first. One limit: relevance is judged by caption keywords, so a correct photo whose captions use another word counts as a miss.",
          "On speed, the simulator indexed about 0.6 seconds per photo, roughly 10 minutes per 1,000 photos. That run skipped Vision labels, which do not run in the simulator, so I treat it as a rough guide and not a phone benchmark.",
        ],
      },
      {
        heading: "React Native",
        paragraphs: [
          "I work in React Native, so I wrapped the library with Nitro Modules in `lib/react-native`. The API is small: configure, requestPhotoAccess, indexLibrary with a progress callback, getStatus, and search(query, { topN, minimumProbability }). It is iOS only and was tested with React Native 0.88 and Nitro 0.37. The example app has a self-test that checks ordering, top N, the minimum probability and a query with no match.",
        ],
      },
      {
        heading: "Searching for people",
        paragraphs: [
          "The next gap was \"darshan having coffee at cafe\", which returned any coffee. Nothing in the index knows who is in a photo, and the Photos app's People names have no public API. So you name a face once, and the name spreads to faces that look close enough. I wrote the spec first, with numbered requirements and an edge-case table, before any code.",
          "I had decided to use only Apple's built-in APIs, with no custom face model. The first accuracy test said that was a problem. On 200 public photos of 20 people, matching each face to the nearest named one was right about half the time. Random guessing gets 5%. At one point an agent started adding a face-recognition model. I had agreed not to ship one, so we stopped it and tried fixes inside Apple's APIs.",
          "A wider crop around the face did most of the work: right 79% of the time with one named photo per person, and 92% with five. Then a clear-winner rule. A face is named automatically only if its nearest named face is within a cutoff and every other person is at least 10% farther away. At a cutoff of 0.72 it names 58% of faces and gets 97% of those right.",
        ],
      },
      {
        heading: "What it does not do yet",
        paragraphs: [],
        items: [
          "It has been tested on macOS, the iOS Simulator and one iPhone.",
          "The match probabilities were calibrated on 298 photos, and nonsense words can still score high.",
          "Person naming was measured on 200 photos of 20 people, not on a real library.",
          "The React Native binding is iOS only.",
        ],
      },
    ],
  },
  {
    slug: "learning-a-sales-pipeline-from-the-inside",
    title: "Learning a sales pipeline from the inside",
    summary:
      "What I learned about a sales pipeline by working beside the people who run it, and how that decided what to build.",
    when: "2026",
    sections: [
      {
        paragraphs: [
          "Forward deployed work starts from one idea: the people closest to a problem know the most about it, so the engineer should work close to them. This is one engagement, kept general on purpose. For two months I worked this way at a fast-growing startup, from its London office, next to the sales teams. My users were the company's own sales teams, not outside customers, but the approach was the same.",
        ],
      },
      {
        heading: "The problem",
        paragraphs: [
          "The company's sales pipeline had grown faster than the way people tracked it. There were more teams and more deals in flight, and each part of the process had picked up its own habits and tools. Nobody could look across teams and say with confidence what was happening. That is a visibility problem, but visibility is a symptom. Before building anything I needed to know what was producing it.",
        ],
      },
      {
        heading: "Learning the workflow first",
        paragraphs: [
          "So I spent the first stretch on the people, not the system. I asked the sales team how a lead turns into a deal, which tools they trust, and where they work around the ones they don't. I sat in on calls and asked them to walk me through deals that went well and deals that didn't. A tool designed from a description of the work would have missed what only showed up when I watched it happen.",
        ],
      },
      {
        heading: "What the workflow showed",
        paragraphs: [
          "Two things connected the problem to a solution. First, the gaps rarely sat inside any single tool. They sat between them, at steps where information was typed in again by hand, or never connected to the deal it belonged to. Second, the team's patience for new software was low, and reasonably so. Every field they were asked to fill was time taken from selling, so a better pipeline that asked for more effort would have lost to the habits it was meant to replace.",
          "That changed the target. The goal became less manual work for the team, not more structure.",
        ],
      },
      {
        heading: "The decision",
        paragraphs: [
          "This is where AI earned its place. The useful job for it was taking the repetitive bookkeeping off the team and keeping the pipeline current as a side effect of their normal work. On that basis I proposed one tool to bring the pipeline together, talked it through with the sales team before I built it, and then built it.",
        ],
      },
      {
        heading: "Staying close",
        paragraphs: [
          "The work didn't end when a first version shipped. I kept talking to the sales team through the build and the rollout, so problems reached me from the people who had them instead of from a dashboard. Their feedback changed what I built next, and in places what I chose not to build. It also made each conversation easier than the last, because they could see that what they said ended up in the product.",
        ],
      },
      {
        heading: "What I take from it",
        paragraphs: [
          "Learn the workflow before choosing the tool, find where the friction really is, and keep the people who use the work in the loop. That is the habit I bring to any role like this.",
        ],
      },
    ],
  },
];
