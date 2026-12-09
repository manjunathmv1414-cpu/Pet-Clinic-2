import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Expand,
  Phone,
  X,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  CARE_APPROACH_STEPS,
  CLINIC_FACILITIES,
  CLINIC_FAQS,
  CLINIC_IMAGES,
  CLINIC_INFO,
  PET_PARENT_EXPERIENCE_PILLARS,
  ServiceStage,
  VETERINARY_ROLES,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import {
  EditorialImage,
  MedicalBotanicalLineArt,
  ServiceEmblem,
  SubtlePawTrail,
} from './BrandVisuals';

interface HomePageProps {
  onNavigate: (path: string, prefillService?: string) => void;
}

const SERVICE_STAGES: ServiceStage[] = [
  'All',
  'Preventive & Wellness',
  'Clinical & Surgical',
  'Life-Stage Care',
];

export function HomePage({ onNavigate }: HomePageProps) {
  // Services showcase state
  const [selectedStage, setSelectedStage] = useState<ServiceStage>('All');
  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(VETERINARY_SERVICES[0].slug);

  // Clinic gallery state
  const [activeFacilityIndex, setActiveFacilityIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Care approach interactive milestone state
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  // Pet parent experience switcher + real client feedback drawer
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackPet, setFeedbackPet] = useState('');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [submittedNotes, setSubmittedNotes] = useState<
    { id: string; owner: string; pet: string; note: string }[]
  >([]);

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(CLINIC_FAQS[0].id);

  const filteredServices =
    selectedStage === 'All'
      ? VETERINARY_SERVICES
      : VETERINARY_SERVICES.filter((s) => s.stage === selectedStage);

  const featuredService =
    filteredServices.find((s) => s.slug === activeServiceSlug) ?? filteredServices[0];

  const activeFacility = CLINIC_FACILITIES[activeFacilityIndex];
  const homeFaqs = CLINIC_FAQS.filter((f) => f.featuredOnHome);
  const featuredArticle = BLOG_ARTICLES[0];
  const secondaryArticles = BLOG_ARTICLES.slice(1);

  const handleNav = (e: React.MouseEvent, path: string, prefill?: string) => {
    e.preventDefault();
    onNavigate(path, prefill);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName.trim() || !feedbackNote.trim()) {
      setFeedbackError('Please include your name and a brief note about your visit.');
      return;
    }
    setFeedbackError('');
    setSubmittedNotes((prev) => [
      {
        id: String(Date.now()),
        owner: feedbackName.trim(),
        pet: feedbackPet.trim() || 'Companion Pet',
        note: feedbackNote.trim(),
      },
      ...prev,
    ]);
    setFeedbackName('');
    setFeedbackPet('');
    setFeedbackNote('');
    setShowFeedbackForm(false);
  };

  return (
    <div className="overflow-x-clip">
      {/* =====================================================================
          SECTION 2: CINEMATIC EDITORIAL HERO (MIDNIGHT INDIGO)
      ====================================================================== */}
      <section className="relative bg-[#141B3A] text-[#F5F1E8] -mt-[76px] pt-[124px] pb-20 lg:pt-[144px] lg:pb-28 overflow-hidden">
        {/* Subtle Organic Royal Violet Atmospheric Curves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-[520px] w-[520px] rounded-full bg-[#5B3A8C]/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-10%] h-[340px] w-[420px] rounded-full bg-[#4A0E0E]/35 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-7"
            >
              <p className="text-sm font-medium tracking-wide text-[#F2A541]">
                Vespera Veterinary Clinic · Portland, Oregon
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-[#F5F1E8]">
                Exceptional Veterinary Care. Happier, Healthier Pets.
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#F5F1E8]/82">
                Compassionate veterinary care, professional expertise and personalised attention for
                every member of your furry family.
              </p>

              {/* Action Pair — Single Primary Warm Amber CTA + Quiet Secondary */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="/book"
                  onClick={(e) => handleNav(e, '/book')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-6 py-3.5 text-sm sm:text-[0.95rem] font-semibold text-[#141B3A] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#e5952f] active:scale-[0.98]"
                >
                  Book an Appointment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, '/services')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F5F1E8]/28 px-6 py-3.5 text-sm sm:text-[0.95rem] font-medium text-[#F5F1E8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F2A541] hover:text-[#F2A541]"
                >
                  Explore Our Services
                </a>
              </div>

              {/* Subtle Animated Paw Trail + Appointment Readiness Line */}
              <div className="pt-6 border-t border-[#F5F1E8]/14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#F5F1E8]/65">Direct Reception &amp; Triage</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5F1E8] hover:text-[#F2A541] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#F2A541]" aria-hidden="true" />
                    {CLINIC_INFO.phone}
                  </a>
                </div>
                <SubtlePawTrail className="w-36 h-12 shrink-0" color="#F2A541" />
              </div>
            </motion.div>

            {/* Asymmetric Visual Composition Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative lg:col-span-6"
            >
              {/* Decorative Fine-Line Medical Botanical Illustration */}
              <MedicalBotanicalLineArt
                className="pointer-events-none absolute -top-10 -left-8 w-44 h-36 opacity-70 hidden sm:block"
                strokeColor="#F2A541"
              />

              {/* Primary Oversized Organic-Masked Photograph (Vet + Happy Dog) */}
              <div className="relative mx-auto max-w-[560px]">
                <div className="organic-hero-mask overflow-hidden border border-[#F5F1E8]/16 shadow-[0_28px_70px_rgba(8,12,30,0.45)] aspect-[4/3.6]">
                  <EditorialImage
                    src={CLINIC_IMAGES.vetAndDog}
                    alt="Compassionate veterinarian kneeling beside a happy Border Collie and its owner in a sunlit consultation hall"
                    priority
                    className="h-full w-full"
                    imgClassName="hover:scale-[1.03]"
                    objectPosition="38% center"
                    fallbackTitle="Compassionate Canine Care"
                  />
                </div>

                {/* Secondary Floating Cat Portrait */}
                <div className="hidden sm:block absolute -top-6 -right-4 lg:-right-7 w-36 md:w-44 aspect-[3/3.6] rounded-[28px] overflow-hidden border-4 border-[#141B3A] shadow-[0_18px_40px_rgba(8,12,30,0.4)]">
                  <EditorialImage
                    src={CLINIC_IMAGES.catPortrait}
                    alt="Serene British Shorthair cat resting on soft ivory woven linen in a sunlit wellness room"
                    priority
                    className="h-full w-full"
                    objectPosition="center 25%"
                    fallbackTitle="Calm Feline Care"
                  />
                </div>

                {/* Floating Appointment Information Element */}
                <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-6 max-w-[310px] rounded-2xl bg-[#F5F1E8] text-[#141B3A] p-5 shadow-[0_20px_50px_rgba(8,12,30,0.32)] border border-[#5F464B]/12">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#5B3A8C]">Clinic Consultation Hours</p>
                      <p className="mt-1 text-sm font-semibold text-[#141B3A] tabular-nums">
                        Mon – Fri · 8:00 AM – 7:00 PM
                      </p>
                      <p className="text-xs text-[#5F464B] tabular-nums mt-0.5">
                        Saturday · 9:00 AM – 4:00 PM
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5B3A8C]/10 text-[#5B3A8C]">
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#5F464B]/12 flex items-center justify-between gap-3 text-xs">
                    <span className="text-[#5F464B]">Same-day urgent slots held daily</span>
                    <a
                      href="/book"
                      onClick={(e) => handleNav(e, '/book')}
                      className="font-semibold text-[#4A0E0E] hover:text-[#5B3A8C] whitespace-nowrap shrink-0"
                    >
                      Enquire →
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Organic Curved Section Transition into Soft Ivory */}
        <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-8 sm:h-12 text-[#F5F1E8]"
          >
            <path
              d="M0 56H1440V18C1210 54 980 0 690 22C420 42 210 10 0 38V56Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: THE CARE PHILOSOPHY (SOFT IVORY & DEEP BURGUNDY)
      ====================================================================== */}
      <section className="relative bg-[#F5F1E8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          {/* Oversized Editorial Headline Row */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#4A0E0E]">Our Care Philosophy</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1.12] tracking-tight text-[#141B3A]">
                Every Pet Has a Story. Every Pet Deserves Exceptional Care.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[#5F464B]">
                We built Vespera around a simple conviction: veterinary medicine works best when
                clinical rigour and emotional gentleness share the same room.
              </p>
            </div>
          </div>

          {/* Full-Width Sanctuary Photograph + Overlapping Ivory Panel */}
          <div className="relative mt-12">
            <div className="overflow-hidden rounded-[28px] aspect-[16/9] lg:aspect-[21/10] border border-[#5F464B]/12">
              <EditorialImage
                src={CLINIC_IMAGES.consultationSuite}
                alt="Sunlit modern veterinary consultation room with warm oak cabinetry, ivory walls, and natural greenery outside"
                className="h-full w-full"
                imgClassName="hover:scale-[1.02]"
                fallbackTitle="Our Calm Consultation Sanctuary"
              />
            </div>

            {/* Overlapping Ivory Content Panel + Deep Burgundy Compassion Callout */}
            <div className="relative z-10 mt-6 lg:-mt-28 lg:ml-auto lg:mr-8 lg:max-w-[780px] grid grid-cols-1 md:grid-cols-12 rounded-[26px] overflow-hidden shadow-[0_24px_60px_rgba(20,27,58,0.12)] border border-[#5F464B]/14">
              <div className="md:col-span-7 bg-[#F5F1E8] p-7 sm:p-9 relative">
                <MedicalBotanicalLineArt
                  className="pointer-events-none absolute -bottom-4 -right-4 w-32 h-28 opacity-45"
                  strokeColor="#5B3A8C"
                />
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141B3A] leading-snug">
                  Calm observation before clinical haste.
                </h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-[#5F464B]">
                  From acoustic timber rooms that hush clinical noise to eye-level introductions on
                  warm woven blankets, every consultation honours your pet’s unique temperament. You
                  are welcomed as an equal partner—with honest conversations, clear options, and
                  gentle handling at every step.
                </p>
                <div className="mt-6">
                  <a
                    href="/about"
                    onClick={(e) => handleNav(e, '/about')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] transition-colors"
                  >
                    Read our story &amp; clinical values
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Deep Burgundy Highlighted Compassion Panel */}
              <div className="md:col-span-5 bg-[#4A0E0E] text-[#F5F1E8] p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#F2A541]">
                    Compassionate Standard
                  </p>
                  <p className="mt-3 font-display text-lg font-medium leading-snug text-[#F5F1E8]">
                    “Lowering fear during every visit isn’t an extra touch—it directly improves
                    diagnostic accuracy and lifelong trust.”
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#F5F1E8]/75 border-t border-[#F5F1E8]/15 pt-4">
                  Species-considerate consultation suites · Unhurried appointment lengths · Written
                  care summaries
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: EXPLORE VETERINARY SERVICES (ASYMMETRIC EDITORIAL LAYOUT)
      ====================================================================== */}
      <section className="relative bg-[#EFE9DC]/65 py-20 lg:py-28 border-y border-[#5F464B]/10">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          {/* Header + Functional Stage Filter Tabs */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#5B3A8C]">Comprehensive Veterinary Care</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#141B3A]">
                Complete Care for Every Stage of Their Life.
              </h2>
            </div>

            {/* Interactive Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter veterinary services by care stage"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F5F1E8] p-1.5 border border-[#5F464B]/14 self-start lg:self-auto"
            >
              {SERVICE_STAGES.map((stage) => {
                const active = selectedStage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedStage(stage);
                      const nextList =
                        stage === 'All'
                          ? VETERINARY_SERVICES
                          : VETERINARY_SERVICES.filter((s) => s.stage === stage);
                      if (nextList[0]) setActiveServiceSlug(nextList[0].slug);
                    }}
                    className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#141B3A] text-[#F5F1E8]'
                        : 'text-[#5F464B] hover:text-[#141B3A] hover:bg-[#141B3A]/5'
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Asymmetric Feature Panel + Interactive Service Directory */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Large Spotlight Editorial Feature Panel (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-[28px] bg-[#141B3A] text-[#F5F1E8] overflow-hidden border border-[#141B3A]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <EditorialImage
                  src={featuredService.image}
                  alt={featuredService.imageAlt}
                  objectPosition={featuredService.objectPosition}
                  className="h-full w-full"
                  imgClassName="hover:scale-[1.03]"
                  fallbackTitle={featuredService.title}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141B3A] via-[#141B3A]/25 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                  <p className="text-xs font-medium text-[#F2A541]">
                    {featuredService.index}. {featuredService.stage}
                  </p>
                </div>
              </div>

              <div className="p-7 sm:p-9 flex flex-1 flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B3A8C]/40 text-[#F2A541]">
                      <ServiceEmblem slug={featuredService.slug} className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#F5F1E8]">
                      {featuredService.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[#F5F1E8]/85">
                    {featuredService.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/68">
                    {featuredService.editorialHook}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#F5F1E8]/14">
                  <a
                    href={`/services/${featuredService.slug}`}
                    onClick={(e) => handleNav(e, `/services/${featuredService.slug}`)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F2A541] px-5 py-3 text-sm font-semibold text-[#141B3A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#e5952f]"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/book"
                    onClick={(e) => handleNav(e, '/book', featuredService.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F1E8]/85 hover:text-[#F2A541] transition-colors whitespace-nowrap shrink-0"
                  >
                    Arrange this consultation
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Numbered Service Selector (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-[#F5F1E8] p-6 sm:p-7 border border-[#5F464B]/14">
              <div>
                <p className="text-xs font-medium text-[#5F464B] pb-4 border-b border-[#5F464B]/12">
                  Select a clinical service to preview or open full details
                </p>
                <ul className="divide-y divide-[#5F464B]/12">
                  {filteredServices.map((service) => {
                    const isSelected = service.slug === featuredService.slug;
                    return (
                      <li key={service.slug} className="py-3 first:pt-3.5 last:pb-1">
                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveServiceSlug(service.slug)}
                            className="group flex-1 text-left focus-visible:rounded-lg"
                          >
                            <div className="flex items-baseline gap-3">
                              <span
                                className={`font-display text-xs font-semibold tabular-nums ${
                                  isSelected ? 'text-[#5B3A8C]' : 'text-[#5F464B]/70'
                                }`}
                              >
                                {service.index}
                              </span>
                              <span
                                className={`font-display text-[0.98rem] font-semibold transition-colors ${
                                  isSelected
                                    ? 'text-[#141B3A]'
                                    : 'text-[#141B3A]/80 group-hover:text-[#5B3A8C]'
                                }`}
                              >
                                {service.title}
                              </span>
                            </div>
                            <p className="mt-1 pl-7 text-xs leading-relaxed text-[#5F464B] line-clamp-2">
                              {service.summary}
                            </p>
                          </button>
                          <a
                            href={`/services/${service.slug}`}
                            onClick={(e) => handleNav(e, `/services/${service.slug}`)}
                            className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#4A0E0E] hover:text-[#5B3A8C] whitespace-nowrap shrink-0 py-1 px-2 rounded-lg hover:bg-[#5B3A8C]/6 transition-colors"
                            aria-label={`Learn more about ${service.title}`}
                          >
                            Learn More
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[#5F464B]/14 flex items-center justify-between gap-3">
                <span className="text-xs text-[#5F464B]">
                  All 9 core veterinary care disciplines available
                </span>
                <a
                  href="/services"
                  onClick={(e) => handleNav(e, '/services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] whitespace-nowrap shrink-0"
                >
                  View All Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Staggered Asymmetric Secondary Highlight Trio (Visual Variety — 5 / 4 / 3 spans) */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5 rounded-[24px] bg-[#5B3A8C] text-[#F5F1E8] p-7 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-medium text-[#F2A541]">Same-Day Clinical Triage</p>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  Urgent &amp; Emergency Veterinary Care
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F1E8]/82">
                  Dedicated daytime triage slots for sudden illness or injury, plus seamless handover
                  with local 24-hour emergency partners after hours.
                </p>
              </div>
              <a
                href="/services/emergency-veterinary-care"
                onClick={(e) => handleNav(e, '/services/emergency-veterinary-care')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2A541] hover:underline"
              >
                Learn More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="md:col-span-4 rounded-[24px] bg-[#F5F1E8] p-7 border border-[#5F464B]/14 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-medium text-[#5B3A8C]">Gentle Golden Years</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#141B3A]">
                  Senior Pet Healthcare
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5F464B]">
                  Mobility comfort, twice-yearly baselines, blood pressure checks, and tailored home
                  adaptations for older dogs and cats.
                </p>
              </div>
              <a
                href="/services/senior-pet-healthcare"
                onClick={(e) => handleNav(e, '/services/senior-pet-healthcare')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C]"
              >
                Learn More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="md:col-span-3 rounded-[24px] bg-[#4A0E0E] text-[#F5F1E8] p-7 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-medium text-[#F2A541]">Evidence-Based Diet</p>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  Pet Nutrition Guidance
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F5F1E8]/80">
                  Clear life-stage feeding plans, healthy weight support, and therapeutic diets.
                </p>
              </div>
              <a
                href="/services/pet-nutrition-guidance"
                onClick={(e) => handleNav(e, '/services/pet-nutrition-guidance')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2A541] hover:underline"
              >
                Learn More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: MEET THE VETERINARY EXPERTS (ROYAL VIOLET & SOFT IVORY)
      ====================================================================== */}
      <section className="relative bg-[#F5F1E8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#5B3A8C]">Our Clinical Team</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3.15rem)] font-semibold leading-[1.12] tracking-tight text-[#141B3A]">
                Experienced Hands. Compassionate Hearts.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <a
                href="/team"
                onClick={(e) => handleNav(e, '/team')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] transition-colors"
              >
                Explore Clinical Team &amp; Profiles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Asymmetric Editorial Portrait Composition (5 + 7 split) */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            {/* Lead Editorial Portrait Card (Tall Arch Treatment) */}
            <article className="lg:col-span-5 rounded-[28px] bg-[#5B3A8C]/8 p-6 sm:p-7 border border-[#5B3A8C]/15">
              <div className="organic-arch-mask overflow-hidden aspect-[4/4.6] border border-[#5F464B]/12">
                <EditorialImage
                  src={VETERINARY_ROLES[0].image}
                  alt={VETERINARY_ROLES[0].imageAlt}
                  objectPosition={VETERINARY_ROLES[0].objectPosition}
                  className="h-full w-full"
                  imgClassName="hover:scale-[1.03]"
                  fallbackTitle={VETERINARY_ROLES[0].roleTitle}
                />
              </div>
              <div className="mt-6 space-y-3">
                <p className="text-xs font-medium text-[#5B3A8C]">
                  {VETERINARY_ROLES[0].department}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141B3A] leading-snug">
                  {VETERINARY_ROLES[0].roleTitle}
                </h3>
                <p className="text-xs text-[#5F464B]">
                  {VETERINARY_ROLES[0].credentialsLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#5F464B]">
                  {VETERINARY_ROLES[0].shortIntro}
                </p>
                <p className="text-xs text-[#141B3A]/80 pt-1">
                  {VETERINARY_ROLES[0].areasOfExpertise.join(' · ')}
                </p>
                <div className="pt-2">
                  <a
                    href={`/team/${VETERINARY_ROLES[0].slug}`}
                    onClick={(e) => handleNav(e, `/team/${VETERINARY_ROLES[0].slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A0E0E] hover:text-[#5B3A8C] transition-colors"
                  >
                    View Clinical Profile
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            {/* Right Asymmetric Stack of 2 Clinical Roles */}
            <div className="lg:col-span-7 flex flex-col gap-7 lg:pt-8">
              {VETERINARY_ROLES.slice(1).map((role, idx) => (
                <article
                  key={role.slug}
                  className={`grid grid-cols-1 sm:grid-cols-12 gap-6 items-center rounded-[28px] p-6 sm:p-7 border ${
                    idx === 0
                      ? 'bg-[#141B3A] text-[#F5F1E8] border-[#141B3A]'
                      : 'bg-[#F5F1E8] text-[#141B3A] border-[#5F464B]/15'
                  }`}
                >
                  <div className="sm:col-span-5">
                    <div className="organic-editorial-mask overflow-hidden aspect-[4/3.6]">
                      <EditorialImage
                        src={role.image}
                        alt={role.imageAlt}
                        objectPosition={role.objectPosition}
                        className="h-full w-full"
                        imgClassName="hover:scale-[1.03]"
                        fallbackTitle={role.roleTitle}
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-7 space-y-3">
                    <p
                      className={`text-xs font-medium ${
                        idx === 0 ? 'text-[#F2A541]' : 'text-[#5B3A8C]'
                      }`}
                    >
                      {role.department}
                    </p>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {role.roleTitle}
                    </h3>
                    <p
                      className={`text-xs ${
                        idx === 0 ? 'text-[#F5F1E8]/68' : 'text-[#5F464B]'
                      }`}
                    >
                      {role.credentialsLabel}
                    </p>
                    <p
                      className={`text-sm leading-relaxed ${
                        idx === 0 ? 'text-[#F5F1E8]/82' : 'text-[#5F464B]'
                      }`}
                    >
                      {role.shortIntro}
                    </p>
                    <p
                      className={`text-xs pt-1 ${
                        idx === 0 ? 'text-[#F5F1E8]/75' : 'text-[#141B3A]/80'
                      }`}
                    >
                      {role.areasOfExpertise.join(' · ')}
                    </p>
                    <div className="pt-2">
                      <a
                        href={`/team/${role.slug}`}
                        onClick={(e) => handleNav(e, `/team/${role.slug}`)}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                          idx === 0
                            ? 'text-[#F2A541] hover:underline'
                            : 'text-[#4A0E0E] hover:text-[#5B3A8C]'
                        }`}
                      >
                        View Clinical Profile
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}

              {/* Clinical Transparency Note */}
              <p className="text-xs leading-relaxed text-[#5F464B] px-2">
                Clinical integrity note: Vespera publishes only verified practitioner names,
                degrees, and veterinary licensing board registrations directly from active clinic
                staffing records—never fabricated biographies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: A LOOK INSIDE OUR CLINIC (CINEMATIC PHOTOGRAPHIC GALLERY)
      ====================================================================== */}
      <section className="relative bg-[#141B3A] text-[#F5F1E8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#F2A541]">A Look Inside Our Clinic</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F1E8]">
                A Welcoming Space Designed Around Your Pet&apos;s Comfort.
              </h2>
            </div>
            <a
              href="/facilities"
              onClick={(e) => handleNav(e, '/facilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2A541] hover:underline whitespace-nowrap shrink-0"
            >
              Open Full Facilities Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Cinematic Active Plate + Overlapping Caption Panel */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 relative group">
              <div className="overflow-hidden rounded-[28px] aspect-[16/10] border border-[#F5F1E8]/14">
                <EditorialImage
                  src={activeFacility.image}
                  alt={activeFacility.imageAlt}
                  objectPosition={activeFacility.objectPosition}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.02]"
                  fallbackTitle={activeFacility.title}
                />
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-xl bg-[#141B3A]/85 backdrop-blur-sm border border-[#F5F1E8]/20 px-3.5 py-2 text-xs font-medium text-[#F5F1E8] hover:bg-[#F2A541] hover:text-[#141B3A] transition-colors"
                aria-label={`Inspect ${activeFacility.title} in full view`}
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Inspect View
              </button>
            </div>

            <div className="lg:col-span-4 space-y-5 lg:-ml-10 relative z-10 rounded-[24px] bg-[#1E274E] p-7 sm:p-8 border border-[#F5F1E8]/14 shadow-[0_24px_60px_rgba(8,12,30,0.38)]">
              <p className="text-xs font-medium text-[#F2A541]">
                {activeFacility.category} · 0{activeFacilityIndex + 1} / 0{CLINIC_FACILITIES.length}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
                {activeFacility.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#F5F1E8]/85">{activeFacility.caption}</p>
              <p className="text-sm leading-relaxed text-[#F5F1E8]/70">{activeFacility.detail}</p>
            </div>
          </div>

          {/* Horizontal Interactive Image Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CLINIC_FACILITIES.map((facility, idx) => {
              const isActive = idx === activeFacilityIndex;
              return (
                <button
                  key={facility.id}
                  type="button"
                  onClick={() => setActiveFacilityIndex(idx)}
                  className={`group text-left rounded-2xl overflow-hidden border transition-all duration-150 ${
                    isActive
                      ? 'border-[#F2A541] ring-1 ring-[#F2A541]'
                      : 'border-[#F5F1E8]/14 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <EditorialImage
                      src={facility.image}
                      alt={facility.imageAlt}
                      objectPosition={facility.objectPosition}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-105"
                      fallbackTitle={facility.title}
                    />
                  </div>
                  <div className="p-3 bg-[#1A2347]">
                    <p className="text-xs font-medium text-[#F5F1E8] truncate">{facility.title}</p>
                    <p className="text-[11px] text-[#F5F1E8]/62 truncate mt-0.5">
                      {facility.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: OUR APPROACH TO VETERINARY CARE (5-STEP VISUAL TIMELINE)
      ====================================================================== */}
      <section className="bg-[#F5F1E8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#5B3A8C]">Our Approach to Veterinary Care</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#141B3A]">
              A Clear, Calm Journey at Every Visit.
            </h2>
          </div>

          {/* Interactive Timeline with Connecting Line */}
          <div className="relative mt-14">
            {/* Desktop Horizontal Connecting Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[26px] left-[40px] right-[40px] h-[2px] bg-[#5F464B]/18"
            >
              <div
                className="h-full bg-[#5B3A8C] transition-all duration-300"
                style={{
                  width: `${(activeStepIndex / (CARE_APPROACH_STEPS.length - 1)) * 100}%`,
                }}
              />
            </div>

            <ol className="grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-5">
              {CARE_APPROACH_STEPS.map((step, index) => {
                const isSelected = index === activeStepIndex;
                const isPassed = index <= activeStepIndex;
                return (
                  <li key={step.number} className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveStepIndex(index)}
                      className={`w-full h-full text-left rounded-2xl p-6 transition-all duration-200 border ${
                        isSelected
                          ? 'bg-[#141B3A] text-[#F5F1E8] border-[#141B3A] shadow-[0_18px_40px_rgba(20,27,58,0.14)]'
                          : 'bg-[#F5F1E8] text-[#141B3A] border-[#5F464B]/15 hover:border-[#5B3A8C]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-semibold tabular-nums transition-colors ${
                            isSelected
                              ? 'bg-[#F2A541] text-[#141B3A]'
                              : isPassed
                                ? 'bg-[#5B3A8C] text-[#F5F1E8]'
                                : 'bg-[#5B3A8C]/12 text-[#5B3A8C]'
                          }`}
                        >
                          {step.number}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold leading-snug">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          isSelected ? 'text-[#F5F1E8]/80' : 'text-[#5F464B]'
                        }`}
                      >
                        {step.description}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: PET PARENT EXPERIENCES (TRUST & AUTHENTIC FEEDBACK)
      ====================================================================== */}
      <section className="bg-[#EFE9DC]/60 py-20 lg:py-28 border-y border-[#5F464B]/10">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Editorial Header & Navigation Controls */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm font-medium text-[#4A0E0E]">Pet Parent Experiences</p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#141B3A]">
                The Trust of Pet Parents Means Everything.
              </h2>
              <p className="text-base leading-relaxed text-[#5F464B]">
                We never publish fabricated reviews or artificial star ratings. Below are the three
                verifiable standards every pet family can expect at Vespera—alongside a space to
                share your genuine visit feedback with our team.
              </p>

              {/* Pillar Selector Controls */}
              <div className="space-y-2 pt-2">
                {PET_PARENT_EXPERIENCE_PILLARS.map((pillar, idx) => {
                  const active = idx === activePillarIndex;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarIndex(idx)}
                      className={`w-full flex items-center justify-between rounded-xl px-4 py-3.5 text-left transition-colors border ${
                        active
                          ? 'bg-[#5B3A8C] text-[#F5F1E8] border-[#5B3A8C]'
                          : 'bg-[#F5F1E8] text-[#141B3A] border-[#5F464B]/14 hover:border-[#5B3A8C]/40'
                      }`}
                    >
                      <span className="font-display text-sm font-semibold">{pillar.theme}</span>
                      <span className="text-xs opacity-75 tabular-nums">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowFeedbackForm((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#141B3A]/25 px-5 py-3 text-sm font-semibold text-[#141B3A] hover:bg-[#141B3A] hover:text-[#F5F1E8] transition-colors"
                >
                  {showFeedbackForm ? 'Close Feedback Form' : 'Share Your Visit Experience'}
                </button>
              </div>
            </div>

            {/* Right Editorial Quotation Showcase */}
            <div className="lg:col-span-7 space-y-6">
              {(() => {
                const currentPillar = PET_PARENT_EXPERIENCE_PILLARS[activePillarIndex];
                return (
                  <div className="rounded-[28px] bg-[#F5F1E8] border border-[#5F464B]/14 overflow-hidden shadow-[0_20px_50px_rgba(20,27,58,0.06)]">
                    <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                      <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto">
                        <EditorialImage
                          src={currentPillar.image}
                          alt={currentPillar.imageAlt}
                          className="h-full w-full"
                          fallbackTitle={currentPillar.theme}
                        />
                      </div>
                      <div className="sm:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
                        <div>
                          {/* Oversized Editorial Quotation Mark */}
                          <span
                            aria-hidden="true"
                            className="block font-display text-5xl leading-none text-[#F2A541]"
                          >
                            &ldquo;
                          </span>
                          <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#141B3A] leading-snug">
                            {currentPillar.headline}
                          </h3>
                          <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-[#5F464B]">
                            {currentPillar.reflection}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-[#5F464B]/12">
                          <p className="text-xs font-semibold text-[#4A0E0E]">
                            Our Clinic Commitment
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#5F464B]">
                            {currentPillar.standard}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Real Pet Parent Feedback Submission Drawer */}
              {showFeedbackForm && (
                <form
                  onSubmit={handleFeedbackSubmit}
                  className="rounded-2xl bg-[#F5F1E8] p-6 sm:p-7 border border-[#5B3A8C]/30 space-y-4"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#141B3A]">
                      Share Your Visit Experience
                    </h3>
                    <p className="mt-1 text-xs text-[#5F464B]">
                      Verified client testimonials are published only with explicit pet parent
                      permission after an appointment.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fb-name" className="block text-xs font-medium text-[#141B3A] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="fb-name"
                        type="text"
                        value={feedbackName}
                        onChange={(e) => setFeedbackName(e.target.value)}
                        placeholder="e.g. Priya Nair"
                        className="w-full rounded-xl border border-[#5F464B]/25 bg-white px-3.5 py-2.5 text-sm text-[#141B3A]"
                      />
                    </div>
                    <div>
                      <label htmlFor="fb-pet" className="block text-xs font-medium text-[#141B3A] mb-1.5">
                        Pet&apos;s Name &amp; Type
                      </label>
                      <input
                        id="fb-pet"
                        type="text"
                        value={feedbackPet}
                        onChange={(e) => setFeedbackPet(e.target.value)}
                        placeholder="e.g. Milo, Rescue Terrier"
                        className="w-full rounded-xl border border-[#5F464B]/25 bg-white px-3.5 py-2.5 text-sm text-[#141B3A]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="fb-note" className="block text-xs font-medium text-[#141B3A] mb-1.5">
                      Your Experience *
                    </label>
                    <textarea
                      id="fb-note"
                      rows={3}
                      value={feedbackNote}
                      onChange={(e) => setFeedbackNote(e.target.value)}
                      placeholder="How did your pet feel during their consultation?"
                      className="w-full rounded-xl border border-[#5F464B]/25 bg-white px-3.5 py-2.5 text-sm text-[#141B3A]"
                    />
                  </div>
                  {feedbackError && (
                    <p role="alert" className="text-xs font-medium text-[#4A0E0E]">
                      {feedbackError}
                    </p>
                  )}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="rounded-xl bg-[#F2A541] px-5 py-2.5 text-sm font-semibold text-[#141B3A] hover:bg-[#e5952f] transition-colors"
                    >
                      Submit Experience
                    </button>
                  </div>
                </form>
              )}

              {/* Newly submitted authentic feedback from current visitor */}
              {submittedNotes.length > 0 && (
                <div className="space-y-3">
                  {submittedNotes.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#141B3A] text-[#F5F1E8] p-5 border border-[#141B3A]"
                    >
                      <div className="flex items-center gap-2 text-xs text-[#F2A541]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Thank you — your feedback has been recorded for clinic review</span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#F5F1E8]/90">
                        &ldquo;{item.note}&rdquo;
                      </p>
                      <p className="mt-2 text-xs text-[#F5F1E8]/68">
                        {item.owner} · {item.pet}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: PET HEALTH KNOWLEDGE CENTRE (MAGAZINE EDITORIAL LAYOUT)
      ====================================================================== */}
      <section className="bg-[#F5F1E8] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#5B3A8C]">Pet Health Knowledge Centre</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#141B3A]">
                Small Steps Today. Better Pet Health Tomorrow.
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleNav(e, '/blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] whitespace-nowrap shrink-0"
            >
              Browse All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Magazine Asymmetric Split: 1 Featured Editorial Lead + 4 Stacked Articles */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Featured Lead Story (6 cols) */}
            <article className="lg:col-span-6 group">
              <a
                href={`/blog/${featuredArticle.slug}`}
                onClick={(e) => handleNav(e, `/blog/${featuredArticle.slug}`)}
                className="block rounded-[26px] overflow-hidden aspect-[4/3] border border-[#5F464B]/12"
              >
                <EditorialImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt}
                  objectPosition={featuredArticle.objectPosition}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-[1.03]"
                  fallbackTitle={featuredArticle.title}
                />
              </a>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#5F464B]">
                  <span className="text-[#5B3A8C]">{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.updatedLabel}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#141B3A] leading-snug group-hover:text-[#5B3A8C] transition-colors">
                  <a
                    href={`/blog/${featuredArticle.slug}`}
                    onClick={(e) => handleNav(e, `/blog/${featuredArticle.slug}`)}
                  >
                    {featuredArticle.title}
                  </a>
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-[#5F464B]">
                  {featuredArticle.excerpt}
                </p>
                <a
                  href={`/blog/${featuredArticle.slug}`}
                  onClick={(e) => handleNav(e, `/blog/${featuredArticle.slug}`)}
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#4A0E0E] hover:text-[#5B3A8C]"
                >
                  Read Guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Editorial Right Column Story Index (6 cols) */}
            <div className="lg:col-span-6 divide-y divide-[#5F464B]/15 border-t border-[#5F464B]/15 lg:border-t-0">
              {secondaryArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group py-6 first:lg:pt-0 grid grid-cols-12 gap-5 items-center"
                >
                  <div className="col-span-8 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#5F464B]">
                      <span className="font-medium text-[#5B3A8C]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#141B3A] leading-snug group-hover:text-[#5B3A8C] transition-colors">
                      <a
                        href={`/blog/${article.slug}`}
                        onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5F464B] line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => handleNav(e, `/blog/${article.slug}`)}
                    className="col-span-4 aspect-[4/3] rounded-2xl overflow-hidden border border-[#5F464B]/12"
                    aria-label={`Read ${article.title}`}
                  >
                    <EditorialImage
                      src={article.image}
                      alt={article.imageAlt}
                      objectPosition={article.objectPosition}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-105"
                      fallbackTitle={article.title}
                    />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: FREQUENTLY ASKED QUESTIONS (EXPANDABLE ACCORDION)
      ====================================================================== */}
      <section className="bg-[#EFE9DC]/55 py-20 lg:py-28 border-t border-[#5F464B]/10">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <p className="text-sm font-medium text-[#5B3A8C]">Helpful Answers</p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.14] tracking-tight text-[#141B3A]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5F464B]">
                Straightforward information before your pet&apos;s visit. Still unsure about a
                symptom or appointment type? Our reception team is always glad to help.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="/faq"
                  onClick={(e) => handleNav(e, '/faq')}
                  className="text-sm font-semibold text-[#141B3A] hover:text-[#5B3A8C] transition-colors"
                >
                  View all FAQs →
                </a>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="text-sm font-medium text-[#5F464B] hover:text-[#141B3A] transition-colors"
                >
                  Contact clinic
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#5F464B]/16 border-y border-[#5F464B]/16">
              {homeFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#141B3A]">
                        {faq.question}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#5F464B]/20 text-[#141B3A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 bg-[#141B3A] text-[#F5F1E8] border-[#141B3A]' : ''
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="mt-3.5 pr-8 text-sm sm:text-[0.95rem] leading-relaxed text-[#5F464B]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: FINAL APPOINTMENT CONVERSION (DEEP MIDNIGHT INDIGO)
      ====================================================================== */}
      <section className="relative bg-[#141B3A] text-[#F5F1E8] py-20 lg:py-28 overflow-hidden">
        {/* Royal Violet Organic Graphic Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-[460px] w-[460px] rounded-full bg-[#5B3A8C]/38 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-[300px] w-[300px] rounded-full bg-[#4A0E0E]/35 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SubtlePawTrail className="w-32 h-11" color="#F2A541" />
              <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.09] tracking-tight text-[#F5F1E8]">
                Because They&apos;re Family. Give Them the Care They Deserve.
              </h2>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#F5F1E8]/80">
                Your pet&apos;s health matters. Connect with our veterinary team and arrange an
                appointment.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="/book"
                  onClick={(e) => handleNav(e, '/book')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-7 py-4 text-sm sm:text-base font-semibold text-[#141B3A] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#e5952f] active:scale-[0.98]"
                >
                  Book Your Appointment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F1E8]/85 hover:text-[#F2A541] transition-colors tabular-nums"
                >
                  <Clock className="h-4 w-4 text-[#F2A541]" aria-hidden="true" />
                  Or call {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="organic-soft-pebble overflow-hidden aspect-[4/3.6] border border-[#F5F1E8]/18 shadow-[0_24px_60px_rgba(8,12,30,0.45)]">
                <EditorialImage
                  src={CLINIC_IMAGES.catPortrait}
                  alt="Warm serene British Shorthair cat resting peacefully in sunlit comfort"
                  className="h-full w-full"
                  objectPosition="center 28%"
                  fallbackTitle="Compassionate Care for Every Companion"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Clinic Gallery */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFacility.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141B3A]/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-[#141B3A] border border-[#F5F1E8]/18 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#141B3A]/85 text-[#F5F1E8] border border-[#F5F1E8]/20 hover:bg-[#F2A541] hover:text-[#141B3A] transition-colors"
              aria-label="Close gallery preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[16/10] w-full">
              <EditorialImage
                src={activeFacility.image}
                alt={activeFacility.imageAlt}
                objectPosition={activeFacility.objectPosition}
                className="h-full w-full"
                fallbackTitle={activeFacility.title}
              />
            </div>
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#141B3A] text-[#F5F1E8]">
              <div>
                <p className="text-xs font-medium text-[#F2A541]">{activeFacility.category}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{activeFacility.title}</h3>
                <p className="mt-1 text-sm text-[#F5F1E8]/78">{activeFacility.detail}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveFacilityIndex(
                      (activeFacilityIndex - 1 + CLINIC_FACILITIES.length) % CLINIC_FACILITIES.length
                    )
                  }
                  className="rounded-xl border border-[#F5F1E8]/22 px-4 py-2 text-xs font-semibold hover:border-[#F2A541] hover:text-[#F2A541]"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveFacilityIndex((activeFacilityIndex + 1) % CLINIC_FACILITIES.length)
                  }
                  className="rounded-xl bg-[#F2A541] px-4 py-2 text-xs font-semibold text-[#141B3A] hover:bg-[#e5952f]"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
