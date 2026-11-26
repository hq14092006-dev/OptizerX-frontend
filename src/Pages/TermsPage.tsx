import React from 'react';
import {
  BrainCircuit,
  ClipboardList,
  Copyright,
  FileText,
  Gavel,
  Handshake,
  MessageCircle,
  Scale,
  UserCheck,
  Wallet,
} from 'lucide-react';
import LegalPageShell from '../Components/LegalPageShell';
import type { LegalFaq, LegalHighlight, LegalSection } from '../Components/LegalPageShell';

const HIGHLIGHTS: LegalHighlight[] = [
  {
    icon: Handshake,
    title: 'Clarity before code',
    text: 'Written scope, fixed deliverables and milestone billing. You always know what is being built and what it costs.',
  },
  {
    icon: Copyright,
    title: 'You own your work',
    text: 'On final payment, the deliverables we create for you are yours. Portfolio rights only, and only with your OK.',
  },
  {
    icon: MessageCircle,
    title: 'Humans, not tickets',
    text: 'A direct line to your build lead throughout the engagement — no support maze, no scripted replies.',
  },
];

const SECTIONS: LegalSection[] = [
  {
    id: 'what-these-terms-cover',
    icon: FileText,
    title: 'Who we are & what this covers',
    short:
      'These terms are the simple ground rules for using our website and working with OptizerX, also known as "we" or "us".',
    points: [
      'They apply to this website and to services we provide.',
      'A signed proposal or statement of work can add project-specific terms.',
      'By browsing or hiring us, you agree to these ground rules.',
    ],
    details: [
      'OptizerX is an AI automation and digital growth agency providing services such as AI workflows, chatbots, web applications, e-commerce development, video editing, branding and digital marketing.',
      'These terms govern your use of this website and your engagement of our services. If a proposal, statement of work or separate agreement sets different terms for a specific project, those project terms take precedence for that project.',
      'If you do not agree with these terms, please do not use the website or engage our services. Nothing here limits rights you have under mandatory consumer protection law.',
    ],
  },
  {
    id: 'working-together',
    icon: ClipboardList,
    title: 'Working together: scope & timelines',
    short:
      'Every project starts with a written scope, a timeline and clear deliverables, so expectations are set before any work begins.',
    points: [
      'Scope, milestones and deliverables are agreed in writing before we start.',
      'Timelines assume timely feedback and access from your side.',
      'Changes outside the scope are quoted separately before being built.',
    ],
    details: [
      'Before work begins, we agree a written scope that describes deliverables, milestones, assumptions and an estimated timeline. Estimates are made in good faith and depend on the information available at the time.',
      'Project schedules assume that required content, feedback and access are provided on time. Delays in these areas may shift delivery dates; we will flag any impact as early as possible.',
      'Work requested outside the agreed scope is handled through a change request — we will outline the added cost and timeline, and only proceed once you approve it.',
    ],
  },
  {
    id: 'payments',
    icon: Wallet,
    title: 'Quotes, payments & billing',
    short:
      'Prices are agreed before work starts. Most projects run on a deposit plus milestones, and invoices are due on the dates shown on them.',
    points: [
      'A deposit reserves your slot in our build schedule.',
      'Milestone payments unlock agreed checkpoints and deliverables.',
      'Invoices are due on the stated date; work may pause on overdue balances.',
    ],
    details: [
      'Quotes are valid for the period stated and may change if the scope changes. Unless agreed otherwise, a non-refundable deposit is required to reserve project capacity and begin work.',
      'Remaining fees are usually billed against milestones. Deliverables for a milestone are released once its invoice is settled. For retainers, billing recurs on the agreed cycle and can be cancelled with reasonable written notice.',
      'Invoices are payable by the due date shown. Late balances may pause work and, where permitted, accrue reasonable late fees. You are responsible for any bank or transfer charges, and applicable taxes are charged where required.',
    ],
  },
  {
    id: 'your-responsibilities',
    icon: UserCheck,
    title: 'Your responsibilities',
    short:
      'Fast feedback, accurate content and timely access are what keep a project moving. You are responsible for the material you supply.',
    points: [
      'Provide content, approvals and account access when requested.',
      'Ensure you have rights to any material you share with us.',
      'Respond to review requests within the agreed turnaround windows.',
    ],
    details: [
      'To keep timelines realistic, you agree to provide requested content, feedback, approvals and access credentials within the agreed timeframes. Delays in these responsibilities may affect the schedule and, in some cases, agreed milestones.',
      'You confirm that any text, images, logos, data or other material you supply is accurate and that you have the right to use it. You are responsible for claims made in your marketing and for ensuring your business complies with the laws that apply to it.',
      'You are also responsible for keeping account credentials you own secure and for reviewing deliverables promptly for accuracy, including links, prices, claims and customer-facing copy.',
    ],
  },
  {
    id: 'ownership',
    icon: Copyright,
    title: 'Who owns the work',
    short:
      'Once we are paid in full, you own the final deliverables we create for you. We keep the right to show the work in our portfolio unless you ask us not to.',
    points: [
      'Full rights to final deliverables transfer on final payment.',
      'Third-party tools, fonts and assets stay under their own licences.',
      'We may showcase the work casually unless you request otherwise.',
    ],
    details: [
      'Upon full payment, you receive ownership of the final deliverables created specifically for your project, as described in the agreed scope. Until then, all rights remain with OptizerX.',
      'Our pre-existing tools, frameworks, internal components and know-how remain ours. Third-party software, fonts, stock assets and AI platforms remain governed by their own licences and subscription terms, which we will identify where relevant.',
      'Unless you ask us otherwise, we may display the finished work, screenshots and general project descriptions in our portfolio and marketing. You can request confidential treatment in writing at any time.',
    ],
  },
  {
    id: 'ai-and-third-party-services',
    icon: BrainCircuit,
    title: 'AI tools, third-party services & results',
    short:
      'We use trusted platforms to build faster. Outcomes also depend on those platforms, your inputs and the market — so we commit to craft, not guaranteed results.',
    points: [
      'AI outputs can be imperfect and should be reviewed before launch.',
      'Platform fees, policies and availability are controlled by their providers.',
      'We do not guarantee rankings, revenue or specific performance results.',
    ],
    details: [
      'Many projects rely on third-party services such as AI model providers, hosting, payment processing and marketing platforms. Their availability, pricing and policies are controlled by those providers and may change outside our control.',
      'AI-generated content can be inaccurate, incomplete or unexpected. We configure and review outputs as part of the agreed scope, but you remain responsible for final approval of anything published or sent to your own customers.',
      'We aim for measurable improvement, but we do not guarantee specific search rankings, conversion rates, revenue or other commercial outcomes. Marketing and AI performance depend on factors beyond any agency, including market conditions and product fit.',
    ],
  },
  {
    id: 'liability-termination',
    icon: Scale,
    title: 'Liability, pausing & termination',
    short:
      'Our liability is limited to the fees you have paid us, and either side can end a project with written notice under the agreed terms.',
    points: [
      'Liability is capped at the fees paid for the affected work.',
      'Either side can terminate with reasonable written notice.',
      'Work completed up to termination remains payable.',
    ],
    details: [
      'To the maximum extent permitted by law, OptizerX is not liable for indirect or consequential losses, including lost profits, lost data or business interruption. Our total liability arising from an engagement is limited to the fees you paid us for the work giving rise to the claim.',
      'Either party may terminate an engagement with written notice as set out in the applicable proposal. If you terminate for convenience, fees for work completed and commitments made up to that point remain payable. If we terminate without cause, we will refund prepaid fees for work not yet performed.',
      'We may suspend services for overdue invoices, material breach of these terms or requests to do something unlawful. We will give notice and a reasonable opportunity to resolve the issue wherever practical.',
    ],
  },
  {
    id: 'changes-law-contact',
    icon: Gavel,
    title: 'Changes, law & contact',
    short:
      'As our services evolve, these terms may change. The latest version always lives on this page — and you can always email us to ask about them.',
    points: [
      'The "last updated" date shows the current version.',
      'Continued use after an update means you accept the revised terms.',
      'Questions about these terms: hello@optizerx.com.',
    ],
    details: [
      'We may update these terms from time to time to reflect new services, tools or legal requirements. The updated version becomes effective when published on this page, and the "last updated" date at the top will change.',
      'These terms are governed by the laws applicable at OptizerX’s principal place of business, without limiting any mandatory rights you have under the consumer law of your own jurisdiction. Before any formal dispute, both sides agree to try to resolve the matter in good faith through direct discussion.',
      'For any question about these terms, an invoice or an engagement, contact hello@optizerx.com. Include "Terms" in the subject line so your message is routed correctly.',
    ],
  },
];

const FAQS: LegalFaq[] = [
  {
    question: 'How do payments usually work?',
    answer:
      'Most projects start with a deposit that reserves your slot, followed by milestone payments tied to agreed checkpoints. Retainers are billed on a recurring cycle. Every invoice states its own due date.',
  },
  {
    question: 'Who owns the code and design when we finish?',
    answer:
      'You do, once the final invoice is paid — for the deliverables created specifically for your project. Third-party tools, fonts and AI platforms keep their own licence terms, which we flag where relevant.',
  },
  {
    question: 'Can we pause a project?',
    answer:
      'Yes, with written notice. Work already completed stays payable, and we will agree a restart plan and any new timeline before resuming.',
  },
  {
    question: 'Do you guarantee rankings or sales?',
    answer:
      'No honest agency can. We commit to solid strategy, careful execution and transparent reporting — results depend on your market, product and follow-through too.',
  },
];

export const TermsPage: React.FC = () => {
  return (
    <LegalPageShell
      eyebrow="Terms of Service"
      metaTitle="Terms of Service | OptizerX"
      title={
        <>
          Terms you can
          <br />
          actually <span className="text-[#198F6D]">read.</span>
        </>
      }
      intro="How we work together, how billing works, who owns what and how we wrap up — all explained like a human would, with the formal wording tucked behind one click."
      updated="November 20, 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      faqs={FAQS}
      related={{
        text: 'Curious how we handle your information?',
        label: 'Read our Privacy Policy',
        to: '/privacy-policy',
      }}
    />
  );
};

export default TermsPage;
