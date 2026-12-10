import React, { useState } from 'react';
import { Sparkles, Users, Gift, Award, Maximize2, X, CheckCircle2 } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function AmbassadorJourney() {
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const milestones = [
    {
      icon: Users,
      title: 'Collaborator Mode & Campus Life',
      detail: 'Hosted interactive AI awareness demos, peer Q&A discussions, and hands-on Gemini sessions at RKGIT.',
    },
    {
      icon: Award,
      title: 'Bronze The Explorer Tier',
      detail: 'Recognized for completing Semester 1 campaign tasks, community outreach, and product trial milestones.',
    },
    {
      icon: Gift,
      title: '#TeamGemini Welcome Kit & Swag',
      detail: 'Earned official Google Student Ambassador merchandise, badges, and Semester 1 completion credentials.',
    },
  ];

  return (
    <section id="ambassador" className="bg-obsidian text-alabaster font-sans py-16 px-4 sm:px-8 flex justify-center">
      <div className="max-w-5xl w-full">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-spark uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Leadership & Community Impact</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-alabaster">
            Google Student Ambassador • Sem 1 Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <SpotlightCard
            enableTilt={true}
            className="lg:col-span-7 bg-slate-midnight/90 border border-slate-border rounded-xl p-4 flex flex-col justify-between hover:border-amber-spark/60 group"
          >
            <div
              onClick={() => setIsZoomOpen(true)}
              className="relative rounded-lg overflow-hidden border border-slate-border/80 cursor-zoom-in bg-obsidian"
            >
              <img
                src="/certificates/gsa_sem1.jpeg"
                alt="My Google Student Ambassador Sem 1 Journey Collage"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                <span className="font-mono text-xs text-alabaster">
                  Click to view full-resolution collage
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-spark text-obsidian font-mono text-xs font-semibold">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand</span>
                </span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            delay={120}
            className="lg:col-span-5 bg-slate-midnight/90 border border-slate-border rounded-xl p-7 flex flex-col justify-between hover:border-cyan-electric/60"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-spark/10 border border-amber-spark/30 font-mono text-xs text-amber-spark mb-5">
                <span>RKGIT Campus • 2026</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-alabaster mb-3">
                Bringing Generative AI to Campus
              </h3>
              <p className="text-slate-steel text-sm leading-relaxed mb-6">
                Selected as a 2026 Google Gemini Student Ambassador to bridge the gap between emerging AI tools and student developers through live workshops and peer learning.
              </p>

              <div className="space-y-4">
                {milestones.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-3.5 rounded-lg bg-obsidian/80 border border-slate-border/80 hover:border-cyan-electric/40 transition-colors"
                    >
                      <div className="flex items-center gap-2 font-display font-semibold text-sm text-alabaster mb-1">
                        <Icon className="w-4 h-4 text-amber-spark shrink-0" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-xs text-slate-steel leading-relaxed pl-6">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 mt-6 border-t border-slate-border/60 flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-cyan-electric">
                <CheckCircle2 className="w-4 h-4" />
                <span>Semester 1 Completed</span>
              </span>
              <a
                href="#certifications"
                className="text-amber-spark hover:underline"
              >
                View Certificate →
              </a>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 backdrop-blur-md p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[92vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              className="self-end mb-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-midnight border border-slate-border font-mono text-xs text-alabaster hover:border-cyan-electric"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
            <img
              src="/certificates/gsa_sem1.jpeg"
              alt="Google Student Ambassador Journey Full View"
              className="max-h-[84vh] w-auto rounded-xl border border-slate-border shadow-2xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}