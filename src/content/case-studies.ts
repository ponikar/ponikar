export type Section = {
  heading?: string;
  paragraphs: string[];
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
