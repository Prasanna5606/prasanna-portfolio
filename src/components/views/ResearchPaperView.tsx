import React, { useState } from 'react';
import {
  BookOpenCheck,
  Check,
  Copy,
  FileText,
  GitCommitHorizontal,
  Layers,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { RESEARCH_PAPER } from '../../data/portfolioData';

export const ResearchPaperView: React.FC = () => {
  const [zoom, setZoom] = useState<'normal' | 'wide'>('normal');
  const [copiedBib, setCopiedBib] = useState(false);

  const handleCopyBibtex = () => {
    navigator.clipboard.writeText(RESEARCH_PAPER.bibtex);
    setCopiedBib(true);
    setTimeout(() => setCopiedBib(false), 1800);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-5 animate-editor-in">
      {/* PDF Viewer Chrome Bar */}
      <div className="rounded-lg border border-[#21262D] bg-[#161B22] px-3.5 py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[#E6EDF3]">
          <BookOpenCheck className="w-4 h-4 text-[#FF7B72]" />
          <span>ijset_paper_2026.pdf</span>
          <span className="text-[#484F58]">|</span>
          <span className="text-[#8B949E]">Page 1 / 1 (Summary Preview)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => (z === 'normal' ? 'wide' : 'normal'))}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#30363D] bg-[#0D1117] hover:bg-[#21262D] font-mono text-[11px] text-[#8B949E] hover:text-[#E6EDF3] cursor-pointer"
          >
            {zoom === 'normal' ? (
              <>
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Expand Width</span>
              </>
            ) : (
              <>
                <ZoomOut className="w-3.5 h-3.5" />
                <span>Compact Width</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyBibtex}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#58A6FF]/40 bg-[#58A6FF]/10 hover:bg-[#58A6FF]/20 font-mono text-[11px] text-[#58A6FF] cursor-pointer"
          >
            {copiedBib ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#3FB950]" />
                <span className="text-[#3FB950]">BibTeX Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy BibTeX</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Document Sheet */}
      <article
        className={`mx-auto rounded-xl border border-[#30363D] bg-[#090D13] shadow-2xl p-6 sm:p-9 space-y-7 transition-all ${
          zoom === 'normal' ? 'max-w-4xl' : 'max-w-full'
        }`}
      >
        {/* Journal Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#21262D]">
          <div className="space-y-1">
            <div className="font-mono text-[11px] text-[#58A6FF] uppercase tracking-wider">
              {RESEARCH_PAPER.journal}
            </div>
            <div className="font-mono text-xs text-[#8B949E]">
              {RESEARCH_PAPER.volume} • Peer-Reviewed Publication
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full border border-[#2EA043]/40 bg-[#2EA043]/10 font-mono text-[11px] text-[#3FB950]">
            Published • {RESEARCH_PAPER.role}
          </span>
        </div>

        {/* Title & Authors */}
        <header className="space-y-3">
          <h1 className="text-xl sm:text-3xl font-bold text-[#E6EDF3] leading-snug tracking-tight">
            {RESEARCH_PAPER.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#8B949E]">
            <span className="text-[#E6EDF3] font-medium">Prasanna S</span>
            <span>(Co-Author)</span>
            <span>•</span>
            <span>Dept. of Computer Science &amp; Engineering, KCET Trichy</span>
          </div>
        </header>

        {/* Abstract */}
        <section className="rounded-lg border border-[#21262D] bg-[#0D1117] p-5 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#58A6FF]">
            <FileText className="w-3.5 h-3.5" />
            <span>Abstract</span>
          </div>
          <p className="text-sm text-[#C9D1D9] leading-relaxed">{RESEARCH_PAPER.abstract}</p>
        </section>

        {/* System Architecture Pipeline */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3FB950]">
            <Layers className="w-3.5 h-3.5" />
            <span>System Methodology &amp; Pipeline</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {RESEARCH_PAPER.pipelineStages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-lg border border-[#21262D] bg-[#161B22]/50 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#58A6FF]">
                      STAGE {stage.step}
                    </span>
                    <GitCommitHorizontal className="w-4 h-4 text-[#30363D]" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#E6EDF3]">{stage.title}</h3>
                  <p className="text-xs text-[#8B949E] leading-relaxed">{stage.desc}</p>
                </div>
                <span className="self-start font-mono text-[10px] px-2 py-0.5 rounded bg-[#0D1117] border border-[#21262D] text-[#3FB950]">
                  {stage.metric}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Keywords */}
        <section className="space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]">
            Index Terms / Keywords
          </div>
          <div className="flex flex-wrap gap-2">
            {RESEARCH_PAPER.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 rounded-md border border-[#21262D] bg-[#161B22] font-mono text-[11px] text-[#C9D1D9]"
              >
                #{kw.toLowerCase().replace(/\s+/g, '_')}
              </span>
            ))}
          </div>
        </section>

        {/* BibTeX Citation */}
        <section className="space-y-2 pt-2 border-t border-[#21262D]">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]">
            BibTeX Citation
          </div>
          <pre className="rounded-lg border border-[#21262D] bg-[#0D1117] p-3.5 font-mono text-[11.5px] text-[#A5D6FF] overflow-x-auto leading-relaxed">
            {RESEARCH_PAPER.bibtex}
          </pre>
        </section>
      </article>
    </div>
  );
};
