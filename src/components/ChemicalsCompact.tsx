import React from 'react';
import { T, Img } from '../cms/Editable';
import { useContent } from '../cms/ContentContext';
import { UnlockButton } from './UnlockButton';

const firstClause = (s: string) => s.split(/[,.]/)[0];

export const ChemicalsCompact: React.FC = () => {
  const c = useContent();
  const HOME = c.home;
  return (
  <section id="hoa-chat" className="py-16 bg-[#0d0e12] border-t border-white/5 scroll-mt-20">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-xs font-semibold text-[#FF5E14] mb-3"><T p="home.chemicals.eyebrow" /></div>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
        <T p="home.chemicals.title" />
      </h2>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {c.chemicals.items.map((it, i) => (
          <div key={it.id} className="p-5 rounded-xl bg-[#12141c] border border-white/10">
            <div className="text-[11px] font-mono text-[#FF5E14]"><T p={`chemicals.items.${i}.code`} /> · <T p={`chemicals.items.${i}.pH`} /></div>
            <h3 className="mt-1 text-sm font-bold text-white font-display"><T p={`chemicals.items.${i}.name`} /></h3>
            <p className="mt-1 text-sm text-zinc-400">{firstClause(it.shortDesc)}.</p>
          </div>
        ))}
      </div>
      <UnlockButton
        label="home.chemicals.unlockLabel"
        note="home.chemicals.unlockNote"
      />
    </div>
  </section>
);
};
