import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Search,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticle,
  CLINIC_FAQS,
  CLINIC_INFO,
  PET_CARE_CHECKLISTS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import { EditorialImage, SubtlePawTrail } from './BrandVisuals';

interface PageNavProps {
  onNavigate: (path: string, prefillService?: string) => void;
}

function SubHero({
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
        className="pointer-events-none absolute -right-20 -top-24 h-[340px] w-[340px] rounded-full bg-[#5B3A8C]/32 blur-3xl"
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
   PET HEALTH BLOG & RESOURCES PAGE (/blog & /resources)
============================================================================ */
export function BlogAndResourcesPage({
  mode,
  onNavigate,
}: {
  mode: 'blog' | 'resources';
  onNavigate: (path: string, prefillService?: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = ['All', 'Preventive Care', 'Urgent Signs', 'Dental Health', 'Nutrition', 'Senior Care'];

  const filtered = BLOG_ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      <SubHero
        kicker={mode === 'resources' ? 'Pet Health Resources' : 'Pet Health Knowledge Centre'}
        title={
          mode === 'resources'
            ? 'Practical Guides & Preparation Checklists for Pet Parents.'
            : 'Small Steps Today. Better Pet Health Tomorrow.'
        }
        subtitle="Evidence-based veterinary guides written in plain language to help you nurture lifelong comfort, nutrition, dental wellness, and calm clinic visits."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          {/* Practical Checklists Strip on Resources View */}
          {mode === 'resources' && (
            <div className="mb-16">
              <p className="text-sm font-medium text-[#5B3A8C]">Clinic Preparation Checklists</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#141B3A]">
                Simple Steps Before Your Next Visit
              </h2>
              <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PET_CARE_CHECKLISTS.map((list, idx) => (
                  <div
                    key={list.title}
                    className={`rounded-[24px] p-7 border ${
                      idx === 1
                        ? 'bg-[#141B3A] text-[#F5F1E8] border-[#141B3A]'
                        : 'bg-[#EFE9DC]/70 text-[#141B3A] border-[#5F464B]/14'
                    }`}
                  >
                    <h3 className="font-display text-lg font-semibold">{list.title}</h3>
                    <ul className="mt-4 space-y-2.5 text-sm">
                      {list.items.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 ${
                            idx === 1 ? 'text-[#F5F1E8]/82' : 'text-[#5F464B]'
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              idx === 1 ? 'text-[#F2A541]' : 'text-[#5B3A8C]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Category Filter + Live Search Controls */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between pb-10 border-b border-[#5F464B]/14">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#141B3A] text-[#F5F1E8]'
                      : 'bg-[#EFE9DC] text-[#5F464B] hover:text-[#141B3A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5F464B]"
                aria-hidden="true"
              />
              <label htmlFor="blog-search" className="sr-only">
                Search pet health articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-[#5F464B]/22 bg-white pl-10 pr-4 py-2.5 text-sm text-[#141B3A] placeholder:text-[#5F464B]/70"
              />
            </div>
          </div>

          {/* Empty State */}
          {filtered.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-xl font-semibold text-[#141B3A]">
                No matching veterinary guides found.
              </p>
              <p className="text-sm text-[#5F464B]">
                Try clearing your search term or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('All');
                }}
                className="rounded-xl bg-[#141B3A] px-5 py-2.5 text-sm font-semibold text-[#F5F1E8]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-12">
              {/* Featured Article Banner */}
              {featured && (
                <article className="group grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-[28px] bg-[#EFE9DC]/65 p-6 sm:p-8 border border-[#5F464B]/14">
                  <a
                    href={`/blog/${featured.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${featured.slug}`);
                    }}
                    className="lg:col-span-6 block overflow-hidden rounded-[22px] aspect-[16/10]"
                  >
                    <EditorialImage
                      src={featured.image}
                      alt={featured.imageAlt}
                      objectPosition={featured.objectPosition}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.03]"
                      fallbackTitle={featured.title}
                    />
                  </a>
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-[#5F464B]">
                      <span className="font-semibold text-[#5B3A8C]">{featured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>Featured Guide</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141B3A] group-hover:text-[#5B3A8C] transition-colors">
                      <a
                        href={`/blog/${featured.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${featured.slug}`);
                        }}
                      >
                        {featured.title}
                      </a>
                    </h2>
                    <p className="text-base leading-relaxed text-[#5F464B]">{featured.excerpt}</p>
                    <a
                      href={`/blog/${featured.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${featured.slug}`);
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A0E0E] hover:text-[#5B3A8C]"
                    >
                      Read Full Guide
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              )}

              {/* Editorial 2-Column Article Grid */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {rest.map((article) => (
                    <article
                      key={article.slug}
                      className="group flex flex-col justify-between rounded-[24px] bg-[#F5F1E8] border border-[#5F464B]/14 overflow-hidden"
                    >
                      <a
                        href={`/blog/${article.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${article.slug}`);
                        }}
                        className="block aspect-[16/10] overflow-hidden"
                      >
                        <EditorialImage
                          src={article.image}
                          alt={article.imageAlt}
                          objectPosition={article.objectPosition}
                          className="h-full w-full"
                          imgClassName="group-hover:scale-[1.03]"
                          fallbackTitle={article.title}
                        />
                      </a>
                      <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-xs text-[#5F464B]">
                            <span className="font-semibold text-[#5B3A8C]">{article.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="font-display text-xl font-semibold text-[#141B3A] leading-snug group-hover:text-[#5B3A8C] transition-colors">
                            <a
                              href={`/blog/${article.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`/blog/${article.slug}`);
                              }}
                            >
                              {article.title}
                            </a>
                          </h3>
                          <p className="text-sm leading-relaxed text-[#5F464B]">{article.excerpt}</p>
                        </div>
                        <a
                          href={`/blog/${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/blog/${article.slug}`);
                          }}
                          className="inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-[#4A0E0E] hover:text-[#5B3A8C]"
                        >
                          Read Article
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   INDIVIDUAL BLOG ARTICLE PAGE (/blog/:slug)
============================================================================ */
export function ArticleDetailPage({
  article,
  onNavigate,
}: {
  article: BlogArticle;
  onNavigate: (path: string, prefillService?: string) => void;
}) {
  const related = BLOG_ARTICLES.filter((a) => article.relatedSlugs.includes(a.slug));
  const linkedService = VETERINARY_SERVICES.find((s) => s.slug === article.recommendedServiceSlug);

  return (
    <div>
      <SubHero
        kicker={`${article.category} · ${article.readTime}`}
        title={article.title}
        subtitle={article.intro}
        backLabel="All Pet Health Articles"
        backPath="/blog"
        onNavigate={onNavigate}
      />

      <article className="bg-[#F5F1E8] py-14 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          {/* Large Article Banner */}
          <div className="overflow-hidden rounded-[28px] aspect-[16/8.5] border border-[#5F464B]/14 mb-12 lg:mb-16">
            <EditorialImage
              src={article.image}
              alt={article.imageAlt}
              objectPosition={article.objectPosition}
              className="h-full w-full"
              fallbackTitle={article.title}
            />
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Sticky Table of Contents */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-2xl bg-[#EFE9DC]/75 p-6 border border-[#5F464B]/14">
                <p className="font-display text-sm font-semibold text-[#141B3A]">
                  In This Guide
                </p>
                <nav aria-label="Article table of contents" className="mt-4">
                  <ol className="space-y-2.5 text-sm">
                    {article.sections.map((sec, idx) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="flex items-baseline gap-2.5 text-[#5F464B] hover:text-[#5B3A8C] transition-colors"
                        >
                          <span className="text-xs font-semibold tabular-nums text-[#5B3A8C]">
                            0{idx + 1}
                          </span>
                          <span>{sec.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>

              {linkedService && (
                <div className="rounded-2xl bg-[#141B3A] text-[#F5F1E8] p-6 space-y-3">
                  <p className="text-xs font-medium text-[#F2A541]">Related Clinic Service</p>
                  <h3 className="font-display text-lg font-semibold">{linkedService.title}</h3>
                  <p className="text-xs leading-relaxed text-[#F5F1E8]/78">
                    {linkedService.summary}
                  </p>
                  <div className="pt-2 flex flex-col gap-2.5">
                    <a
                      href="/book"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/book', linkedService.title);
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-4 py-2.5 text-xs font-semibold text-[#141B3A] hover:bg-[#e5952f]"
                    >
                      Book an Appointment
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`/services/${linkedService.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/services/${linkedService.slug}`);
                      }}
                      className="text-center text-xs text-[#F5F1E8]/80 hover:text-[#F2A541]"
                    >
                      Explore {linkedService.shortTitle} →
                    </a>
                  </div>
                </div>
              )}
            </aside>

            {/* Readable Editorial Prose */}
            <div className="lg:col-span-8 max-w-[68ch] space-y-10">
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-4">
                  <h2 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-[#141B3A]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-base leading-[1.75] text-[#5F464B]">
                      {p}
                    </p>
                  ))}
                  {sec.callout && (
                    <div className="rounded-2xl bg-[#4A0E0E] text-[#F5F1E8] p-6 mt-4">
                      <p className="text-xs font-medium text-[#F2A541]">Clinical Note</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]/90">
                        {sec.callout}
                      </p>
                    </div>
                  )}
                </section>
              ))}

              <div className="pt-8 border-t border-[#5F464B]/16 text-xs leading-relaxed text-[#5F464B]">
                Educational guidance note: Articles in our Knowledge Centre provide general
                veterinary education and do not replace an individual physical examination by a
                licensed veterinarian.
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#5F464B]/14">
              <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                Continue Reading
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {related.map((rel) => (
                  <a
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${rel.slug}`);
                    }}
                    className="group rounded-2xl bg-[#EFE9DC]/65 p-6 border border-[#5F464B]/14 hover:border-[#5B3A8C]/45 transition-colors"
                  >
                    <p className="text-xs text-[#5B3A8C] font-medium">
                      {rel.category} · {rel.readTime}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#141B3A] group-hover:text-[#5B3A8C]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5F464B] line-clamp-2">{rel.excerpt}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

/* ============================================================================
   APPOINTMENT BOOKING PAGE (/book)
============================================================================ */
export function BookingPage({
  prefillReason,
  onNavigate,
}: {
  prefillReason?: string;
  onNavigate: (path: string) => void;
}) {
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [petName, setPetName] = useState('');
  const [petType, setPetType] = useState('Dog');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (8:00 AM – 12:00 PM)');
  const [reason, setReason] = useState(prefillReason || VETERINARY_SERVICES[0].title);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    reference: string;
    ownerName: string;
    petName: string;
    petType: string;
    date: string;
    time: string;
    reason: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    if (prefillReason) setReason(prefillReason);
  }, [prefillReason]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!ownerName.trim()) next.ownerName = 'Please enter your full name.';
    if (!phone.trim() || phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please provide a valid phone number so our team can confirm your visit.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!petName.trim()) next.petName = "Please enter your pet's name.";
    if (!preferredDate) next.preferredDate = 'Please select your preferred appointment date.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const ref = `VSP-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmitted({
      reference: ref,
      ownerName: ownerName.trim(),
      petName: petName.trim(),
      petType,
      date: preferredDate,
      time: preferredTime,
      reason,
      email: email.trim(),
    });
  };

  return (
    <div>
      <SubHero
        kicker="Appointment Booking"
        title="Arrange a Calm, Unhurried Visit for Your Pet."
        subtitle="Complete the enquiry form below and our reception team will confirm your appointment window and share any helpful preparation notes."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Main Booking Form or Confirmation */}
            <div className="lg:col-span-8">
              {submitted ? (
                <div className="rounded-[28px] bg-[#141B3A] text-[#F5F1E8] p-8 sm:p-10 space-y-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2A541] text-[#141B3A]">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#F2A541] tabular-nums">
                      Enquiry Reference · {submitted.reference}
                    </p>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                      Thank you, {submitted.ownerName}. We&apos;ve received {submitted.petName}
                      &apos;s booking enquiry.
                    </h2>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F5F1E8]/80">
                      Our clinical reception desk will reach out shortly to confirm your exact
                      consultation slot and send confirmation details to {submitted.email}.
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#1E274E] p-6 text-sm border border-[#F5F1E8]/12">
                    <div>
                      <dt className="text-xs text-[#F5F1E8]/62">Companion</dt>
                      <dd className="mt-1 font-semibold">
                        {submitted.petName} ({submitted.petType})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#F5F1E8]/62">Consultation Reason</dt>
                      <dd className="mt-1 font-semibold">{submitted.reason}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#F5F1E8]/62">Preferred Date</dt>
                      <dd className="mt-1 font-semibold tabular-nums">{submitted.date}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#F5F1E8]/62">Preferred Time</dt>
                      <dd className="mt-1 font-semibold">{submitted.time}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null);
                        setOwnerName('');
                        setPhone('');
                        setEmail('');
                        setPetName('');
                        setPreferredDate('');
                        setNotes('');
                      }}
                      className="rounded-xl bg-[#F2A541] px-5 py-3 text-sm font-semibold text-[#141B3A] hover:bg-[#e5952f]"
                    >
                      Book Another Pet
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/')}
                      className="rounded-xl border border-[#F5F1E8]/25 px-5 py-3 text-sm font-medium text-[#F5F1E8] hover:border-[#F2A541]"
                    >
                      Return to Homepage
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-[28px] bg-[#EFE9DC]/65 p-7 sm:p-10 border border-[#5F464B]/14 space-y-7"
                >
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                      Appointment Enquiry Details
                    </h2>
                    <p className="mt-1 text-sm text-[#5F464B]">
                      Fields marked with * are required so we can confirm your visit promptly.
                    </p>
                  </div>

                  {/* Owner Details */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-owner" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Pet Owner&apos;s Name *
                      </label>
                      <input
                        id="bk-owner"
                        type="text"
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      />
                      {errors.ownerName && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#4A0E0E]">
                          {errors.ownerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-phone" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="bk-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(503) 555-0192"
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#4A0E0E]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-email" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="bk-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#4A0E0E]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Pet Details */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 pt-2 border-t border-[#5F464B]/12">
                    <div>
                      <label htmlFor="bk-pet" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Pet&apos;s Name *
                      </label>
                      <input
                        id="bk-pet"
                        type="text"
                        value={petName}
                        onChange={(e) => setPetName(e.target.value)}
                        placeholder="e.g. Barnaby"
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      />
                      {errors.petName && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#4A0E0E]">
                          {errors.petName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-type" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Pet Type *
                      </label>
                      <select
                        id="bk-type"
                        value={petType}
                        onChange={(e) => setPetType(e.target.value)}
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      >
                        <option value="Dog">Dog</option>
                        <option value="Cat">Cat</option>
                        <option value="Rabbit / Small Mammal">Rabbit / Small Mammal</option>
                        <option value="Other Companion">Other Companion</option>
                      </select>
                    </div>
                  </div>

                  {/* Schedule & Reason */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 pt-2 border-t border-[#5F464B]/12">
                    <div>
                      <label htmlFor="bk-date" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Preferred Appointment Date *
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        value={preferredDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A] tabular-nums"
                      />
                      {errors.preferredDate && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#4A0E0E]">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="bk-time" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Preferred Time *
                      </label>
                      <select
                        id="bk-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      >
                        <option value="Morning (8:00 AM – 12:00 PM)">
                          Morning (8:00 AM – 12:00 PM)
                        </option>
                        <option value="Midday (12:00 PM – 3:00 PM)">
                          Midday (12:00 PM – 3:00 PM)
                        </option>
                        <option value="Late Afternoon (3:00 PM – 7:00 PM)">
                          Late Afternoon (3:00 PM – 7:00 PM)
                        </option>
                        <option value="Saturday (9:00 AM – 4:00 PM)">
                          Saturday (9:00 AM – 4:00 PM)
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="bk-reason" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Reason for Consultation *
                      </label>
                      <select
                        id="bk-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      >
                        {VETERINARY_SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="New Pet Welcome Visit">New Pet Welcome Visit</option>
                        <option value="Follow-Up / Recheck">Follow-Up / Recheck</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="bk-notes" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                        Additional Information (Symptoms, Comfort Notes, or Questions)
                      </label>
                      <textarea
                        id="bk-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Let us know if your pet is shy around other animals, prefers floor-level checks, or has specific symptoms..."
                        className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-xs text-[#5F464B]">
                      For urgent symptoms today, please call {CLINIC_INFO.phone} directly.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-7 py-3.5 text-sm font-semibold text-[#141B3A] whitespace-nowrap shrink-0 hover:bg-[#e5952f] transition-colors"
                    >
                      Submit Appointment Request
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Sidebar: Clinic Hours & Urgent Notice */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-[24px] bg-[#141B3A] text-[#F5F1E8] p-7 space-y-5">
                <div className="flex items-center gap-2.5 text-[#F2A541]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-[#F5F1E8]">
                    Clinic Opening Hours
                  </h3>
                </div>
                <dl className="space-y-3 text-sm">
                  {CLINIC_INFO.hours.map((row) => (
                    <div key={row.days} className="border-b border-[#F5F1E8]/10 pb-2.5 last:border-0 last:pb-0">
                      <dt className="font-medium text-[#F5F1E8]">{row.days}</dt>
                      <dd className="text-[#F5F1E8]/72 tabular-nums mt-0.5">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[24px] bg-[#4A0E0E] text-[#F5F1E8] p-7 space-y-3">
                <p className="text-xs font-medium text-[#F2A541]">Urgent Pet Care</p>
                <h3 className="font-display text-lg font-semibold">Need Same-Day Assessment?</h3>
                <p className="text-sm leading-relaxed text-[#F5F1E8]/82">
                  {CLINIC_INFO.urgentGuidance}
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#F2A541] tabular-nums hover:underline"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   INTERACTIVE ARCHITECTURAL CLINIC ACCESS MAP (USED IN CONTACT PAGE)
============================================================================ */
const MAP_POINTS = [
  {
    id: 'clinic',
    label: 'Vespera Main Entrance',
    coords: { x: 265, y: 155 },
    detail: 'Step-free main entry on Alderbrook Avenue with separate calm dog & cat arrival alcoves.',
    distance: '418 Alderbrook Ave, Suite 100',
  },
  {
    id: 'parking',
    label: 'Dedicated Client Parking',
    coords: { x: 145, y: 120 },
    detail: '8 reserved ground-level client bays directly beside the quiet courtyard walkway.',
    distance: '30 sec walk to entrance',
  },
  {
    id: 'dropoff',
    label: 'Mobility & Carrier Drop-Off',
    coords: { x: 325, y: 225 },
    detail: 'Covered pull-in bay for senior dogs, post-operative pickups, and calm cat carriers.',
    distance: 'Direct curb access',
  },
  {
    id: 'transit',
    label: 'Alderbrook Transit Stop',
    coords: { x: 430, y: 108 },
    detail: 'Westbound & eastbound neighbourhood streetcar and bus connection.',
    distance: '2 min level walk',
  },
];

function InteractiveClinicMap() {
  const [activeId, setActiveId] = useState('clinic');
  const activePoint = MAP_POINTS.find((p) => p.id === activeId) ?? MAP_POINTS[0];

  return (
    <div className="rounded-[26px] overflow-hidden bg-[#141B3A] text-[#F5F1E8] border border-[#141B3A]">
      <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#F5F1E8]/12">
        <div>
          <p className="text-xs font-medium text-[#F2A541]">Interactive Neighbourhood Access Map</p>
          <h3 className="mt-1 font-display text-xl font-semibold">Finding Vespera Easily</h3>
        </div>
        <span className="text-xs text-[#F5F1E8]/68">Select any marker for arrival notes</span>
      </div>

      {/* Interactive SVG Architectural Map */}
      <div className="relative bg-[#1A2347] p-4 sm:p-6">
        <svg
          viewBox="0 0 540 290"
          className="w-full h-auto rounded-2xl bg-[#141B3A]"
          role="img"
          aria-label="Interactive street and arrival map of Vespera Veterinary Clinic on Alderbrook Avenue"
        >
          {/* Architectural city blocks */}
          <rect x="28" y="24" width="150" height="82" rx="10" fill="#1F2952" />
          <rect x="205" y="24" width="160" height="82" rx="10" fill="#1F2952" />
          <rect x="392" y="24" width="120" height="72" rx="10" fill="#1F2952" />
          <rect x="28" y="182" width="140" height="84" rx="10" fill="#1F2952" />
          <rect x="200" y="182" width="175" height="84" rx="10" fill="#252E5B" />
          <rect x="404" y="148" width="108" height="118" rx="10" fill="#2A2047" />

          {/* Park greenery accent */}
          <circle cx="458" cy="206" r="32" fill="#5B3A8C" fillOpacity="0.35" />
          <text x="458" y="210" textAnchor="middle" fill="#F5F1E8" fillOpacity="0.6" fontSize="10">
            Elm Park
          </text>

          {/* Streets */}
          <path d="M0 144H540" stroke="#5F464B" strokeOpacity="0.55" strokeWidth="18" />
          <path d="M186 0V290" stroke="#5F464B" strokeOpacity="0.45" strokeWidth="14" />
          <path d="M384 0V290" stroke="#5F464B" strokeOpacity="0.4" strokeWidth="12" />

          {/* Street labels */}
          <text x="44" y="148" fill="#F5F1E8" fillOpacity="0.7" fontSize="10" fontWeight="600">
            ALDERBROOK AVENUE
          </text>
          <text
            x="189"
            y="78"
            fill="#F5F1E8"
            fillOpacity="0.55"
            fontSize="9"
            transform="rotate(-90 189 78)"
          >
            NW 14TH ST
          </text>

          {/* Clinic Footprint */}
          <rect
            x="228"
            y="118"
            width="116"
            height="62"
            rx="12"
            fill="#5B3A8C"
            fillOpacity="0.45"
            stroke="#F2A541"
            strokeWidth="1.5"
          />
          <text x="286" y="138" textAnchor="middle" fill="#F5F1E8" fontSize="10" fontWeight="600">
            Vespera Clinic
          </text>

          {/* Interactive Map Markers */}
          {MAP_POINTS.map((point) => {
            const selected = point.id === activeId;
            return (
              <g
                key={point.id}
                transform={`translate(${point.coords.x}, ${point.coords.y})`}
                onClick={() => setActiveId(point.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={point.label}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(point.id);
                  }
                }}
              >
                {selected && (
                  <circle r="18" fill="#F2A541" fillOpacity="0.24" />
                )}
                <circle
                  r={selected ? 10 : 8}
                  fill={selected ? '#F2A541' : '#F5F1E8'}
                  stroke="#141B3A"
                  strokeWidth="2.5"
                />
              </g>
            );
          })}
        </svg>

        {/* Marker Selector Buttons + Detail Panel */}
        <div className="mt-4 flex flex-wrap gap-2">
          {MAP_POINTS.map((point) => (
            <button
              key={point.id}
              type="button"
              onClick={() => setActiveId(point.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                point.id === activeId
                  ? 'bg-[#F2A541] text-[#141B3A]'
                  : 'bg-[#141B3A] text-[#F5F1E8]/80 border border-[#F5F1E8]/15 hover:border-[#F2A541]'
              }`}
            >
              {point.label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-[#141B3A] p-4 border border-[#F5F1E8]/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="font-display text-sm font-semibold text-[#F5F1E8]">
              {activePoint.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#F5F1E8]/76">{activePoint.detail}</p>
          </div>
          <span className="text-xs font-medium text-[#F2A541] whitespace-nowrap shrink-0">
            {activePoint.distance}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   CONTACT US PAGE (/contact)
============================================================================ */
export function ContactPage({ onNavigate }: PageNavProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Clinic Enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div>
      <SubHero
        kicker="Contact Vespera"
        title="We're Here Whenever You Have a Question About Your Pet."
        subtitle="Reach our clinic desk by phone, email, or message—or explore arrival parking and step-free access below."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10 space-y-14">
          {/* Contact Information Band */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[24px] bg-[#EFE9DC]/70 p-7 border border-[#5F464B]/14 space-y-2.5">
              <MapPin className="h-5 w-5 text-[#5B3A8C]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[#141B3A]">Clinic Address</h2>
              <p className="text-sm text-[#5F464B]">
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2}
              </p>
            </div>
            <div className="rounded-[24px] bg-[#EFE9DC]/70 p-7 border border-[#5F464B]/14 space-y-2.5">
              <Phone className="h-5 w-5 text-[#5B3A8C]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[#141B3A]">Phone &amp; Email</h2>
              <p className="text-sm text-[#5F464B] tabular-nums">
                <a href={CLINIC_INFO.phoneHref} className="hover:text-[#141B3A] font-medium">
                  {CLINIC_INFO.phone}
                </a>
                <br />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-[#141B3A]">
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
            <div className="rounded-[24px] bg-[#EFE9DC]/70 p-7 border border-[#5F464B]/14 space-y-2.5">
              <Clock className="h-5 w-5 text-[#5B3A8C]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[#141B3A]">Opening Hours</h2>
              <div className="text-sm text-[#5F464B] space-y-1">
                {CLINIC_INFO.hours.map((h) => (
                  <p key={h.days} className="tabular-nums">
                    <span className="font-medium text-[#141B3A]">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Map + Contact Form Split */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <InteractiveClinicMap />
              <div className="rounded-2xl bg-[#4A0E0E] text-[#F5F1E8] p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F2A541]">Ready to Visit?</p>
                  <p className="mt-1 font-display text-lg font-semibold">
                    Prefer to schedule an appointment directly?
                  </p>
                </div>
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/book');
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-5 py-3 text-sm font-semibold text-[#141B3A] whitespace-nowrap shrink-0 hover:bg-[#e5952f]"
                >
                  Book Appointment
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              {sent ? (
                <div className="rounded-[26px] bg-[#141B3A] text-[#F5F1E8] p-8 space-y-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2A541] text-[#141B3A]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-semibold">Message Received</h2>
                  <p className="text-sm leading-relaxed text-[#F5F1E8]/80">
                    Thank you, {name}. Our clinic team has received your enquiry and will respond to{' '}
                    {email} during clinic hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-xl bg-[#F2A541] px-5 py-2.5 text-sm font-semibold text-[#141B3A]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-[26px] bg-[#EFE9DC]/70 p-7 sm:p-8 border border-[#5F464B]/14 space-y-5"
                >
                  <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                    Send Us a Message
                  </h2>
                  <div>
                    <label htmlFor="ct-name" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="ct-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="ct-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ct-subject" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                      Topic
                    </label>
                    <select
                      id="ct-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                    >
                      <option>General Clinic Enquiry</option>
                      <option>Transferring Medical Records</option>
                      <option>Prescription or Diet Question</option>
                      <option>Feedback for Our Team</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ct-msg" className="block text-sm font-medium text-[#141B3A] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="ct-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-[#5F464B]/24 bg-white px-4 py-3 text-sm text-[#141B3A]"
                    />
                  </div>
                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#4A0E0E]">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#141B3A] px-6 py-3.5 text-sm font-semibold text-[#F5F1E8] hover:bg-[#5B3A8C] transition-colors"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   DEDICATED FAQ PAGE (/faq)
============================================================================ */
export function FaqPage({ onNavigate }: PageNavProps) {
  const [category, setCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(CLINIC_FAQS[0].id);

  const cats = ['All', 'Appointments', 'Clinical Care', 'Urgent & Billing'];
  const list =
    category === 'All' ? CLINIC_FAQS : CLINIC_FAQS.filter((f) => f.category === category);

  return (
    <div>
      <SubHero
        kicker="Frequently Asked Questions"
        title="Clear Answers Before You Visit."
        subtitle="Everything you need to know about arranging consultations, preparing nervous pets, vaccinations, urgent triage, and payment options."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[960px] px-6 lg:px-10">
          <div className="flex flex-wrap gap-2 mb-10">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  category === c
                    ? 'bg-[#141B3A] text-[#F5F1E8]'
                    : 'bg-[#EFE9DC] text-[#5F464B] hover:text-[#141B3A]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="divide-y divide-[#5F464B]/16 border-y border-[#5F464B]/16">
            {list.map((faq) => {
              const open = openId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : faq.id)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-xs font-medium text-[#5B3A8C]">{faq.category}</span>
                      <p className="mt-0.5 font-display text-lg font-semibold text-[#141B3A]">
                        {faq.question}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5F464B] transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {open && (
                    <p className="mt-3.5 text-base leading-relaxed text-[#5F464B]">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl bg-[#141B3A] text-[#F5F1E8] p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <h2 className="font-display text-xl font-semibold">Have another question?</h2>
              <p className="mt-1 text-sm text-[#F5F1E8]/78">
                Speak directly with our reception desk or book a tailored consultation.
              </p>
            </div>
            <a
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/book');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F2A541] px-5 py-3 text-sm font-semibold text-[#141B3A] whitespace-nowrap shrink-0 hover:bg-[#e5952f]"
            >
              Book an Appointment
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PRIVACY POLICY & TERMS AND CONDITIONS PAGES (/privacy & /terms)
============================================================================ */
export function LegalPage({
  type,
  onNavigate,
}: {
  type: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}) {
  const isPrivacy = type === 'privacy';
  return (
    <div>
      <SubHero
        kicker="Clinic Policies"
        title={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        subtitle={
          isPrivacy
            ? 'How Vespera Veterinary Clinic collects, protects, and uses client and patient information.'
            : 'Clear terms governing website usage, appointment enquiries, and veterinary care estimates.'
        }
        onNavigate={onNavigate}
      />
      <section className="bg-[#F5F1E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[820px] px-6 lg:px-10 space-y-8 text-base leading-relaxed text-[#5F464B]">
          {isPrivacy ? (
            <>
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit an appointment enquiry or contact message, we collect your name,
                  phone number, email address, and the details you choose to share about your pet so
                  we can coordinate veterinary care accurately.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  2. How Patient Records Are Protected
                </h2>
                <p>
                  Clinical records, diagnostic images, and client contact details are maintained
                  confidentially and shared only with your authorisation—for example, when
                  coordinating specialist or 24-hour emergency referrals or providing itemised
                  invoices to your chosen pet insurer.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  3. Contacting Us About Your Data
                </h2>
                <p>
                  You may request updates or copies of your pet&apos;s medical history at any time by
                  emailing {CLINIC_INFO.email} or calling {CLINIC_INFO.phone}.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  1. Educational Content Disclaimer
                </h2>
                <p>
                  Information published in Vespera&apos;s Pet Health Knowledge Centre is intended for
                  general educational awareness and does not substitute for an in-person clinical
                  examination or emergency veterinary intervention.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  2. Appointment Enquiries &amp; Rescheduling
                </h2>
                <p>
                  Online booking submissions represent an appointment request until confirmed by our
                  reception team. If your plans change, please give at least 24 hours&apos; notice so
                  another pet in need may use that consultation window.
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#141B3A]">
                  3. Transparent Estimates &amp; Payment
                </h2>
                <p>
                  Written treatment estimates are provided prior to diagnostics or surgical
                  procedures. Payment is settled upon conclusion of your appointment unless prior
                  arrangements have been agreed with the clinic.
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   404 ERROR PAGE
============================================================================ */
export function NotFoundPage({ onNavigate }: PageNavProps) {
  return (
    <section className="bg-[#141B3A] text-[#F5F1E8] -mt-[76px] pt-[148px] pb-28 min-h-[75vh] flex items-center">
      <div className="mx-auto max-w-[820px] px-6 text-center space-y-6">
        <div className="flex justify-center">
          <SubtlePawTrail className="w-36 h-12" color="#F2A541" />
        </div>
        <p className="font-display text-sm font-semibold text-[#F2A541] tabular-nums">Error 404</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight">
          This trail led somewhere unexpected.
        </h1>
        <p className="mx-auto max-w-lg text-base text-[#F5F1E8]/78">
          The page you are looking for may have moved or no longer exists. Return to our homepage or
          explore our veterinary services below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rounded-xl bg-[#F2A541] px-6 py-3.5 text-sm font-semibold text-[#141B3A] hover:bg-[#e5952f]"
          >
            Back to Homepage
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="rounded-xl border border-[#F5F1E8]/25 px-6 py-3.5 text-sm font-medium text-[#F5F1E8] hover:border-[#F2A541]"
          >
            Book an Appointment
          </button>
        </div>
      </div>
    </section>
  );
}
