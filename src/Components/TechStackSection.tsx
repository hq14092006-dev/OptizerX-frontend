import type { CSSProperties, ReactNode } from "react";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiTypescript,
  SiTailwindcss, SiVercel, SiFramer, SiPython, SiGooglegemini,
  SiMeta, SiMake, SiHuggingface, SiHtml5, SiCss, SiJavascript,
  SiVuedotjs, SiMysql, SiPostgresql, SiExpress, SiGoogleads,
  SiFacebook, SiInstagram, SiSnapchat, SiAntdesign, SiGreensock,
  SiMui, SiFirebase, SiMantine, SiNetlify, SiGodaddy,
  SiCursor, SiWindsurf, SiClaude, SiAnthropic, SiDeepseek,
  SiLangchain, SiN8N, SiShadcnui, SiRadixui, SiRender, SiHostinger,
} from "react-icons/si";
import {
  TbBrandZapier, TbBrandVscode, TbBrain, TbSparkles,
  TbTerminal2, TbDatabase, TbSpeakerphone, TbComponents,
  TbPlanet, TbBox, TbCpu, TbVectorBezier, TbPhoto, TbPalette,
} from "react-icons/tb";

interface TechItem {
  icon: ReactNode;
  name: string;
}

const ROW_ONE: TechItem[] = [
  { icon: <TbBrandVscode size={20} />,   name: "VS Code" },
  { icon: <SiCursor size={20} />,        name: "Cursor" },
  { icon: <SiWindsurf size={20} />,      name: "Windsurf" },
  { icon: <SiGooglegemini size={20} />,  name: "Gemini" },
  { icon: <SiClaude size={20} />,        name: "Claude" },
  { icon: <TbCpu size={20} />,           name: "Grok" },
  { icon: <SiAnthropic size={20} />,     name: "Anthropic" },
  { icon: <TbBrain size={20} />,         name: "LLMs" },
  { icon: <SiHuggingface size={20} />,   name: "Hugging Face" },
  { icon: <TbSparkles size={20} />,      name: "ChatGPT" },
  { icon: <TbBox size={20} />,           name: "Blackbox AI" },
  { icon: <SiDeepseek size={20} />,      name: "DeepSeek" },
  { icon: <SiLangchain size={20} />,     name: "LangChain" },
];

const ROW_TWO: TechItem[] = [
  { icon: <SiN8N size={20} />,         name: "n8n" },
  { icon: <TbTerminal2 size={20} />,   name: "GoHighLevel" },
  { icon: <TbBrandZapier size={20} />, name: "Zapier" },
  { icon: <SiMake size={20} />,        name: "Make" },
  { icon: <SiHtml5 size={20} />,       name: "HTML5" },
  { icon: <SiCss size={20} />,         name: "CSS3" },
  { icon: <SiJavascript size={20} />,  name: "JavaScript" },
  { icon: <SiReact size={20} />,       name: "React.js" },
  { icon: <SiNextdotjs size={20} />,   name: "Next.js" },
  { icon: <SiTypescript size={20} />,  name: "TypeScript" },
  { icon: <SiTailwindcss size={20} />, name: "Tailwind CSS" },
  { icon: <SiVuedotjs size={20} />,    name: "Vue.js" },
];

const ROW_THREE: TechItem[] = [
  { icon: <SiFramer size={20} />,      name: "Framer Motion" },
  { icon: <SiGreensock size={20} />,   name: "GSAP" },
  { icon: <SiAntdesign size={20} />,   name: "Ant Design" },
  { icon: <TbSparkles size={20} />,    name: "Aceternity UI" },
  { icon: <SiMui size={20} />,         name: "Material UI" },
  { icon: <TbComponents size={20} />,  name: "React Bits" },
  { icon: <SiMantine size={20} />,     name: "Mantine UI" },
  { icon: <SiShadcnui size={20} />,    name: "shadcn/ui" },
  { icon: <SiRadixui size={20} />,     name: "Radix UI" },
];

const ROW_FOUR: TechItem[] = [
  { icon: <SiNodedotjs size={20} />,   name: "Node.js" },
  { icon: <SiExpress size={20} />,     name: "Express.js" },
  { icon: <SiPython size={20} />,      name: "Python" },
  { icon: <SiMongodb size={20} />,     name: "MongoDB" },
  { icon: <TbDatabase size={20} />,    name: "SQL" },
  { icon: <SiMysql size={20} />,       name: "MySQL" },
  { icon: <SiPostgresql size={20} />,  name: "PostgreSQL" },
  { icon: <SiFirebase size={20} />,    name: "Firebase" },
  { icon: <SiVercel size={20} />,      name: "Vercel" },
  { icon: <SiNetlify size={20} />,     name: "Netlify" },
  { icon: <SiRender size={20} />,      name: "Render" },
  { icon: <SiHostinger size={20} />,   name: "Hostinger" },
  { icon: <SiGodaddy size={20} />,     name: "GoDaddy" },
];

const ROW_FIVE: TechItem[] = [
  { icon: <SiMeta size={20} />,           name: "Meta Ads" },
  { icon: <SiGoogleads size={20} />,      name: "Google Ads" },
  { icon: <SiFacebook size={20} />,       name: "Facebook Ads" },
  { icon: <SiInstagram size={20} />,      name: "Instagram Ads" },
  { icon: <SiSnapchat size={20} />,       name: "Snapchat Ads" },
  { icon: <TbSpeakerphone size={20} />,   name: "Ad Campaigns" },
  { icon: <TbVectorBezier size={20} />,   name: "Illustrator" },
  { icon: <TbPhoto size={20} />,          name: "Photoshop" },
  { icon: <TbPalette size={20} />,        name: "Canva" },
  { icon: <TbPlanet size={20} />,         name: "Cosmos" },
];

const MASK =
  "[mask-image:linear-gradient(to_right,rgba(0,0,0,0),rgba(0,0,0,1)_10%,rgba(0,0,0,1)_90%,rgba(0,0,0,0))]";

function TechChip({ icon, name }: TechItem) {
  return (
    <div
      style={{ fontFamily: "Poppins, sans-serif" }}
      className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/[0.09] bg-[#121514]/90 backdrop-blur-md hover:border-[#198F6D]/55 hover:bg-[#198F6D]/[0.1] transition-all duration-300 select-none min-w-[144px] w-fit shrink-0"
    >
      <span className="text-[#198F6D] shrink-0">{icon}</span>
      <p className="text-xs sm:text-sm font-semibold text-white/85 whitespace-nowrap">
        {name}
      </p>
    </div>
  );
}

function ScrollerRow({
  items,
  reverse = false,
  duration = "40s",
}: {
  items: TechItem[];
  reverse?: boolean;
  duration?: string;
}) {
  return (
    <div
      style={{ "--duration": duration } as CSSProperties}
      className={`flex overflow-hidden py-1 [--gap:1rem] [gap:var(--gap)] flex-row max-w-full ${MASK}`}
    >
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0}
            className={`flex shrink-0 justify-around [gap:var(--gap)] flex-row ${
              reverse ? "animate-marquee-reverse" : "animate-marquee"
            }`}
          >
            {items.map((item) => (
              <TechChip key={`${item.name}-${i}`} {...item} />
            ))}
          </div>
        ))}
    </div>
  );
}

export const FiveRowBrandScroller = () => (
  <div className="flex flex-col gap-4 w-full">
    <ScrollerRow items={ROW_ONE} duration="45s" />
    <ScrollerRow items={ROW_TWO} reverse duration="42s" />
    <ScrollerRow items={ROW_THREE} duration="38s" />
    <ScrollerRow items={ROW_FOUR} reverse duration="45s" />
    <ScrollerRow items={ROW_FIVE} duration="40s" />
  </div>
);

const TechStackSection = () => {
  return (
    <section
      id="stack"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-24 border-t border-white/[0.08] overflow-hidden selection:bg-[#198F6D] selection:text-[#FFFFFF]"
    >
      {/* Subtle Emerald Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[320px] bg-[#198F6D]/[0.08] blur-[125px] pointer-events-none rounded-full"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div
            style={{ fontFamily: "Poppins, sans-serif" }}
            className="flex items-center gap-2 mb-5 bg-[#FFFFFF]/[0.04] border border-white/[0.09] px-4 py-1.5 rounded-full backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#198F6D] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.22em] text-[#198F6D] font-semibold">
              OptizerX Stack
            </span>
          </div>

          <h2
            style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
            className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.15] max-w-2xl text-[#FFFFFF]"
          >
            Technologies We{" "}
            <span className="text-[#198F6D]">Build With</span>
          </h2>

          <p
            style={{ fontFamily: "Poppins, sans-serif" }}
            className="mt-5 text-white/70 max-w-xl text-sm sm:text-lg leading-relaxed"
          >
            From AI workflows and custom web apps to e-commerce storefronts,
            video production, and growth campaigns—we ship with proven tools.
          </p>
        </div>

        {/* 5 Alternating Scrollers */}
        <FiveRowBrandScroller />

        {/* Bottom Glassmorphic Stat Strip */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 border border-white/[0.09] rounded-2xl bg-[#FFFFFF]/[0.03] backdrop-blur-md p-6 sm:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
          {[
            { value: "50+", label: "AI, Web & Growth Tools" },
            { value: "50+", label: "Systems & Stores Shipped" },
            { value: "3+", label: "Years Building at Scale" },
            { value: "100%", label: "Client-Focused Execution" },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center text-center gap-1">
              <span
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-2xl sm:text-4xl font-bold text-[#198F6D]"
              >
                {value}
              </span>
              <span
                style={{ fontFamily: "Poppins, sans-serif" }}
                className="text-xs sm:text-sm text-white/70 font-medium"
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;