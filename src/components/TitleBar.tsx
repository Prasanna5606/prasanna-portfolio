import React, { useState } from 'react';
import { Search, PanelLeft, Terminal, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import prasannaPhoto from '../assets/prasanna.jpg';

interface TitleBarProps {
  onOpenCommandPalette: () => void;
  onToggleSidebar: () => void;
  onToggleTerminal: () => void;
  sidebarOpen: boolean;
  onOpenFile: (id: 'contact' | 'readme') => void;
}

export const TitleBar: React.FC<TitleBarProps> = ({
  onOpenCommandPalette,
  onToggleSidebar,
  onToggleTerminal,
  sidebarOpen,
  onOpenFile,
}) => {
  const [statusPopover, setStatusPopover] = useState(false);

  return (
    <header className="relative z-30 h-11 shrink-0 border-b border-[#21262D] bg-[#090D13] px-3 flex items-center justify-between gap-2 select-none">
      {/* Left: Window Dots + Mobile/Desktop Sidebar Toggle + Workspace Tag */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="hidden sm:flex items-center gap-1.5 mr-1" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#FF5F56]/90 border border-[#E0443E]/40" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E]/90 border border-[#DEA123]/40" />
          <span className="w-3 h-3 rounded-full bg-[#27C93F]/90 border border-[#1AAB29]/40" />
        </div>

        <button
          type="button"
          onClick={onToggleSidebar}
          className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
            sidebarOpen
              ? 'border-[#30363D] bg-[#161B22] text-[#E6EDF3]'
              : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22]'
          }`}
          title="Toggle File Explorer (Ctrl+B)"
          aria-label="Toggle File Explorer"
        >
          <PanelLeft className="w-4 h-4" />
        </button>

        <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8B949E] tracking-wider uppercase truncate">
          <span className="text-[#3FB950]">IDE_WORKSPACE</span>
          <span className="text-[#30363D]">//</span>
          <span>DEV_MODE</span>
        </span>
      </div>

      {/* Center: Command Palette Search Trigger */}
      <button
        type="button"
        onClick={onOpenCommandPalette}
        className="flex-1 max-w-md mx-auto flex items-center justify-between gap-2 px-3 py-1 rounded-md border border-[#21262D] bg-[#0D1117] hover:border-[#30363D] hover:bg-[#161B22]/70 transition-all text-left cursor-pointer group min-w-0"
      >
        <span className="flex items-center gap-2 min-w-0">
          <Search className="w-3.5 h-3.5 text-[#8B949E] group-hover:text-[#58A6FF] shrink-0 transition-colors" />
          <span className="font-mono text-[11.5px] text-[#8B949E] truncate">
            <span className="text-[#E6EDF3] font-medium">prasanna-s-portfolio</span>
            <span className="hidden sm:inline"> — Search or jump to file...</span>
          </span>
        </span>
        <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#161B22] border border-[#30363D] font-mono text-[10px] text-[#8B949E] shrink-0">
          Ctrl K
        </kbd>
      </button>

      {/* Right: Terminal shortcut + Pulsing Open To Work Badge */}
      <div className="flex items-center gap-2 shrink-0 relative">
        <button
          type="button"
          onClick={onToggleTerminal}
          className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22] border border-transparent hover:border-[#21262D] font-mono text-[11px] transition-colors cursor-pointer"
          title="Toggle Terminal (Ctrl+`)"
        >
          <Terminal className="w-3.5 h-3.5 text-[#3FB950]" />
          <span className="hidden xl:inline">TERM</span>
        </button>

        <button
          type="button"
          onClick={() => setStatusPopover((v) => !v)}
          className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[#2EA043]/40 bg-[#2EA043]/10 hover:bg-[#2EA043]/20 transition-colors cursor-pointer"
          title="Click for availability & profile details"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#3FB950]" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3FB950]" />
          </span>
          <span className="font-mono text-[11px] font-medium text-[#3FB950] whitespace-nowrap">
            <span className="hidden sm:inline">status: </span>open_to_work
          </span>
        </button>

        {statusPopover && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setStatusPopover(false)}
            />
            <div className="absolute right-0 top-10 z-50 w-72 rounded-lg border border-[#30363D] bg-[#161B22] shadow-2xl p-3.5 animate-editor-in">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#3FB950]">
                  <Sparkles className="w-3.5 h-3.5" />
                  AVAILABLE FOR HIRE
                </span>
                <span className="font-mono text-[10px] text-[#8B949E]">2027 GRAD</span>
              </div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <img
                  src={prasannaPhoto}
                  alt="Prasanna S"
                  className="w-9 h-9 rounded-lg object-cover object-top border border-[#30363D] shrink-0"
                />
                <p className="text-xs text-[#E6EDF3] font-medium leading-snug">
                  {PROFILE.name} — {PROFILE.role}
                </p>
              </div>
              <div className="space-y-1.5 text-[11px] text-[#8B949E] mb-3">
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#58A6FF] shrink-0" />
                  <span>B.E. CSE (CGPA {PROFILE.cgpa})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D29922] shrink-0" />
                  <span>Trichy, India • Remote / Relocation</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setStatusPopover(false);
                    onOpenFile('contact');
                  }}
                  className="flex-1 py-1.5 px-2.5 rounded-md bg-[#2EA043] hover:bg-[#3FB950] text-[#0D1117] font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  Open contact.sh
                </button>
                <button
                  type="button"
                  onClick={() => setStatusPopover(false)}
                  className="py-1.5 px-2.5 rounded-md border border-[#30363D] hover:bg-[#21262D] font-mono text-[11px] text-[#8B949E] hover:text-[#E6EDF3] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};
