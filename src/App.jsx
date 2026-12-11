import React, { useState, useEffect } from 'react';
import HeroBento from './components/HeroBento';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import { Code2, Globe, Mail, Terminal, FileText, Search } from 'lucide-react';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);

      const sections = ['about', 'projects', 'certifications', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    const handleGlobalShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleGlobalShortcut);
    };
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-obsidian text-alabaster selection:bg-cyan-electric selection:text-obsidian">
      <header className="fixed top-0 inset-x-0 z-40 bg-obsidian/85 backdrop-blur-md border-b border-slate-border/70">
        {/* Scroll Progress Line */}
        <div
          className="h-[2px] bg-gradient-to-r from-cyan-electric via-amber-spark to-cyan-electric transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#about"
            className="flex items-center gap-2 font-mono text-sm font-semibold text-alabaster"
          >
            <Terminal className="w-4 h-4 text-cyan-electric" />
            <span>
              ayan<span className="text-cyan-electric">.dev</span>
            </span>
          </a>

          <nav className="flex items-center gap-4 sm:gap-6 font-mono text-xs">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition-colors ${
                  activeSection === item.id
                    ? 'text-cyan-electric font-semibold'
                    : 'text-slate-steel hover:text-alabaster'
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Quick Command Palette Button */}
            <button
              type="button"
              onClick={() => setIsCmdOpen(true)}
              className="hidden md:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-slate-midnight border border-slate-border text-slate-steel hover:border-cyan-electric hover:text-alabaster transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-cyan-electric" />
              <span>Quick Jump</span>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-obsidian border border-slate-border text-slate-steel">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setIsResumeOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-cyan-electric/10 border border-cyan-electric/40 text-cyan-electric hover:bg-cyan-electric hover:text-obsidian transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV</span>
            </button>
          </nav>
        </div>
      </header>

      <main>
        <HeroBento onOpenResume={() => setIsResumeOpen(true)} />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <footer className="border-t border-slate-border/70 bg-obsidian py-10 px-4 sm:px-8 mt-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-slate-steel">
            © 2026 Mohd Ayan Khan • Built with React & Tailwind CSS
          </p>

          <div className="flex items-center gap-5 font-mono text-xs text-slate-steel">
            <a
              href="https://github.com/Ayankhan5453"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-electric transition-colors"
            >
              <Terminal className="w-4 h-4 text-cyan-electric" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ayan-khan-58158730a"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-cyan-electric transition-colors"
            >
              <Globe className="w-4 h-4 text-cyan-electric" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://leetcode.com/u/ayankhan786/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber-spark transition-colors"
            >
              <Code2 className="w-4 h-4 text-amber-spark" />
              <span>LeetCode</span>
            </a>
            <a
              href="mailto:ayankhan17a@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-amber-spark transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />
    </div>
  );
}

export default App;