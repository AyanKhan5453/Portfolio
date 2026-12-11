import React, { useState, useEffect } from 'react';
import {
  Search,
  FileText,
  FolderGit2,
  Award,
  Mail,
  Terminal,
  Globe,
  Code2,
  Check,
  X,
} from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, onOpenResume }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      label: 'View Resume / CV (PDF)',
      tag: 'Modal',
      icon: FileText,
      onSelect: () => {
        onClose();
        onOpenResume();
      },
    },
    {
      label: 'Copy Email (ayankhan17a@gmail.com)',
      tag: 'Action',
      icon: copied ? Check : Mail,
      onSelect: () => {
        navigator.clipboard.writeText('ayankhan17a@gmail.com');
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          onClose();
        }, 900);
      },
    },
    {
      label: 'Jump to Featured Projects',
      tag: 'Section',
      icon: FolderGit2,
      onSelect: () => {
        onClose();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Jump to Verified Certificates',
      tag: 'Section',
      icon: Award,
      onSelect: () => {
        onClose();
        document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      label: 'Open GitHub Profile (@Ayankhan5453)',
      tag: 'External',
      icon: Terminal,
      onSelect: () => {
        window.open('https://github.com/Ayankhan5453', '_blank');
        onClose();
      },
    },
    {
      label: 'Open LeetCode Profile (@ayankhan786)',
      tag: 'External',
      icon: Code2,
      onSelect: () => {
        window.open('https://leetcode.com/u/ayankhan786/', '_blank');
        onClose();
      },
    },
    {
      label: 'Open LinkedIn Profile',
      tag: 'External',
      icon: Globe,
      onSelect: () => {
        window.open('https://www.linkedin.com/in/ayan-khan-58158730a', '_blank');
        onClose();
      },
    },
  ];

  const filtered = actions.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-obsidian/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-slate-midnight border border-slate-border rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-border bg-obsidian">
          <Search className="w-4 h-4 text-cyan-electric shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or search (Resume, Projects, GitHub...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-alabaster placeholder:text-slate-steel focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-slate-steel hover:text-alabaster"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="text-center font-mono text-xs text-slate-steel py-6">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onSelect}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left hover:bg-obsidian border border-transparent hover:border-slate-border transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-cyan-electric group-hover:text-amber-spark transition-colors" />
                    <span className="text-sm text-alabaster">
                      {copied && item.label.includes('Copy Email')
                        ? 'Copied ayankhan17a@gmail.com!'
                        : item.label}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-obsidian border border-slate-border text-slate-steel">
                    {item.tag}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}