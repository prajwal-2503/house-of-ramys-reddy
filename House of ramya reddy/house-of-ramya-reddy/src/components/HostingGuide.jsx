import React from 'react';
import { Sparkles, Globe, ArrowRight, CheckCircle2, GitBranch, Terminal, ExternalLink, ShieldAlert } from 'lucide-react';

export default function HostingGuide() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 text-[#FDFBF7] space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 bg-[#2B0A11] border border-[#D4AF37] px-4 py-1.5 rounded-full">
          <Globe className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-xs uppercase tracking-widest text-[#F3E5AB] font-semibold">Free Vercel Deployment</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-gold-gradient">
          How to Host on Vercel for Free (Fixing 404 Errors)
        </h1>
        <p className="text-sm sm:text-base text-[#FDFBF7]/80 max-w-2xl mx-auto font-light">
          Deploy your luxury merchandise website to Vercel in less than 2 minutes at absolute zero cost.
        </p>
      </div>

      {/* 404 Explanation Box */}
      <div className="glass-card p-6 rounded-3xl border border-red-500/40 bg-red-950/20 space-y-3">
        <h4 className="font-serif font-bold text-[#F3E5AB] text-base flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-red-400" />
          <span>Why did the 404 NOT_FOUND error happen?</span>
        </h4>
        <p className="text-xs text-[#FDFBF7]/80 leading-relaxed">
          Because this is a Single Page Application (SPA), when you refresh the page or navigate directly, Vercel looks for a physical file on the server instead of loading React. We have already added a <code className="text-[#F3E5AB]">vercel.json</code> configuration file to your project to route all requests correctly to <code className="text-[#F3E5AB]">index.html</code>!
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Step 1 */}
        <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/40 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-[#AA820A] text-[#120306] flex items-center justify-center font-bold text-xl shadow-lg">
            1
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#F3E5AB] flex items-center space-x-2">
              <GitBranch className="w-5 h-5 text-[#D4AF37]" />
              <span>Push to GitHub</span>
            </h3>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              Create a new repository on GitHub (e.g. <code className="text-[#F3E5AB]">house-of-ramya-reddy</code>) and push your project folder code (including <code className="text-[#F3E5AB]">vercel.json</code>) into it.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/40 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-[#AA820A] text-[#120306] flex items-center justify-center font-bold text-xl shadow-lg">
            2
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#F3E5AB] flex items-center space-x-2">
              <Globe className="w-5 h-5 text-[#D4AF37]" />
              <span>Import to Vercel</span>
            </h3>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              Log in to <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-[#F3E5AB] underline">vercel.com</a> with your GitHub account, click &quot;Add New...&quot; -&gt; &quot;Project&quot;, and select your GitHub repository.
            </p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/40 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D4AF37] to-[#AA820A] text-[#120306] flex items-center justify-center font-bold text-xl shadow-lg">
            3
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-lg font-bold text-[#F3E5AB] flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <span>Instant Deploy</span>
            </h3>
            <p className="text-xs text-[#FDFBF7]/70 leading-relaxed">
              Vercel automatically detects Vite settings and reads your <code className="text-[#F3E5AB]">vercel.json</code> rewrites. Click &quot;Deploy&quot; and your store is live without any 404 errors!
            </p>
          </div>
        </div>

      </div>

      {/* Pro tip */}
      <div className="glass-card p-6 rounded-3xl border border-[#D4AF37]/40 bg-[#120306]/90 space-y-3">
        <h4 className="font-serif font-bold text-[#F3E5AB] text-base flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <span>Automatic Updates on Every Change</span>
        </h4>
        <p className="text-xs text-[#FDFBF7]/80 leading-relaxed">
          Whenever you update <code className="text-[#F3E5AB]">src/data/products.json</code> or add new dresses and push to GitHub, Vercel automatically rebuilds and updates your live store instantly at zero cost.
        </p>
      </div>

    </div>
  );
}
