import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Footer from "../src/components/Footer";

const TITLE = "The Rise of GTM Engineers";
const SUMMARY =
  "A GTM engineer sits between sales and engineering — using the right technique, spotting patterns, and helping reps achieve their goals.";
const SITE = "https://www.ponikar.com";
const URL = `${SITE}/the-rise-of-gtm-engineers`;
const IMAGE = `${SITE}/og/the-rise-of-gtm-engineers.png`;
const PUBLISHED = "2027-01-02";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Darshan Ponikar",
      url: SITE,
      sameAs: ["https://www.linkedin.com/in/ponikar", "https://github.com/ponikar"],
    },
    {
      "@type": "BlogPosting",
      "@id": `${URL}#post`,
      headline: TITLE,
      description: SUMMARY,
      image: IMAGE,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: "en",
      mainEntityOfPage: URL,
      author: { "@id": `${SITE}/#person` },
      publisher: { "@id": `${SITE}/#person` },
    },
  ],
};

type Section = { heading?: string; paragraphs: string[]; list?: string[] };

const sections: Section[] = [
  {
    paragraphs: [
      "AI agents are reshaping how engineers used to work. One of the very obvious impacts is combining adjacent segments such as Sales and Engineering. You have probably seen new roles going out in the market, such as GTM Engineer, Growth Engineer, or Sales Engineer.",
      "In this blog, I will try to articulate why this is a good time to expand your knowledge beyond engineering, and how you can leverage your technical skills to help companies increase their revenue.",
      "Sales is one of the pillars that drive growth in B2B companies. This blog is all about how B2B companies think about driving revenue, what steps are involved, and now, with the help of AI, why it becomes inevitable for engineers to adopt new skills.",
    ],
  },
  {
    heading: "What is GTM?",
    paragraphs: [
      "Let's first understand what GTM is. It stands for Go-to-Market. In simple words, it's a plan or strategy for the sales department of a B2B company to find the right customers for their product.",
      "It first starts with ICP – ideal customer profile. Someone who fits your criteria for the product and who you could possibly sell to.",
      "E.g., if you are helping a company hire good engineers:",
      "Your ICP would be someone who has raised at least a pre-seed or Series A round, is either building a software product or doing AI research, and wants to increase their headcount by X.",
      "Once you define your ICP, the next step is reaching out to them. There are basically two ways you can get customers:",
    ],
    list: [
      "Inbound – Customers find you via your landing page, X/LinkedIn posts, word of mouth, etc.",
      "Outbound – Your sales/GTM team reaches out to them, explains your product, gives a demo, and positions the pricing, etc.",
    ],
  },
  {
    heading: "The sales lifecycle",
    paragraphs: [
      "There's an entire sales lifecycle involved, from the first touchpoint to onboarding them, and finally ensuring whether their requirements are fulfilled or not.",
      "This lifecycle can be lengthy or short depending on the product itself, and at each step there are people involved to ensure it moves to the next stage.",
      "Companies often hire roles like SDRs (Sales Development Representative), Account Manager (AM), and Customer Success Manager to ensure each part of the pipeline stays smooth.",
      "Although this blog is focused on GTM engineering, it's part of the larger sales pipeline — without understanding that, you won't have much idea what's going on.",
    ],
  },
  {
    heading: "What is GTM engineering?",
    paragraphs: [
      "Clay coined this term, GTM Engineering, back in 2023. In simple words, it's someone who has technical expertise and understands sales, and ensures the entire lifecycle stays proactive by building automations — ensuring salespeople contact prospects at the right time with the right information.",
      "It involves steps like enrichment, automation workflows, data cleanup, keeping the CRM up to date, observing the entire sales pipeline, and clearly communicating with sales and growth teams to get rid of their bottlenecks.",
      "In simple words, you are responsible for optimizing the flow and making sure you scale that flow with as little headcount as possible — there's no one-size-fits-all solution. That's why it always starts with figuring out what sales playbook they currently have.",
    ],
  },
  {
    heading: "Start with the sales playbook",
    paragraphs: [
      "Consider a sales playbook to be something that is working for them to drive growth. It can be some outbound outreach that's helping them bring in prospects, or a B2B database helping them enrich information about their prospects.",
      "Your job is to study this playbook and figure out how you can optimize it — build automations in such a way that they help salespeople take action at the right time.",
      "For example, if a prospect is looking at your website and checking the pricing page, how would you track that event, enrich the prospect, and update the CRM so that reps can send them personalized messages?",
      "Although there are various tools to implement this, it's all about finding an opportunity to optimize for revenue.",
    ],
  },
  {
    heading: "More than building automations",
    paragraphs: [
      "A GTM engineer won't just build automations — she will also observe and analyze what's working and what's not working. It's very obvious nowadays to run multiple experiments and figure out what's working.",
      "You won't just build an automation, but audit it — figure out whether there's any silent webhook or error that is causing reps to lose deals, or retire automations that aren't working.",
      "Helping reps find signals from data warehouses, using various services to enrich them, and building event-driven automations using tools like n8n, Zapier, or custom tools. Like I said, tools won't matter that much if you don't understand what to optimize and scale.",
      "A GTM engineer sits between sales and engineering — using the right technique, spotting patterns, and helping reps achieve their goals. This is a highly collaborative space where you are leveraging disposable software and optimizing the pipelines.",
      "Although, it would take a whole separate article to explain how to build automation tools.",
    ],
  },
  {
    heading: "Measure what is working",
    paragraphs: [
      "Building automation tools is one of the jobs of a GTM engineer. She has to ensure the efforts are measurable — you can build 100 automations, but if they're not providing enough value to your reps, it's just a waste of a token.",
      "Your job is to run experiments and figure out what's working, and whether you're able to measure progress or not. How can you push the limits of the current sales system so it can help drive revenue?",
      "Sometimes it's about studying different systems that are isolated, integrating them, and building a system that brings signals from different sources and surfaces them somewhere like a CRM.",
    ],
  },
  {
    heading: "Where this is going",
    paragraphs: [
      "Some people define a GTM engineer as a salesperson with Claude Code. Some people define the role the other way. Either way, this is a great opportunity to learn, expand, and be a factor that drives revenue in your company.",
      "Eventually, every growing B2B company will hire a GTM engineer alongside reps, and their collaboration will be a driving factor for them.",
    ],
  },
];

const RiseOfGtmEngineers: NextPage = () => (
  <>
    <Head>
      <title>{`${TITLE}, Darshan Ponikar`}</title>
      <meta name="description" content={SUMMARY} />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={SUMMARY} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={URL} />
      <meta property="og:site_name" content="Darshan Ponikar" />
      <meta property="og:image" content={IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={TITLE} />
      <meta property="article:published_time" content={PUBLISHED} />
      <meta property="article:author" content="Darshan Ponikar" />
      <meta name="author" content="Darshan Ponikar" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={TITLE} />
      <meta name="twitter:description" content={SUMMARY} />
      <meta name="twitter:image" content={IMAGE} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={URL} />
      <link rel="icon" href="/favicon.png" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>

    <main>
      <Link href="/">
        <a className="back">Home</a>
      </Link>
      <article className="post">
        <h1 className="page-title">{TITLE}</h1>
        <p className="post-meta">
          <time dateTime={PUBLISHED}>2 January 2027</time>
        </p>
        {sections.map((section) => (
          <div className="post-section" key={section.heading ?? "intro"}>
            {section.heading ? <h2>{section.heading}</h2> : null}
            {section.paragraphs.map((paragraph) => (
              <p className="story" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            {section.list ? (
              <ol className="story">
                {section.list.map((item) => (
                  <li key={item.slice(0, 32)}>{item}</li>
                ))}
              </ol>
            ) : null}
          </div>
        ))}
      </article>
    </main>

    <Footer />
  </>
);

export default RiseOfGtmEngineers;
