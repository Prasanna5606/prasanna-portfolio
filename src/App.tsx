import React, { useCallback, useEffect, useState } from 'react';
import { FolderTree, Terminal as TerminalIcon } from 'lucide-react';
import { type FileId, PROFILE } from './data/portfolioData';
import { TitleBar } from './components/TitleBar';
import { Sidebar } from './components/Sidebar';
import { EditorTabs } from './components/EditorTabs';
import { TerminalDock } from './components/TerminalDock';
import { CommandPalette } from './components/CommandPalette';
import { ReadmeView } from './components/views/ReadmeView';
import { ProjectView } from './components/views/ProjectView';
import { ResearchPaperView } from './components/views/ResearchPaperView';
import { TechStackView } from './components/views/TechStackView';
import { AchievementsView } from './components/views/AchievementsView';
import { ContactView } from './components/views/ContactView';

export function App() {
  const [activeFile, setActiveFile] = useState<FileId>('readme');
  const [openTabs, setOpenTabs] = useState<FileId[]>([
    'readme',
    'hydroponic',
    'fall_detect',
    'activity_monitor',
  ]);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  }, []);

  const handleOpenFile = useCallback((id: FileId) => {
    setActiveFile(id);
    setOpenTabs((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleCloseTab = useCallback(
    (id: FileId, e: React.MouseEvent) => {
      e.stopPropagation();
      setOpenTabs((prev) => {
        if (prev.length <= 1) return prev;
        const idx = prev.indexOf(id);
        const next = prev.filter((t) => t !== id);
        if (activeFile === id) {
          const fallback = next[Math.max(0, idx - 1)] ?? next[0];
          setActiveFile(fallback);
        }
        return next;
      });
    },
    [activeFile]
  );

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard.writeText(PROFILE.email);
    showToast(`Copied ${PROFILE.email}`);
  }, [showToast]);

  // Global IDE keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setSidebarOpen((v) => !v);
      } else if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync sidebar open state when crossing desktop/mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e: MediaQueryListEvent) => {
      setSidebarOpen(e.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const renderActiveView = () => {
    switch (activeFile) {
      case 'readme':
        return (
          <ReadmeView
            onOpenFile={handleOpenFile}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
        );
      case 'hydroponic':
      case 'fall_detect':
      case 'activity_monitor':
        return <ProjectView projectId={activeFile} onOpenFile={handleOpenFile} />;
      case 'paper':
        return <ResearchPaperView />;
      case 'tech_stack':
        return <TechStackView />;
      case 'achievements':
        return <AchievementsView />;
      case 'contact':
        return <ContactView />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#0D1117] text-[#E6EDF3] overflow-hidden">
      {/* Top Window Chrome */}
      <TitleBar
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        onToggleTerminal={() => setTerminalOpen((v) => !v)}
        sidebarOpen={sidebarOpen}
        onOpenFile={handleOpenFile}
      />

      {/* Main Split Workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <Sidebar
          activeFile={activeFile}
          onSelectFile={handleOpenFile}
          isOpen={sidebarOpen}
          onCloseMobile={() => {
            if (window.innerWidth < 768) {
              setSidebarOpen(false);
            }
          }}
        />

        {/* Main Editor Area */}
        <main className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#0D1117]">
          <EditorTabs
            openTabs={openTabs}
            activeFile={activeFile}
            onSelectTab={handleOpenFile}
            onCloseTab={handleCloseTab}
          />

          <div
            key={activeFile}
            className="flex-1 overflow-y-auto overflow-x-hidden"
          >
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Quick Nav Bar */}
      <nav
        className="md:hidden shrink-0 border-t border-[#21262D] bg-[#090D13] px-2 py-1.5 flex items-center justify-around gap-1"
        aria-label="Mobile Quick Navigation"
      >
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded text-[#8B949E] hover:text-[#E6EDF3] font-mono text-[10px]"
        >
          <FolderTree className="w-4 h-4 text-[#58A6FF]" />
          <span>Files</span>
        </button>
        {(
          [
            { id: 'readme', label: 'README' },
            { id: 'hydroponic', label: 'Projects' },
            { id: 'tech_stack', label: 'Stack' },
            { id: 'contact', label: 'Contact' },
          ] as const
        ).map((item) => {
          const isCurrent =
            activeFile === item.id ||
            (item.id === 'hydroponic' &&
              (activeFile === 'fall_detect' || activeFile === 'activity_monitor'));
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleOpenFile(item.id)}
              className={`px-2.5 py-1.5 rounded font-mono text-[11px] transition-colors ${
                isCurrent
                  ? 'bg-[#161B22] text-[#3FB950] border border-[#2EA043]/40'
                  : 'text-[#8B949E]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setTerminalOpen((v) => !v)}
          className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded text-[#8B949E] hover:text-[#E6EDF3] font-mono text-[10px]"
        >
          <TerminalIcon className="w-4 h-4 text-[#3FB950]" />
          <span>Term</span>
        </button>
      </nav>

      {/* Bottom Collapsible Integrated Terminal & Status Bar */}
      <TerminalDock
        isOpen={terminalOpen}
        onToggle={() => setTerminalOpen((v) => !v)}
        activeFile={activeFile}
        onOpenFile={handleOpenFile}
      />

      {/* Quick Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectFile={handleOpenFile}
        onToggleTerminal={() => setTerminalOpen((v) => !v)}
        onCopyEmail={handleCopyEmail}
      />

      {/* Floating Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-12 right-4 z-50 px-3.5 py-2 rounded-lg border border-[#2EA043]/50 bg-[#161B22] shadow-xl font-mono text-xs text-[#3FB950] animate-editor-in">
          ✓ {toastMsg}
        </div>
      )}
    </div>
  );
}

export default App;
