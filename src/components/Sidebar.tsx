import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  X,
  GitBranch,
  CheckCircle2,
} from 'lucide-react';
import { type FileId, WORKSPACE_FILES, PROFILE } from '../data/portfolioData';
import { FileIcon } from './FileIcon';
import prasannaPhoto from '../assets/prasanna.jpg';

interface SidebarProps {
  activeFile: FileId;
  onSelectFile: (id: FileId) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeFile,
  onSelectFile,
  isOpen,
  onCloseMobile,
}) => {
  const [projectsExpanded, setProjectsExpanded] = useState(true);

  const rootTopFiles = WORKSPACE_FILES.filter((f) => f.id === 'readme');
  const projectFiles = WORKSPACE_FILES.filter((f) => f.folder === 'projects');
  const rootBottomFiles = WORKSPACE_FILES.filter((f) => !f.folder && f.id !== 'readme');

  const getBadgeStyles = (tone?: 'emerald' | 'blue' | 'amber') => {
    if (tone === 'amber') {
      return 'bg-[#D29922]/15 text-[#D29922] border-[#D29922]/30';
    }
    if (tone === 'blue') {
      return 'bg-[#58A6FF]/15 text-[#58A6FF] border-[#58A6FF]/30';
    }
    return 'bg-[#2EA043]/15 text-[#3FB950] border-[#2EA043]/30';
  };

  const renderFileButton = (file: (typeof WORKSPACE_FILES)[number], indented = false) => {
    const isActive = activeFile === file.id;
    return (
      <button
        key={file.id}
        type="button"
        onClick={() => {
          onSelectFile(file.id);
          onCloseMobile();
        }}
        className={`w-full flex items-center justify-between gap-2 py-1.5 pr-2.5 text-left transition-all cursor-pointer group border-l-2 ${
          indented ? 'pl-7' : 'pl-3'
        } ${
          isActive
            ? 'bg-[#161B22] border-[#3FB950] text-[#E6EDF3]'
            : 'border-transparent text-[#8B949E] hover:bg-[#161B22]/60 hover:text-[#E6EDF3]'
        }`}
        title={file.shortDesc}
      >
        <span className="flex items-center gap-2 min-w-0">
          <FileIcon extension={file.extension} className="w-4 h-4 shrink-0" />
          <span className="font-mono text-[12.5px] truncate">{file.name}</span>
        </span>
        {file.badge && (
          <span
            className={`font-mono text-[9.5px] px-1.5 py-0.5 rounded border shrink-0 leading-none ${getBadgeStyles(
              file.badge.tone
            )}`}
          >
            {file.badge.text}
          </span>
        )}
      </button>
    );
  };

  const explorerContent = (
    <div className="h-full flex flex-col bg-[#090D13] select-none">
      {/* Explorer Header */}
      <div className="px-3.5 py-2.5 border-b border-[#21262D] flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[#8B949E] uppercase">
          Explorer
        </span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-[#3FB950] bg-[#2EA043]/10 border border-[#2EA043]/30 px-1.5 py-0.5 rounded">
            8 FILES
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="md:hidden p-1 rounded text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22]"
            aria-label="Close Explorer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Workspace Root Label */}
      <div className="px-3 py-2 flex items-center gap-1.5 text-[#E6EDF3] border-b border-[#21262D]/60 bg-[#0D1117]/40">
        <ChevronDown className="w-3.5 h-3.5 text-[#8B949E]" />
        <span className="font-mono text-[11.5px] font-semibold tracking-wide uppercase">
          PRASANNA-S-PORTFOLIO
        </span>
      </div>

      {/* File Tree */}
      <nav className="flex-1 overflow-y-auto py-1.5 space-y-0.5" aria-label="Workspace Files">
        {rootTopFiles.map((file) => renderFileButton(file))}

        {/* projects/ folder */}
        <div>
          <button
            type="button"
            onClick={() => setProjectsExpanded((prev) => !prev)}
            className="w-full flex items-center justify-between px-3 py-1.5 text-[#E6EDF3] hover:bg-[#161B22]/60 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              {projectsExpanded ? (
                <ChevronDown className="w-3.5 h-3.5 text-[#8B949E]" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-[#8B949E]" />
              )}
              {projectsExpanded ? (
                <FolderOpen className="w-4 h-4 text-[#58A6FF]" />
              ) : (
                <Folder className="w-4 h-4 text-[#58A6FF]" />
              )}
              <span className="font-mono text-[12.5px]">projects/</span>
            </span>
            <span className="font-mono text-[10px] text-[#8B949E]">3</span>
          </button>
          {projectsExpanded && (
            <div className="space-y-0.5">
              {projectFiles.map((file) => renderFileButton(file, true))}
            </div>
          )}
        </div>

        {rootBottomFiles.map((file) => renderFileButton(file))}
      </nav>

      {/* Bottom Mini Profile Telemetry */}
      <div className="border-t border-[#21262D] p-3 bg-[#0D1117]/60 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-[#8B949E]">
            <GitBranch className="w-3.5 h-3.5 text-[#58A6FF]" />
            <span>branch: main</span>
          </span>
          <span className="flex items-center gap-1 text-[#3FB950]">
            <CheckCircle2 className="w-3 h-3" />
            <span>ready</span>
          </span>
        </div>
        <div className="rounded-md border border-[#21262D] bg-[#161B22]/60 px-2.5 py-2 flex items-center gap-2.5">
          <img
            src={prasannaPhoto}
            alt="Prasanna S"
            className="w-8 h-8 rounded-md object-cover object-top border border-[#30363D] shrink-0"
          />
          <div className="min-w-0">
            <div className="font-mono text-[11px] text-[#E6EDF3] font-medium truncate">
              {PROFILE.name}
            </div>
            <div className="font-mono text-[10px] text-[#8B949E] truncate">
              KCET Trichy • CGPA {PROFILE.cgpa}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:block shrink-0 border-r border-[#21262D] transition-all duration-200 overflow-hidden ${
          isOpen ? 'w-64 lg:w-72' : 'w-0 border-r-0'
        }`}
      >
        <div className="w-64 lg:w-72 h-full">{explorerContent}</div>
      </aside>

      {/* Mobile / Tablet Slide-out Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full border-r border-[#30363D] shadow-2xl">
            {explorerContent}
          </aside>
        </div>
      )}
    </>
  );
};
