import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Play,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { CodeBlock } from '../CodeBlock';
import { GitHubIcon, LinkedInIcon } from '../SocialIcons';

const CONTACT_SCRIPT = `#!/usr/bin/env bash
# contact.sh — Direct Engineering Outreach for Prasanna S

export CANDIDATE_NAME="Prasanna S"
export STATUS="open_to_work"
export EMAIL="${PROFILE.email}"
export PHONE="${PROFILE.phone}"
export GITHUB="https://github.com/${PROFILE.githubHandle}"
export LINKEDIN="https://linkedin.com/in/${PROFILE.linkedinHandle}"

echo "Connecting with $CANDIDATE_NAME ($STATUS)..."
printf "Email   : %s\\n" "$EMAIL"
printf "Phone   : %s\\n" "$PHONE"
printf "GitHub  : %s\\n" "$GITHUB"
printf "LinkedIn: %s\\n" "$LINKEDIN"`;

export const ContactView: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [executed, setExecuted] = useState(false);

  const copyValue = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const channels = [
    {
      key: 'email',
      label: 'EMAIL',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: <Mail className="w-4 h-4 text-[#3FB950]" />,
      accent: 'hover:border-[#3FB950]/50',
      external: false,
    },
    {
      key: 'phone',
      label: 'PHONE',
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s+/g, '')}`,
      icon: <Phone className="w-4 h-4 text-[#D29922]" />,
      accent: 'hover:border-[#D29922]/50',
      external: false,
    },
    {
      key: 'github',
      label: 'GITHUB',
      value: `github.com/${PROFILE.githubHandle}`,
      href: PROFILE.githubUrl,
      icon: <GitHubIcon className="w-4 h-4 text-[#58A6FF]" />,
      accent: 'hover:border-[#58A6FF]/50',
      external: true,
    },
    {
      key: 'linkedin',
      label: 'LINKEDIN',
      value: `linkedin.com/in/${PROFILE.linkedinHandle}`,
      href: PROFILE.linkedinUrl,
      icon: <LinkedInIcon className="w-4 h-4 text-[#58A6FF]" />,
      accent: 'hover:border-[#58A6FF]/50',
      external: true,
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6 animate-editor-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#21262D]">
        <div>
          <div className="font-mono text-xs text-[#3FB950]">contact.sh</div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#E6EDF3] mt-0.5">
            Direct Channels &amp; Quick Links
          </h1>
          <p className="text-xs sm:text-sm text-[#8B949E] mt-1">
            One-click copy or launch any direct channel to connect regarding SWE internships &amp; engineering roles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExecuted(true)}
          className="self-start shrink-0 whitespace-nowrap inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#2EA043] hover:bg-[#3FB950] text-[#0D1117] font-mono text-xs font-bold transition-colors cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Run ./contact.sh</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Executable Bash Script + Simulated Output */}
        <div className="lg:col-span-7 space-y-4">
          <CodeBlock code={CONTACT_SCRIPT} language="bash" filename="contact.sh" />

          {executed && (
            <div className="rounded-lg border border-[#2EA043]/40 bg-[#090D13] p-4 font-mono text-xs space-y-1 animate-editor-in">
              <div className="flex items-center gap-2 text-[#3FB950] mb-1.5">
                <Terminal className="w-3.5 h-3.5" />
                <span>stdout — exit code 0</span>
              </div>
              <div className="text-[#E6EDF3]">
                Connecting with Prasanna S (open_to_work)...
              </div>
              <div className="text-[#C9D1D9]">Email   : {PROFILE.email}</div>
              <div className="text-[#C9D1D9]">Phone   : {PROFILE.phone}</div>
              <div className="text-[#58A6FF]">GitHub  : {PROFILE.githubUrl}</div>
              <div className="text-[#58A6FF]">LinkedIn: {PROFILE.linkedinUrl}</div>
            </div>
          )}
        </div>

        {/* Right: Quick Action Contact Cards */}
        <div className="lg:col-span-5 space-y-3">
          {channels.map((ch) => (
            <div
              key={ch.key}
              className={`rounded-xl border border-[#21262D] bg-[#090D13] ${ch.accent} p-4 transition-colors flex items-center justify-between gap-3`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg border border-[#21262D] bg-[#161B22] shrink-0">
                  {ch.icon}
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10.5px] text-[#8B949E]">{ch.label}</div>
                  <div className="font-mono text-xs sm:text-[13px] text-[#E6EDF3] truncate">
                    {ch.value}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => copyValue(ch.key, ch.value)}
                  className="p-2 rounded-md border border-[#21262D] bg-[#161B22] hover:border-[#30363D] text-[#8B949E] hover:text-[#E6EDF3] transition-colors cursor-pointer"
                  title={`Copy ${ch.label}`}
                  aria-label={`Copy ${ch.label}`}
                >
                  {copiedKey === ch.key ? (
                    <Check className="w-3.5 h-3.5 text-[#3FB950]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
                <a
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="p-2 rounded-md border border-[#21262D] bg-[#161B22] hover:border-[#58A6FF]/50 text-[#8B949E] hover:text-[#58A6FF] transition-colors"
                  title={`Open ${ch.label}`}
                  aria-label={`Open ${ch.label}`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
