import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";

const EMAIL = "itsponikar@gmail.com";

type EntryProps = {
  logo: string;
  company: string;
  href: string;
  role: string;
  when: string;
  place?: string;
  children: ReactNode;
};

const Entry = ({ logo, company, href, role, when, place, children }: EntryProps) => (
  <article className="entry">
    <div className="meta">
      <span className="logo">
        <img src={logo} alt="" width={40} height={40} />
      </span>
      <div>
        <h3>
          <a href={href} target="_blank" rel="noreferrer">
            {company}
          </a>
        </h3>
        <p>{role}</p>
        <p>{when}</p>
        {place ? <p>{place}</p> : null}
      </div>
    </div>
    <div className="body">{children}</div>
  </article>
);

const projects = [
  {
    title: "AttentionSpam",
    when: "Jun to Aug 2026",
    href: "https://github.com/ponikar/vide-gen-pipeline",
    text: "A growth tool. Give it a product page and it finds the audience, writes and scores the hooks, renders a short video and posts it as a reel on Instagram.",
    stack: "TypeScript, Kokoro TTS, FFmpeg, Supabase, Postgres",
  },
  {
    title: "AI Buyer Watchdog",
    when: "Sep to Oct 2026",
    href: "https://github.com/ponikar/hack",
    text: "Finds where AI shopping agents get blocked on online stores. It started at a London hackathon, then I tested it on 23 stores and brought the false alarms from 32% to 21%.",
    stack: "TypeScript, Node, Playwright, Postgres, pg-boss",
  },
  {
    title: "Picknick",
    when: "Nov 2026",
    href: "https://github.com/ponikar/picknick.ios",
    text: "Photo search for iOS which runs fully on the phone. You can type something like \"dog on a beach\" and it finds the photo, nothing leaves the device.",
    stack: "Swift, Core ML, MobileCLIP, SQLite",
  },
  {
    title: "Audit Reliability Lab",
    when: "Jul 2026",
    href: "https://github.com/ponikar/elm-eval",
    text: "Checks if an AI agent can be trusted to audit supplier compliance. It compares every finding with cases a human has verified, and blocks the new version of the agent if it got worse.",
    stack: "TypeScript, Gemini",
  },
  {
    title: "Phone for AI Agent",
    when: "Jun 2026",
    href: "https://github.com/ponikar/phone-for-ai-agent",
    text: "Gives an AI agent a real Android phone, so it can tap and swipe on its own.",
    stack: "Kotlin, Node.js, WebSocket",
  },
  {
    title: "Tool-calling agent over RAG",
    when: "Nov 2025",
    href: "https://github.com/ponikar/rag-pipeline-poc",
    text: "A small agent which shortlists candidates from their PDFs. It writes its own search query and answers only from what it finds.",
    stack: "Bun, Vercel AI SDK, Gemini, Supabase",
  },
];

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Darshan Ponikar, GTM systems and AI agents</title>
        <meta
          name="description"
          content="Software engineer working on GTM systems and AI agents. Lead routing, sales signals, CRM data and agents with guardrails, built next to the sales team."
        />
        <meta property="og:title" content="Darshan Ponikar, GTM systems and AI agents" />
        <meta
          property="og:description"
          content="Where I have worked, the sales systems and agents I built there, and the projects I build on my own."
        />
        <meta property="og:site_name" content="Darshan Ponikar" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ponikar.com" />
        <meta name="twitter:card" content="summary" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://ponikar.com" />
        <link rel="icon" href="/favicon.png" />
        <link rel="preload" href="/fonts/schibsted-grotesk-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/newsreader-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </Head>

      <main>
        <header className="hero">
          <h1>Darshan Ponikar</h1>
          <p className="lede">
            I&apos;m a software engineer, these days mostly working on GTM systems and AI agents. Recently I was at Corgi
            (YC S24) in London, where I led the CRM which 200+ people moved to from HubSpot.
          </p>
          <p className="sub">
            Before that I was a founding engineer at Huddle01 for two years. I have been doing this for five years now,
            mostly at small startups where you end up talking to the users yourself.
          </p>
          <ul className="contact">
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <a href="https://github.com/ponikar" target="_blank" rel="noreferrer">
                github.com/ponikar
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/ponikar" target="_blank" rel="noreferrer">
                linkedin.com/in/ponikar
              </a>
            </li>
          </ul>
        </header>

        <section id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <Entry
            logo="/logos/corgi.svg"
            company="Corgi"
            href="https://www.corgi.insure"
            role="Member of Technical Staff"
            when="Sep to Oct 2026"
            place="London, YC S24"
          >
            <div className="part">
              <p className="story">
                Corgi sells insurance to startups. Multiple sales teams were working on the same broker, and each one
                claimed the lead when the deal closed, so the credit was settled by arguing. I was there for two months,
                sitting next to the reps every day in the London office, and we worked out together who should own what.
              </p>
              <p className="story">
                That became a custom CRM, which I led. It replaced HubSpot for 20+ sales teams and I onboarded around 200
                people myself. In the beginning they kept saying the CRM was empty, and it turned out the emails and calls
                were not getting linked to the deal.
              </p>
            </div>
            <div className="part">
              <h4>Lead routing</h4>
              <p className="story">
                The CRM looks at emails, meetings and calls, links each one to the right contact, company and deal, and
                decides which team owns the broker. These signals come from Gmail, Calendar and 4 dialers (Aircall, Nooks,
                Salesfinity and Trellus). The first team to work on a broker holds the lock until it expires, and nobody
                can delete that history. Website leads come into the same place, earlier they were going into a Google
                Sheet.
              </p>
            </div>
            <div className="part">
              <h4>The AI agent</h4>
              <p className="story">
                Claude reads the replies. Haiku picks up the sentiment and follow-up date, and Sonnet decides if the
                sender is a partner, client, carrier or vendor. If we don&apos;t know the sender, it reads their company
                website first. It can be wrong, so rules make the final call, and known partners stay locked even if the
                model fails. It also has to quote the line it based the answer on, and there are checks for prompt
                injection.
              </p>
            </div>
            <div className="part">
              <h4>Pipeline and CRM data</h4>
              <p className="story">
                Quotes from Atlas (Corgi&apos;s insurance platform) become deals, the stage follows the quote status and
                each sales team gets an alert on Telegram. We had 4 HubSpot portals to move, and I cleaned up 12,000+
                duplicate records on the way.
              </p>
              <p className="story">
                Permissions were part of it as well, a team can see who owns an account but not the contact details of the
                other teams. CRM emails were also getting flagged as spam because of the branding, so I led that
                deliverability fix. And there were some Go services on Atlas, where I contributed to payment plans with
                refunds, certificates and partner API keys.
              </p>
            </div>
          </Entry>

          <Entry
            logo="/logos/huddle01.png"
            company="Huddle01"
            href="https://huddle01.com"
            role="Founding Engineer"
            when="Jun 2024 to Jul 2026"
            place="Worked directly with a founder"
          >
            <div className="part">
              <h4>Terminal</h4>
              <p className="story">
                Terminal was mostly backend work, it&apos;s a realtime trading product on Solana and there were only two of
                us on the backend side. I was looking after the indexer and the infra, which had to keep up with 1M+ events
                a day (around 500 to 600 in a second when it gets busy). We built it in under three months.
              </p>
              <p className="story">
                In the beginning one server was doing everything, so whenever one part got slow the rest was stuck behind
                it. I split that into separate services with Redis Streams and Pub/Sub in between, and put a limit on the
                parser queue because a burst of trades could fill up the memory (parsing is under 7 ms at p95). The trading
                data was really slow to load as well, around 15 seconds, mostly because of missing indexes and things being
                fetched one after another, and it came down to around 200 ms.
              </p>
              <p className="story">
                Both of us were using AI agents for this, so the architecture and debugging notes are kept in the repo as
                skills which Claude Code, Codex or OpenCode can pick up.
              </p>
            </div>
            <div className="part">
              <h4>Huddle01 Meet</h4>
              <p className="story">
                Meet is the video calling app. I started there on mobile and later I was leading 3 engineers, while doing
                web, backend and payments as well (Apple in-app purchases on iOS and Stripe on Android). I was also sitting
                in the user interviews, and a lot of what we shipped came from there.
              </p>
              <p className="story">
                It crossed 100,000 downloads. Android used to take about 30 seconds to boot, which is around 200 ms now, and
                crash-free sessions are at around 99.99%, earlier it was somewhere around 60 to 70%.
              </p>
            </div>
          </Entry>

          <Entry
            logo="/logos/nintee.png"
            company="Nintee"
            href="https://nintee.com"
            role="Senior Software Engineer I"
            when="Sep 2023 to Apr 2024"
            place="One of the first three engineers"
          >
            <p className="story">
              Nintee was an AI app for building better habits. I was leading mobile there, from the first commit until it
              was out on Android and iOS. The AI side was mostly prototypes such as RAG, tool calling and generative UI, we
              did 3 to 4 of them in two months to see which direction works.
            </p>
          </Entry>

          <Entry
            logo="/logos/geekyants.png"
            company="GeekyAnts"
            href="https://www.geekyants.com"
            role="Software Engineer I"
            when="2021 to Sep 2023"
          >
            <p className="story">
              This was client work, so fintech and consumer apps for different teams, mostly React, React Native and
              TypeScript. I was talking to the clients directly as well.
            </p>
          </Entry>
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <p className="section-intro">Things I built on my own, the code is on GitHub.</p>

          <ul className="projects">
            {projects.map((project) => (
              <li key={project.href}>
                <div className="project-head">
                  <h3>
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.title}
                    </a>
                  </h3>
                  <p>{project.when}</p>
                </div>
                <div>
                  <p className="project-text">{project.text}</p>
                  <p className="stack">{project.stack}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="blog" aria-labelledby="blog-title">
          <h2 id="blog-title">Blog</h2>
          <ul className="projects">
            <li>
              <div className="project-head">
                <h3>
                  <Link href="/the-rise-of-gtm-engineers">
                    <a>The Rise of GTM Engineers</a>
                  </Link>
                </h3>
                <p>Jan 2027</p>
              </div>
              <p className="project-text">
                Why this is a good time to expand your knowledge beyond engineering, and how you can leverage your technical
                skills to help companies increase their revenue.
              </p>
            </li>
          </ul>
        </section>
      </main>

      <footer>
        <span>© 2027 Darshan Ponikar</span>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </footer>
    </>
  );
};

export default Home;
