import React from 'react';
import {
  Camera,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { SALON_CONFIG } from '../../data/salonData';

export const ContactSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SALON_CONFIG.brandName}, I checked your live crowd status and would like to ask about visiting.`
  )}`;

  return (
    <section id="contact" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A66B]/40 bg-[#292522] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#C6A66B]">
            <MapPin className="h-3.5 w-3.5" />
            Visit &amp; Connect
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#F4EBDD] sm:text-4xl">
            Find {SALON_CONFIG.brandName}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#F4EBDD]/75 sm:text-base">
            Walk-ins welcome. Call ahead or message us on WhatsApp for quick questions about wait
            times or styles.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="glass-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C6A66B]/40 bg-[#111315] text-[#C6A66B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C6A66B]">
                    Salon Address
                  </h3>
                  <p className="mt-1 text-base font-semibold text-[#F4EBDD]">
                    {SALON_CONFIG.addressLine1}
                  </p>
                  <p className="text-sm text-[#F4EBDD]/75">{SALON_CONFIG.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C6A66B]/40 bg-[#111315] text-[#C6A66B]">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C6A66B]">
                    Opening Hours
                  </h3>
                  <div className="mt-2 space-y-1.5">
                    {SALON_CONFIG.openingHours.map((slot) => (
                      <div
                        key={slot.days}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[#F4EBDD]/75">{slot.days}</span>
                        <span className="font-semibold text-[#F4EBDD]">{slot.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C6A66B]/40 bg-[#111315] text-[#C6A66B]">
                  <Share2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#C6A66B]">
                    Social &amp; Updates
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2.5">
                    <a
                      href={SALON_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#111315]/75 px-3 py-1.5 text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:text-[#C6A66B]"
                    >
                      <Camera className="h-3.5 w-3.5 text-[#C6A66B]" />
                      {SALON_CONFIG.instagramHandle}
                    </a>
                    <a
                      href={SALON_CONFIG.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#111315]/75 px-3 py-1.5 text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:text-[#C6A66B]"
                    >
                      Facebook
                    </a>
                    <a
                      href={SALON_CONFIG.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#8B7355]/45 bg-[#111315]/75 px-3 py-1.5 text-xs font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:text-[#C6A66B]"
                    >
                      YouTube
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: Call & WhatsApp */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={SALON_CONFIG.phoneHref}
                className="gold-gradient-btn inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-sm transition active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {SALON_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#8B7355]/55 bg-[#111315]/80 px-5 py-3.5 text-sm font-semibold text-[#F4EBDD] transition hover:border-[#C6A66B] hover:text-[#C6A66B] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A66B]" />
                <span>WhatsApp Salon</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Placeholder Card */}
          <div className="glass-panel relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl p-6 text-[#F4EBDD] sm:p-8 lg:col-span-6">
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 2px 2px, rgba(198,166,107,0.75) 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
            />

            <div className="relative flex items-center justify-between">
              <span className="rounded-full border border-[#C6A66B]/45 bg-[#111315]/90 px-3 py-1 text-xs font-semibold text-[#C6A66B]">
                Location Preview
              </span>
              <a
                href={SALON_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4EBDD] hover:text-[#C6A66B]"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative my-8 flex flex-col items-center justify-center text-center">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#C6A66B] text-[#111315] shadow-[0_0_40px_rgba(198,166,107,0.35)]">
                <MapPin className="h-8 w-8" />
                <span className="absolute inset-0 animate-ping rounded-full border border-[#C6A66B]/60" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-[#F4EBDD]">
                {SALON_CONFIG.brandName}
              </h3>
              <p className="mt-1 text-sm text-[#F4EBDD]/75">
                {SALON_CONFIG.addressLine1}, {SALON_CONFIG.addressLine2}
              </p>
            </div>

            <a
              href={SALON_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="relative inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#C6A66B]/45 bg-[#111315]/85 px-5 py-3 text-sm font-bold text-[#F4EBDD] transition hover:bg-[#C6A66B] hover:text-[#111315]"
            >
              <MapPin className="h-4 w-4 text-[#C6A66B]" />
              <span>Get Directions in Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
