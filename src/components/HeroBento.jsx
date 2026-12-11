import React, { useState, useEffect } from 'react';
import {
  Terminal,
  Sparkles,
  ArrowUpRight,
  Code2,
  Award,
  Cpu,
  Globe,
  FileText,
  Users,
  Image as ImageIcon,
  X,
  ExternalLink,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

export default function HeroBento({ onOpenResume }) {
  const [activeCategory, setActiveCategory] = useState('All');
  // null | 'journey' | 'certificate'
  const [gsaModal, setGsaModal] = useState(null);

  // Typewriter effect state
  const roles = [
    'Full-Stack Web Developer (MERN)',
    'Java & DSA Problem Solver',
    'Google Student Ambassador @ RKGIT',
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 35 : 65;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const skills = [
    { name: 'Java', category: 'Languages' },
    { name: 'Python', category: 'Languages' },
    { name: 'C', category: 'Languages' },
    { name: 'JavaScript', category: 'Languages' },
    { name: 'React', category: 'Full-Stack' },
    { name: 'Node.js', category: 'Full-Stack' },
    { name: 'Express.js', category: 'Full-Stack' },
    { name: 'MongoDB', category: 'Full-Stack' },
    { name: 'MySQL', category: 'Full-Stack' },
    { name: 'HTML & CSS', category: 'Full-Stack' },
    { name: 'Git & GitHub', category: 'Full-Stack' },
    { name: 'OOPS', category: 'CS Core' },
    { name: 'DBMS', category: 'CS Core' },
    { name: 'OS', category: 'CS Core' },
    { name: 'Computer Networks', category: 'CS Core' },
  ];

  const categories = ['All', 'Languages', 'Full-Stack', 'CS Core'];
  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="about"
      className="bg-obsidian bg-tech-grid text-alabaster font-sans pt-28 pb-16 px-4 sm:px-8 flex items-center justify-center"
    >
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* TILE 1: Main Intro & Hook */}
        <SpotlightCard className="md:col-span-8 bg-slate-midnight/90 backdrop-blur-sm border border-slate-border rounded-xl p-8 flex flex-col justify-between hover:border-cyan-electric/60">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian border border-slate-border text-xs font-mono text-cyan-electric mb-5">
              <span className="w-2 h-2 rounded-full bg-cyan-electric animate-pulse"></span>
              Open to 2027 SWE & Internship Roles
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-alabaster mb-2">
              Mohd Ayan Khan
            </h1>

            {/* Live Typewriter Subtitle */}
            <div className="font-mono text-sm sm:text-base text-amber-spark h-6 mb-4 flex items-center">
              <span className="text-cyan-electric mr-2">&gt;</span>
              <span>{displayedText}</span>
              <span className="inline-block w-2 h-4 bg-amber-spark ml-1 animate-cursor" />
            </div>

            <p className="text-slate-steel text-base sm:text-lg leading-relaxed max-w-2xl">
              B.Tech Computer Science student with strong foundations in Data Structures, Algorithms, and OOP.
              Building full-stack web applications and responsive dashboards with Java, React, and Node.js.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-slate-border/60">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-amber-spark text-obsidian font-display font-semibold px-5 py-2.5 rounded-lg hover:bg-amber-spark/90 hover:scale-[1.03] active:scale-[0.98] transition-all shadow-lg shadow-amber-spark/10"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 bg-cyan-electric/10 border border-cyan-electric/40 text-cyan-electric font-mono text-sm px-4 py-2.5 rounded-lg hover:bg-cyan-electric hover:text-obsidian hover:scale-[1.03] active:scale-[0.98] transition-all"
            >
              <FileText className="w-4 h-4" />
              Resume
            </button>
            <a
              href="https://github.com/Ayankhan5453"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-obsidian border border-slate-border text-alabaster font-mono text-sm px-4 py-2.5 rounded-lg hover:border-cyan-electric hover:text-cyan-electric hover:-translate-y-0.5 transition-all"
            >
              <Terminal className="w-4 h-4 text-cyan-electric" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ayan-khan-58158730a"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-obsidian border border-slate-border text-alabaster font-mono text-sm px-4 py-2.5 rounded-lg hover:border-cyan-electric hover:text-cyan-electric hover:-translate-y-0.5 transition-all"
            >
              <Globe className="w-4 h-4 text-cyan-electric" />
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/ayankhan786/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-obsidian border border-slate-border text-alabaster font-mono text-sm px-4 py-2.5 rounded-lg hover:border-cyan-electric hover:text-cyan-electric hover:-translate-y-0.5 transition-all"
            >
              <Code2 className="w-4 h-4 text-cyan-electric" />
              LeetCode
            </a>
          </div>
        </SpotlightCard>

        {/* TILE 2: Google Student Ambassador */}
        <SpotlightCard
          delay={100}
          enableTilt={true}
          className="md:col-span-4 bg-slate-midnight/90 backdrop-blur-sm border border-slate-border rounded-xl p-6 flex flex-col justify-between hover:border-amber-spark/60"
        >
          <div>
            <div className="flex items-center justify-between mb-5">
              <span className="p-2.5 rounded-lg bg-amber-spark/10 text-amber-spark">
                <Sparkles className="w-5 h-5" />
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-obsidian border border-slate-border font-mono text-[11px] text-amber-spark">
                Campus Lead • 2026
              </span>
            </div>

            <h2 className="font-display text-xl font-bold text-alabaster mb-2">
              Google Student Ambassador
            </h2>
            <p className="text-sm text-slate-steel leading-relaxed mb-4">
              Leading on-campus AI advocacy, technical community building, and hands-on peer learning workshops at RKGIT.
            </p>

            <div className="p-3 rounded-lg bg-obsidian/80 border border-slate-border/80 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-electric">
                <Users className="w-3.5 h-3.5" />
                <span>Google Gemini Program</span>
              </div>
              <p className="font-mono text-[11px] text-slate-steel">
                Live AI Demos • Peer Q&A Sessions
              </p>
            </div>
          </div>

          <div className="pt-4 mt-5 border-t border-slate-border/60 flex items-center justify-between gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => setGsaModal('journey')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-amber-spark/10 border border-amber-spark/40 text-amber-spark hover:bg-amber-spark hover:text-obsidian transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Sem 1 Journey</span>
            </button>

            <button
              type="button"
              onClick={() => setGsaModal('certificate')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-cyan-electric/10 border border-cyan-electric/40 text-cyan-electric hover:bg-cyan-electric hover:text-obsidian transition-colors"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Certificate</span>
            </button>
          </div>
        </SpotlightCard>

        {/* TILE 3: Interactive Filterable Core Tech Stack */}
        <SpotlightCard
          delay={150}
          className="md:col-span-7 bg-slate-midnight/90 backdrop-blur-sm border border-slate-border rounded-xl p-6 hover:border-cyan-electric/60"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-cyan-electric font-mono text-xs uppercase tracking-wider">
              <Code2 className="w-4 h-4" />
              <span>Core Stack & CS Fundamentals</span>
            </div>

            <div className="flex items-center gap-1 bg-obsidian p-1 rounded-lg border border-slate-border">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded font-mono text-[11px] transition-all ${
                    activeCategory === cat
                      ? 'bg-cyan-electric text-obsidian font-semibold shadow-sm'
                      : 'text-slate-steel hover:text-alabaster'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredSkills.map((tech) => (
              <span
                key={tech.name}
                className="px-3 py-1.5 rounded-md bg-obsidian border border-slate-border font-mono text-xs text-alabaster hover:border-cyan-electric hover:text-cyan-electric hover:-translate-y-0.5 hover:shadow-md hover:shadow-cyan-electric/10 transition-all cursor-default"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </SpotlightCard>

        {/* TILE 4: Education & Technical Focus */}
        <SpotlightCard
          delay={200}
          enableTilt={true}
          className="md:col-span-5 bg-slate-midnight/90 backdrop-blur-sm border border-slate-border rounded-xl p-6 flex flex-col justify-between hover:border-cyan-electric/60"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-cyan-electric uppercase tracking-wider">
                Education & Focus
              </span>
              <Cpu className="w-4 h-4 text-cyan-electric" />
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-obsidian/80 border border-slate-border/80">
                <p className="font-display font-semibold text-sm text-alabaster">
                  B.Tech in Computer Science (2027)
                </p>
                <p className="text-xs text-slate-steel mt-0.5">
                  R.K.G.I.T., Ghaziabad •{' '}
                  <span className="font-mono text-amber-spark">8.7 / 10 CGPA</span>
                </p>
              </div>

              <div className="p-3 rounded-lg bg-obsidian/80 border border-slate-border/80">
                <p className="font-mono text-[11px] text-cyan-electric uppercase tracking-wider mb-1">
                  Current Technical Focus
                </p>
                <p className="text-xs text-alabaster leading-relaxed">
                  Full-Stack Web Engineering (MERN) & Data Structures / Algorithms in Java
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-4 border-t border-slate-border/60 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-steel">LeetCode Profile</span>
            <a
              href="https://leetcode.com/u/ayankhan786/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-cyan-electric hover:text-amber-spark transition-colors"
            >
              <span>@ayankhan786</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </SpotlightCard>
      </div>

      {/* GSA Journey & Certificate Lightbox Modal */}
      {gsaModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 backdrop-blur-md p-4"
          onClick={() => setGsaModal(null)}
        >
          <div
            className={`relative w-full flex flex-col bg-slate-midnight border border-slate-border rounded-xl overflow-hidden shadow-2xl ${
              gsaModal === 'journey' ? 'max-w-3xl max-h-[92vh] p-3' : 'max-w-4xl h-[85vh]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`w-full flex items-center justify-between border-b border-slate-border ${
                gsaModal === 'journey' ? 'px-2 pb-2.5 mb-2' : 'px-5 py-3.5 bg-obsidian'
              }`}
            >
              <div>
                <h4 className="font-display text-sm sm:text-base font-bold text-alabaster">
                  {gsaModal === 'journey'
                    ? 'Google Student Ambassador • Semester 1 Journey'
                    : 'Google Student Ambassador — Semester 1 Certificate'}
                </h4>
                {gsaModal === 'certificate' && (
                  <p className="font-mono text-[11px] text-cyan-electric">
                    Google Gemini Program • RKGIT
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {gsaModal === 'certificate' && (
                  <a
                    href="/certificates/gsa-certificate.pdf#navpanes=0&view=FitH"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-obsidian border border-slate-border font-mono text-xs text-alabaster hover:border-cyan-electric hover:text-cyan-electric transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Open in Tab</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setGsaModal(null)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-obsidian border border-slate-border font-mono text-xs text-slate-steel hover:text-alabaster"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {gsaModal === 'journey' ? (
              <div className="flex items-center justify-center overflow-auto">
                <img
                  src="/certificates/gsa_sem1.jpeg"
                  alt="My Google Student Ambassador Sem 1 Journey"
                  className="max-h-[80vh] w-auto rounded-lg object-contain"
                />
              </div>
            ) : (
              <div className="flex-1 bg-obsidian p-3">
                <iframe
                  src="/certificates/gsa-certificate.pdf#navpanes=0&view=FitH"
                  title="Google Student Ambassador Certificate"
                  className="w-full h-full rounded border-0"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}