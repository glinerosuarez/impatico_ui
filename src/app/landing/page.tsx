"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight, BarChart3, MessageCircle, Layers, Shield, Users, Building,
  Globe, Search, TrendingUp, CheckCircle, ChevronRight, Sparkles,
  BookOpen, Target, Eye, Lightbulb, Network, Database
} from "lucide-react";
import { Logo } from "@/components/Logo";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <HeroSection />
      <LogoBar />
      <PillarsSection />
      <HowItWorksSection />
      <StakeholdersSection />
      <FeaturesGrid />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}

/* ─────────── NAV ─────────── */
function LandingNav() {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Logo size="lg" />
        <nav className="hidden md:flex items-center gap-8">
          <a href="#pillars" className="text-sm text-muted hover:text-foreground transition-colors">Platform</a>
          <a href="#how-it-works" className="text-sm text-muted hover:text-foreground transition-colors">How It Works</a>
          <a href="#stakeholders" className="text-sm text-muted hover:text-foreground transition-colors">Who It&apos;s For</a>
          <a href="#features" className="text-sm text-muted hover:text-foreground transition-colors">Features</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/" className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground transition-colors">
            Log in
          </Link>
          <Link href="/" className="px-5 py-2 text-sm font-medium bg-env text-white rounded-full hover:opacity-90 transition-opacity">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ─────────── HERO ─────────── */
function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-env/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-social/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gov/5 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 relative">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-env text-xs font-medium mb-8">
            <Sparkles size={14} />
            AI-Powered ESG Transparency Platform
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
            ESG data you can{" "}
            <span className="relative">
              <span className="text-env">trust</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
                <path d="M1 5.5C40 2 80 2 100 4C120 6 160 3 199 5.5" stroke="#0E6B4F" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
            ,{" "}
            <span className="text-social">dialogue</span> that matters,{" "}
            <span className="text-gov">accountability</span> for all.
          </h1>

          <p className="text-lg text-muted leading-relaxed max-w-2xl mx-auto mb-10">
            Impatico is the shared public infrastructure that connects businesses,
            organizations, and communities through verified ESG data, participatory
            accountability, and AI-powered insights.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-7 py-3 bg-env text-white rounded-full text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-env/20"
            >
              Explore the Platform <ArrowRight size={16} />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-7 py-3 bg-card text-foreground rounded-full text-sm font-semibold border border-border hover:border-accent transition-colors"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Platform preview */}
        <div className="mt-16 relative">
          <div className="bg-card rounded-2xl border border-border shadow-2xl shadow-black/5 overflow-hidden">
            <div className="bg-gray-50 border-b border-border px-4 py-2.5 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-white rounded-md px-4 py-1 text-xs text-muted border border-border">
                  app.impatico.org
                </div>
              </div>
            </div>
            <div className="p-6 bg-background">
              <div className="flex gap-4">
                {/* Mini sidebar */}
                <div className="w-48 space-y-3">
                  <div className="bg-card rounded-lg p-3 border border-border">
                    <div className="h-2 w-20 bg-accent rounded mb-2" />
                    <div className="space-y-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-accent" />
                          <div className="space-y-1 flex-1">
                            <div className="h-1.5 bg-accent rounded w-full" />
                            <div className="h-1.5 bg-accent/50 rounded w-2/3" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Mini feed */}
                <div className="flex-1 space-y-3">
                  <div className="bg-card rounded-lg p-4 border border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-200" />
                      <div className="space-y-1">
                        <div className="h-2 w-24 bg-accent rounded" />
                        <div className="h-1.5 w-16 bg-accent/50 rounded" />
                      </div>
                    </div>
                    <div className="space-y-1.5 mb-3">
                      <div className="h-1.5 bg-accent/60 rounded w-full" />
                      <div className="h-1.5 bg-accent/60 rounded w-5/6" />
                      <div className="h-1.5 bg-accent/60 rounded w-3/4" />
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-sm bg-env" />
                      <div className="w-3 h-3 rounded-sm bg-social" />
                      <div className="w-3 h-3 rounded-sm bg-gov" />
                    </div>
                  </div>
                  <div className="bg-card rounded-lg p-4 border border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-blue-200" />
                      <div className="space-y-1">
                        <div className="h-2 w-28 bg-accent rounded" />
                        <div className="h-1.5 w-20 bg-accent/50 rounded" />
                      </div>
                    </div>
                    <div className="space-y-1.5 mb-3">
                      <div className="h-1.5 bg-accent/60 rounded w-full" />
                      <div className="h-1.5 bg-accent/60 rounded w-4/5" />
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 h-20 bg-gradient-to-br from-emerald-100 to-blue-100 rounded" />
                      <div className="flex-1 h-20 bg-gradient-to-br from-amber-100 to-emerald-100 rounded" />
                    </div>
                  </div>
                </div>
                {/* Mini right sidebar */}
                <div className="w-48 space-y-3">
                  <div className="bg-card rounded-lg p-3 border border-border">
                    <div className="h-2 w-24 bg-accent rounded mb-2" />
                    <div className="space-y-2">
                      {[1,2,3].map(i => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-accent" />
                          <div className="h-1.5 bg-accent rounded flex-1" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── LOGO BAR ─────────── */
function LogoBar() {
  const partners = [
    "UN Global Compact", "Global Reporting Initiative", "World Benchmarking Alliance",
    "UCLA Open for Good", "OpenEarth Foundation"
  ];
  return (
    <section className="border-y border-border bg-card/50 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-xs text-muted font-medium tracking-wider uppercase mb-6">
          Aspirational Partners & Ecosystem
        </p>
        <div className="flex items-center justify-center gap-10 flex-wrap">
          {partners.map((name) => (
            <span key={name} className="text-sm font-medium text-muted/60 hover:text-muted transition-colors">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── THREE PILLARS ─────────── */
function PillarsSection() {
  const pillars = [
    {
      icon: Database,
      title: "Data",
      subtitle: "AI-Powered Analytics",
      color: "text-env",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      description: "AI aggregates public ESG data from sustainability reports, certifications, ratings, financial disclosures, and research databases into structured company profiles.",
      features: ["ESG Report Cards", "Benchmarking Tools", "Verified Data Dashboards", "Knowledge Graphs"],
    },
    {
      icon: MessageCircle,
      title: "Dialogue",
      subtitle: "Multi-Stakeholder Discourse",
      color: "text-social",
      bg: "bg-blue-50",
      border: "border-blue-200",
      description: "A community-driven layer where businesses, experts, and consumers engage in transparent conversations about corporate sustainability performance.",
      features: ["User Reviews & Ratings", "Expert Voices", "Group Discussions", "Peer Learning"],
    },
    {
      icon: Layers,
      title: "Design",
      subtitle: "Interactive Experience",
      color: "text-gov",
      bg: "bg-amber-50",
      border: "border-amber-200",
      description: "A familiar, social-network-style experience that makes complex ESG data intuitive and accessible for every type of stakeholder.",
      features: ["Company Profiles", "Social Feed", "Search & Discovery", "Opportunity Board"],
    },
  ];

  return (
    <section id="pillars" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Built on Three Pillars</h2>
          <p className="text-muted max-w-xl mx-auto">
            Impatico uniquely combines AI-powered data, participatory dialogue,
            and intuitive design into a single ESG transparency platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`bg-card rounded-2xl border ${pillar.border} p-7 hover:shadow-lg transition-shadow`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${pillar.bg} mb-5`}>
                  <Icon size={24} className={pillar.color} />
                </div>
                <h3 className="text-lg font-bold mb-1">{pillar.title}</h3>
                <p className={`text-xs font-medium ${pillar.color} mb-3`}>{pillar.subtitle}</p>
                <p className="text-sm text-muted leading-relaxed mb-5">{pillar.description}</p>
                <ul className="space-y-2">
                  {pillar.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs">
                      <CheckCircle size={14} className={pillar.color} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── HOW IT WORKS ─────────── */
function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      icon: Database,
      title: "AI Aggregates Data",
      description: "Our AI ingests publicly available ESG data from sustainability reports, certifications, ratings, pledges, and news sources across thousands of companies.",
    },
    {
      step: "02",
      icon: Layers,
      title: "Profiles Are Generated",
      description: "Structured company profiles are created with dashboards summarizing sustainability performance across environmental, social, and governance dimensions.",
    },
    {
      step: "03",
      icon: Shield,
      title: "Stakeholders Verify",
      description: "Companies, certifying bodies, and third-party stakeholders validate claims through participatory verification, creating source-linked records.",
    },
    {
      step: "04",
      icon: Users,
      title: "Community Engages",
      description: "Users review companies, join expert groups, follow sustainability voices, and participate in peer learning — all within a social, accessible interface.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-card/50 border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">How Impatico Works</h2>
          <p className="text-muted max-w-xl mx-auto">
            From raw data to community accountability in four steps.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.step} className="relative">
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 left-[calc(100%_-_12px)] w-[calc(100%_-_44px)] h-0.5 bg-accent z-0">
                    <ChevronRight size={14} className="absolute -right-2 -top-[5px] text-accent" />
                  </div>
                )}
                <div className="bg-card rounded-2xl border border-border p-6 relative z-10">
                  <span className="text-3xl font-bold text-accent">{step.step}</span>
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-50 ml-3 mb-4">
                    <Icon size={20} className="text-env" />
                  </div>
                  <h3 className="text-sm font-bold mb-2">{step.title}</h3>
                  <p className="text-xs text-muted leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── STAKEHOLDERS ─────────── */
function StakeholdersSection() {
  const stakeholders = [
    {
      icon: Building,
      title: "Businesses",
      description: "Integrated ESG data, benchmarking, strategy alignment, and credibility with consumers and investors.",
      stat: "$20K–$50K/yr",
      statLabel: "Membership tier",
    },
    {
      icon: Globe,
      title: "Organizations",
      description: "Data depth and ecosystem reach for nonprofits, foundations, academic institutions, and government agencies.",
      stat: "$5K–$30K/yr",
      statLabel: "Membership tier",
    },
    {
      icon: BookOpen,
      title: "Professionals",
      description: "Research tools, networking, and verified data access for consultants, analysts, and ESG practitioners.",
      stat: "$3K/yr",
      statLabel: "Membership tier",
    },
    {
      icon: Users,
      title: "Communities",
      description: "Tools and access to meaningfully evaluate corporate sustainability claims and hold companies accountable.",
      stat: "Free",
      statLabel: "Open access",
    },
  ];

  return (
    <section id="stakeholders" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Built for Every Stakeholder</h2>
          <p className="text-muted max-w-xl mx-auto">
            Impatico serves as shared public infrastructure connecting all participants in the sustainability ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stakeholders.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-shadow group">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={22} className="text-env" />
                </div>
                <h3 className="text-sm font-bold mb-2">{s.title}</h3>
                <p className="text-xs text-muted leading-relaxed mb-4">{s.description}</p>
                <div className="pt-4 border-t border-border">
                  <p className="text-lg font-bold text-env">{s.stat}</p>
                  <p className="text-xs text-muted">{s.statLabel}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── FEATURES GRID ─────────── */
function FeaturesGrid() {
  const features = [
    { icon: BarChart3, title: "ESG Report Cards", description: "AI-generated sustainability report cards with verified data from multiple sources." },
    { icon: Search, title: "Smart Search", description: "AI-powered search across companies, ESG topics, and sustainability metrics." },
    { icon: Shield, title: "Transparency Badges", description: "Tiered transparency certifications based on disclosure quality and verification." },
    { icon: TrendingUp, title: "Benchmarking", description: "Compare companies against industry peers on ESG transparency and performance." },
    { icon: Eye, title: "Participatory Verification", description: "Crowdsourced accountability where stakeholders validate corporate claims." },
    { icon: Network, title: "Knowledge Graphs", description: "Structured relationships between companies, certifications, and ESG metrics." },
    { icon: Target, title: "Goal Tracking", description: "Monitor corporate sustainability goals, timelines, and accomplishments." },
    { icon: Lightbulb, title: "Opportunity Board", description: "Discover ESG jobs, fellowships, programs, and events in one place." },
  ];

  return (
    <section id="features" className="py-24 bg-card/50 border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Platform Features</h2>
          <p className="text-muted max-w-xl mx-auto">
            Everything you need to understand, track, and improve corporate sustainability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-card rounded-xl border border-border p-5 hover:border-accent transition-colors">
                <Icon size={20} className="text-env mb-3" />
                <h3 className="text-sm font-semibold mb-1">{f.title}</h3>
                <p className="text-xs text-muted leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── TESTIMONIALS ─────────── */
function TestimonialsSection() {
  const quotes = [
    {
      text: "Impatico fills a gap that no existing tool addresses — combining AI-powered data synthesis with participatory stakeholder verification.",
      author: "ESG Industry Analyst",
      role: "Market Research",
    },
    {
      text: "The platform makes complex sustainability data accessible and actionable for every stakeholder, from boardrooms to communities.",
      author: "Sustainability Director",
      role: "Fortune 500 Company",
    },
    {
      text: "What sets Impatico apart is the community layer — crowdsourced accountability creates a new standard of transparency.",
      author: "Impact Investor",
      role: "Venture Capital",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">What People Are Saying</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <div key={i} className="bg-card rounded-2xl border border-border p-6">
              <div className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="#D97706">
                    <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-muted leading-relaxed italic mb-5">&ldquo;{q.text}&rdquo;</p>
              <div className="border-t border-border pt-4">
                <p className="text-sm font-semibold">{q.author}</p>
                <p className="text-xs text-muted">{q.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── CTA ─────────── */
function CTASection() {
  return (
    <section className="py-24 bg-card/50 border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative bg-gradient-to-br from-env to-emerald-700 rounded-3xl p-12 md:p-16 text-center overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-6 right-12 w-20 h-20 rounded-full bg-white/10" />
          <div className="absolute bottom-8 left-16 w-14 h-14 rounded-full bg-white/10" />
          <div className="absolute top-1/2 right-1/4 w-8 h-8 rounded bg-white/5 rotate-45" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to see ESG differently?
            </h2>
            <p className="text-emerald-100 max-w-xl mx-auto mb-8">
              Join the platform that&apos;s making corporate sustainability transparent,
              participatory, and accessible for everyone.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white text-env rounded-full text-sm font-semibold hover:bg-emerald-50 transition-colors"
              >
                Explore the Platform <ArrowRight size={16} />
              </Link>
              <a
                href="#pillars"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white/10 text-white rounded-full text-sm font-semibold border border-white/20 hover:bg-white/20 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── FOOTER ─────────── */
function Footer() {
  return (
    <footer className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <Logo size="md" />
            <p className="text-xs text-muted mt-3 leading-relaxed">
              AI-powered multi-stakeholder platform for ESG transparency and accountability.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2">
              {["Feed", "Search", "Company Profiles", "Opportunities"].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-xs text-muted hover:text-foreground transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4">Resources</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Documentation", "API"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs text-muted hover:text-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-xs text-muted hover:text-foreground transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">&copy; 2026 Impatico. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted">Built with</span>
            <svg width="10" height="10" viewBox="0 0 20 20">
              <polygon points="10,2 18,18 2,18" fill="#D97706" />
            </svg>
            <svg width="10" height="10" viewBox="0 0 20 20">
              <circle cx="10" cy="5" r="4.5" fill="#0E6B4F" /><circle cx="5" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="15" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="10" cy="15" r="4.5" fill="#0E6B4F" />
            </svg>
            <svg width="10" height="10" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="8" fill="#3B5FA0" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
