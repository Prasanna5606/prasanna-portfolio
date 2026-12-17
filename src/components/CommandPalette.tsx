import React, { useEffect, useMemo, useState } from 'react';
import { Search, Terminal, Copy, ExternalLink, CornerDownLeft, X } from 'lucide-react';
import { type FileId, WORKSPACE_FILES, PROFILE } from '../data/portfolioData';
import { FileIcon } from './FileIcon';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFile: (id: FileId) => void;
  onToggleTerminal: () => void;
  onCopyEmail: () => void;
}

interface PaletteItem {
  id: string;
  label: string;
  sub: string;
  kind: 'file' | 'action';
  fileId?: FileId;
  action?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectFile,
  onToggleTerminal,
  onCopyEmail,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items: PaletteItem[] = useMemo(() => {
    const fileItems: PaletteItem[] = WORKSPACE_FILES.map((f) => ({
      id: `file-${f.id}`,
      label: f.path,
      sub: f.shortDesc,
      kind: 'file',
      fileId: f.id,
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'act-terminal',
        label: '> View: Toggle Integrated Terminal',
        sub: 'Run commands: help, ls, whoami, cat contact, clear',
        kind: 'action',
        action: () => onToggleTerminal(),
      },
      {
        id: 'act-email',
        label: '> Action: Copy Email Address',
        sub: PROFILE.email,
        kind: 'action',
        action: () => onCopyEmail(),
      },
      {
        id: 'act-github',
        label: '> External: Open GitHub Profile',
        sub: `github.com/${PROFILE.githubHandle}`,
        kind: 'action',
        action: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        label: '> External: Open LinkedIn Profile',
        sub: `linkedin.com/in/${PROFILE.linkedinHandle}`,
        kind: 'action',
        action: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...fileItems, ...actionItems];
  }, [onCopyEmail, onToggleTerminal]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const executeItem = (item: PaletteItem) => {
    if (item.kind === 'file' && item.fileId) {
      onSelectFile(item.fileId);
    } else if (item.action) {
      item.action();
    }
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      executeItem(filtered[selectedIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl rounded-xl border border-[#30363D] bg-[#161B22] shadow-2xl overflow-hidden animate-editor-in">
        {/* Search Input */}
        <div className="flex items-center gap-2.5 px-3.5 py-3 border-b border-[#21262D] bg-[#0D1117]">
          <Search className="w-4 h-4 text-[#58A6FF] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to file or run command (e.g. hydroponic, iot, paper, contact)..."
            className="flex-1 bg-transparent text-sm font-mono text-[#E6EDF3] placeholder:text-[#8B949E] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#21262D] cursor-pointer"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto py-1.5">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-[#8B949E]">
              No matching workspace files or commands found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => {
              const fileMeta = item.fileId
                ? WORKSPACE_FILES.find((f) => f.id === item.fileId)
                : undefined;
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#58A6FF]/15 text-[#E6EDF3]' : 'text-[#E6EDF3]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {fileMeta ? (
                      <FileIcon extension={fileMeta.extension} className="w-4 h-4 shrink-0" />
                    ) : item.id === 'act-terminal' ? (
                      <Terminal className="w-4 h-4 text-[#3FB950] shrink-0" />
                    ) : item.id === 'act-email' ? (
                      <Copy className="w-4 h-4 text-[#58A6FF] shrink-0" />
                    ) : (
                      <ExternalLink className="w-4 h-4 text-[#D29922] shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="font-mono text-[12.5px] font-medium truncate">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-[#8B949E] truncate">{item.sub}</div>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-[#58A6FF] shrink-0">
                      <span>Open</span>
                      <CornerDownLeft className="w-3 h-3" />
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="px-3.5 py-2 border-t border-[#21262D] bg-[#090D13] flex items-center justify-between text-[10.5px] font-mono text-[#8B949E]">
          <span>↑↓ Navigate • ↵ Select • Esc Close</span>
          <span>IDE_WORKSPACE // DEV_MODE</span>
        </div>
      </div>
    </div>
  );
};
