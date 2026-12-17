import React, { useMemo, useState } from 'react';
import { Cpu, Code2, Database, Globe, Wrench, Languages } from 'lucide-react';
import { TECH_STACK } from '../../data/portfolioData';
import { CodeBlock } from '../CodeBlock';

export const TechStackView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSkill, setActiveSkill] = useState<{ name: string; detail: string } | null>(null);

  const jsonString = useMemo(() => {
    const obj: Record<string, string[]> = {};
    const cats =
      selectedCategory === 'all'
        ? TECH_STACK
        : TECH_STACK.filter((c) => c.key === selectedCategory);
    cats.forEach((c) => {
      obj[c.key] = c.items.map((i) => i.name);
    });
    return JSON.stringify(obj, null, 2);
  }, [selectedCategory]);

  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'languages':
        return <Code2 className="w-4 h-4 text-[#58A6FF]" />;
      case 'web_and_app':
        return <Globe className="w-4 h-4 text-[#3FB950]" />;
      case 'databases':
        return <Database className="w-4 h-4 text-[#58A6FF]" />;
      case 'hardware_iot':
        return <Cpu className="w-4 h-4 text-[#D29922]" />;
      case 'tools':
        return <Wrench className="w-4 h-4 text-[#3FB950]" />;
      case 'spoken':
        return <Languages className="w-4 h-4 text-[#D29922]" />;
      default:
        return <Code2 className="w-4 h-4 text-[#8B949E]" />;
    }
  };

  const getPillClass = (accent: 'emerald' | 'blue' | 'amber', isSelected: boolean) => {
    if (isSelected) {
      if (accent === 'amber') {
        return 'border-[#D29922] bg-[#D29922]/20 text-[#E6EDF3]';
      }
      if (accent === 'blue') {
        return 'border-[#58A6FF] bg-[#58A6FF]/20 text-[#E6EDF3]';
      }
      return 'border-[#3FB950] bg-[#2EA043]/20 text-[#E6EDF3]';
    }
    return 'border-[#21262D] bg-[#0D1117] hover:border-[#30363D] text-[#C9D1D9] hover:text-[#E6EDF3]';
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 animate-editor-in">
      {/* Header & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#21262D]">
        <div>
          <div className="font-mono text-xs text-[#3FB950]">tech_stack.json</div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#E6EDF3] mt-0.5">
            Skills, Frameworks, Hardware &amp; Languages
          </h1>
          <p className="text-xs sm:text-sm text-[#8B949E] mt-1">
            Click any category filter or skill pill to inspect context and live-filtered JSON schema.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-2.5 py-1 rounded-md font-mono text-[11px] border cursor-pointer transition-colors ${
              selectedCategory === 'all'
                ? 'border-[#3FB950] bg-[#2EA043]/15 text-[#3FB950]'
                : 'border-[#21262D] bg-[#090D13] text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            all ({TECH_STACK.reduce((acc, c) => acc + c.items.length, 0)})
          </button>
          {TECH_STACK.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-2.5 py-1 rounded-md font-mono text-[11px] border cursor-pointer transition-colors ${
                selectedCategory === cat.key
                  ? 'border-[#58A6FF] bg-[#58A6FF]/15 text-[#58A6FF]'
                  : 'border-[#21262D] bg-[#090D13] text-[#8B949E] hover:text-[#E6EDF3]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split Layout: Interactive Skill Pills + Formatted JSON */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Visual Interactive Skill Pills */}
        <div className="lg:col-span-7 space-y-4">
          {activeSkill && (
            <div className="rounded-lg border border-[#58A6FF]/40 bg-[#58A6FF]/10 px-4 py-2.5 flex items-center justify-between gap-3 animate-editor-in">
              <div>
                <span className="font-mono text-xs font-semibold text-[#58A6FF]">
                  {activeSkill.name}
                </span>
                <span className="text-xs text-[#C9D1D9] ml-2">— {activeSkill.detail}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveSkill(null)}
                className="font-mono text-[10.5px] text-[#8B949E] hover:text-[#E6EDF3] cursor-pointer"
              >
                clear
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TECH_STACK.filter(
              (c) => selectedCategory === 'all' || c.key === selectedCategory
            ).map((cat) => (
              <div
                key={cat.key}
                className="rounded-xl border border-[#21262D] bg-[#090D13] p-4 space-y-3 hover:border-[#30363D] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E6EDF3]">
                    {getCategoryIcon(cat.key)}
                    <span>{cat.label}</span>
                  </span>
                  <span className="font-mono text-[10px] text-[#8B949E]">
                    {cat.items.length} items
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => {
                    const isSelected = activeSkill?.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setActiveSkill(item)}
                        className={`px-2.5 py-1.5 rounded-md border font-mono text-xs transition-all cursor-pointer ${getPillClass(
                          cat.accent,
                          isSelected
                        )}`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Formatted JSON Block */}
        <div className="lg:col-span-5 lg:sticky lg:top-4">
          <CodeBlock code={jsonString} language="json" filename="tech_stack.json" />
        </div>
      </div>
    </div>
  );
};
