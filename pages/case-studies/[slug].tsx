import type { GetStaticPaths, GetStaticProps, NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import StepDiagram from "../../src/components/StepDiagram";
import Footer from "../../src/components/Footer";
import { caseStudies, CaseStudy } from "../../src/content/case-studies";
import { diagrams } from "../../src/content/diagrams";

type Props = { study: CaseStudy };

const CaseStudyPage: NextPage<Props> = ({ study }) => (
  <>
    <Head>
      <title>{`${study.title}, Darshan Ponikar`}</title>
      <meta name="description" content={study.summary} />
      <meta property="og:title" content={study.title} />
      <meta property="og:description" content={study.summary} />
      <meta property="og:type" content="article" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={`https://ponikar.com/case-studies/${study.slug}`} />
      <link rel="icon" href="/favicon.png" />
    </Head>

    <main>
      <Link href="/case-studies">
        <a className="back">Case studies</a>
      </Link>
      <article className="post">
        <h1 className="page-title">{study.title}</h1>
        <p className="post-meta">{study.when}</p>
        {study.sections.map((section, index) => (
          <div className="post-section" key={index}>
            {section.heading ? <h2>{section.heading}</h2> : null}
            {section.paragraphs.map((paragraph) => (
              <p className="story" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            {section.diagram ? <StepDiagram steps={diagrams[section.diagram]} /> : null}
            {section.items ? (
              <ul className="points">
                {section.items.map((item) => (
                  <li key={item.slice(0, 32)}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </article>
    </main>

    <Footer />
  </>
);

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: caseStudies.map((study) => ({ params: { slug: study.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const study = caseStudies.find((item) => item.slug === params?.slug);
  if (!study) return { notFound: true };
  return { props: { study } };
};

export default CaseStudyPage;
