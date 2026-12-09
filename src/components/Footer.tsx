import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../data/clinicData';
import { VesperaLogo } from './BrandVisuals';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#141B3A] text-[#F5F1E8] border-t border-[#F5F1E8]/10">
      {/* Upper Deep Burgundy Editorial Ribbon */}
      <div className="bg-[#4A0E0E] border-b border-[#F5F1E8]/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-6 py-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#F2A541]">
              New &amp; Returning Pet Families Welcome
            </p>
            <p className="mt-1.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F1E8]">
              Calm, thorough veterinary medicine for every chapter of their life.
            </p>
          </div>
          <a
            href="/book"
            onClick={(e) => handleLink(e, '/book')}
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto rounded-xl bg-[#F2A541] px-6 py-3.5 text-sm font-semibold text-[#141B3A] whitespace-nowrap shrink-0 transition-colors hover:bg-[#e5952f]"
          >
            Book an Appointment
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block rounded-lg"
              aria-label="Vespera Veterinary Clinic Home"
            >
              <VesperaLogo variant="light" />
            </a>
            <p className="text-sm leading-relaxed text-[#F5F1E8]/78 max-w-sm">
              Vespera Veterinary Clinic brings together unhurried general medicine, in-clinic diagnostics,
              preventive guidance, dentistry, and soft-tissue surgery inside a serene, pet-centred sanctuary.
            </p>
            <div className="flex items-center gap-4 pt-1 text-sm text-[#F5F1E8]/75">
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="hover:text-[#F2A541] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-[#F5F1E8]/30">·</span>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="hover:text-[#F2A541] transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="text-[#F5F1E8]/30">·</span>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="hover:text-[#F2A541] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-[#F5F1E8]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F1E8]/75">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Veterinarians', path: '/team' },
                { label: 'Clinic & Facilities', path: '/facilities' },
                { label: 'Pet Health Resources', path: '/resources' },
                { label: 'Knowledge Blog', path: '/blog' },
                { label: 'FAQs', path: '/faq' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => handleLink(e, link.path)}
                    className="hover:text-[#F2A541] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#F5F1E8]">Veterinary Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F1E8]/75">
              {VETERINARY_SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => handleLink(e, `/services/${service.slug}`)}
                    className="hover:text-[#F2A541] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F5F1E8]">Clinic Details</h3>
              <ul className="mt-4 space-y-3 text-sm text-[#F5F1E8]/78">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2A541]" aria-hidden="true" />
                  <span>
                    {CLINIC_INFO.addressLine1}
                    <br />
                    {CLINIC_INFO.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F2A541]" aria-hidden="true" />
                  <a href={CLINIC_INFO.phoneHref} className="hover:text-[#F2A541] transition-colors tabular-nums">
                    {CLINIC_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F2A541]" aria-hidden="true" />
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="hover:text-[#F2A541] transition-colors break-all"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-t border-[#F5F1E8]/12 pt-5">
              <h3 className="font-display text-sm font-semibold text-[#F5F1E8]">Opening Hours</h3>
              <dl className="mt-3 space-y-2 text-sm text-[#F5F1E8]/75">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.days} className="flex flex-col">
                    <dt className="font-medium text-[#F5F1E8]/90">{row.days}</dt>
                    <dd className="tabular-nums text-[#F5F1E8]/70">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#F5F1E8]/12 pt-8 text-xs text-[#F5F1E8]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-[#F2A541] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-[#F2A541] transition-colors"
            >
              Terms and Conditions
            </a>
            <a
              href="/book"
              onClick={(e) => handleLink(e, '/book')}
              className="hover:text-[#F2A541] transition-colors"
            >
              Appointment Enquiry
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
