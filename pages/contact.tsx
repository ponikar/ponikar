import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import Footer from "../src/components/Footer";

const EMAIL = "itsponikar@gmail.com";

const ContactPage: NextPage = () => (
  <>
    <Head>
      <title>Contact and app support, Darshan Ponikar</title>
      <meta name="description" content="Support and contact for apps published by Darshan Ponikar, including AI Story Chat." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href="https://ponikar.com/contact" />
      <link rel="icon" href="/favicon.png" />
    </Head>

    <main>
      <Link href="/">
        <a className="back">Home</a>
      </Link>
      <article className="post">
        <h1 className="page-title">Contact and app support</h1>
        <div className="post-section">
          <p className="story">
            For help with any of my apps, including AI Story Chat on the App Store, email{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. I reply within 2 business days.
          </p>
        </div>
        <div className="post-section">
          <h2>AI Story Chat</h2>
          <ul className="points">
            <li>Subscriptions: manage or cancel in iPhone Settings, then your name, then Subscriptions. Use Restore Purchases in the app after reinstalling.</li>
            <li>Account and data: delete your account and chats from the app&apos;s settings, or email me and I will delete them for you.</li>
            <li>Report a problem: email a short description and, if you can, a screenshot.</li>
          </ul>
        </div>
      </article>
    </main>
    <Footer />
  </>
);

export default ContactPage;
