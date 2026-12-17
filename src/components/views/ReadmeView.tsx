import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Terminal,
  Sparkles,
  BookOpenCheck,
  Cpu,
  Code2,
  Eye,
  FileCode,
} from 'lucide-react';
import { type FileId, PROFILE, PROJECTS, RESEARCH_PAPER } from '../../data/portfolioData';
import { CodeBlock } from '../CodeBlock';
import { GitHubIcon, LinkedInIcon } from '../SocialIcons';
import prasannaPhoto from '../../assets/prasanna.jpg';

interface ReadmeViewProps {
  onOpenFile: (id: FileId) => void;
  onOpenTerminal: () => void;
}

const RAW_MARKDOWN = `# Prasanna S — Aspiring Software Development Engineer

> B.E. Computer Science & Engineering (2023–2027) • CGPA: 8.01/10
> Kongunadu College of Engineering and Technology, Trichy, India

## About
Building resilient full-stack systems, applied machine learning simulators,
and real-time ESP32 IoT telemetry pipelines using **Java**, **Python**,
**React.js**, **Flutter**, and embedded sensors.

## Quick Metrics
- **8.01 CGPA** (B.E. CSE, Semesters 1–6)
- **3 Core Systems** (Hydroponic AI, ESP32 Fall Guard, Activity Monitor)
- **1 IJSET Publication** (Vol. 14, Issue 2, 2026)
- **2027 Grad** (status: \`open_to_work\`)

## Explore Workspace
- \`projects/hydroponic_ai.py\` — AI Hydroponic Tomato Farming Simulator
- \`projects/fall_detect_iot.ino\` — Smart Fall Detection & Emergency Alert System
- \`projects/activity_monitor.js\` — AI-Powered User Activity Monitoring System
- \`ijset_paper_2026.pdf\` — Urban Water Pipeline Leak Prediction & Risk Localization`;

export const ReadmeView: React.FC<ReadmeViewProps> = ({ onOpenFile, onOpenTerminal }) => {
  const [mode, setMode] = useState<'preview' | 'source'>('preview');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const getMetricAccent = (accent: 'emerald' | 'blue' | 'amber') => {
    if (accent === 'blue') return 'text-[#58A6FF] border-[#58A6FF]/30 bg-[#58A6FF]/5';
    if (accent === 'amber') return 'text-[#D29922] border-[#D29922]/30 bg-[#D29922]/5';
    return 'text-[#3FB950] border-[#2EA043]/30 bg-[#2EA043]/5';
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-7 animate-editor-in">
      {/* Top Toolbar: Preview vs Source */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#21262D]">
        <div className="flex items-center gap-2 font-mono text-xs text-[#8B949E]">
          <span className="px-2 py-0.5 rounded bg-[#2EA043]/15 text-[#3FB950] border border-[#2EA043]/30">
            README.md
          </span>
          <span>•</span>
          <span>Rendered Workspace Overview</span>
        </div>

        <div className="inline-flex rounded-md border border-[#21262D] bg-[#090D13] p-0.5">
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
              mode === 'preview'
                ? 'bg-[#161B22] text-[#E6EDF3] border border-[#30363D]'
                : 'text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-[#58A6FF]" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('source')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
              mode === 'source'
                ? 'bg-[#161B22] text-[#E6EDF3] border border-[#30363D]'
                : 'text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            <FileCode className="w-3.5 h-3.5 text-[#3FB950]" />
            <span>Source</span>
          </button>
        </div>
      </div>

      {mode === 'source' ? (
        <CodeBlock code={RAW_MARKDOWN} language="markdown" filename="README.md" />
      ) : (
        <>
          {/* Hero Card */}
          <section className="relative overflow-hidden rounded-xl border border-[#21262D] bg-[#090D13] ide-grid-bg p-6 sm:p-8 lg:p-10">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#3FB950]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#58A6FF]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col-reverse lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
              <div className="flex-1 max-w-3xl space-y-5">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#161B22] border border-[#30363D] font-mono text-[11px] text-[#3FB950]">
                    <Sparkles className="w-3 h-3" />
                    <span>HELLO_WORLD // ENGINEER_PROFILE</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#8B949E]">
                    Trichy, India • KCET CSE &apos;27
                  </span>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#E6EDF3] leading-[1.15]">
                    {PROFILE.name}{' '}
                    <span className="text-[#8B949E] font-normal block sm:inline">
                      — {PROFILE.role}
                    </span>
                  </h1>
                </div>

                <p className="text-sm sm:text-base text-[#8B949E] leading-relaxed">
                  {PROFILE.summary}
                </p>

                {/* Domain Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {['Java', 'Python', 'Full-Stack Web & Flutter', 'Applied ML', 'ESP32 IoT'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md border border-[#21262D] bg-[#161B22]/80 font-mono text-[11.5px] text-[#C9D1D9]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenFile('hydroponic')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2EA043] hover:bg-[#3FB950] text-[#0D1117] font-mono text-xs font-bold transition-all shadow-lg shadow-[#2EA043]/15 cursor-pointer"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[#30363D] bg-[#161B22] hover:border-[#58A6FF]/60 hover:text-[#58A6FF] text-[#E6EDF3] font-mono text-xs transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[#30363D] bg-[#161B22] hover:border-[#58A6FF]/60 hover:text-[#58A6FF] text-[#E6EDF3] font-mono text-xs transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-[#30363D] bg-[#0D1117] hover:border-[#3FB950]/60 text-[#E6EDF3] font-mono text-xs transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-[#3FB950]" />
                        <span className="text-[#3FB950]">Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#8B949E]" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenTerminal}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#21262D] hover:border-[#30363D] text-[#8B949E] hover:text-[#E6EDF3] font-mono text-xs transition-colors cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5 text-[#3FB950]" />
                    <span>Run Shell</span>
                  </button>
                </div>
              </div>

              {/* Developer Portrait Card */}
              <div className="shrink-0 self-start lg:self-center">
                <div className="w-40 sm:w-48 lg:w-56 rounded-xl border border-[#30363D] bg-[#0D1117] p-2 shadow-2xl">
                  <div className="flex items-center justify-between px-1.5 pb-1.5 mb-1.5 border-b border-[#21262D]">
                    <span className="font-mono text-[10px] text-[#8B949E]">avatar.jpg</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#3FB950]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3FB950]" />
                      VERIFIED
                    </span>
                  </div>
                  <div className="relative overflow-hidden rounded-lg border border-[#21262D] aspect-[4/5] bg-[#161B22]">
                    <img
                      src={prasannaPhoto}
                      alt="Prasanna S"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="pt-2 px-1 flex items-center justify-between font-mono text-[10px] text-[#8B949E]">
                    <span>PRASANNA_S</span>
                    <span className="text-[#58A6FF]">B.E. CSE</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Metrics Cards */}
          <section aria-label="Key Metrics">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {PROFILE.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-lg border border-[#21262D] bg-[#161B22]/50 hover:border-[#30363D] p-4 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] text-[#8B949E] uppercase tracking-wider">
                      {m.label}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full border ${getMetricAccent(m.accent)}`}
                    />
                  </div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-[#E6EDF3] tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-xs text-[#8B949E] mt-1">{m.sub}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Workspace Modules Grid */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#8B949E]">
                // FEATURED_MODULES — Click any file to inspect interactive preview
              </h2>
              <button
                type="button"
                onClick={() => onOpenFile('tech_stack')}
                className="font-mono text-xs text-[#58A6FF] hover:underline cursor-pointer"
              >
                View tech_stack.json →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Project Cards */}
              {Object.values(PROJECTS).map((proj) => {
                const borderHover =
                  proj.accent === 'emerald'
                    ? 'hover:border-[#3FB950]/60'
                    : proj.accent === 'amber'
                    ? 'hover:border-[#D29922]/60'
                    : 'hover:border-[#58A6FF]/60';
                const badgeColor =
                  proj.accent === 'emerald'
                    ? 'text-[#3FB950] bg-[#2EA043]/10 border-[#2EA043]/30'
                    : proj.accent === 'amber'
                    ? 'text-[#D29922] bg-[#D29922]/10 border-[#D29922]/30'
                    : 'text-[#58A6FF] bg-[#58A6FF]/10 border-[#58A6FF]/30';
                const fileName =
                  proj.id === 'hydroponic'
                    ? 'hydroponic_ai.py'
                    : proj.id === 'fall_detect'
                    ? 'fall_detect_iot.ino'
                    : 'activity_monitor.js';

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onOpenFile(proj.id)}
                    className={`text-left rounded-xl border border-[#21262D] bg-[#090D13] ${borderHover} p-5 transition-all group cursor-pointer flex flex-col justify-between gap-4`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8B949E]">
                          {proj.accent === 'amber' ? (
                            <Cpu className="w-3.5 h-3.5 text-[#D29922]" />
                          ) : (
                            <Code2 className="w-3.5 h-3.5 text-[#58A6FF]" />
                          )}
                          <span>projects/{fileName}</span>
                        </span>
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded border ${badgeColor}`}
                        >
                          {proj.domain}
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-[#E6EDF3] group-hover:text-[#58A6FF] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-[#8B949E] leading-relaxed">
                        {proj.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#21262D]/70">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.slice(0, 3).map((s) => (
                          <span
                            key={s}
                            className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#161B22] text-[#C9D1D9]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-[#3FB950] inline-flex items-center gap-1 shrink-0">
                        Open <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* IJSET Research Paper Card */}
              <button
                type="button"
                onClick={() => onOpenFile('paper')}
                className="text-left rounded-xl border border-[#21262D] bg-[#090D13] hover:border-[#58A6FF]/60 p-5 transition-all group cursor-pointer flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8B949E]">
                      <BookOpenCheck className="w-3.5 h-3.5 text-[#FF7B72]" />
                      <span>ijset_paper_2026.pdf</span>
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded border text-[#58A6FF] bg-[#58A6FF]/10 border-[#58A6FF]/30">
                      IJSET Vol. 14 • 2026
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-[#E6EDF3] group-hover:text-[#58A6FF] transition-colors">
                    {RESEARCH_PAPER.title}
                  </h3>
                  <p className="text-xs text-[#8B949E] leading-relaxed">
                    Co-authored research on multi-node pressure &amp; acoustic ML leak prediction for smart urban water infrastructure.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#21262D]/70">
                  <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#161B22] text-[#C9D1D9]">
                    Published Research
                  </span>
                  <span className="font-mono text-[11px] text-[#58A6FF] inline-flex items-center gap-1 shrink-0">
                    Read PDF <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
