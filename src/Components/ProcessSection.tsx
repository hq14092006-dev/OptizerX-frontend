import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Cpu, Workflow, BarChart3, Zap } from 'lucide-react';

interface StackNode {
  id: string;
  code: string;
  label: string;
  summary: string;
  metric: string;
}

const STACK_NODES: StackNode[] = [
  {
    id: 'ai-agents',
    code: '01',
    label: 'AI Workflows & Agents',
    summary: 'Automated lead routing, CRM syncs, and support pipelines running 24/7.',
    metric: '18+ hrs/wk saved',
  },
  {
    id: 'web-commerce',
    code: '02',
    label: 'Web Apps & Stores',
    summary: 'High-speed web applications and conversion-tuned storefronts built to scale.',
    metric: '99.9% uptime',
  },
  {
    id: 'creative-growth',
    code: '03',
    label: 'Video, Brand & Paid Media',
    summary: 'Short-form edits, cohesive brand systems, and multi-channel ad campaigns.',
    metric: '2.8x CTR lift',
  },
];

interface ScaleStage {
  id: 'audit' | 'launch' | 'scale';
  badge: string;
  title: string;
  kpi: string;
  detail: string;
}

const SCALE_STAGES: ScaleStage[] = [
  {
    id: 'audit',
    badge: 'STEP 01',
    title: 'Bottleneck & Funnel Audit',
    kpi: '+42% Conversion Clarity',
    detail: 'Pinpoint drop-off points across landing pages, checkout flows, and manual ops.',
  },
  {
    id: 'launch',
    badge: 'STEP 02',
    title: 'Rapid Build & Creative Drop',
    kpi: '2-Week Sprint Cadence',
    detail: 'Ship AI automations, store features, and fresh video/ad angles in tight loops.',
  },
  {
    id: 'scale',
    badge: 'STEP 03',
    title: 'Compounding Scale Engine',
    kpi: '3.4x ROAS Lift',
    detail: 'Double down on proven winners with automated triggers and high-velocity media.',
  },
];

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(2);
  const [selectedNode, setSelectedNode] = useState<StackNode>(STACK_NODES[0]);
  const [activeStageId, setActiveStageId] = useState<'audit' | 'launch' | 'scale'>('scale');

  const blueprintSteps = [
    {
      label: 'Workflow & funnel audit',
      status: 'Mapped',
      outcome: 'Bottlenecks & high-leverage automation spots pinpointed',
    },
    {
      label: 'AI & product architecture',
      status: 'Engineered',
      outcome: 'Custom agents, web apps & storefront flows structured',
    },
    {
      label: 'Creative & campaign sprint',
      status: 'Validated',
      outcome: 'High-retention hooks, brand assets & ad angles ready',
    },
  ];

  const currentStage =
    SCALE_STAGES.find((stage) => stage.id === activeStageId) ?? SCALE_STAGES[2];

  return (
    <section
      id="process"
      className="relative w-full bg-[#0B0C0A] text-[#FFFFFF] py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Top Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-white/[0.08]"
        >
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#198F6D]">
              HOW WE EXECUTE
            </span>
            <h2
              style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
              className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#FFFFFF]"
            >
              How OptizerX <span className="text-[#198F6D]">Builds &amp; Scales</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
            A structured workflow connecting AI systems, custom digital products, and performance creative.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* CARD 1: SYSTEM BLUEPRINT */}
          <article className="relative rounded-[28px] bg-gradient-to-b from-[#131615] to-[#0C0E0D] border border-white/[0.08] hover:border-[#198F6D]/40 transition-colors duration-300 p-7 sm:p-8 flex flex-col justify-between min-h-[540px] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-48 bg-[#198F6D]/[0.08] blur-3xl pointer-events-none" />

            <div>
              <span
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-4"
              >
                SYSTEM BLUEPRINT
              </span>
              <h3
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] leading-[1.2] text-[#FFFFFF] mb-4"
              >
                Architect the system
                <br />
                before writing code.
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-white/75">
                Click any stage below to inspect how we connect AI automation, custom software, and creative sprints into one clear roadmap.
              </p>
            </div>

            {/* Interactive Workflow Checklist Stack */}
            <div className="mt-10 flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-2xl bg-[#161918]/90 border border-white/[0.06] px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-4 h-4 text-[#198F6D] shrink-0" />
                  <span className="text-[13px] font-medium text-white/90">
                    Execution blueprint
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/50">
                  Interactive
                </span>
              </div>

              {blueprintSteps.map((item, idx) => {
                const isSelected = activeStepIndex === idx;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#13221C] border-[#198F6D]/70 shadow-[0_0_20px_rgba(25,143,109,0.18)]'
                        : 'bg-[#121514]/90 border-white/[0.05] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-[#198F6D] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] text-[#0B0C0A]'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span className="text-[13px] font-medium text-[#FFFFFF]">
                        {item.label}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-[#198F6D]' : 'text-white/60'
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>
                );
              })}

              {/* Bottom Glowing Highlight Pill */}
              <div className="relative mt-1 rounded-2xl p-[3px] border border-[#198F6D]/60 bg-[#0D1A14] shadow-[0_0_30px_rgba(25,143,109,0.25)]">
                <div
                  className="rounded-[13px] py-3 px-4 text-center border border-[#198F6D]/40 bg-[#10241B]"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(25, 143, 109, 0.16) 0px, rgba(25, 143, 109, 0.16) 2px, transparent 2px, transparent 5px)',
                  }}
                >
                  <span className="text-[12.5px] font-medium text-[#FFFFFF] tracking-[-0.01em]">
                    {blueprintSteps[activeStepIndex].outcome}
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 2: CONNECTED STACK */}
          <article className="relative rounded-[28px] bg-gradient-to-b from-[#131615] to-[#0C0E0D] border border-white/[0.08] hover:border-[#198F6D]/40 transition-colors duration-300 p-7 sm:p-8 flex flex-col justify-between min-h-[540px] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
            <div className="absolute -top-24 right-0 w-64 h-44 bg-[#198F6D]/[0.07] blur-3xl pointer-events-none" />

            <div>
              <span
                style={{ fontFamily: 'Poppins, sans-serif' }}
                className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D] mb-4"
              >
                CONNECTED STACK
              </span>
              <h3
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] leading-[1.2] text-[#FFFFFF] mb-4"
              >
                One stack from code
                <br />
                to customer acquisition.
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-white/75">
                Select a layer below to see how our automations, web products, and brand media connect into one engine.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {STACK_NODES.map((node) => {
                const isSelected = selectedNode.id === node.id;
                return (
                  <motion.button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNode(node)}
                    whileHover={{ x: 3 }}
                    className={`w-full rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#13221C] border-[#198F6D]/70 shadow-[0_0_24px_rgba(25,143,109,0.2)]'
                        : 'bg-[#121514]/90 border-white/[0.06] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                          isSelected
                            ? 'bg-[#198F6D] text-[#FFFFFF]'
                            : 'bg-white/[0.06] text-white/80'
                        }`}
                      >
                        {node.code}
                      </span>
                      <span className="text-[13.5px] font-medium text-[#FFFFFF] truncate">
                        {node.label}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#198F6D] shrink-0">
                      {node.metric}
                    </span>
                  </motion.button>
                );
              })}

              {/* Selected Layer Detail Box */}
              <div className="mt-1 rounded-2xl bg-[#101614] border border-[#198F6D]/35 p-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#198F6D] mb-1.5">
                  <Cpu className="w-3.5 h-3.5 shrink-0" />
                  <span>{selectedNode.label}</span>
                </div>
                <p className="text-[12.5px] leading-relaxed text-white/80">
                  {selectedNode.summary}
                </p>
              </div>
            </div>
          </article>

          {/* CARD 3: ITERATION & SCALE */}
          <article className="relative rounded-[28px] bg-gradient-to-b from-[#131615] to-[#0C0E0D] border border-white/[0.08] hover:border-[#198F6D]/40 transition-colors duration-300 p-7 sm:p-8 flex flex-col justify-between min-h-[540px] shadow-[0_24px_60px_rgba(0,0,0,0.75)] overflow-hidden">
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-72 h-44 bg-[#198F6D]/[0.08] blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                  className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#198F6D]"
                >
                  ITERATION &amp; SCALE
                </span>
                <span className="text-[11px] font-mono text-white/90 bg-[#198F6D]/15 border border-[#198F6D]/40 px-2.5 py-0.5 rounded-full">
                  {currentStage.kpi}
                </span>
              </div>
              <h3
                style={{ fontFamily: 'Tektur, "Tektur Placeholder", sans-serif' }}
                className="text-2xl sm:text-[28px] font-medium tracking-[-0.02em] leading-[1.2] text-[#FFFFFF] mb-4"
              >
                Turn signal into
                <br />
                compounding growth.
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-white/75">
                Choose a growth phase below to see how we refine workflows, launch campaigns, and scale what converts.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              {/* Interactive 3-Phase Selector */}
              <div className="grid grid-cols-3 gap-2.5">
                {SCALE_STAGES.map((stage) => {
                  const isSelected = activeStageId === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setActiveStageId(stage.id)}
                      className={`rounded-2xl border px-3 py-3.5 flex flex-col items-start gap-1.5 text-left transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-b from-[#192822] to-[#111916] border-[#198F6D] shadow-[0_0_24px_rgba(25,143,109,0.28)]'
                          : 'bg-[#121615] border-white/[0.06] hover:border-[#198F6D]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[10px] font-mono tracking-wider text-white/60">
                          {stage.badge}
                        </span>
                        {stage.id === 'audit' && (
                          <Workflow className="w-3.5 h-3.5 text-[#198F6D]" />
                        )}
                        {stage.id === 'launch' && (
                          <Zap className="w-3.5 h-3.5 text-[#198F6D]" />
                        )}
                        {stage.id === 'scale' && (
                          <BarChart3 className="w-3.5 h-3.5 text-[#198F6D]" />
                        )}
                      </div>
                      <span
                        className={`text-xs font-semibold leading-snug ${
                          isSelected ? 'text-[#FFFFFF]' : 'text-white/80'
                        }`}
                      >
                        {stage.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Phase Breakdown Card */}
              <div className="mt-1 rounded-2xl bg-[#101614] border border-[#198F6D]/35 p-4 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#FFFFFF]">
                    {currentStage.title}
                  </span>
                  <span className="text-[11px] font-mono text-[#198F6D]">
                    {currentStage.kpi}
                  </span>
                </div>
                <p className="text-[12.5px] leading-relaxed text-white/75">
                  {currentStage.detail}
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;