import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language: 'python' | 'cpp' | 'javascript' | 'json' | 'bash' | 'markdown';
  filename?: string;
}

const TOKEN_RULES: Record<
  CodeBlockProps['language'],
  { regex: RegExp; className: string }[]
> = {
  python: [
    { regex: /#.*$/gm, className: 'text-[#8B949E] italic' },
    { regex: /("""[\s\S]*?"""|"[^"\n]*"|'[^'\n]*')/g, className: 'text-[#A5D6FF]' },
    { regex: /\b(from|import|class|def|return|if|elif|else|for|in|and|or|not|True|False|None|self)\b/g, className: 'text-[#FF7B72]' },
    { regex: /@\w+/g, className: 'text-[#D2A8FF]' },
    { regex: /\b(float|int|str|Dict|object|round|abs|max|min|HydroponicYieldModel|GrowEnv)\b/g, className: 'text-[#79C0FF]' },
    { regex: /\b\d+(\.\d+)?\b/g, className: 'text-[#79C0FF]' },
  ],
  cpp: [
    { regex: /\/\/.*$/gm, className: 'text-[#8B949E] italic' },
    { regex: /("[^"\n]*"|<[^>\n]*>)/g, className: 'text-[#A5D6FF]' },
    { regex: /#\w+/g, className: 'text-[#FF7B72]' },
    { regex: /\b(const|enum|void|if|else|return|float|int|int16_t)\b/g, className: 'text-[#FF7B72]' },
    { regex: /\b(MPU6050|DeviceState|Serial|Wire|HIGH|OUTPUT|MONITORING|IMPACT_VERIFY|EMERGENCY_ALERT)\b/g, className: 'text-[#D29922]' },
    { regex: /\b\d+(\.\d+)?f?\b/g, className: 'text-[#79C0FF]' },
  ],
  javascript: [
    { regex: /\/\/.*$/gm, className: 'text-[#8B949E] italic' },
    { regex: /('[^'\n]*'|"[^"\n]*")/g, className: 'text-[#A5D6FF]' },
    { regex: /\b(export|class|constructor|let|const|if|return|this|Number|Math)\b/g, className: 'text-[#FF7B72]' },
    { regex: /\b(ActivityMonitorEngine|scoreSessionEvent)\b/g, className: 'text-[#D2A8FF]' },
    { regex: /\b\d+(\.\d+)?\b/g, className: 'text-[#79C0FF]' },
  ],
  json: [
    { regex: /"[^"]+"\s*(?=:)/g, className: 'text-[#7EE787]' },
    { regex: /"[^"]*"/g, className: 'text-[#A5D6FF]' },
    { regex: /\b(true|false|null|\d+(\.\d+)?)\b/g, className: 'text-[#79C0FF]' },
  ],
  bash: [
    { regex: /#.*$/gm, className: 'text-[#8B949E] italic' },
    { regex: /"[^"\n]*"|'[^'\n]*'/g, className: 'text-[#A5D6FF]' },
    { regex: /\b(echo|export|cat|curl|open|printf|exit)\b/g, className: 'text-[#FF7B72]' },
    { regex: /\$[A-Z_]+/g, className: 'text-[#79C0FF]' },
  ],
  markdown: [
    { regex: /^#.*$/gm, className: 'text-[#58A6FF] font-semibold' },
    { regex: /`[^`]+`/g, className: 'text-[#7EE787]' },
    { regex: /\*\*[^*]+\*\*/g, className: 'text-[#E6EDF3] font-semibold' },
  ],
};

function highlightLine(line: string, language: CodeBlockProps['language']): React.ReactNode {
  if (!line) return '\u00A0';
  const rules = TOKEN_RULES[language];
  const combined = new RegExp(rules.map((r) => `(${r.regex.source})`).join('|'), 'g');

  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = combined.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(line.slice(lastIdx, match.index));
    }
    const matchedText = match[0];
    let matchedClass = 'text-[#E6EDF3]';
    for (let i = 0; i < rules.length; i++) {
      const ruleRegex = new RegExp(`^(?:${rules[i].regex.source})$`);
      if (ruleRegex.test(matchedText)) {
        matchedClass = rules[i].className;
        break;
      }
    }
    parts.push(
      <span key={`${match.index}-${matchedText}`} className={matchedClass}>
        {matchedText}
      </span>
    );
    lastIdx = match.index + matchedText.length;
    if (match.index === combined.lastIndex) {
      combined.lastIndex++;
    }
  }

  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx));
  }

  return parts.length > 0 ? parts : line;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, filename }) => {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-lg border border-[#21262D] bg-[#090D13] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#21262D] bg-[#161B22]/70">
        <span className="font-mono text-[11px] text-[#8B949E] tracking-wide uppercase">
          {filename ? `${filename} • ${language}` : language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono text-[#8B949E] hover:text-[#E6EDF3] hover:bg-[#21262D] transition-colors cursor-pointer"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#3FB950]" />
              <span className="text-[#3FB950]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto py-3 px-2 font-mono text-[12px] sm:text-[12.5px] leading-[1.65]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-[#161B22]/50 transition-colors">
                <td className="select-none text-right pr-4 pl-2 text-[#484F58] w-10 align-top">
                  {idx + 1}
                </td>
                <td className="pr-4 whitespace-pre text-[#E6EDF3]">
                  {highlightLine(line, language)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
