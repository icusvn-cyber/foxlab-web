import React from 'react';
import { Microscope, HeartPulse, Target, Leaf } from 'lucide-react';
import { T, Img } from '../cms/Editable';
import { useContent } from '../cms/ContentContext';

const ICONS = [Microscope, HeartPulse, Target, Leaf];
export const PhilosophySection: React.FC = () => {
  const t = useContent().home.philosophy;
  const PRINCIPLES = t.principles.map((p, i) => ({ ...p, icon: ICONS[i % ICONS.length] }));
  return (
  <section id="triet-ly" className="py-16 bg-[#0d0e12] border-t border-white/5 scroll-mt-20">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-xs font-semibold text-[#FF5E14] mb-3"><T p="home.philosophy.eyebrow" /></div>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
        <T p="home.philosophy.title" />
      </h2>
      <p className="mt-4 text-base text-zinc-300 leading-relaxed max-w-3xl">
        <T p="home.philosophy.intro" />
      </p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PRINCIPLES.map(({ icon: Icon }, i) => (
          <div key={i} className="p-5 rounded-xl bg-[#12141c] border border-white/10 flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#FF5E14]/15 border border-[#FF5E14]/30 flex items-center justify-center text-[#FF5E14] shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <T as="h3" p={`home.philosophy.principles.${i}.title`} className="text-sm font-bold text-white font-display" />
              <T as="p" p={`home.philosophy.principles.${i}.text`} className="text-sm text-zinc-400 mt-1" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-sm font-semibold tracking-wide text-zinc-200">
        <T p="home.philosophy.values" />
      </div>
    </div>
  </section>
);
};
