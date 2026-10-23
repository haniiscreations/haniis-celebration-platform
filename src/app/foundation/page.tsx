import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  HeartHandshake,
  Sparkles,
  Scissors,
  Sparkle,
  BookOpen,
  Users,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Building,
  ArrowRight,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Calendar,
} from 'lucide-react';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { FoundationEnquiryForm } from '@/components/forms/foundation-enquiry-form';
import { COMPANY_INFO, FEATURE_FLAGS } from '@haniis/config';

export const metadata: Metadata = {
  title: 'Haniis Foundation — Women’s Empowerment & Vocational Skills Hyderabad',
  description:
    'Haniis Foundation provides hands-on vocational training in tailoring, beauty artistry, and community wellbeing in KPHB Colony, Hyderabad.',
  alternates: { canonical: '/foundation' },
  robots: FEATURE_FLAGS.ENABLE_FOUNDATION
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function FoundationPage() {
  // If Foundation is temporarily disabled via feature flag, redirect to /about
  if (!FEATURE_FLAGS.ENABLE_FOUNDATION) {
    redirect('/about');
  }

  return (
    <div className="bg-foundation-ivory text-foundation-text min-h-screen">
      {/* ─── 1. Foundation Hero & Mission ─── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-foundation-green-light/60 via-foundation-ivory to-white border-b border-foundation-border pt-12 pb-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Haniis Foundation' }]} />
          
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-foundation-green/30 bg-white/90 px-3.5 py-1.5 shadow-subtle text-xs font-bold text-foundation-green uppercase tracking-wider">
                <HeartHandshake className="h-4 w-4" />
                Community &amp; Vocational Empowerment
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-serif font-bold text-foundation-text leading-tight tracking-tight">
                Empowering Lives Through{' '}
                <span className="text-foundation-green font-normal italic">
                  Skills, Dignity &amp; Purpose
                </span>
              </h1>

              <p className="text-base sm:text-lg text-foundation-text/80 leading-relaxed max-w-2xl">
                Haniis Foundation is the non-profit community initiative of Haniis Creations Pvt. Ltd., headquartered in KPHB Colony, Hyderabad. We connect celebration crafts with grassroots impact by training women in vocational tailoring, salon artistry, and community wellbeing.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  className="bg-foundation-green hover:bg-foundation-green-dark text-white font-semibold shadow-sm px-6"
                  asChild
                >
                  <a href="#foundation-form">
                    <span>Participate or Inquire</span>
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </a>
                </Button>

                <Button
                  variant="outline"
                  className="border-foundation-green/40 text-foundation-green hover:bg-white px-5"
                  asChild
                >
                  <a href="#programmes">
                    Explore Programmes
                  </a>
                </Button>

                <Button
                  variant="ghost"
                  className="text-foundation-text/70 hover:text-foundation-text hover:bg-white/50 text-xs"
                  asChild
                >
                  <Link href="/">
                    Back to Haniis Creations &rarr;
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden shadow-modal border-2 border-foundation-border bg-white">
                <Image
                  src="/images/foundation/foundation-hero.jpg"
                  alt="Haniis Foundation community and vocational empowerment training"
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foundation-green-dark/85 via-foundation-green-dark/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-foundation-green-light block">
                    Vocational Training Center
                  </span>
                  <p className="text-sm font-serif font-semibold text-white">
                    Practical skills enabling economic self-reliance for local families.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Purpose, Values & Approach ─── */}
      <section className="py-16 sm:py-20 bg-white border-b border-foundation-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-foundation-green">
              Our Guiding Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foundation-text tracking-tight">
              Purpose, Values &amp; Approach
            </h2>
            <p className="text-sm sm:text-base text-foundation-text/80 leading-relaxed">
              Real social impact begins with actionable dignity. We do not just run workshops; we build structured learning pathways that lead to financial autonomy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 rounded-2xl bg-foundation-ivory border border-foundation-border space-y-3">
              <div className="h-10 w-10 rounded-xl bg-foundation-green text-white flex items-center justify-center">
                <Scissors className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-foundation-text">Actionable Practical Craft</h3>
              <p className="text-xs text-foundation-text/80 leading-relaxed">
                We leverage our in-house couture and beauty studio infrastructure to provide authentic, professional-grade training rather than generic textbook lessons.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-foundation-ivory border border-foundation-border space-y-3">
              <div className="h-10 w-10 rounded-xl bg-foundation-green text-white flex items-center justify-center">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-foundation-text">Community-First Mentorship</h3>
              <p className="text-xs text-foundation-text/80 leading-relaxed">
                Small cohort sizes and one-on-one attention ensure that every woman develops confidence in pattern-making, stitching, or professional client styling.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-foundation-ivory border border-foundation-border space-y-3">
              <div className="h-10 w-10 rounded-xl bg-foundation-green text-white flex items-center justify-center">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-foundation-text">Integrity &amp; Transparency</h3>
              <p className="text-xs text-foundation-text/80 leading-relaxed">
                We present verifiable programme information, avoid inflated claims, and maintain honest accountability in all our community engagements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Programmes & Focus Areas (Active vs Planned vs General) ─── */}
      <section id="programmes" className="py-16 sm:py-20 bg-foundation-ivory border-b border-foundation-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-foundation-green">
                Transparent Programme Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foundation-text tracking-tight mt-1">
                Active &amp; Upcoming Focus Areas
              </h2>
            </div>
            <p className="text-xs text-foundation-text/75 max-w-md">
              We distinguish transparently between active initiatives on the ground and planned future modules currently in development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Active 1: Vocational Tailoring */}
            <div className="rounded-2xl border-2 border-foundation-green/40 bg-white p-6 shadow-card flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                    Active Programme
                  </span>
                  <span className="text-[11px] font-mono text-foundation-text/60">Hyderabad</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-foundation-text">
                  Garment Construction &amp; Tailoring
                </h3>
                <p className="text-xs text-foundation-text/80 leading-relaxed">
                  Basic to advanced garment stitching, blouse cutting, maggam embroidery fundamentals, and finishing techniques at our KPHB Colony workshop.
                </p>
                <div className="pt-2 border-t border-foundation-border space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-foundation-text/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Hands-on machine operation</span>
                  </div>
                  <div className="flex items-center gap-2 text-foundation-text/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Custom measurements &amp; cuts</span>
                  </div>
                  <div className="flex items-center gap-2 text-foundation-text/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Work-from-home earning enablement</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full border-foundation-green text-foundation-green hover:bg-foundation-green-light mt-4"
                asChild
              >
                <a href="#foundation-form">Enroll or Inquire</a>
              </Button>
            </div>

            {/* Active 2: Beauty & Grooming Artistry */}
            <div className="rounded-2xl border-2 border-foundation-green/40 bg-white p-6 shadow-card flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                    <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
                    Active Programme
                  </span>
                  <span className="text-[11px] font-mono text-foundation-text/60">Hyderabad</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-foundation-text">
                  Beauty &amp; Salon Skills Studio
                </h3>
                <p className="text-xs text-foundation-text/80 leading-relaxed">
                  Basic skincare, occasion makeup, traditional saree draping, and professional salon hygiene techniques mentored by in-house makeup artists.
                </p>
                <div className="pt-2 border-t border-foundation-border space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-foundation-text/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Saree draping mastery</span>
                  </div>
                  <div className="flex items-center gap-2 text-foundation-text/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Basic makeup and hair styling</span>
                  </div>
                  <div className="flex items-center gap-2 text-foundation-text/90">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Salon assistance opportunities</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full border-foundation-green text-foundation-green hover:bg-foundation-green-light mt-4"
                asChild
              >
                <a href="#foundation-form">Enroll or Inquire</a>
              </Button>
            </div>

            {/* Planned: Health, Hygiene & Education */}
            <div className="rounded-2xl border border-foundation-border bg-white/70 p-6 shadow-card flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                    <Clock className="h-3 w-3" />
                    Planned Expansion
                  </span>
                  <span className="text-[11px] font-mono text-foundation-text/60">2027 In-Dev</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-foundation-text">
                  Health Awareness &amp; Literacy
                </h3>
                <p className="text-xs text-foundation-text/80 leading-relaxed">
                  Periodic community health awareness camps, preventive maternal wellbeing sessions, and youth digital literacy mentorship.
                </p>
                <div className="pt-2 border-t border-foundation-border space-y-1.5 text-xs text-foundation-text/80">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                    <span>Preventive healthcare workshops</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                    <span>Basic digital financial literacy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                    <span>Seeking volunteer medical mentors</span>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full border-foundation-border text-foundation-text/75 hover:bg-foundation-ivory mt-4"
                asChild
              >
                <a href="#foundation-form">Partner on Expansion</a>
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 4 & 5. Deep Dive: Women's Empowerment & Community Wellbeing ─── */}
      <section className="py-16 sm:py-20 bg-white border-b border-foundation-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-foundation-green">
                Direct Skill-to-Livelihood Pathway
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foundation-text tracking-tight">
                Women’s Empowerment &amp; Craftsmanship
              </h2>
              <p className="text-sm sm:text-base text-foundation-text/80 leading-relaxed">
                Women in semi-urban neighborhoods often possess natural aesthetic acumen but lack structured equipment or commercial training. Haniis Foundation bridges this gap by offering:
              </p>
              <ul className="space-y-3 text-xs sm:text-sm text-foundation-text/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-foundation-green shrink-0 mt-0.5" />
                  <span><strong>Subsidized machine access:</strong> Practice stations equipped with modern high-speed stitching machines.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-foundation-green shrink-0 mt-0.5" />
                  <span><strong>Quality finishing standards:</strong> Learning the exacting seams, necklines, and piping required for commercial boutique work.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-foundation-green shrink-0 mt-0.5" />
                  <span><strong>Direct production links:</strong> Top performers receive freelance stitching and tailoring orders for wedding celebrations.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-foundation-border bg-foundation-ivory p-7 sm:p-8 space-y-4">
              <h3 className="text-xl font-serif font-bold text-foundation-text">
                Community Wellbeing Focus
              </h3>
              <p className="text-xs sm:text-sm text-foundation-text/80 leading-relaxed">
                Celebrations unite communities. Haniis Foundation ensures that celebration prosperity circulates locally into families and children through supportive community drives and skill-sharing circles.
              </p>
              <div className="p-4 rounded-xl bg-white border border-foundation-border space-y-1">
                <span className="text-xs font-bold text-foundation-green block">Location Center</span>
                <p className="text-xs text-foundation-text/90">
                  {COMPANY_INFO.address.formatted}
                </p>
                <p className="text-[11px] text-foundation-text/70 pt-1">
                  Classes and mentoring sessions held on scheduled weekday and weekend timings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6 & 7. Volunteer & Institutional Partnerships ─── */}
      <section className="py-16 sm:py-20 bg-foundation-ivory border-b border-foundation-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Volunteer */}
            <div className="rounded-2xl border border-foundation-border bg-white p-7 sm:p-8 space-y-4 shadow-card">
              <div className="h-10 w-10 rounded-xl bg-foundation-green/10 text-foundation-green flex items-center justify-center">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foundation-text">
                Volunteer Opportunities
              </h3>
              <p className="text-xs sm:text-sm text-foundation-text/80 leading-relaxed">
                Do you have experience in pattern-making, fashion design, cosmetology, spoken English, or basic accounting? Lend your skills to mentor our cohorts in Hyderabad.
              </p>
              <ul className="text-xs space-y-2 text-foundation-text/85">
                <li>• Weekend guest workshops (2-3 hours)</li>
                <li>• One-on-one craftsmanship mentoring</li>
                <li>• Community camp organization assistance</li>
              </ul>
              <div className="pt-2">
                <Button
                  className="bg-foundation-green hover:bg-foundation-green-dark text-white text-xs"
                  size="sm"
                  asChild
                >
                  <a href="#foundation-form">Volunteer With Us</a>
                </Button>
              </div>
            </div>

            {/* Partnerships */}
            <div className="rounded-2xl border border-foundation-border bg-white p-7 sm:p-8 space-y-4 shadow-card">
              <div className="h-10 w-10 rounded-xl bg-foundation-green/10 text-foundation-green flex items-center justify-center">
                <Building className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foundation-text">
                Institutional Partnerships
              </h3>
              <p className="text-xs sm:text-sm text-foundation-text/80 leading-relaxed">
                We invite educational institutions, NGOs, women’s self-help groups (SHGs), and corporate CSR partners to collaborate on expanding training capacity.
              </p>
              <ul className="text-xs space-y-2 text-foundation-text/85">
                <li>• Equipment and sewing machine sponsorships</li>
                <li>• Joint vocational certification curricula</li>
                <li>• Community health &amp; hygiene outreach camps</li>
              </ul>
              <div className="pt-2">
                <Button
                  variant="outline"
                  className="border-foundation-green text-foundation-green hover:bg-foundation-green-light text-xs"
                  size="sm"
                  asChild
                >
                  <a href="#foundation-form">Partner With Haniis Foundation</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 8. Programme Enquiry & Volunteer Form ─── */}
      <section id="foundation-form" className="py-16 sm:py-20 bg-white border-b border-foundation-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-foundation-green">
              Connect With The Foundation
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foundation-text tracking-tight">
              Inquire, Volunteer, or Collaborate
            </h2>
            <p className="text-xs sm:text-sm text-foundation-text/80 max-w-lg mx-auto">
              Send us a message to register for vocational batches, offer volunteer expertise, or discuss partnership opportunities.
            </p>
          </div>

          <div className="rounded-2xl border border-foundation-border bg-foundation-ivory/60 p-6 sm:p-10 shadow-card">
            <FoundationEnquiryForm />
          </div>
        </div>
      </section>

      {/* ─── 9 & 10. Leadership, Governance & Transparency ─── */}
      <section className="py-16 sm:py-20 bg-foundation-ivory border-b border-foundation-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-foundation-green">
              Accountability &amp; Integrity
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foundation-text">
              Leadership, Governance &amp; Official Transparency
            </h2>
            <p className="text-xs sm:text-sm text-foundation-text/80 leading-relaxed">
              In accordance with our strict factual communication standards, we state our operating parameters and governance framework clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="p-6 rounded-2xl bg-white border border-foundation-border space-y-3">
              <h3 className="text-base font-serif font-bold text-foundation-text flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-foundation-green" />
                Leadership &amp; Oversight
              </h3>
              <p className="text-xs text-foundation-text/80 leading-relaxed">
                Haniis Foundation is guided by the executive directors and craftsmanship coordinators of Haniis Creations Pvt. Ltd. Operational premises, training machinery, and mentor stipends are supported by the parent company.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-foundation-border space-y-3">
              <h3 className="text-base font-serif font-bold text-foundation-text flex items-center gap-2">
                <Info className="h-4 w-4 text-foundation-green" />
                Transparency Checklist
              </h3>
              <ul className="text-xs space-y-1.5 text-foundation-text/80">
                <li>• No arbitrary donations requested online; all workshops funded or CSR-supported.</li>
                <li>• Participant batches documented with genuine attendance records.</li>
                <li>• Regular physical reviews conducted at KPHB Colony center.</li>
                <li>• Official registration and tax documentation available upon formal request.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 11. Footer & Navigation Back to Creations ─── */}
      <section className="py-12 bg-white text-center border-b border-foundation-border">
        <div className="mx-auto max-w-4xl px-4 space-y-4">
          <h3 className="text-xl font-serif font-bold text-foundation-text">
            Planning a Wedding or Celebration?
          </h3>
          <p className="text-xs text-foundation-text/75 max-w-md mx-auto">
            Discover our luxury stage decor, designer couture, and full event management services at Haniis Creations.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Button
              className="bg-burgundy hover:bg-burgundy-deep text-white text-xs px-5 shadow-sm"
              asChild
            >
              <Link href="/plan">
                <Sparkles className="h-3.5 w-3.5 mr-1.5 text-champagne" />
                Plan Your Celebration
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-foundation-border text-foundation-text text-xs hover:bg-foundation-ivory"
              asChild
            >
              <Link href="/">
                Visit Haniis Creations Home
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
