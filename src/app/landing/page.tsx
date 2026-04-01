"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BarChart3, MessageCircle, Layers, Shield, Users, Building,
  Globe, Search, TrendingUp, CheckCircle, ChevronRight, Sparkles,
  BookOpen, Target, Eye, Lightbulb, Network, Database, Heart
} from "lucide-react";
import { Logo } from "@/components/Logo";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <HeroSection />
      <LogoBar />
      <ImpactAreas />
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
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold text-white">Impatico</span>
          <div className="flex items-center gap-1">
            <svg width={16} height={16} viewBox="0 0 20 20"><polygon points="10,2 18,18 2,18" fill="#D97706" /></svg>
            <svg width={16} height={16} viewBox="0 0 20 20"><circle cx="10" cy="5" r="4.5" fill="#0E6B4F" /><circle cx="5" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="15" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="10" cy="15" r="4.5" fill="#0E6B4F" /></svg>
            <svg width={16} height={16} viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#3B5FA0" /></svg>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#impact" className="text-sm text-white/70 hover:text-white transition-colors">Impact</a>
          <a href="#pillars" className="text-sm text-white/70 hover:text-white transition-colors">Platform</a>
          <a href="#how-it-works" className="text-sm text-white/70 hover:text-white transition-colors">How It Works</a>
          <a href="#stakeholders" className="text-sm text-white/70 hover:text-white transition-colors">Who It&apos;s For</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors">
            Log in
          </Link>
          <Link href="/" className="px-5 py-2 text-sm font-medium bg-white text-foreground rounded-full hover:bg-white/90 transition-colors">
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
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/landing/hero.jpg"
        alt="Lush green forest landscape"
        fill
        className="object-cover"
        priority
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium mb-8">
          <Sparkles size={14} />
          AI-Powered ESG Transparency Platform
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight text-white mb-6">
          Transparency for<br />
          a sustainable world
        </h1>

        <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto mb-10">
          Impatico connects businesses, organizations, and communities through
          verified ESG data, participatory accountability, and AI-powered insights.
        </p>

        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-foreground rounded-full text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            Explore the Platform <ArrowRight size={16} />
          </Link>
          <a
            href="#impact"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-semibold border border-white/20 hover:bg-white/20 transition-colors"
          >
            Our Impact
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-white/50">Scroll to explore</span>
        <div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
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
    <section className="border-b border-border bg-card py-10">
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

/* ─────────── IMPACT AREAS (Autodesk-style alternating image+text) ─────────── */
function ImpactAreas() {
  const areas = [
    {
      tag: "Environmental",
      tagColor: "bg-emerald-100 text-env border-emerald-200",
      title: "Data-driven climate accountability",
      description: "Our AI aggregates environmental data from sustainability reports, carbon disclosures, and climate pledges — giving stakeholders a clear, verified picture of corporate impact on the planet.",
      stat: "$40T+",
      statLabel: "Global ESG assets by 2030",
      image: "/landing/wind-turbines.jpg",
      imageAlt: "Wind turbines at sunset representing clean energy transition",
    },
    {
      tag: "Social",
      tagColor: "bg-blue-100 text-social border-blue-200",
      title: "Empowering communities with transparency",
      description: "Impatico gives consumers, workers, and communities the tools to evaluate corporate social impact — from labor practices and supply chain ethics to DEI commitments and community investment.",
      stat: "5",
      statLabel: "Stakeholder groups served",
      image: "/landing/community.jpg",
      imageAlt: "Community members collaborating on sustainability initiatives",
    },
    {
      tag: "Governance",
      tagColor: "bg-amber-100 text-gov border-amber-200",
      title: "Rebuilding trust in corporate leadership",
      description: "Through participatory verification and crowdsourced reviews, Impatico creates a new standard of governance transparency — where claims are checked, rated, and discussed by the stakeholders who matter most.",
      stat: "200+",
      statLabel: "ESG metrics tracked",
      image: "/landing/meeting.jpg",
      imageAlt: "Diverse team in a collaborative meeting about ESG strategy",
    },
  ];

  return (
    <section id="impact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Impact Opportunity Areas</h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Driving transparency across the three pillars of ESG.
          </p>
        </div>

        <div className="space-y-32">
          {areas.map((area, i) => (
            <div
              key={area.tag}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12 md:gap-16`}
            >
              {/* Image */}
              <div className="flex-1 w-full">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
                  <Image
                    src={area.image}
                    alt={area.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1 w-full">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mb-4 ${area.tagColor}`}>
                  {area.tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-4">{area.title}</h3>
                <p className="text-muted leading-relaxed mb-6">{area.description}</p>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold text-env">{area.stat}</span>
                  <span className="text-sm text-muted pb-1">{area.statLabel}</span>
                </div>
              </div>
            </div>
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
      image: "/landing/data-team.jpg",
      imageAlt: "Team working with data analytics",
      description: "AI aggregates public ESG data from sustainability reports, certifications, ratings, and research databases into structured company profiles.",
      features: ["ESG Report Cards", "Benchmarking Tools", "Verified Data Dashboards", "Knowledge Graphs"],
    },
    {
      icon: MessageCircle,
      title: "Dialogue",
      subtitle: "Multi-Stakeholder Discourse",
      color: "text-social",
      bg: "bg-blue-50",
      border: "border-blue-200",
      image: "/landing/hands-plant.jpg",
      imageAlt: "Hands holding a growing plant",
      description: "A community-driven layer where businesses, experts, and consumers engage in transparent conversations about sustainability.",
      features: ["User Reviews & Ratings", "Expert Voices", "Group Discussions", "Peer Learning"],
    },
    {
      icon: Layers,
      title: "Design",
      subtitle: "Interactive Experience",
      color: "text-gov",
      bg: "bg-amber-50",
      border: "border-amber-200",
      image: "/landing/city-green.jpg",
      imageAlt: "Modern city architecture",
      description: "A familiar, social-network-style experience that makes complex ESG data intuitive and accessible for every stakeholder.",
      features: ["Company Profiles", "Social Feed", "Search & Discovery", "Opportunity Board"],
    },
  ];

  return (
    <section id="pillars" className="py-24 bg-card border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built on Three Pillars</h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Impatico uniquely combines AI-powered data, participatory dialogue,
            and intuitive design into a single platform.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-background rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Card image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className={`absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${pillar.bg} backdrop-blur-sm`}>
                    <Icon size={14} className={pillar.color} />
                    <span className={`text-xs font-semibold ${pillar.color}`}>{pillar.title}</span>
                  </div>
                </div>

                <div className="p-6">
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── HOW IT WORKS (Interactive) ─────────── */
function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { step: "01", icon: Database, title: "AI Aggregates Data", description: "Our AI ingests publicly available ESG data from sustainability reports, certifications, ratings, pledges, and news sources across thousands of companies." },
    { step: "02", icon: Layers, title: "Profiles Are Generated", description: "Structured company profiles are created with dashboards summarizing sustainability performance across environmental, social, and governance dimensions." },
    { step: "03", icon: Shield, title: "Stakeholders Verify", description: "Companies, certifying bodies, and third-party stakeholders validate claims through participatory verification, creating source-linked records." },
    { step: "04", icon: Users, title: "Community Engages", description: "Users review companies, join expert groups, follow sustainability voices, and participate in peer learning — all within a social, accessible interface." },
  ];

  return (
    <section id="how-it-works" className="py-28 bg-card border-y border-border overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How Impatico Works</h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            From raw data to community accountability — see the platform in action.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Left: Step selector */}
          <div className="md:w-[340px] shrink-0">
            <div className="relative">
              {/* Vertical progress line */}
              <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />
              <div
                className="absolute left-[19px] top-0 w-0.5 bg-env transition-all duration-500 ease-out"
                style={{ height: `${(activeStep / (steps.length - 1)) * 100}%` }}
              />

              <div className="space-y-2">
                {steps.map((step, i) => {
                  const Icon = step.icon;
                  const isActive = i === activeStep;
                  return (
                    <button
                      key={step.step}
                      onClick={() => setActiveStep(i)}
                      className={`relative w-full text-left pl-14 pr-4 py-5 rounded-xl transition-all duration-300 ${
                        isActive ? "bg-background shadow-md border border-border" : "hover:bg-background/50"
                      }`}
                    >
                      {/* Step dot */}
                      <div className={`absolute left-2.5 top-6 w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "border-env bg-env animate-pulse-glow"
                          : i < activeStep
                            ? "border-env bg-env"
                            : "border-border bg-card"
                      }`}>
                        {(isActive || i < activeStep) && (
                          <CheckCircle size={12} className="text-white" />
                        )}
                      </div>

                      <div className="flex items-center gap-3 mb-1">
                        <span className={`text-xs font-bold ${isActive ? "text-env" : "text-muted"}`}>{step.step}</span>
                        <h3 className={`text-sm font-bold ${isActive ? "text-foreground" : "text-muted"}`}>{step.title}</h3>
                      </div>
                      {isActive && (
                        <p className="text-xs text-muted leading-relaxed animate-fade-in-up">
                          {step.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Visual display */}
          <div className="flex-1 min-w-0">
            <div className="bg-background rounded-2xl border border-border overflow-hidden shadow-xl">
              {/* Mock browser chrome */}
              <div className="bg-gray-50 border-b border-border px-4 py-2.5 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white rounded-md px-4 py-0.5 text-xs text-muted border border-border">
                    app.impatico.org
                  </div>
                </div>
              </div>

              {/* Step visuals */}
              <div className="p-6 min-h-[420px]">
                {activeStep === 0 && <StepDataAggregation />}
                {activeStep === 1 && <StepProfileGenerated />}
                {activeStep === 2 && <StepVerification />}
                {activeStep === 3 && <StepCommunity />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Step 1: Data Aggregation Visual ── */
function StepDataAggregation() {
  const sources = [
    { name: "Sustainability Reports", count: "12,400+", color: "bg-env" },
    { name: "ESG Ratings", count: "8,200+", color: "bg-social" },
    { name: "Certifications", count: "3,100+", color: "bg-gov" },
    { name: "Financial Disclosures", count: "6,800+", color: "bg-env" },
    { name: "News & Pledges", count: "22,000+", color: "bg-social" },
  ];

  return (
    <div className="space-y-5">
      {/* Animated header */}
      <div className="flex items-center gap-3 animate-fade-in-up">
        <div className="w-8 h-8 rounded-lg bg-env/10 flex items-center justify-center">
          <Database size={16} className="text-env" />
        </div>
        <div>
          <p className="text-sm font-semibold">AI Data Pipeline</p>
          <p className="text-xs text-muted">Processing data from global sources in real-time</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-env animate-pulse" />
          <span className="text-xs text-env font-medium">Live</span>
        </div>
      </div>

      {/* Data sources with animated bars */}
      <div className="bg-card rounded-xl border border-border p-5">
        <p className="text-xs font-semibold text-muted mb-4">Data Sources Ingested</p>
        <div className="space-y-3">
          {sources.map((src, i) => (
            <div key={src.name} className={`flex items-center gap-3 animate-fade-in-up delay-${(i + 1) * 100}`} style={{ animationDelay: `${i * 0.12}s` }}>
              <span className="text-xs w-36 shrink-0">{src.name}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full ${src.color} animate-grow-bar`}
                  style={{ width: `${65 + i * 7}%`, animationDelay: `${0.3 + i * 0.15}s` }}
                />
              </div>
              <span className="text-xs font-bold w-16 text-right animate-count-up" style={{ animationDelay: `${0.6 + i * 0.15}s` }}>
                {src.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Animated flow indicators */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Companies Tracked", value: "4,200+", icon: Building },
          { label: "Data Points / Day", value: "52K", icon: TrendingUp },
          { label: "Languages Supported", value: "12", icon: Globe },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-card rounded-xl border border-border p-4 text-center animate-scale-in" style={{ animationDelay: `${0.5 + i * 0.15}s` }}>
              <Icon size={16} className="text-env mx-auto mb-2" />
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-xs text-muted">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Step 2: Profile Generated Visual ── */
function StepProfileGenerated() {
  return (
    <div className="space-y-5">
      {/* Mini company profile */}
      <div className="bg-card rounded-xl border border-border overflow-hidden animate-fade-in-up">
        <div className="h-20 bg-gradient-to-br from-amber-200 to-emerald-200" />
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                <svg width={10} height={10} viewBox="0 0 20 20"><polygon points="10,2 18,18 2,18" fill="#D97706" /></svg>
                <svg width={10} height={10} viewBox="0 0 20 20"><circle cx="10" cy="5" r="4.5" fill="#0E6B4F" /><circle cx="5" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="15" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="10" cy="15" r="4.5" fill="#0E6B4F" /></svg>
                <svg width={10} height={10} viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#3B5FA0" /></svg>
              </div>
              <span className="text-sm font-bold">Impatico</span>
              <span className="text-xs text-muted">Software &middot; Los Angeles, CA</span>
            </div>
            <span className="px-2 py-0.5 text-xs font-medium bg-emerald-50 text-env rounded-full border border-emerald-200">Verified</span>
          </div>

          {/* Mini tab bar */}
          <div className="flex gap-0 mb-4 border-b border-border">
            {["Summary", "ESG Strategy", "Disclosures", "Reviews"].map((tab, i) => (
              <span key={tab} className={`px-3 py-1.5 text-xs border-b-2 ${i === 0 ? "border-env text-foreground font-medium" : "border-transparent text-muted"}`}>
                {tab}
              </span>
            ))}
          </div>

          {/* Mini overview data */}
          <div className="grid grid-cols-4 gap-3 text-xs mb-4">
            {[
              { label: "Industry", value: "Software" },
              { label: "Founded", value: "2025" },
              { label: "Revenue", value: "$3M" },
              { label: "Employees", value: "25" },
            ].map((d, i) => (
              <div key={d.label} className="animate-count-up" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
                <span className="text-muted">{d.label}</span>
                <p className="font-semibold mt-0.5">{d.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ESG Score chart */}
      <div className="bg-card rounded-xl border border-border p-5 animate-fade-in-up delay-200" style={{ animationDelay: "0.25s" }}>
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold">ESG Performance Score</p>
          <span className="text-xs text-muted">Transparency: 87/100</span>
        </div>
        <div className="flex items-end gap-2 h-32">
          {[
            { label: "E", values: [65, 72, 80, 87], color: "bg-env" },
            { label: "S", values: [50, 58, 68, 75], color: "bg-social" },
            { label: "G", values: [70, 74, 78, 82], color: "bg-gov" },
          ].map((pillar) => (
            <div key={pillar.label} className="flex-1 flex items-end gap-0.5">
              {pillar.values.map((val, j) => (
                <div
                  key={j}
                  className={`flex-1 rounded-t ${pillar.color} ${j === pillar.values.length - 1 ? "opacity-100" : "opacity-30"} animate-grow-bar`}
                  style={{
                    height: `${val * 1.2}px`,
                    animationDelay: `${0.4 + j * 0.12}s`,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-2">
          {["Environmental", "Social", "Governance"].map((l, i) => (
            <div key={l} className="flex-1 text-center">
              <span className="text-xs text-muted">{l}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t border-border">
          {["2023", "2024", "2025", "2026"].map((yr, i) => (
            <span key={yr} className={`text-xs ${i === 3 ? "font-bold text-foreground" : "text-muted"}`}>{yr}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Step 3: Verification Visual ── */
function StepVerification() {
  const verifications = [
    { org: "Deloitte", type: "Third-Party Assurance", status: "Verified", delay: "0.2s" },
    { org: "GRI Standards", type: "Framework Alignment", status: "Confirmed", delay: "0.4s" },
    { org: "Science Based Targets", type: "Pledge Validation", status: "Verified", delay: "0.6s" },
    { org: "CDP", type: "Climate Disclosure", status: "Pending", delay: "0.8s" },
  ];

  return (
    <div className="space-y-5">
      {/* Transparency badge area */}
      <div className="bg-card rounded-xl border border-border p-5 animate-fade-in-up">
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-semibold">Transparency Score</p>
          <div className="flex items-center gap-1.5">
            <Shield size={14} className="text-gov" />
            <span className="text-sm font-bold text-gov">Gold</span>
          </div>
        </div>

        {/* Badge progress */}
        <div className="flex items-center gap-3 mb-5">
          {["Bronze", "Silver", "Gold", "Platinum"].map((badge, i) => (
            <div key={badge} className="flex-1 text-center animate-scale-in" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
              <div className={`w-10 h-10 rounded-full mx-auto mb-1 flex items-center justify-center ${
                i <= 2 ? "bg-gov/10" : "bg-gray-100"
              }`}>
                <Shield size={18} className={i <= 2 ? "text-gov" : "text-gray-300"} />
              </div>
              <span className={`text-xs ${i === 2 ? "font-bold text-gov" : "text-muted"}`}>{badge}</span>
            </div>
          ))}
        </div>

        {/* Criteria checklist */}
        <div className="grid grid-cols-2 gap-2">
          {["Public ESG report", "Third-party assurance", "TCFD alignment", "GRI compliance", "Science-based targets", "Stakeholder engagement"].map((item, i) => (
            <div
              key={item}
              className="flex items-center gap-2 text-xs animate-fade-in-up"
              style={{ animationDelay: `${0.5 + i * 0.1}s` }}
            >
              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${i < 5 ? "bg-env" : "bg-gray-200"}`}>
                {i < 5 && <CheckCircle size={10} className="text-white" />}
              </div>
              <span className={i < 5 ? "" : "text-muted"}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Verification feed */}
      <div className="bg-card rounded-xl border border-border p-5 animate-fade-in-up delay-300" style={{ animationDelay: "0.35s" }}>
        <p className="text-xs font-semibold mb-3">Verification Activity</p>
        <div className="space-y-3">
          {verifications.map((v) => (
            <div
              key={v.org}
              className="flex items-center gap-3 py-2 border-b border-border last:border-0 animate-slide-in-right"
              style={{ animationDelay: v.delay }}
            >
              <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                <Shield size={14} className="text-env" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold">{v.org}</p>
                <p className="text-xs text-muted">{v.type}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                v.status === "Verified" ? "bg-emerald-50 text-env" :
                v.status === "Confirmed" ? "bg-blue-50 text-social" :
                "bg-amber-50 text-gov"
              }`}>
                {v.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Step 4: Community Engagement Visual ── */
function StepCommunity() {
  return (
    <div className="space-y-5">
      {/* Mini feed post */}
      <div className="bg-card rounded-xl border border-border p-4 animate-fade-in-up">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-8 h-8 rounded-full bg-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-800">ST</div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold">Stephanie TL</span>
              <span className="text-xs text-muted">in</span>
              <span className="text-xs text-social">Climate Action Network</span>
            </div>
            <span className="text-xs text-muted">Mar. 31</span>
          </div>
          <span className="ml-auto px-2 py-0.5 text-xs border border-border rounded-full">Follow</span>
        </div>
        <p className="text-xs leading-relaxed mb-3">
          New ISSB standards are reshaping sustainability reporting. The shift toward standardized frameworks will significantly improve comparability across industries.
        </p>
        <div className="flex items-center gap-3">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-sm bg-env" />
            <div className="w-2.5 h-2.5 rounded-sm bg-gov" />
          </div>
          <span className="text-xs text-muted flex items-center gap-1"><Heart size={10} /> 42</span>
          <span className="text-xs text-muted flex items-center gap-1"><MessageCircle size={10} /> 15</span>
        </div>
      </div>

      {/* Reviews snapshot */}
      <div className="bg-card rounded-xl border border-border p-4 animate-fade-in-up delay-200" style={{ animationDelay: "0.2s" }}>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold">Community Reviews</p>
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map(s => (
              <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill={s <= 4 ? "#D97706" : "#E2E8F0"}>
                <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9" />
              </svg>
            ))}
            <span className="text-xs font-bold ml-1">4.2</span>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { author: "Alexandra M.", text: "Impatico has transformed how our team approaches ESG research..." },
            { author: "Robert T.", text: "The platform\u2019s ability to aggregate data from multiple sources is exceptional..." },
          ].map((review, i) => (
            <div key={review.author} className="bg-background rounded-lg p-3 animate-slide-in-left" style={{ animationDelay: `${0.4 + i * 0.15}s` }}>
              <p className="text-xs text-muted italic mb-1">&ldquo;{review.text}&rdquo;</p>
              <p className="text-xs font-medium">{review.author}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Active groups */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { name: "Climate Action", members: "1.2K", trend: "+12%" },
          { name: "ESG Analytics", members: "890", trend: "+8%" },
          { name: "Responsible Investing", members: "2.1K", trend: "+15%" },
        ].map((group, i) => (
          <div key={group.name} className="bg-card rounded-xl border border-border p-3 text-center animate-scale-in" style={{ animationDelay: `${0.6 + i * 0.12}s` }}>
            <p className="text-xs font-semibold mb-0.5">{group.name}</p>
            <p className="text-sm font-bold">{group.members}</p>
            <p className="text-xs text-env font-medium">{group.trend}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────── STAKEHOLDERS ─────────── */
function StakeholdersSection() {
  const stakeholders = [
    { icon: Building, title: "Businesses", description: "Integrated ESG data, benchmarking, strategy alignment, and credibility with consumers and investors.", stat: "$20K\u2013$50K/yr", statLabel: "Membership tier" },
    { icon: Globe, title: "Organizations", description: "Data depth and ecosystem reach for nonprofits, foundations, academic institutions, and government agencies.", stat: "$5K\u2013$30K/yr", statLabel: "Membership tier" },
    { icon: BookOpen, title: "Professionals", description: "Research tools, networking, and verified data access for consultants, analysts, and ESG practitioners.", stat: "$3K/yr", statLabel: "Membership tier" },
    { icon: Users, title: "Communities", description: "Tools and access to meaningfully evaluate corporate sustainability claims and hold companies accountable.", stat: "Free", statLabel: "Open access" },
  ];

  return (
    <section id="stakeholders" className="py-24 bg-card border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          {/* Left: Image */}
          <div className="flex-1 w-full">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/10">
              <Image
                src="/landing/hands-plant.jpg"
                alt="Hands nurturing a growing plant, symbolizing sustainable growth"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white text-lg font-semibold leading-snug">
                  Shared public infrastructure for every participant in the sustainability ecosystem
                </p>
              </div>
            </div>
          </div>

          {/* Right: Cards */}
          <div className="flex-1 w-full">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Every Stakeholder</h2>
            <p className="text-muted mb-8">
              Impatico connects all participants in the sustainability ecosystem with the data and tools they need.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {stakeholders.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="bg-background rounded-xl border border-border p-5 hover:shadow-md transition-shadow group">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Icon size={20} className="text-env" />
                    </div>
                    <h3 className="text-sm font-bold mb-1">{s.title}</h3>
                    <p className="text-xs text-muted leading-relaxed mb-3">{s.description}</p>
                    <div className="pt-3 border-t border-border">
                      <p className="text-base font-bold text-env">{s.stat}</p>
                      <p className="text-xs text-muted">{s.statLabel}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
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
    <section id="features" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Platform Features</h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
            Everything you need to understand, track, and improve corporate sustainability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-card rounded-xl border border-border p-5 hover:border-accent hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Icon size={18} className="text-env" />
                </div>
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
    { text: "Impatico fills a gap that no existing tool addresses \u2014 combining AI-powered data synthesis with participatory stakeholder verification.", author: "ESG Industry Analyst", role: "Market Research" },
    { text: "The platform makes complex sustainability data accessible and actionable for every stakeholder, from boardrooms to communities.", author: "Sustainability Director", role: "Fortune 500 Company" },
    { text: "What sets Impatico apart is the community layer \u2014 crowdsourced accountability creates a new standard of transparency.", author: "Impact Investor", role: "Venture Capital" },
  ];

  return (
    <section className="py-24 bg-card border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What People Are Saying</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {quotes.map((q, i) => (
            <div key={i} className="bg-background rounded-2xl border border-border p-6">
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
    <section className="relative py-32 overflow-hidden">
      {/* Background image */}
      <Image src="/landing/hero.jpg" alt="" fill className="object-cover" />
      <div className="absolute inset-0 bg-env/85" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to see ESG differently?
        </h2>
        <p className="text-lg text-white/80 max-w-xl mx-auto mb-10">
          Join the platform that&apos;s making corporate sustainability transparent,
          participatory, and accessible for everyone.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-env rounded-full text-sm font-semibold hover:bg-white/90 transition-colors shadow-lg"
          >
            Explore the Platform <ArrowRight size={16} />
          </Link>
          <a
            href="#pillars"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 text-white rounded-full text-sm font-semibold border border-white/25 hover:bg-white/20 transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────── FOOTER ─────────── */
function Footer() {
  return (
    <footer className="py-16 bg-card">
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
            <svg width="10" height="10" viewBox="0 0 20 20"><polygon points="10,2 18,18 2,18" fill="#D97706" /></svg>
            <svg width="10" height="10" viewBox="0 0 20 20"><circle cx="10" cy="5" r="4.5" fill="#0E6B4F" /><circle cx="5" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="15" cy="10" r="4.5" fill="#0E6B4F" /><circle cx="10" cy="15" r="4.5" fill="#0E6B4F" /></svg>
            <svg width="10" height="10" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="#3B5FA0" /></svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
