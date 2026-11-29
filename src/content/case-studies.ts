export type Section = {
  heading?: string;
  paragraphs: string[];
  diagram?: "event-pipeline";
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
