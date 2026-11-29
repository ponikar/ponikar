import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Footer from "../../src/components/Footer";
import { caseStudies } from "../../src/content/case-studies";

const CaseStudies: NextPage = () => (
  <>
    <Head>
      <title>Case studies, Darshan Ponikar</title>
      <meta name="description" content="Short write-ups of how I approached the work, told from my side." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href="https://ponikar.com/case-studies" />
      <link rel="icon" href="/favicon.png" />
    </Head>

    <main>
      <h1 className="page-title">Case studies</h1>
      <p className="section-intro">Short write-ups of how I approached the work, told from my side.</p>

      <ul className="projects posts">
        {caseStudies.map((study) => (
          <li key={study.slug}>
            <div className="project-head">
              <h2>
                <Link href={`/case-studies/${study.slug}`}>
                  <a>{study.title}</a>
                </Link>
              </h2>
              <p>{study.when}</p>
            </div>
            <p className="project-text">{study.summary}</p>
          </li>
        ))}
      </ul>
    </main>

    <Footer />
  </>
);

export default CaseStudies;
