import type { NextPage } from "next";
import Head from "next/head";
import Footer from "../../src/components/Footer";

const blocks: [string, string][] = [
 [
  "p",
  "Effective Date: February 15, 2026"
 ],
 [
  "p",
  "This privacy policy describes how AI Story Chat (\"the App\"), operated by Ponikar Creatives, collects, uses, and protects your personal information. We believe in full transparency — please read this carefully."
 ],
 [
  "h2",
  "1. Information We Collect"
 ],
 [
  "p",
  "Email Address: Collected during sign-in to create and manage your account and provide customer support."
 ],
 [
  "p",
  "Onboarding Preferences: We collect preferences you provide during onboarding — such as gender preference, conversation style, interests, and content preferences — to personalize your experience with AI personas."
 ],
 [
  "p",
  "Chat Messages: Your messages are sent to a third-party AI service (see Section 2) on-demand to generate personalized AI responses. Conversations may also be stored locally on your device for chat history. We do not permanently store your conversations on our servers. We do not use your conversations to train AI models or monetize content for either free or premium users."
 ],
 [
  "p",
  "Device Information: We collect basic device information (such as device type, operating system, and a unique device identifier) for app functionality, security, and analytics purposes."
 ],
 [
  "p",
  "Usage Analytics: We use analytics services to understand how the App is used and to improve performance. This data is collected in aggregate and does not personally identify you."
 ],
 [
  "p",
  "Payment Information: All payments are processed through Apple's App Store. We do not collect or store any payment or financial data."
 ],
 [
  "h2",
  "2. Third-Party AI Service"
 ],
 [
  "p",
  "Your chat messages and relevant onboarding preferences are processed by Google Gemini, a third-party AI service operated by Google LLC, to generate conversational responses and personalize your experience with AI personas."
 ],
 [
  "p",
  "When you send a message in the App, your message and relevant context are transmitted to Google Gemini's API in real time. This data is sent on-demand only — meaning it is shared only when you actively engage in a conversation, not in the background."
 ],
 [
  "p",
  "Google Gemini processes your data in accordance with Google's Privacy Policy and their Data Processing Terms. Google is contractually bound to handle your data securely and provides protections equivalent to or exceeding those described in this policy. Google does not use your personal data for their own advertising or model training purposes when accessed through their API services."
 ],
 [
  "h2",
  "3. Other Third-Party Services"
 ],
 [
  "p",
  "In addition to Google Gemini, the App uses the following third-party services:"
 ],
 [
  "p",
  "Analytics and Crash Reporting: To monitor app performance and fix issues. Data collected is anonymized and aggregated."
 ],
 [
  "p",
  "Payment Processing: All subscription payments are handled through Apple's App Store."
 ],
 [
  "p",
  "Authentication: Sign-in is handled through Google Sign-In and Apple Sign-In. We only receive your email address from these services."
 ],
 [
  "p",
  "We encourage you to review the privacy policies of these third-party providers."
 ],
 [
  "h2",
  "4. How We Use Your Information"
 ],
 [
  "p",
  "To create and manage your account"
 ],
 [
  "p",
  "To personalize your experience with AI characters based on your onboarding preferences"
 ],
 [
  "p",
  "To generate AI-powered conversational responses via Google Gemini"
 ],
 [
  "p",
  "To provide customer support"
 ],
 [
  "p",
  "To improve app performance and fix bugs through analytics"
 ],
 [
  "h2",
  "5. Data Sharing and Consent"
 ],
 [
  "p",
  "We do not sell your personal data to any third party."
 ],
 [
  "p",
  "Before the App processes your data through our AI service provider, we request your explicit consent during onboarding. The consent screen clearly identifies what data is collected, who it is shared with (Google Gemini), and how it is used. You must accept before proceeding."
 ],
 [
  "p",
  "Your data is shared only with the third-party services listed in Sections 2 and 3 of this policy, and only for the purposes described. We do not share your data with advertisers, data brokers, or any other parties."
 ],
 [
  "h2",
  "6. Data Retention"
 ],
 [
  "p",
  "Chat messages are processed in real time by Google Gemini and are not permanently stored on our servers. Conversations stored locally on your device can be deleted at any time by you. Account data (email address and preferences) is retained for as long as your account is active. Upon account deletion, all associated data is removed."
 ],
 [
  "h2",
  "7. Data Deletion and User Rights"
 ],
 [
  "p",
  "You have the right to:"
 ],
 [
  "p",
  "Request deletion of your account and all associated data at any time"
 ],
 [
  "p",
  "Delete your locally stored chat history within the App"
 ],
 [
  "p",
  "Withdraw your consent for data processing (note: this will limit app functionality)"
 ],
 [
  "p",
  "To request account deletion, contact us at itsponikar@gmail.com."
 ],
 [
  "h2",
  "8. Data Security"
 ],
 [
  "p",
  "We implement reasonable measures to protect your data, including encryption of data in transit (HTTPS/TLS) between the App and our servers and third-party services. However, no method of electronic transmission is 100% secure, and we cannot guarantee absolute security."
 ],
 [
  "h2",
  "9. Age Restrictions"
 ],
 [
  "p",
  "This App is intended for users aged 18 and above. We do not knowingly collect data from individuals under 18. If we learn that a user is under 18, we will promptly delete their account and associated data."
 ],
 [
  "h2",
  "10. Changes to This Policy"
 ],
 [
  "p",
  "We may update this Privacy Policy from time to time. Changes will be posted within the App or on our website. Your continued use of the App after changes are posted constitutes acceptance of the updated policy."
 ],
 [
  "h2",
  "11. Contact Us"
 ],
 [
  "p",
  "If you have any questions or concerns about this Privacy Policy or your data, please contact us at: itsponikar@gmail.com"
 ]
];

const PrivacyPage: NextPage = () => (
  <>
    <Head>
      <title>Privacy Policy, AI Story Chat</title>
      <meta name="description" content="Privacy policy for the AI Story Chat iOS app." />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href="https://ponikar.com/ai-story-chat/privacy" />
      <link rel="icon" href="/favicon.png" />
    </Head>
    <main>
      <article className="post">
        <h1 className="page-title">AI Story Chat Privacy Policy</h1>
        {blocks.map(([kind, text], index) =>
          kind === "h2" ? <h2 key={index}>{text}</h2> : <p className="story" key={index}>{text}</p>
        )}
      </article>
    </main>
    <Footer />
  </>
);

export default PrivacyPage;
