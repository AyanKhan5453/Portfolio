import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Code2, Layers, ArrowUpRight, Gamepad2 } from 'lucide-react';
import SimonModal from './SimonModal';
import SpotlightCard from './SpotlightCard';

export default function Projects() {
  const [isSimonOpen, setIsSimonOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const projects = [
    {
      title: 'WanderLust',
      category: 'Full-Stack',
      subtitle: 'Full-Stack Airbnb-Style Accommodation Platform',
      description:
        'A full-stack property rental platform allowing users to browse, book, and list properties with responsive UI components across devices.',
      highlights: [
        'Architected RESTful MVC backend with Node.js, Express.js, and MongoDB',
        'Designed responsive UI components and server-rendered templates for seamless user experience',
      ],
      stack: ['MongoDB', 'Express.js', 'Node.js', 'JavaScript', 'HTML / CSS'],
      githubUrl: 'https://github.com/Ayankhan5453',
      liveUrl: 'https://majorproject-jn2q.onrender.com',
      badge: 'Featured Build',
    },
    {
      title: 'Smart Tourism Safety System',
      category: 'AI & Systems',
      subtitle: 'AI Anomaly Detection, Geofencing & Blockchain',
      description:
        'Real-time tourist monitoring and safety platform integrating geofencing alerts, AI-driven anomaly detection, and decentralized ledger logging.',
      highlights: [
        'Designed and built a responsive admin dashboard to visualize real-time tracking metrics and system alerts',
        'Collaborated on system architecture for seamless frontend data binding with backend anomaly detection',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL'],
      githubUrl: 'https://github.com/Ayankhan5453',
      liveUrl: '#',
      badge: 'Featured Build',
    },
    {
      title: 'Simon Says Game',
      category: 'Interactive JS',
      subtitle: 'My First Code • Interactive Pattern Memory Web App',
      description:
        'My very first web development project—a browser-based Simon Says memory game featuring progressive color sequence generation, level tracking, and instant visual feedback.',
      highlights: [
        'Implemented dynamic DOM event handling and state-driven array sequence validation',
        'Built responsive color flash cues and keyboard/click controls for smooth gameplay',
      ],
      stack: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: 'https://github.com/Ayankhan5453',
      liveUrl: '#',
      badge: 'First Project',
      isPlayableSimon: true,
    },
  ];

  const filters = ['All', 'Full-Stack', 'AI & Systems', 'Interactive JS'];
  const visibleProjects =
    selectedFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="bg-obsidian text-alabaster font-sans py-16 px-4 sm:px-8 flex justify-center">
      <div className="max-w-5xl w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-electric uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              <span>Selected Engineering Work</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-alabaster">
              Featured Projects
            </h2>
          </div>

          {/* Interactive Filter Bar */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-midnight p-1.5 rounded-xl border border-slate-border">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all ${
                  selectedFilter === filter
                    ? 'bg-cyan-electric text-obsidian font-semibold shadow-sm'
                    : 'text-slate-steel hover:text-alabaster'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project, idx) => (
            <SpotlightCard
              key={project.title}
              delay={idx * 80}
              enableTilt={true}
              className={`bg-slate-midnight/90 backdrop-blur-sm border border-slate-border rounded-xl p-7 flex flex-col justify-between hover:border-cyan-electric/60 ${
                idx === 0 && selectedFilter === 'All' ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-lg bg-cyan-electric/10 text-cyan-electric">
                      <FolderGit2 className="w-5 h-5" />
                    </span>
                    {project.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-spark/10 border border-amber-spark/30 font-mono text-[11px] text-amber-spark">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-slate-steel">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Repository"
                      className="hover:text-cyan-electric transition-colors"
                    >
                      <Code2 className="w-5 h-5" />
                    </a>

                    {project.isPlayableSimon && (
                      <button
                        type="button"
                        onClick={() => setIsSimonOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-cyan-electric/10 border border-cyan-electric/40 font-mono text-xs text-cyan-electric hover:bg-cyan-electric hover:text-obsidian hover:scale-105 transition-all"
                      >
                        <Gamepad2 className="w-3.5 h-3.5" />
                        <span>Play Live</span>
                      </button>
                    )}

                    {project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-spark/10 border border-amber-spark/30 font-mono text-xs text-amber-spark hover:bg-amber-spark hover:text-obsidian hover:scale-105 transition-all"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold text-alabaster mb-1">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-cyan-electric mb-4">
                  {project.subtitle}
                </p>
                <p className="text-slate-steel text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-alabaster/90">
                      <span className="text-amber-spark font-mono mt-0.5">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-border/60">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded bg-obsidian border border-slate-border font-mono text-[11px] text-slate-steel hover:border-cyan-electric/50 hover:text-alabaster transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-8 text-right">
          <a
            href="https://github.com/Ayankhan5453"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-slate-steel hover:text-cyan-electric transition-colors inline-flex items-center gap-1.5"
          >
            <span>Explore more repositories on GitHub (@Ayankhan5453)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <SimonModal isOpen={isSimonOpen} onClose={() => setIsSimonOpen(false)} />
    </section>
  );
}