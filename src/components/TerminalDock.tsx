import React, { useEffect, useRef, useState } from 'react';
import {
  Terminal as TerminalIcon,
  ChevronUp,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  GitBranch,
  Cpu,
} from 'lucide-react';
import { type FileId, PROFILE, WORKSPACE_FILES, TECH_STACK } from '../data/portfolioData';

type DockTab = 'terminal' | 'output' | 'problems';

interface TerminalLine {
  id: number;
  type: 'cmd' | 'out' | 'success' | 'info' | 'error';
  text: string;
}

interface TerminalDockProps {
  isOpen: boolean;
  onToggle: () => void;
  activeFile: FileId;
  onOpenFile: (id: FileId) => void;
}

const QUICK_COMMANDS = ['help', 'ls', 'whoami', 'cat contact', 'neofetch', 'clear'];

export const TerminalDock: React.FC<TerminalDockProps> = ({
  isOpen,
  onToggle,
  activeFile,
  onOpenFile,
}) => {
  const [dockTab, setDockTab] = useState<DockTab>('terminal');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      type: 'info',
      text: 'IDE_WORKSPACE // DEV_MODE — Interactive Portfolio Shell v2.6',
    },
    {
      id: 2,
      type: 'out',
      text: 'Type `help` for available commands or click a command chip below.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeMeta = WORKSPACE_FILES.find((f) => f.id === activeFile);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, isOpen, dockTab]);

  const appendLines = (entries: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => {
      const startId = prev.length ? prev[prev.length - 1].id + 1 : 1;
      return [...prev, ...entries.map((e, i) => ({ ...e, id: startId + i }))];
    });
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();

    if (cmd === 'clear' || cmd === 'cls') {
      setLines([]);
      return;
    }

    const out: Omit<TerminalLine, 'id'>[] = [{ type: 'cmd', text: trimmed }];

    if (cmd === 'help') {
      out.push(
        { type: 'info', text: 'Available commands:' },
        { type: 'out', text: '  help           Show this command reference' },
        { type: 'out', text: '  ls             List all workspace files & projects' },
        { type: 'out', text: '  whoami         Print developer bio, degree & CGPA' },
        { type: 'out', text: '  cat contact    Print email, phone, GitHub & LinkedIn' },
        { type: 'out', text: '  cat tech       Summarize core languages & tools' },
        { type: 'out', text: '  open <file>    Open a file in editor (e.g. open hydroponic)' },
        { type: 'out', text: '  neofetch       Display system & portfolio stats' },
        { type: 'out', text: '  clear          Clear terminal output' }
      );
    } else if (cmd === 'ls' || cmd === 'dir') {
      out.push({ type: 'info', text: 'prasanna-s-portfolio/' });
      WORKSPACE_FILES.forEach((f) => {
        out.push({
          type: 'out',
          text: `  ${f.path.padEnd(28, ' ')} # ${f.shortDesc}`,
        });
      });
    } else if (cmd === 'whoami') {
      out.push(
        { type: 'success', text: `${PROFILE.name} — ${PROFILE.role}` },
        { type: 'out', text: `${PROFILE.degree} • CGPA: ${PROFILE.cgpa}` },
        { type: 'out', text: PROFILE.institution },
        { type: 'out', text: 'Status: Open to SWE / Full-Stack / AI & IoT opportunities' }
      );
    } else if (cmd === 'cat') {
      if (!arg || arg === 'contact' || arg === 'contact.sh') {
        out.push(
          { type: 'success', text: '--- Contact Channels ---' },
          { type: 'out', text: `Email   : ${PROFILE.email}` },
          { type: 'out', text: `Phone   : ${PROFILE.phone}` },
          { type: 'out', text: `GitHub  : ${PROFILE.githubUrl}` },
          { type: 'out', text: `LinkedIn: ${PROFILE.linkedinUrl}` }
        );
      } else if (arg.includes('tech') || arg.includes('stack')) {
        TECH_STACK.forEach((cat) => {
          out.push({
            type: 'out',
            text: `${cat.label.padEnd(14, ' ')}: ${cat.items.map((i) => i.name).join(', ')}`,
          });
        });
      } else if (arg.includes('readme')) {
        out.push({ type: 'out', text: PROFILE.summary });
      } else {
        out.push({ type: 'error', text: `cat: ${arg}: Try 'cat contact', 'cat tech', or 'cat readme'` });
      }
    } else if (cmd === 'open') {
      const target = WORKSPACE_FILES.find(
        (f) =>
          f.id.toLowerCase() === arg ||
          f.name.toLowerCase().includes(arg) ||
          f.path.toLowerCase().includes(arg)
      );
      if (target && arg) {
        onOpenFile(target.id);
        out.push({ type: 'success', text: `Opened ${target.path} in active editor pane.` });
      } else {
        out.push({
          type: 'error',
          text: `open: specify a file (e.g. open hydroponic, open fall_detect, open paper, open contact)`,
        });
      }
    } else if (cmd === 'neofetch' || cmd === 'status') {
      out.push(
        { type: 'success', text: 'prasanna@ide-workspace' },
        { type: 'out', text: '----------------------' },
        { type: 'out', text: `OS       : IDE_WORKSPACE // DEV_MODE` },
        { type: 'out', text: `Degree   : B.E. CSE (2023–2027) @ KCET Trichy` },
        { type: 'out', text: `CGPA     : 8.01 / 10` },
        { type: 'out', text: `Systems  : Hydroponic AI, ESP32 Fall Guard, Activity Monitor` },
        { type: 'out', text: `Research : IJSET Vol. 14, Issue 2 (2026)` },
        { type: 'out', text: `Status   : ● open_to_work` }
      );
    } else {
      out.push({
        type: 'error',
        text: `zsh: command not found: ${cmd}. Type 'help' to see available commands.`,
      });
    }

    appendLines(out);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="shrink-0 border-t border-[#21262D] bg-[#090D13] select-none">
      {/* Expandable Dock Panel */}
      {isOpen && (
        <div className="h-56 sm:h-64 flex flex-col border-b border-[#21262D] bg-[#0D1117] animate-editor-in">
          {/* Dock Tab Header */}
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#21262D] bg-[#090D13]">
            <div className="flex items-center gap-4">
              {(['terminal', 'output', 'problems'] as DockTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDockTab(tab)}
                  className={`font-mono text-[11px] uppercase tracking-wider pb-0.5 border-b-2 transition-colors cursor-pointer ${
                    dockTab === tab
                      ? 'text-[#E6EDF3] border-[#3FB950]'
                      : 'text-[#8B949E] border-transparent hover:text-[#E6EDF3]'
                  }`}
                >
                  {tab === 'problems' ? 'PROBLEMS (0)' : tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-1">
                {QUICK_COMMANDS.map((qc) => (
                  <button
                    key={qc}
                    type="button"
                    onClick={() => runCommand(qc)}
                    className="px-1.5 py-0.5 rounded bg-[#161B22] hover:bg-[#21262D] border border-[#21262D] font-mono text-[10px] text-[#8B949E] hover:text-[#58A6FF] transition-colors cursor-pointer"
                  >
                    {qc}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onToggle}
                className="p-1 rounded text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#161B22] cursor-pointer"
                aria-label="Collapse terminal"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Dock Content */}
          {dockTab === 'terminal' && (
            <div
              ref={scrollRef}
              onClick={() => inputRef.current?.focus()}
              className="flex-1 overflow-y-auto px-3.5 py-2.5 font-mono text-[12px] leading-relaxed cursor-text select-text"
            >
              {lines.map((line) => (
                <div key={line.id} className="whitespace-pre-wrap break-words">
                  {line.type === 'cmd' && (
                    <div>
                      <span className="text-[#3FB950]">prasanna@dev</span>
                      <span className="text-[#8B949E]">:</span>
                      <span className="text-[#58A6FF]">~/portfolio</span>
                      <span className="text-[#8B949E]">$ </span>
                      <span className="text-[#E6EDF3]">{line.text}</span>
                    </div>
                  )}
                  {line.type === 'out' && <div className="text-[#C9D1D9]">{line.text}</div>}
                  {line.type === 'info' && <div className="text-[#58A6FF]">{line.text}</div>}
                  {line.type === 'success' && <div className="text-[#3FB950]">{line.text}</div>}
                  {line.type === 'error' && <div className="text-[#FF7B72]">{line.text}</div>}
                </div>
              ))}

              {/* Active Prompt */}
              <div className="flex items-center gap-1 mt-1">
                <span className="text-[#3FB950] shrink-0">prasanna@dev</span>
                <span className="text-[#8B949E]">:</span>
                <span className="text-[#58A6FF] shrink-0">~/portfolio</span>
                <span className="text-[#8B949E] shrink-0">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command (help, ls, whoami, cat contact)..."
                  className="flex-1 bg-transparent text-[#E6EDF3] placeholder:text-[#484F58] focus:outline-none ml-1 font-mono text-[12px]"
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
            </div>
          )}

          {dockTab === 'output' && (
            <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[12px] text-[#8B949E] space-y-1.5 select-text">
              <div className="text-[#3FB950]">[build] Workspace compiled in 142ms • 0 warnings</div>
              <div>[info] Active module: {activeMeta?.path}</div>
              <div>[info] Interactive simulations loaded: hydroponic_ai, esp32_fall_detect, activity_monitor</div>
              <div>[info] IJSET Vol. 14 Issue 2 (2026) citation & PDF preview ready</div>
            </div>
          )}

          {dockTab === 'problems' && (
            <div className="flex-1 flex flex-col items-center justify-center px-4 py-3 font-mono text-[12px] text-[#8B949E] gap-1.5">
              <CheckCircle2 className="w-5 h-5 text-[#3FB950]" />
              <span>No problems detected in workspace. All 8 portfolio files verified.</span>
            </div>
          )}
        </div>
      )}

      {/* Bottom Thin Status / Dock Bar */}
      <div className="h-7 px-3 flex items-center justify-between text-[11px] font-mono text-[#8B949E]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setDockTab('terminal');
              onToggle();
            }}
            className="inline-flex items-center gap-1.5 text-[#E6EDF3] hover:text-[#3FB950] transition-colors cursor-pointer"
          >
            <TerminalIcon className="w-3.5 h-3.5 text-[#3FB950]" />
            <span>TERMINAL</span>
            {isOpen ? (
              <ChevronDown className="w-3 h-3 text-[#8B949E]" />
            ) : (
              <ChevronUp className="w-3 h-3 text-[#8B949E]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setDockTab('output');
              if (!isOpen) onToggle();
            }}
            className="hidden sm:inline hover:text-[#E6EDF3] transition-colors cursor-pointer"
          >
            OUTPUT
          </button>

          <button
            type="button"
            onClick={() => {
              setDockTab('problems');
              if (!isOpen) onToggle();
            }}
            className="inline-flex items-center gap-1 hover:text-[#E6EDF3] transition-colors cursor-pointer"
          >
            <AlertCircle className="w-3 h-3 text-[#3FB950]" />
            <span>PROBLEMS (0)</span>
          </button>
        </div>

        <div className="flex items-center gap-3.5">
          <span className="hidden md:inline-flex items-center gap-1 text-[#8B949E]">
            <GitBranch className="w-3 h-3 text-[#58A6FF]" />
            <span>main*</span>
          </span>
          <span className="hidden sm:inline text-[#8B949E]">
            {activeMeta?.language ?? 'Markdown'}
          </span>
          <span className="hidden lg:inline-flex items-center gap-1 text-[#8B949E]">
            <Cpu className="w-3 h-3 text-[#D29922]" />
            <span>UTF-8</span>
          </span>
          <span className="text-[#3FB950]">Ln 1, Col 1</span>
        </div>
      </div>
    </div>
  );
};
