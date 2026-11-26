import React from 'react';
import {
  Bot,
  Cookie,
  Database,
  Eye,
  Lock,
  RefreshCw,
  Share2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import LegalPageShell from '../Components/LegalPageShell';
import type { LegalFaq, LegalHighlight, LegalSection } from '../Components/LegalPageShell';

const HIGHLIGHTS: LegalHighlight[] = [
  {
    icon: ShieldCheck,
    title: 'No data selling, ever',
    text: 'We never sell or rent your personal information. We earn from client work, not from your data.',
  },
  {
    icon: Bot,
    title: 'AI used responsibly',
    text: 'Project data is used to build your project only, with AI providers configured for business privacy.',
  },
  {
    icon: UserCheck,
    title: 'You stay in control',
    text: 'Access, correct or delete your information at any time with a quick email. No hoops.',
  },
];

const SECTIONS: LegalSection[] = [
  {
    id: 'information-we-collect',
    icon: Database,
    title: 'What we collect',
    short:
      'Only what we need to reply to you, quote your project and deliver the work — like your name, email and project details.',
    points: [
      'Contact details you type into our forms: name, email, company and phone.',
      'Project information you send us: briefs, files, brand assets and tool access.',
      'Basic technical data: browser type, device, approximate location and pages visited.',
    ],
    details: [
      'We collect information you give us directly. This includes your name, email address, company name, phone number and any message or project brief you send through our contact forms, email or scheduling links.',
      'When you browse our website, we automatically receive limited technical information such as your IP address, browser and device type, referring page and the pages you view. This data is used in aggregate to keep the site fast, secure and easy to use.',
      'If you reach us through a third-party platform — for example a scheduling tool or social media message — that platform may also process your information under its own privacy policy.',
    ],
  },
  {
    id: 'how-we-use-it',
    icon: Eye,
    title: 'How we use it',
    short:
      'To answer your enquiry, build and support your project, send updates you asked for, and keep our website running smoothly.',
    points: [
      'Reply to enquiries and prepare quotes, proposals or discovery calls.',
      'Deliver, maintain and improve the services you hire us for.',
      'Send updates, offers or newsletters only where you have opted in.',
    ],
    details: [
      'We use your information to respond to your enquiry, understand your requirements and prepare a proposal or quote. If we work together, we use it to deliver the project, communicate progress and provide ongoing support.',
      'We may also use contact details to send relevant updates, offers or newsletters when you have opted in. Every marketing email includes a one-click unsubscribe link, and opting out never affects your access to project communication.',
      'Finally, we use aggregated, non-identifying data to monitor website performance, diagnose issues and improve the content and experience of our site.',
    ],
  },
  {
    id: 'cookies-analytics',
    icon: Cookie,
    title: 'Cookies & analytics',
    short:
      'A small number of cookies keep the site working and show us which pages help — never to sell your data or follow you across unrelated sites for profit.',
    points: [
      'Essential cookies keep core site features working correctly.',
      'Analytics cookies show us anonymous, aggregated usage patterns.',
      'You can block or clear cookies in your browser at any time.',
    ],
    details: [
      'Cookies are small text files stored by your browser. We use essential cookies that allow our website to function, such as remembering basic preferences and protecting forms against abuse.',
      'We may use privacy-respecting analytics to understand which pages are visited and how visitors move through the site. This information is reviewed in aggregate so we can improve content and performance; it is not used to build advertising profiles.',
      'Most browsers let you refuse or delete cookies through their settings. Blocking essential cookies may affect some site features, but you can still read every page of this website.',
    ],
  },
  {
    id: 'sharing',
    icon: Share2,
    title: 'When we share',
    short:
      'We never sell your data. We only share it with trusted providers that help us run the business — and only as much as they need.',
    points: [
      'Hosting, email, analytics and payment providers acting on our instructions.',
      'Professional advisers, or authorities where the law requires it.',
      'A successor organisation if the business is ever transferred.',
    ],
    details: [
      'We share personal information only with service providers that help us operate: website hosting, email, analytics, file storage, scheduling and payment processing. These providers may access data only to perform their services for us and are expected to keep it confidential.',
      'We may disclose information where required by law, to respond to valid legal requests, to protect our rights or safety, or to investigate suspected fraud or abuse.',
      'If OptizerX is involved in a merger, acquisition or sale of assets, relevant information may be transferred as part of that transaction. We will take reasonable steps to ensure it remains protected under terms consistent with this policy.',
    ],
  },
  {
    id: 'ai-tools',
    icon: Bot,
    title: 'AI tools & your data',
    short:
      'When AI tools are part of your project, your inputs are used to do the work — and we favour providers whose business settings keep your data out of public model training.',
    points: [
      'Client data is used to deliver your project, not to train our own public models.',
      'We prefer AI providers that offer no-training or opt-out settings for business data.',
      'You can ask us which AI tools are used on your project.',
    ],
    details: [
      'As an AI automation agency, we build with large language models and automation platforms. When your project involves these tools, the information you provide may be processed by the relevant AI provider so the feature can function.',
      'Where providers offer business or enterprise settings that exclude customer data from model training, we use them. We do not use your confidential materials to train public models of our own.',
      'We are happy to list the primary AI providers used in your project and to discuss alternative configurations, including self-hosted or privacy-restricted options where the scope allows.',
    ],
  },
  {
    id: 'retention-security',
    icon: Lock,
    title: 'How long we keep it & how we protect it',
    short:
      'We keep records only as long as needed, and protect them with encryption, access controls and reputable hosting providers. No system is perfectly risk-free.',
    points: [
      'Enquiry data is kept while we talk and for a reasonable follow-up window.',
      'Project and billing records are kept for accounting and support purposes.',
      'Sensitive credentials are stored in access-controlled password managers.',
    ],
    details: [
      'We retain enquiry information for as long as needed to respond and follow up, and project records for the period required to deliver, support and account for the work. When data is no longer needed, we delete or anonymise it.',
      'We protect information with measures such as encrypted connections, access controls, multi-factor authentication and reputable hosting infrastructure. Access to client data is limited to team members who need it for the project.',
      'No method of transmission or storage is completely secure. If you believe your interaction with us has been compromised, contact us immediately at hello@optizerx.com so we can investigate.',
    ],
  },
  {
    id: 'your-rights',
    icon: UserCheck,
    title: 'Your rights & choices',
    short:
      'You can ask to see, correct, export or delete your personal data, and opt out of marketing with one click. We respond promptly.',
    points: [
      'Request a copy, correction or deletion of your personal data.',
      'Unsubscribe from marketing at any time, no questions asked.',
      'Ask us to restrict certain processing where local law allows.',
    ],
    details: [
      'Depending on where you live, you may have the right to access, correct, export or delete the personal information we hold about you, to object to or restrict certain processing, and to withdraw consent for marketing.',
      'To exercise a right, email hello@optizerx.com with a short description of your request. We may need to verify your identity before acting. We aim to respond within three business days and to complete verified requests within the timeframe required by applicable law.',
      'You also have the right to contact your local data protection authority if you believe your information has not been handled properly. We would appreciate the chance to resolve your concern first.',
    ],
  },
  {
    id: 'updates-contact',
    icon: RefreshCw,
    title: 'Updates & contact',
    short:
      'If this policy changes, we update the date above and — for significant changes — tell you directly. Questions go to hello@optizerx.com.',
    points: [
      'Material changes get a clear notice on this page and, where appropriate, by email.',
      'One email address for every privacy request or question.',
      'We aim to reply within three business days.',
    ],
    details: [
      'We may update this policy as our services, tools or legal obligations evolve. The "last updated" date at the top of this page always reflects the current version.',
      'If a change materially affects how we handle your personal information, we will highlight it on this page and, where we have a direct relationship with you, notify you by email.',
      'For any question about this policy or your data, contact OptizerX at hello@optizerx.com. Include "Privacy" in the subject line so it reaches the right person quickly.',
    ],
  },
];

const FAQS: LegalFaq[] = [
  {
    question: 'Do you sell or rent my data?',
    answer:
      'No. We have never sold personal data and we do not rent it to advertisers. We only share information with trusted providers that help us run the site and deliver client work.',
  },
  {
    question: 'Can I use the site without cookies?',
    answer:
      'Yes. You can block or clear cookies in your browser settings. Some niceties may work differently, but every page — including this policy — stays readable.',
  },
  {
    question: 'Will you add me to a mailing list?',
    answer:
      'Only if you opt in. Project communication is separate from marketing, and every marketing email includes a one-click unsubscribe link.',
  },
  {
    question: 'How do I get my data deleted?',
    answer:
      'Email hello@optizerx.com with the request. We verify identity, then delete or anonymise your personal data except where the law requires us to keep billing records.',
  },
];

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <LegalPageShell
      eyebrow="Privacy Policy"
      metaTitle="Privacy Policy | OptizerX"
      title={
        <>
          Privacy, without
          <br />
          the <span className="text-[#198F6D]">maze.</span>
        </>
      }
      intro="We collect very little, we never sell it, and you can ask us to delete it at any time. Here is exactly what happens to your information — in plain English, with the legal details one click away."
      updated="November 20, 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      faqs={FAQS}
      related={{
        text: 'Wondering how working together is billed and owned?',
        label: 'Read our Terms',
        to: '/terms',
      }}
    />
  );
};

export default PrivacyPolicyPage;
