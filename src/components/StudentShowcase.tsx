import React from 'react';
import { T, Img } from '../cms/Editable';
import { useContent } from '../cms/ContentContext';
import { CheckCircle } from 'lucide-react';

interface StudentShowcaseProps {
  onOpenConsultation: (intent?: string) => void;
}

export const StudentShowcase: React.FC<StudentShowcaseProps> = ({ onOpenConsultation }) => {
  const c = useContent();
  const t = c.home.students;
  return (
    <section className="py-20 bg-[#0d0e12] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
            <T p="home.students.eyebrow" className="font-semibold text-[#FF5E14]" />
            <span aria-hidden="true">·</span>
            <T p="home.students.eyebrowSub" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            <T p="home.students.title" />
          </h2>
        </div>

        {/* 3 Visual Workshop Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {c.students.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#13151e] border border-white/10 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-black overflow-hidden border-b border-white/10">
                  <Img
                    p={`students.items.${idx}.image`}
                    alt={item.role}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                    <span className="font-semibold text-white"><T p={`students.items.${idx}.name`} /></span>
                    <span className="font-mono text-[#FF5E14] font-bold"><T p={`students.items.${idx}.metric`} /></span>
                  </div>
                  <div className="text-xs text-zinc-400 mb-3">
                    <T p={`students.items.${idx}.role`} /> · <T p={`students.items.${idx}.location`} />
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    "<T p={`students.items.${idx}.comment`} />"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Credential Block */}
        <div className="rounded-2xl bg-[#12141c] border border-white/10 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="text-xs text-[#FF5E14] font-semibold">
                <T p="home.students.certEyebrow" />
              </div>
              <h3 className="text-2xl font-extrabold text-white font-display">
                <T p="home.students.certTitle" />
              </h3>
              <p className="text-sm text-zinc-300 max-w-2xl">
                <T p="home.students.certText" />
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {t.certBenefits.map((_, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-zinc-200">
                    <CheckCircle className="w-4 h-4 text-[#FF5E14] shrink-0" />
                    <T p={`home.students.certBenefits.${i}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-52 h-64 rounded-xl bg-[#0d0f15] border border-[#FF5E14]/40 p-5 flex flex-col justify-between items-center text-center">
                <Img
                  p="site.logo"
                  alt="Fox Lab Seal"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-contain bg-black border border-white/15 p-0.5"
                />
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-[#FF5E14] font-bold block">
                    CERTIFIED TECHNICIAN
                  </span>
                  <h4 className="text-xs font-bold text-white font-display">
                    CHỨNG CHỈ KỸ THUẬT ĐỒ DA
                  </h4>
                  <p className="text-[11px] text-zinc-400">
                    Fox Lab Academy Vietnam
                  </p>
                </div>
                <div className="w-full pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                  <span>FL-2026</span>
                  <span className="text-[#FF5E14] font-bold">VERIFIED</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
