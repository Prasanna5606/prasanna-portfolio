import React from 'react';
import { CheckCircle2, Layers, UserCheck } from 'lucide-react';
import { type FileId, PROJECTS } from '../../data/portfolioData';
import { CodeBlock } from '../CodeBlock';
import {
  ActivityMonitorPreview,
  FallDetectPreview,
  HydroponicPreview,
} from './ProjectPreviews';

interface ProjectViewProps {
  projectId: 'hydroponic' | 'fall_detect' | 'activity_monitor';
  onOpenFile: (id: FileId) => void;
}

export const ProjectView: React.FC<ProjectViewProps> = ({ projectId, onOpenFile }) => {
  const project = PROJECTS[projectId];

  const accentBadge =
    project.accent === 'emerald'
      ? 'border-[#2EA043]/40 bg-[#2EA043]/10 text-[#3FB950]'
      : project.accent === 'amber'
      ? 'border-[#D29922]/40 bg-[#D29922]/10 text-[#D29922]'
      : 'border-[#58A6FF]/40 bg-[#58A6FF]/10 text-[#58A6FF]';

  const filename =
    projectId === 'hydroponic'
      ? 'hydroponic_ai.py'
      : projectId === 'fall_detect'
      ? 'fall_detect_iot.ino'
      : 'activity_monitor.js';

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 animate-editor-in">
      {/* Header Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#21262D]">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`font-mono text-[11px] px-2 py-0.5 rounded border ${accentBadge}`}>
              {project.domain}
            </span>
            <span className="font-mono text-xs text-[#8B949E]">projects/{filename}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#E6EDF3] tracking-tight">
            {project.title}
          </h1>
          <p className="text-sm text-[#8B949E]">{project.subtitle}</p>
        </div>

        {/* Quick Project Switcher */}
        <div className="flex flex-wrap gap-1.5 shrink-0">
          {(
            [
              { id: 'hydroponic', label: 'hydroponic_ai.py' },
              { id: 'fall_detect', label: 'fall_detect_iot.ino' },
              { id: 'activity_monitor', label: 'activity_monitor.js' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFile(item.id)}
              className={`px-2.5 py-1.5 rounded-md font-mono text-[11px] border transition-colors cursor-pointer ${
                projectId === item.id
                  ? 'border-[#3FB950]/60 bg-[#161B22] text-[#E6EDF3]'
                  : 'border-[#21262D] bg-[#090D13] text-[#8B949E] hover:text-[#E6EDF3] hover:border-[#30363D]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split Editor View: Left/Top Code + Architecture, Right/Bottom Visual Interactive Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Top: Summary Snippet + Architecture + Outcomes */}
        <div className="lg:col-span-7 space-y-4">
          {/* Architecture & Stack Metadata Card */}
          <div className="rounded-xl border border-[#21262D] bg-[#161B22]/40 p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8B949E]">
                  <UserCheck className="w-3.5 h-3.5 text-[#58A6FF]" />
                  <span>ROLE</span>
                </div>
                <div className="text-[#E6EDF3] font-medium">{project.role}</div>
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8B949E]">
                  <Layers className="w-3.5 h-3.5 text-[#3FB950]" />
                  <span>ARCHITECTURE</span>
                </div>
                <div className="font-mono text-[11.5px] text-[#C9D1D9] leading-relaxed">
                  {project.architecture}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded border border-[#21262D] bg-[#0D1117] font-mono text-[11px] text-[#C9D1D9]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Syntax Highlighted Core Logic */}
          <CodeBlock
            code={project.codeSnippet}
            language={project.language}
            filename={filename}
          />

          {/* Key Outcomes */}
          <div className="rounded-xl border border-[#21262D] bg-[#090D13] p-4 space-y-2.5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]">
              // KEY_OUTCOMES
            </div>
            <ul className="space-y-2">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2 text-xs sm:text-[13px] text-[#C9D1D9] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#3FB950] shrink-0 mt-0.5" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right/Bottom: Rich Interactive Visual Preview Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-4">
          {projectId === 'hydroponic' && <HydroponicPreview />}
          {projectId === 'fall_detect' && <FallDetectPreview />}
          {projectId === 'activity_monitor' && <ActivityMonitorPreview />}
        </div>
      </div>
    </div>
  );
};
