import React, { useState } from 'react';
import { Mail, Phone, Copy, Check, MapPin, Terminal, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null); // 'email' | 'phone' | null

  const emailAddress = 'ayankhan17a@gmail.com';
  const phoneNumber = '+91 7520363908';

  const handleCopy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="contact" className="bg-obsidian text-alabaster font-sans py-16 px-4 sm:px-8 flex justify-center">
      <div className="max-w-5xl w-full">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-electric uppercase tracking-wider mb-2">
            <Terminal className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>
          <h2 className="font-display text-3xl font-bold text-alabaster">
            Let’s Build Something Together
          </h2>
        </div>

        <div className="bg-slate-midnight border border-slate-border rounded-xl p-7 sm:p-8 transition-all duration-300 hover:border-cyan-electric/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-border/60">
            <div>
              <h3 className="font-display text-xl font-bold text-alabaster mb-1.5">
                Open for 2027 SWE Roles & Collaborations
              </h3>
              <p className="text-sm text-slate-steel max-w-2xl">
                Looking for a full-stack developer or Java engineer for graduate roles, internships, or technical collaborations? Reach out directly via email or phone.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-spark shrink-0">
              <MapPin className="w-4 h-4" />
              <span>Ghaziabad, Uttar Pradesh, India</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email Box */}
            <div className="p-4 rounded-lg bg-obsidian border border-slate-border flex items-center justify-between gap-3">
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-3 overflow-hidden group"
              >
                <span className="p-2.5 rounded-lg bg-cyan-electric/10 text-cyan-electric shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div className="overflow-hidden">
                  <p className="font-mono text-[11px] text-slate-steel">Email</p>
                  <p className="font-mono text-sm text-alabaster truncate group-hover:text-cyan-electric transition-colors">
                    {emailAddress}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(emailAddress, 'email')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors shrink-0 ${
                  copiedField === 'email'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-midnight text-cyan-electric border border-slate-border hover:border-cyan-electric'
                }`}
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Mobile Box */}
            <div className="p-4 rounded-lg bg-obsidian border border-slate-border flex items-center justify-between gap-3">
              <a
                href="tel:+917520363908"
                className="flex items-center gap-3 overflow-hidden group"
              >
                <span className="p-2.5 rounded-lg bg-amber-spark/10 text-amber-spark shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div className="overflow-hidden">
                  <p className="font-mono text-[11px] text-slate-steel">Mobile</p>
                  <p className="font-mono text-sm text-alabaster truncate group-hover:text-amber-spark transition-colors inline-flex items-center gap-1">
                    <span>{phoneNumber}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(phoneNumber, 'phone')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-mono text-xs transition-colors shrink-0 ${
                  copiedField === 'phone'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-midnight text-amber-spark border border-slate-border hover:border-amber-spark'
                }`}
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}