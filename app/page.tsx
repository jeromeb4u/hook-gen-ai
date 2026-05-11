'use client';

import { useState } from 'react';
import {
  Zap,
  Library,
  TrendingUp,
  RefreshCw,
  AlertTriangle,
  History,
  Sparkles,
  ChevronRight,
  Menu,
  X,
  Check,
  ArrowRight,
  Video,
  Users,
  BarChart3,
} from 'lucide-react';

// ── Mock hook data ────────────────────────────────────────────────────────────
const MOCK_HOOKS = [
  { type: 'Open Loop', tagColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30', score: 94, hook: "I found something shocking in my backyard — and almost deleted this" },
  { type: 'Pattern Interrupt', tagColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', score: 89, hook: "Wait... that's not how you spell it? 🤯" },
  { type: 'Curiosity Gap', tagColor: 'bg-green-500/20 text-green-400 border-green-500/30', score: 91, hook: "99% of people don't know this one trick for better hooks" },
  { type: 'Emotion Flip', tagColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30', score: 87, hook: "I thought I was bad at this... until I tried this ONE thing" },
  { type: 'Open Loop', tagColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30', score: 86, hook: "They said it couldn't be done. Here's what happened next" },
  { type: 'Pattern Interrupt', tagColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', score: 93, hook: "POV: You just discovered the fastest way to go viral" },
  { type: 'Curiosity Gap', tagColor: 'bg-green-500/20 text-green-400 border-green-500/30', score: 88, hook: "Nobody talks about this... but it changes everything" },
  { type: 'Emotion Flip', tagColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30', score: 82, hook: "I cringe every time I watch my old videos — until this" },
  { type: 'Open Loop', tagColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30', score: 90, hook: "My followers noticed something I didn't tell them" },
  { type: 'Pattern Interrupt', tagColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', score: 95, hook: "This is not a drill. What you're about to see is real." },
  { type: 'Curiosity Gap', tagColor: 'bg-green-500/20 text-green-400 border-green-500/30', score: 84, hook: "I tested 100 hooks — this one blew everything out of the water" },
  { type: 'Emotion Flip', tagColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30', score: 91, hook: "I almost quit... then something happened that saved my channel" },
  { type: 'Open Loop', tagColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30', score: 88, hook: "The moment he said this, I knew my life was about to change" },
  { type: 'Pattern Interrupt', tagColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', score: 87, hook: "Stop scrolling. What you're looking at is 100% real." },
  { type: 'Curiosity Gap', tagColor: 'bg-green-500/20 text-green-400 border-green-500/30', score: 92, hook: "Most creators skip this step — big mistake" },
  { type: 'Emotion Flip', tagColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30', score: 85, hook: "I was embarrassed to post this... then it hit 1M views" },
  { type: 'Open Loop', tagColor: 'bg-pink-500/20 text-pink-400 border-pink-500/30', score: 89, hook: "She never told anyone about this — until now" },
  { type: 'Pattern Interrupt', tagColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', score: 94, hook: "This isn't a prank — 10M people fell for it" },
  { type: 'Curiosity Gap', tagColor: 'bg-green-500/20 text-green-400 border-green-500/30', score: 83, hook: "The secret to going viral isn't what you think" },
  { type: 'Emotion Flip', tagColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30', score: 90, hook: "I can't believe I wasted 6 months doing it wrong" },
];

const FEATURES = [
  { icon: Sparkles, title: '20 Hooks Per Topic', desc: 'Get 20 highly differentiated options — not 5 mediocre ones.' },
  { icon: Library, title: 'Hook Type Library', desc: 'Open loops, pattern interrupts, curiosity gaps, emotion flips.' },
  { icon: TrendingUp, title: 'Watch-Through Prediction', desc: 'Every hook scored on predicted retention before you commit.' },
  { icon: RefreshCw, title: 'Open Loop Generator', desc: 'Craft setups that force viewers to wait for the payoff.' },
  { icon: AlertTriangle, title: 'Pattern Interrupt Library', desc: 'Visual and audio jolts that make scrollers stop in their tracks.' },
  { icon: History, title: 'Hook History & A/B', desc: 'Track what works, compare variants, optimize over time.' },
];

const TESTIMONIALS = [
  { name: 'Mia Chen', handle: '@miachen', quote: 'I used to spend hours on hooks. Now I generate 20 in 30 seconds and pick the best.', metric: '+41% retention' },
  { name: 'Jordan Rae', handle: '@jordanrae', quote: "My avg watch time went from 18s to 34s. HookGenAI is my secret weapon now.", metric: '+89% watch time' },
  { name: 'Devon Park', handle: '@devonpark', quote: "The A/B testing feature alone paid for the subscription 10x over.", metric: '+67% click rate' },
];

// ── HookCard ─────────────────────────────────────────────────────────────────
function HookCard({ hook, index }: { hook: typeof MOCK_HOOKS[0]; index: number }) {
  const pct = hook.score;
  const barColor = pct >= 90 ? 'bg-pink-500' : pct >= 80 ? 'bg-cyan-500' : 'bg-green-500';
  return (
    <div
      className="animate-fade-up rounded-xl border border-[#1f1f1f] bg-[#141414] p-4 flex flex-col gap-3"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both', opacity: 0 }}
    >
      <p className="text-sm font-medium leading-snug text-white">{hook.hook}</p>
      <div className="flex items-center justify-between">
        <span className={`text-xs px-2 py-0.5 rounded-full border ${hook.tagColor}`}>{hook.type}</span>
        <span className="text-xs text-[#666666]">WT: {pct}%</span>
      </div>
      <div className="w-full h-1.5 bg-[#1f1f1f] rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ── Skeleton card ──────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="rounded-xl border border-[#1f1f1f] bg-[#141414] p-4 flex flex-col gap-3">
      <div className="skeleton h-4 rounded w-3/4" />
      <div className="skeleton h-3 rounded w-1/3" />
      <div className="skeleton h-1.5 rounded-full w-full" />
    </div>
  );
}

// ── NavBar ────────────────────────────────────────────────────────────────────
function NavBar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 border-b border-[#1f1f1f] bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Zap className="w-5 h-5 text-[#ff0080]" fill="#ff0080" />
          <span className="font-bold text-lg text-white">HookGen<span className="text-[#ff0080]">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-[#666666]">
          <a href="#hooks" className="hover:text-white transition-colors">Hooks</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-white transition-colors">Login</a>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg bg-[#ff0080] text-white text-sm font-semibold hover:bg-[#ff0080]/90 transition-colors">
            Try Free
          </button>
        </div>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#141414] border-t border-[#1f1f1f] px-6 py-4 flex flex-col gap-4">
          <a href="#hooks" className="text-sm text-[#666666] hover:text-white" onClick={() => setOpen(false)}>Hooks</a>
          <a href="#features" className="text-sm text-[#666666] hover:text-white" onClick={() => setOpen(false)}>Features</a>
          <a href="#pricing" className="text-sm text-[#666666] hover:text-white" onClick={() => setOpen(false)}>Pricing</a>
          <a href="#" className="text-sm text-[#666666] hover:text-white">Login</a>
          <button className="px-4 py-2 rounded-lg bg-[#ff0080] text-white text-sm font-semibold w-fit">Try Free</button>
        </div>
      )}
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="py-24 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#ff0080]/30 bg-[#ff0080]/10 text-[#ff0080] text-xs font-medium mb-6">
          <Zap className="w-3 h-3" /> AI-Powered Hook Generator
        </div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          First 2 seconds. <br />
          <span className="bg-gradient-to-r from-[#ff0080] to-[#00f2ea] bg-clip-text text-transparent">Generated.</span>
        </h1>
        <p className="text-lg text-[#666666] max-w-2xl mx-auto mb-10">
          90% of viewers leave in the first 2 seconds. HookGenAI generates 20 scroll-stopping hook options — open loops, pattern interrupts, curiosity gaps — all scored for predicted watch-through rate.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#hooks" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff0080] text-white font-semibold hover:bg-[#ff0080]/90 transition-colors pulse-glow">
            Generate Hooks Free <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#features" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#1f1f1f] text-white font-semibold hover:border-[#ff0080]/50 transition-colors">
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
}

// ── Hook Demo ─────────────────────────────────────────────────────────────────
function HookDemo() {
  const [generating, setGenerating] = useState(false);
  const [shown, setShown] = useState(false);
  const [input, setInput] = useState('');

  const handleGenerate = () => {
    if (!input.trim()) return;
    setGenerating(true);
    setShown(false);
    setTimeout(() => {
      setGenerating(false);
      setShown(true);
    }, 1800);
  };

  return (
    <section id="hooks" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Try It — Right Now</h2>
          <p className="text-[#666666]">Enter your video topic. Get 20 hooks scored for retention.</p>
        </div>
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your video topic or draft content..."
              className="flex-1 px-4 py-3 rounded-xl bg-[#141414] border border-[#1f1f1f] text-white placeholder-[#666666] text-sm focus:outline-none focus:border-[#ff0080] transition-colors"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={generating || !input.trim()}
              className="px-5 py-3 rounded-xl bg-[#ff0080] text-white font-semibold text-sm hover:bg-[#ff0080]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {generating ? (
                <><span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Generating</>
              ) : (
                <><Sparkles className="w-4 h-4" /> Generate</>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {generating
            ? Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={i} />)
            : shown
              ? MOCK_HOOKS.map((h, i) => <HookCard key={i} hook={h} index={i} />)
              : null}
        </div>

        {!generating && !shown && (
          <p className="text-center text-[#666666] text-sm mt-8">Enter a topic above to see 20 hooks</p>
        )}
      </div>
    </section>
  );
}

// ── Features ─────────────────────────────────────────────────────────────────
function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-[#141414]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to hook them</h2>
          <p className="text-[#666666]">Six tools built into one focused workflow.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <div key={i} className="border border-[#1f1f1f] rounded-2xl p-6 bg-[#0a0a0a] hover:border-[#ff0080]/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#ff0080]/10 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-[#ff0080]" />
              </div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── How It Works ──────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { num: '01', title: 'Enter Your Topic', desc: 'Type your video idea, draft, or just a keyword. The more context, the better the hooks.' },
    { num: '02', title: 'AI Generates 20 Hooks', desc: 'Our model produces 20 differentiated options across open loops, pattern interrupts, curiosity gaps, and emotion flips.' },
    { num: '03', title: 'Pick & Film', desc: 'Pick your hook, film your video, and watch your retention climb.' },
  ];
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-[#666666]">Three steps to hooks that actually work.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-6xl font-bold text-[#ff0080]/20 mb-4">{s.num}</div>
              <h3 className="font-semibold text-white text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-[#666666] leading-relaxed">{s.desc}</p>
              {i < 2 && (
                <div className="hidden md:block absolute mt-[-2rem] right-0 text-[#1f1f1f]">
                  <ArrowRight className="w-6 h-6 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Stats ─────────────────────────────────────────────────────────────────────
function Stats() {
  return (
    <section className="py-16 px-6 border-y border-[#1f1f1f]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {[
          { icon: Users, value: '50K+', label: 'Creators' },
          { icon: Video, value: '2M+', label: 'Hooks Generated' },
          { icon: BarChart3, value: '47%', label: 'Avg Retention Uplift' },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <stat.icon className="w-6 h-6 text-[#ff0080] mb-1" />
            <span className="text-4xl font-bold bg-gradient-to-r from-[#ff0080] to-[#00f2ea] bg-clip-text text-transparent">{stat.value}</span>
            <span className="text-[#666666] text-sm">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Testimonials ──────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section className="py-20 px-6 bg-[#141414]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Creators love it</h2>
          <p className="text-[#666666]">Real results from real creators.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="border border-[#1f1f1f] rounded-2xl p-6 bg-[#0a0a0a]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff0080] to-[#00f2ea] flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{t.name}</p>
                  <p className="text-xs text-[#666666]">{t.handle}</p>
                </div>
              </div>
              <p className="text-sm text-[#aaa] mb-4 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00c853]/10 border border-[#00c853]/20">
                <TrendingUp className="w-3 h-3 text-[#00c853]" />
                <span className="text-xs text-[#00c853] font-medium">{t.metric}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ───────────────────────────────────────────────────────────────────
function Pricing() {
  const tiers = [
    { name: 'Free', price: '$0', period: '/mo', hooks: '5 hooks/mo', features: ['Basic hook generation', 'Open loop & curiosity gap types', 'Watch-through scores'], cta: 'Get Started', highlight: false },
    { name: 'Starter', price: '$0', period: '/mo', hooks: '20 hooks/mo', features: ['All hook types (4 categories)', 'Pattern interrupts', 'Emotion flips', 'Export to clipboard'], cta: 'Start Free', highlight: false },
    { name: 'Growth', price: '$15', period: '/mo', hooks: 'Unlimited hooks', features: ['Everything in Starter', 'Hook history & favorites', 'A/B hook testing', 'Priority generation', 'Bulk export'], cta: 'Try Growth', highlight: true },
  ];
  return (
    <section id="pricing" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple pricing</h2>
          <p className="text-[#666666]">Start free. Scale when you're ready.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <div key={i} className={`rounded-2xl border p-6 flex flex-col gap-4 ${t.highlight ? 'border-[#ff0080] bg-[#ff0080]/5 relative' : 'border-[#1f1f1f] bg-[#141414]'}`}>
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#ff0080] text-white text-xs font-semibold">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className="font-semibold text-white mb-1">{t.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{t.price}</span>
                  <span className="text-[#666666] text-sm">{t.period}</span>
                </div>
                <p className="text-sm text-[#ff0080] mt-1">{t.hooks}</p>
              </div>
              <div className="border-t border-[#1f1f1f] pt-4 flex flex-col gap-2">
                {t.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-2 text-sm text-[#aaa]">
                    <Check className="w-4 h-4 text-[#00c853]" /> {f}
                  </div>
                ))}
              </div>
              <button className={`mt-auto py-2.5 rounded-xl font-semibold text-sm transition-colors ${t.highlight ? 'bg-[#ff0080] text-white hover:bg-[#ff0080]/90' : 'bg-[#1f1f1f] text-white hover:bg-[#2a2a2a]'}`}>
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-[#141414] to-[#0a0a0a]">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to stop losing viewers in 2 seconds?</h2>
        <p className="text-[#666666] mb-8">Join 50,000+ creators generating hooks that actually work.</p>
        <div className="flex gap-3 max-w-md mx-auto">
          <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl bg-[#141414] border border-[#1f1f1f] text-white placeholder-[#666666] text-sm focus:outline-none focus:border-[#ff0080] transition-colors" />
          <button className="px-5 py-3 rounded-xl bg-[#ff0080] text-white font-semibold text-sm hover:bg-[#ff0080]/90 transition-colors whitespace-nowrap">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-[#1f1f1f] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-[#ff0080]" fill="#ff0080" />
          <span className="font-bold text-sm text-white">HookGenAI</span>
        </div>
        <div className="flex items-center gap-6 text-xs text-[#666666]">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">TikTok</a>
        </div>
        <p className="text-xs text-[#666666]">&copy; 2026 HookGenAI. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Page() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <HookDemo />
      <Features />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}