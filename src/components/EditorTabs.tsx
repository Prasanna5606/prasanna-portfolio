import React, { useEffect, useRef } from 'react';
import { X, ChevronRight } from 'lucide-react';
import { type FileId, WORKSPACE_FILES } from '../data/portfolioData';
import { FileIcon } from './FileIcon';

interface EditorTabsProps {
  openTabs: FileId[];
  activeFile: FileId;
  onSelectTab: (id: FileId) => void;
  onCloseTab: (id: FileId, e: React.MouseEvent) => void;
}

export const EditorTabs: React.FC<EditorTabsProps> = ({
  openTabs,
  activeFile,
  onSelectTab,
  onCloseTab,
}) => {
  const currentMeta = WORKSPACE_FILES.find((f) => f.id === activeFile);
  const activeTabRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    activeTabRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'nearest',
      block: 'nearest',
    });
  }, [activeFile]);

  return (
    <div className="shrink-0 bg-[#090D13] border-b border-[#21262D]">
      {/* Open Tab Bar */}
      <div className="flex items-center overflow-x-auto no-scrollbar border-b border-[#21262D]/70">
        {openTabs.map((tabId) => {
          const meta = WORKSPACE_FILES.find((f) => f.id === tabId);
          if (!meta) return null;
          const isActive = tabId === activeFile;

          return (
            <div
              key={tabId}
              ref={isActive ? activeTabRef : null}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tabId)}
              className={`group flex items-center gap-2 px-3.5 py-2 border-r border-[#21262D] cursor-pointer select-none shrink-0 transition-colors relative ${
                isActive
                  ? 'bg-[#0D1117] text-[#E6EDF3]'
                  : 'bg-[#090D13] text-[#8B949E] hover:bg-[#161B22]/60 hover:text-[#E6EDF3]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-0 right-0 h-[2px] bg-[#3FB950]" />
              )}
              <FileIcon extension={meta.extension} className="w-3.5 h-3.5 shrink-0" />
              <span className="font-mono text-[12px] whitespace-nowrap">{meta.name}</span>
              {openTabs.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => onCloseTab(tabId, e)}
                  className={`p-0.5 rounded hover:bg-[#30363D] transition-opacity cursor-pointer ${
                    isActive ? 'opacity-80 hover:opacity-100' : 'opacity-0 group-hover:opacity-80'
                  }`}
                  aria-label={`Close ${meta.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Breadcrumb Bar */}
      {currentMeta && (
        <div className="px-4 py-1.5 bg-[#0D1117] flex items-center justify-between gap-2 text-[11px] font-mono text-[#8B949E]">
          <div className="flex items-center gap-1 min-w-0 truncate">
            <span className="text-[#8B949E]">prasanna-s-portfolio</span>
            {currentMeta.folder && (
              <>
                <ChevronRight className="w-3 h-3 shrink-0 text-[#484F58]" />
                <span>{currentMeta.folder}</span>
              </>
            )}
            <ChevronRight className="w-3 h-3 shrink-0 text-[#484F58]" />
            <span className="text-[#E6EDF3] truncate">{currentMeta.name}</span>
          </div>
          <span className="hidden sm:inline text-[#484F58] shrink-0">
            {currentMeta.language}
          </span>
        </div>
      )}
    </div>
  );
};
