import React, { useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { T, Img } from '../cms/Editable';
import { useContent } from '../cms/ContentContext';

interface WorkflowSectionProps {
  onOpenConsultation: (intent?: string) => void;
}

export const WorkflowSection: React.FC<WorkflowSectionProps> = ({ onOpenConsultation }) => {
  const t = useContent().home.workflow;
  const [activeTab, setActiveTab] = useState(0);
  const tab = t.protocols[activeTab] ? activeTab : 0;
  const currentProtocol = t.protocols[tab];
  const P = `home.workflow.protocols.${tab}`;

  return (
    <section id="quy-trinh" className="py-20 bg-[#0a0b0e] border-t border-white/5 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
              {t.eyebrow.map((_, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <T p={`home.workflow.eyebrow.${i}`} className={i === 0 ? 'font-semibold text-[#FF5E14]' : undefined} />
                </React.Fragment>
              ))}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              <T p="home.workflow.title" />
            </h2>
          </div>

          {/* Segmented SOP Selector */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#14161f] border border-white/10 shrink-0">
            {t.protocols.map((pr, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === i
                    ? 'bg-[#FF5E14] text-white shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <T p={`home.workflow.protocols.${i}.tabLabel`} />
              </button>
            ))}
          </div>
        </div>

        {/* Studio Visual Banner & SOP Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Visual Workshop Picture */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 bg-[#13151e] min-h-[300px] group shadow-xl">
            <Img
              p="home.workflow.image"
              alt={t.imageAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
              <span className="inline-block px-2.5 py-1 rounded bg-[#FF5E14] text-white font-mono text-[11px] font-bold tracking-wider uppercase mb-2 w-max">
                <T p={`${P}.badge`} />
              </span>
              <h3 className="text-xl font-bold text-white font-display">
                <T p={`${P}.title`} />
              </h3>
              <p className="text-xs text-zinc-300 mt-1">
                Thời gian xử lý trung bình: <T as="strong" p={`${P}.timeEstimate`} className="text-white font-mono" />
              </p>
            </div>
          </div>

          {/* 5-Step Process Sequence */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-3.5">
            {currentProtocol.steps.map((st, si) => (
              <div
                key={st.num + st.name}
                className="p-4 rounded-xl bg-[#12141c] border border-white/10 hover:border-[#FF5E14]/40 transition-colors flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-[#FF5E14]/15 border border-[#FF5E14]/30 flex items-center justify-center text-[#FF5E14] font-mono font-extrabold text-sm shrink-0">
                  <T p={`${P}.steps.${si}.num`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-white font-display">
                      <T p={`${P}.steps.${si}.name`} />
                    </h4>
                    <span className="text-[11px] font-mono text-[#FF5E14] bg-[#FF5E14]/10 px-2 py-0.5 rounded border border-[#FF5E14]/20">
                      <T p={`${P}.steps.${si}.chemical`} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action Strip */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#171924] via-[#14161f] to-[#12131a] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#FF5E14]/20 border border-[#FF5E14]/40 text-[#FF5E14] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">
                <T p="home.workflow.bottomTitle" />
              </div>
              <div className="text-xs text-zinc-400">
                <T p="home.workflow.bottomText" />
              </div>
            </div>
          </div>

          <button
            onClick={() => onOpenConsultation(`Đăng ký học Quy trình SOP: ${currentProtocol.title}`)}
            className="px-5 py-3 rounded-xl text-xs font-semibold text-white bg-[#FF5E14] hover:bg-[#e04f0c] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <span><T p="home.workflow.ctaLabel" /></span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
