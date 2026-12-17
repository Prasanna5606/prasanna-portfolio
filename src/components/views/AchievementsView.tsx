import React, { useState } from 'react';
import { Award, BookOpen, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementEntry } from '../../data/portfolioData';

type LogFilter = 'ALL' | 'EDU' | 'CERT' | 'HACK' | 'PUB';

export const AchievementsView: React.FC = () => {
  const [filter, setFilter] = useState<LogFilter>('ALL');

  const filtered =
    filter === 'ALL'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  const getCategoryMeta = (cat: AchievementEntry['category']) => {
    switch (cat) {
      case 'EDU':
        return {
          badge: 'border-[#58A6FF]/40 bg-[#58A6FF]/10 text-[#58A6FF]',
          icon: <GraduationCap className="w-4 h-4 text-[#58A6FF]" />,
        };
      case 'PUB':
        return {
          badge: 'border-[#FF7B72]/40 bg-[#FF7B72]/10 text-[#FF7B72]',
          icon: <BookOpen className="w-4 h-4 text-[#FF7B72]" />,
        };
      case 'HACK':
        return {
          badge: 'border-[#D29922]/40 bg-[#D29922]/10 text-[#D29922]',
          icon: <Trophy className="w-4 h-4 text-[#D29922]" />,
        };
      case 'CERT':
        return {
          badge: 'border-[#2EA043]/40 bg-[#2EA043]/10 text-[#3FB950]',
          icon: <Award className="w-4 h-4 text-[#3FB950]" />,
        };
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6 animate-editor-in">
      {/* Header + Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#21262D]">
        <div>
          <div className="font-mono text-xs text-[#A371F7]">achievements.log</div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#E6EDF3] mt-0.5">
            Education, Certifications &amp; Hackathons Timeline
          </h1>
          <p className="text-xs sm:text-sm text-[#8B949E] mt-1">
            Chronological build log of academic milestones, technical credentials &amp; sprints.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'EDU', 'CERT', 'HACK', 'PUB'] as LogFilter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] border cursor-pointer transition-colors ${
                filter === cat
                  ? 'border-[#3FB950] bg-[#2EA043]/15 text-[#3FB950]'
                  : 'border-[#21262D] bg-[#090D13] text-[#8B949E] hover:text-[#E6EDF3]'
              }`}
            >
              [{cat}]
            </button>
          ))}
        </div>
      </div>

      {/* Log Stream Timeline */}
      <div className="rounded-xl border border-[#21262D] bg-[#090D13] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#21262D] bg-[#161B22]/70 flex items-center justify-between font-mono text-[11px] text-[#8B949E]">
          <span>STREAM: /var/log/prasanna/achievements.log</span>
          <span>{filtered.length} entries</span>
        </div>

        <div className="divide-y divide-[#21262D]/70">
          {filtered.map((entry) => {
            const meta = getCategoryMeta(entry.category);
            return (
              <div
                key={entry.id}
                className="p-4 sm:px-5 hover:bg-[#161B22]/40 transition-colors flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4"
              >
                {/* Timestamp & Log Level */}
                <div className="flex sm:flex-col items-center sm:items-start gap-2 sm:w-44 shrink-0">
                  <span className="font-mono text-[11px] text-[#8B949E]">
                    {entry.timestamp}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border font-mono text-[10.5px] ${meta.badge}`}
                  >
                    {meta.icon}
                    <span>[{entry.category}]</span>
                  </span>
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-[15px] font-semibold text-[#E6EDF3]">
                      {entry.title}
                    </h3>
                    {entry.metric && (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#161B22] border border-[#30363D] text-[#3FB950]">
                        {entry.metric}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-[#58A6FF]">{entry.org}</div>
                  <p className="text-xs sm:text-[13px] text-[#8B949E] leading-relaxed">
                    {entry.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
