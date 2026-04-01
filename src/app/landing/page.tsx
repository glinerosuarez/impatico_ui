"use client";

import Image from "next/image";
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

/* ─────────── HOW IT WORKS ─────────── */
function HowItWorksSection() {
  const steps = [
    { step: "01", icon: Database, title: "AI Aggregates Data", description: "Our AI ingests publicly available ESG data from sustainability reports, certifications, ratings, pledges, and news sources across thousands of companies." },
    { step: "02", icon: Layers, title: "Profiles Are Generated", description: "Structured company profiles are created with dashboards summarizing sustainability performance across environmental, social, and governance dimensions." },
    { step: "03", icon: Shield, title: "Stakeholders Verify", description: "Companies, certifying bodies, and third-party stakeholders validate claims through participatory verification, creating source-linked records." },
    { step: "04", icon: Users, title: "Community Engages", description: "Users review companies, join expert groups, follow sustainability voices, and participate in peer learning — all within a social, accessible interface." },
  ];

  return (
    <section id="how-it-works" className="relative py-24 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image src="/landing/solar-panels.jpg" alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-background/95" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How Impatico Works</h2>
          <p className="text-muted max-w-xl mx-auto text-lg">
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
                <div className="bg-card rounded-2xl border border-border p-6 relative z-10 hover:shadow-lg transition-shadow">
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
