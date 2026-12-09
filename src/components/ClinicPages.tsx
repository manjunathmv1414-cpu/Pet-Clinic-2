import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Expand,
  X,
} from 'lucide-react';
import {
  CLINIC_FACILITIES,
  CLINIC_IMAGES,
  CLINIC_INFO,
  ClinicalRoleProfile,
  ServiceStage,
  VETERINARY_ROLES,
  VETERINARY_SERVICES,
  VeterinaryService,
} from '../data/clinicData';
import { EditorialImage, MedicalBotanicalLineArt, ServiceEmblem } from './BrandVisuals';

interface PageNavProps {
  onNavigate: (path: string, prefillService?: string) => void;
}

/* ============================================================================
   SHARED INNER PAGE HERO BAND
============================================================================ */
function InnerHero({
  kicker,
  title,
  subtitle,
  backLabel,
  backPath,
  onNavigate,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  backLabel?: string;
  backPath?: string;
  onNavigate: (path: string) => void;
}) {
  return (
    <section className="relative bg-[#141B3A] text-[#F5F1E8] -mt-[76px] pt-[124px] pb-16 lg:pt-[140px] lg:pb-20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-20 h-[360px] w-[360px] rounded-full bg-[#5B3A8C]/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        {backLabel && backPath && (
          <a
            href={backPath}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(backPath);
            }}
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#F5F1E8]/75 hover:text-[#F2A541] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {backLabel}
          </a>
        )}
        <p className="text-sm font-medium text-[#F2A541]">{kicker}</p>
        <h1 className="mt-3 max-w-4xl font-display text-[clamp(2.1rem,3.8vw,3.45rem)] font-semibold leading-[1.1] tracking-tight text-[#F5F1E8]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F5F1E8]/80">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

/* ============================================================================
   ABOUT US PAGE (/about)
============================================================================ */
export function AboutPage({ onNavigate }: PageNavProps) {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      <InnerHero
        kicker="About Vespera Veterinary Clinic"
        title="Thoughtful Veterinary Medicine Rooted in Trust and Quiet Compassion."
        subtitle="Designed from the ground up as a calm architectural sanctuary where evidence-based veterinary care meets deep respect for the bond you share with your companion."
        onNavigate={onNavigate}
      />

      {/* Clinic Introduction & Story */}
      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-medium text-[#5B3A8C]">Clinic Foundation &amp; Story</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141B3A]">
                Rethinking how a veterinary visit feels—for pets and the people who love them.
              </h2>
              <p className="text-base leading-relaxed text-[#5F464B]">
                Traditional veterinary clinics can feel loud, hurried, and overwhelming for dogs and
                cats. Vespera was conceived to offer an alternative: a full-service medical clinic
                equipped with modern diagnostics, dentistry, and soft-tissue surgery, housed inside
                warm, daylight-filled spaces that keep anxiety low.
              </p>
              <p className="text-base leading-relaxed text-[#5F464B]">
                Every detail—from acoustic timber walls and cushioned exam blankets to extended
                appointment schedules—reflects our commitment to thorough clinical care without
                rushing conversations.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="organic-editorial-mask overflow-hidden aspect-[4/3] border border-[#5F464B]/14">
                <EditorialImage
                  src={CLINIC_IMAGES.vetAndDog}
                  alt="Veterinarian greeting a relaxed Border Collie and its smiling owner inside the sunlit Vespera hall"
                  className="h-full w-full"
                  fallbackTitle="Vespera Care Philosophy"
                />
              </div>
            </div>
          </div>

          {/* Mission & Values Asymmetric Band */}
          <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-[28px] bg-[#4A0E0E] text-[#F5F1E8] p-8 sm:p-10 flex flex-col justify-between gap-8 relative overflow-hidden">
              <MedicalBotanicalLineArt
                className="pointer-events-none absolute -bottom-6 -right-6 w-44 h-36 opacity-50"
                strokeColor="#F2A541"
              />
              <div className="relative">
                <p className="text-xs font-medium tracking-[0.12em] text-[#F2A541]">Our Mission</p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold leading-snug">
                  Deliver clinically excellent veterinary medicine with unhurried empathy.
                </h3>
              </div>
              <p className="relative text-sm leading-relaxed text-[#F5F1E8]/80">
                Whether welcoming a new puppy, investigating an unexpected symptom, or supporting a
                beloved senior cat, we walk beside pet families with clarity and kindness.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  num: '01',
                  title: 'Clinical Integrity',
                  copy: 'Evidence-based diagnostics, conservative antibiotic stewardship, and honest recommendations always guided by your pet’s wellbeing.',
                },
                {
                  num: '02',
                  title: 'Fear-Conscious Handling',
                  copy: 'Species-separate comfort zones, eye-level exams, and gentle pacing that respect canine and feline body language.',
                },
                {
                  num: '03',
                  title: 'Transparent Communication',
                  copy: 'Plain-language clinical explanations, shared visual findings, and upfront written estimates before any treatment begins.',
                },
                {
                  num: '04',
                  title: 'Continuity Across Life Stages',
                  copy: 'Long-term preventive partnerships from early vaccination milestones through dignified senior mobility and comfort care.',
                },
              ].map((val) => (
                <div
                  key={val.num}
                  className="rounded-[24px] bg-[#EFE9DC]/70 p-6 sm:p-7 border border-[#5F464B]/14"
                >
                  <span className="font-display text-xs font-semibold text-[#5B3A8C] tabular-nums">
                    {val.num}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#141B3A]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F464B]">{val.copy}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team & Facilities Quick Pathways */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-[26px] bg-[#141B3A] text-[#F5F1E8] p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#F2A541]">Clinical Expertise</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">Meet Our Veterinary Team</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/80">
                  Learn about our licensed veterinary roles spanning general medicine, soft-tissue
                  surgery, diagnostic imaging, dentistry, and feline-friendly preventive care.
                </p>
              </div>
              <a
                href="/team"
                onClick={(e) => go(e, '/team')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2A541] hover:underline"
              >
                Explore Veterinary Profiles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[26px] bg-[#5B3A8C] text-[#F5F1E8] p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#F2A541]">Calm Environment</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  Tour Our Facilities &amp; Suites
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F1E8]/82">
                  Explore our sunlit consultation rooms, in-house ultrasound and laboratory suite,
                  and tranquil spaces designed around canine and feline comfort.
                </p>
              </div>
              <a
                href="/facilities"
                onClick={(e) => go(e, '/facilities')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2A541] hover:underline"
              >
                View Clinic Gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Appointment CTA Strip */}
          <div className="mt-16 rounded-[28px] bg-[#EFE9DC] p-8 sm:p-10 border border-[#5F464B]/14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#141B3A]">
                Ready to introduce your pet to our team?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#5F464B]">
                Arrange a welcome consultation or routine wellness visit at a time that suits you.
              </p>
            </div>
            <a
              href="/book"
              onClick={(e) => go(e, '/book')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-6 py-3.5 text-sm font-semibold text-[#141B3A] whitespace-nowrap shrink-0 hover:bg-[#e5952f] transition-colors"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   VETERINARY SERVICES OVERVIEW PAGE (/services)
============================================================================ */
export function ServicesOverviewPage({ onNavigate }: PageNavProps) {
  const [stage, setStage] = useState<ServiceStage>('All');
  const stages: ServiceStage[] = [
    'All',
    'Preventive & Wellness',
    'Clinical & Surgical',
    'Life-Stage Care',
  ];

  const items =
    stage === 'All' ? VETERINARY_SERVICES : VETERINARY_SERVICES.filter((s) => s.stage === stage);

  return (
    <div>
      <InnerHero
        kicker="Veterinary Services"
        title="Comprehensive Healthcare Tailored to Every Chapter of Your Pet's Life."
        subtitle="From preventive puppy and kitten consultations to in-house ultrasound, gentle dentistry, soft-tissue surgery, and senior comfort care."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          {/* Interactive Stage Filter + Quick Jump Links */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between pb-10 border-b border-[#5F464B]/14">
            <div
              role="tablist"
              aria-label="Filter veterinary services"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EFE9DC] p-1.5 border border-[#5F464B]/12"
            >
              {stages.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={stage === item}
                  onClick={() => setStage(item)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    stage === item
                      ? 'bg-[#141B3A] text-[#F5F1E8]'
                      : 'text-[#5F464B] hover:text-[#141B3A]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <p className="text-xs font-medium text-[#5F464B] tabular-nums">
              Showing {items.length} of {VETERINARY_SERVICES.length} clinical services
            </p>
          </div>

          {/* Alternating Editorial Service Rows (No Identical Card Grid) */}
          <div className="divide-y divide-[#5F464B]/14">
            {items.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={service.slug}
                  className="py-12 lg:py-16 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center"
                >
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${service.slug}`);
                      }}
                      className="block group overflow-hidden rounded-[24px] aspect-[16/11] border border-[#5F464B]/14"
                    >
                      <EditorialImage
                        src={service.image}
                        alt={service.imageAlt}
                        objectPosition={service.objectPosition}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-[1.03]"
                        fallbackTitle={service.title}
                      />
                    </a>
                  </div>

                  <div className={`lg:col-span-7 space-y-4 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 text-xs font-medium text-[#5B3A8C]">
                      <span className="tabular-nums">{service.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.stage}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141B3A] text-[#F2A541]">
                        <ServiceEmblem slug={service.slug} className="h-5 w-5" />
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141B3A]">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-base leading-relaxed text-[#5F464B] max-w-2xl">
                      {service.summary}
                    </p>
                    <p className="text-sm italic text-[#4A0E0E]">{service.editorialHook}</p>
                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <a
                        href={`/services/${service.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/services/${service.slug}`);
                        }}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#141B3A] px-5 py-2.5 text-sm font-semibold text-[#F5F1E8] hover:bg-[#5B3A8C] transition-colors"
                      >
                        Learn More
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href="/book"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('/book', service.title);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A0E0E] hover:text-[#5B3A8C]"
                      >
                        Book This Service
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   INDIVIDUAL SERVICE DETAIL PAGE (/services/:slug)
============================================================================ */
export function ServiceDetailPage({
  service,
  onNavigate,
}: {
  service: VeterinaryService;
  onNavigate: (path: string, prefillService?: string) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const related = VETERINARY_SERVICES.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <div>
      <InnerHero
        kicker={`${service.index} · ${service.stage}`}
        title={service.title}
        subtitle={service.summary}
        backLabel="All Veterinary Services"
        backPath="/services"
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          {/* Overview + Supporting Visual */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-display text-xl sm:text-2xl font-medium text-[#4A0E0E] leading-snug">
                {service.editorialHook}
              </p>
              {service.overview.map((para, i) => (
                <p key={i} className="text-base leading-relaxed text-[#5F464B]">
                  {para}
                </p>
              ))}

              {/* When This Service May Be Needed */}
              <div className="pt-6 border-t border-[#5F464B]/14">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  When This Service May Be Needed
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {service.whenNeeded.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-[#5F464B]">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5B3A8C]/14 text-[#5B3A8C]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="organic-editorial-mask overflow-hidden aspect-[4/3] border border-[#5F464B]/14">
                <EditorialImage
                  src={service.image}
                  alt={service.imageAlt}
                  objectPosition={service.objectPosition}
                  className="h-full w-full"
                  fallbackTitle={service.title}
                />
              </div>

              <div className="rounded-[24px] bg-[#141B3A] text-[#F5F1E8] p-7 space-y-4">
                <h3 className="font-display text-xl font-semibold">
                  Arrange a {service.shortTitle} Visit
                </h3>
                <p className="text-sm leading-relaxed text-[#F5F1E8]/80">
                  Our reception and veterinary team will confirm an ideal appointment slot and share
                  any simple preparation notes beforehand.
                </p>
                <div className="flex flex-col gap-3 pt-1">
                  <a
                    href="/book"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/book', service.title);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-5 py-3.5 text-sm font-semibold text-[#141B3A] hover:bg-[#e5952f] transition-colors"
                  >
                    Book {service.shortTitle}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-center text-xs font-medium text-[#F5F1E8]/75 hover:text-[#F2A541] tabular-nums"
                  >
                    Or speak with our clinic on {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* What Pet Owners Can Expect */}
          <div className="mt-20 rounded-[28px] bg-[#EFE9DC]/75 p-8 sm:p-10 lg:p-12 border border-[#5F464B]/14">
            <p className="text-sm font-medium text-[#5B3A8C]">Step-by-Step Care</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#141B3A]">
              What Pet Owners Can Expect
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {service.whatToExpect.map((item, idx) => (
                <div key={item.step} className="space-y-2.5">
                  <span className="font-display text-xs font-semibold text-[#4A0E0E] tabular-nums">
                    Step 0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#141B3A]">{item.step}</h3>
                  <p className="text-sm leading-relaxed text-[#5F464B]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Service FAQs */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#5B3A8C]">Service Questions</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#141B3A]">
                Common Questions About {service.shortTitle}
              </h2>
            </div>
            <div className="lg:col-span-8 divide-y divide-[#5F464B]/16 border-y border-[#5F464B]/16">
              {service.faqs.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#141B3A]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5F464B] transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5F464B]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-20 pt-12 border-t border-[#5F464B]/14">
            <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
              Complementary Veterinary Services
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/services/${rel.slug}`);
                  }}
                  className="group rounded-2xl bg-[#EFE9DC]/60 p-6 border border-[#5F464B]/14 hover:border-[#5B3A8C]/45 transition-colors flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-medium text-[#5B3A8C]">
                      {rel.index} · {rel.stage}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#141B3A] group-hover:text-[#5B3A8C] transition-colors">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5F464B] line-clamp-2">{rel.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A0E0E]">
                    Learn More <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   OUR VETERINARIANS OVERVIEW (/team) & INDIVIDUAL PROFILE (/team/:slug)
============================================================================ */
export function TeamPage({ onNavigate }: PageNavProps) {
  return (
    <div>
      <InnerHero
        kicker="Our Veterinary Team"
        title="Experienced Hands. Compassionate Hearts."
        subtitle="Meet the licensed clinical leadership roles guiding general medicine, diagnostics, dentistry, surgery, and preventive companion care at Vespera."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 space-y-12">
          <div className="rounded-2xl bg-[#5B3A8C]/8 border border-[#5B3A8C]/18 p-6 text-sm leading-relaxed text-[#141B3A]">
            <strong>Verified Directory Standard:</strong> To uphold absolute clinical transparency,
            Vespera never displays invented doctor names, fabricated degrees, or unverified years of
            experience. Each profile below outlines our active clinical disciplines and is ready to
            display verified practitioner credentials directly from official licensing records.
          </div>

          <div className="space-y-10">
            {VETERINARY_ROLES.map((role, idx) => (
              <article
                key={role.slug}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-[28px] bg-[#EFE9DC]/60 p-6 sm:p-8 lg:p-10 border border-[#5F464B]/14"
              >
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="organic-arch-mask overflow-hidden aspect-[4/4.2] border border-[#5F464B]/14">
                    <EditorialImage
                      src={role.image}
                      alt={role.imageAlt}
                      objectPosition={role.objectPosition}
                      className="h-full w-full"
                      fallbackTitle={role.roleTitle}
                    />
                  </div>
                </div>
                <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-medium text-[#5B3A8C]">{role.department}</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141B3A]">
                    {role.roleTitle}
                  </h2>
                  <p className="text-xs text-[#5F464B]">{role.credentialsLabel}</p>
                  <p className="text-base leading-relaxed text-[#5F464B]">{role.shortIntro}</p>
                  <p className="text-xs font-medium text-[#141B3A]">
                    Areas of Interest: {role.areasOfExpertise.join(' · ')}
                  </p>
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <a
                      href={`/team/${role.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/team/${role.slug}`);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#141B3A] px-5 py-2.5 text-sm font-semibold text-[#F5F1E8] hover:bg-[#5B3A8C] transition-colors"
                    >
                      Open Full Profile
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="/book"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/book', role.department);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A0E0E] hover:text-[#5B3A8C]"
                    >
                      Appointment Enquiry
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function TeamProfilePage({
  role,
  onNavigate,
}: {
  role: ClinicalRoleProfile;
  onNavigate: (path: string, prefillService?: string) => void;
}) {
  return (
    <div>
      <InnerHero
        kicker={role.department}
        title={role.roleTitle}
        subtitle={role.credentialsLabel}
        backLabel="All Veterinary Profiles"
        backPath="/team"
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <div className="organic-arch-mask overflow-hidden aspect-[4/4.6] border border-[#5F464B]/14">
                <EditorialImage
                  src={role.image}
                  alt={role.imageAlt}
                  objectPosition={role.objectPosition}
                  className="h-full w-full"
                  fallbackTitle={role.roleTitle}
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  Professional Introduction
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#5F464B]">{role.shortIntro}</p>
              </div>

              <div className="rounded-2xl bg-[#4A0E0E] text-[#F5F1E8] p-7">
                <p className="text-xs font-medium text-[#F2A541]">Clinical Care Philosophy</p>
                <p className="mt-2 font-display text-lg leading-relaxed">
                  &ldquo;{role.carePhilosophy}&rdquo;
                </p>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-[#141B3A]">
                  Clinical Focus &amp; Areas of Interest
                </h2>
                <p className="mt-2 text-sm text-[#5B3A8C] font-medium">
                  {role.areasOfExpertise.join(' · ')}
                </p>
                <ul className="mt-4 space-y-3">
                  {role.clinicalFocus.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#5F464B]">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#5B3A8C]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#EFE9DC] p-6 border border-[#5F464B]/14 text-xs leading-relaxed text-[#5F464B]">
                {role.verificationNote}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/book', role.department);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2A541] px-6 py-3.5 text-sm font-semibold text-[#141B3A] hover:bg-[#e5952f] transition-colors"
                >
                  Request a Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/team"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/team');
                  }}
                  className="text-sm font-medium text-[#5F464B] hover:text-[#141B3A]"
                >
                  Back to Team Overview
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   FACILITIES & GALLERY PAGE (/facilities)
============================================================================ */
export function FacilitiesPage({ onNavigate }: PageNavProps) {
  const [filter, setFilter] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<(typeof CLINIC_FACILITIES)[number] | null>(null);

  const categories = ['All', 'Consultation', 'Diagnostics', 'Pet Comfort', 'Treatment'];
  const visible =
    filter === 'All'
      ? CLINIC_FACILITIES
      : CLINIC_FACILITIES.filter((item) => item.category === filter);

  return (
    <div>
      <InnerHero
        kicker="Clinic Environment & Facilities"
        title="A Welcoming Space Designed Around Your Pet's Comfort."
        subtitle="Explore our sunlit consultation suites, in-clinic ultrasound and laboratory rooms, and tranquil species-considerate spaces built for calm visits."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 pb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  filter === cat
                    ? 'bg-[#141B3A] text-[#F5F1E8]'
                    : 'bg-[#EFE9DC] text-[#5F464B] hover:text-[#141B3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Asymmetric Architectural Photo Grid (Alternating spans) */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
            {visible.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <article
                  key={item.id}
                  className={`${spanClass} group rounded-[26px] overflow-hidden bg-[#EFE9DC]/65 border border-[#5F464B]/14 flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative aspect-[16/10] w-full overflow-hidden text-left"
                    aria-label={`Open full view of ${item.title}`}
                  >
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      objectPosition={item.objectPosition}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackTitle={item.title}
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-[#141B3A]/85 px-3 py-1.5 text-xs font-medium text-[#F5F1E8]">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Enlarge
                    </span>
                  </button>
                  <div className="p-6 sm:p-7 space-y-2">
                    <p className="text-xs font-medium text-[#5B3A8C]">{item.category}</p>
                    <h2 className="font-display text-xl font-semibold text-[#141B3A]">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#5F464B]">{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141B3A]/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-[#141B3A] border border-[#F5F1E8]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#141B3A]/85 text-[#F5F1E8] hover:bg-[#F2A541] hover:text-[#141B3A] transition-colors"
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="aspect-[16/10] w-full">
              <EditorialImage
                src={lightboxItem.image}
                alt={lightboxItem.imageAlt}
                objectPosition={lightboxItem.objectPosition}
                className="h-full w-full"
                fallbackTitle={lightboxItem.title}
              />
            </div>
            <div className="p-6 text-[#F5F1E8]">
              <p className="text-xs font-medium text-[#F2A541]">{lightboxItem.category}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{lightboxItem.title}</h3>
              <p className="mt-1.5 text-sm text-[#F5F1E8]/78">{lightboxItem.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
