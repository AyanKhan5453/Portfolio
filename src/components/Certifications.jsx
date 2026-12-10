import React, { useState } from 'react';
import { Award, CheckCircle2, FileText, X, ExternalLink, Trophy, Sparkles } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  const credentials = [
    {
      title: 'Programming in Java (Elite + Gold)',
      issuer: 'NPTEL • IIT Kharagpur',
      date: 'Dec 2025',
      badge: 'Top Performer',
      description:
        'Earned Elite+Gold certification in Object-Oriented Programming, multithreading, collections, and core Java architecture.',
      fileUrl: '/certificates/nptel-java.pdf#navpanes=0&view=FitH',
      accent: 'amber',
    },
    {
      title: 'Academic Merit Award (₹5,100 Scholarship)',
      issuer: 'R.K.G.I.T., Ghaziabad • 3rd Year B.Tech',
      date: '2026',
      badge: '₹5,100 Merit',
      description:
        'Awarded ₹5,100 merit scholarship and certificate of excellence for academic performance during the third year of B.Tech Computer Science.',
      fileUrl: '/certificates/merit_certificate.pdf#navpanes=0&view=FitH',
      accent: 'cyan',
    },
    {
      title: 'Data Structures & Algorithms with Java (Sigma Batch)',
      issuer: 'Apna College',
      date: 'Completed',
      badge: 'Java & DSA',
      description:
        'Completed structured training in Data Structures, Algorithms, and object-oriented problem solving in Java.',
      fileUrl: '/certificates/ApnaCollege.pdf#navpanes=0&view=FitH',
      accent: 'cyan',
    },
    {
      title: 'DSA Training Program (RKGIT × GeeksforGeeks)',
      issuer: 'GeeksforGeeks • Campus Collaboration',
      date: 'Completed',
      badge: 'DSA Verified',
      description:
        'Completed structured training in Data Structures and Algorithmic problem solving conducted in collaboration between GeeksforGeeks and R.K.G.I.T.',
      fileUrl: '/certificates/gfg_certificate.pdf#navpanes=0&view=FitH',
      accent: 'amber',
    },
  ];

  const isImageFile = (url) => url && /\.(png|jpe?g|webp)(\?|#|$)/i.test(url);

  return (
    <section id="certifications" className="bg-obsidian text-alabaster font-sans py-16 px-4 sm:px-8 flex justify-center">
      <div className="max-w-5xl w-full">
        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-amber-spark uppercase tracking-wider mb-2">
            <Award className="w-4 h-4" />
            <span>Verified Credentials & Honors</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-alabaster">
            Certifications & Merit Awards
          </h2>
        </div>

        {/* 2x2 Grid of Certificates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {credentials.map((cert, idx) => {
            const isAmber = cert.accent === 'amber';

            return (
              <SpotlightCard
                key={cert.title}
                delay={idx * 80}
                enableTilt={true}
                className={`bg-slate-midnight/90 backdrop-blur-sm border border-slate-border rounded-xl p-6 flex flex-col justify-between transition-all ${
                  isAmber ? 'hover:border-amber-spark/60' : 'hover:border-cyan-electric/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`p-2.5 rounded-lg ${
                        isAmber
                          ? 'bg-amber-spark/10 text-amber-spark'
                          : 'bg-cyan-electric/10 text-cyan-electric'
                      }`}
                    >
                      {isAmber ? <Trophy className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                    </span>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] border ${
                          isAmber
                            ? 'bg-amber-spark/10 border-amber-spark/30 text-amber-spark'
                            : 'bg-cyan-electric/10 border-cyan-electric/30 text-cyan-electric'
                        }`}
                      >
                        {cert.badge}
                      </span>
                      <span className="font-mono text-xs text-slate-steel">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-alabaster mb-1">
                    {cert.title}
                  </h3>
                  <p className="font-mono text-xs text-cyan-electric mb-3">
                    {cert.issuer}
                  </p>
                  <p className="text-slate-steel text-sm leading-relaxed mb-6">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-border/60 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-steel">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Verified Document</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-mono text-xs border transition-all hover:scale-105 ${
                      isAmber
                        ? 'bg-amber-spark/10 border-amber-spark/40 text-amber-spark hover:bg-amber-spark hover:text-obsidian'
                        : 'bg-cyan-electric/10 border-cyan-electric/40 text-cyan-electric hover:bg-cyan-electric hover:text-obsidian'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 backdrop-blur-md p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="bg-slate-midnight border border-slate-border rounded-xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-border bg-obsidian">
              <div>
                <h4 className="font-display text-sm sm:text-base font-bold text-alabaster">
                  {selectedCert.title}
                </h4>
                <p className="font-mono text-[11px] text-cyan-electric">
                  {selectedCert.issuer}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-obsidian border border-slate-border font-mono text-xs text-alabaster hover:border-cyan-electric hover:text-cyan-electric transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open in Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-lg bg-slate-midnight border border-slate-border text-slate-steel hover:text-alabaster"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-obsidian flex items-center justify-center overflow-auto p-3">
              {isImageFile(selectedCert.fileUrl) ? (
                <img
                  src={selectedCert.fileUrl}
                  alt={selectedCert.title}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              ) : (
                <iframe
                  src={selectedCert.fileUrl}
                  title={selectedCert.title}
                  className="w-full h-full rounded border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}