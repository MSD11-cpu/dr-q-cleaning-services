import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ALL_SERVICES, BUSINESS_INFO } from '../data/business';
import {
  buildWhatsAppEnquiryMessage,
  buildWhatsAppUrl,
  validateBookingEnquiry,
  type BookingEnquiryInput,
} from '../utils/booking';

const INITIAL_FORM: BookingEnquiryInput = {
  fullName: '',
  phone: '',
  location: '',
  service: ALL_SERVICES[0].whatsappTopic,
  propertyNotes: '',
};

export function BookingSection() {
  const [form, setForm] = useState<BookingEnquiryInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingEnquiryInput, string>>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateBookingEnquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedMessage(buildWhatsAppEnquiryMessage(form));
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be restricted
    }
  };

  return (
    <section id="booking" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Verified Contact & Click-to-Call */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0049FC]">
                Booking &amp; Enquiry
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-tight text-[#0A0A0C] [text-wrap:balance]">
                Book your cleaning or request a service quote.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4E5664]">
                Fill in your property details to prepare a structured WhatsApp enquiry directly for
                our Lagos team, or call us immediately.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#0A0A0C]/12 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0049FC]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5664]">
                    Base Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0A0A0C]">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-[#4E5664]">
                    Serving {BUSINESS_INFO.serviceArea}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0049FC] hover:underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#0049FC]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5664]">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="mt-1 block text-base font-bold text-[#0A0A0C] tabular-nums hover:text-[#0049FC] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Structured Enquiry Builder */}
          <div className="lg:col-span-7 border border-[#0A0A0C]/15 bg-[#F4F6FA] p-6 sm:p-10">
            {submittedMessage ? (
              <div data-testid="booking-confirmation" className="space-y-6">
                <div className="flex items-center gap-2.5 text-[#0049FC]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-[#0A0A0C]">
                    WhatsApp Enquiry Ready
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4E5664]">
                  Launch WhatsApp below to send your formatted enquiry to{' '}
                  <span className="font-semibold text-[#0A0A0C] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                  .
                </p>

                <pre className="whitespace-pre-wrap border border-[#0A0A0C]/12 bg-white p-4 font-sans text-xs leading-relaxed text-[#0A0A0C]">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#0049FC] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-12 items-center gap-2 border border-[#0A0A0C]/20 bg-white px-5 text-sm font-medium text-[#0A0A0C] transition-colors hover:bg-[#0A0A0C] hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy Details'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMessage(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex h-12 items-center px-4 text-sm font-medium text-[#4E5664] hover:text-[#0A0A0C] whitespace-nowrap shrink-0"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0C]"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Chidi Nwosu"
                      className="mt-2 h-11 w-full border border-[#0A0A0C]/20 bg-white px-3.5 text-sm text-[#0A0A0C] placeholder:text-[#4E5664]/60 focus:border-[#0049FC] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0C]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. +234 803 000 0000"
                      className="mt-2 h-11 w-full border border-[#0A0A0C]/20 bg-white px-3.5 text-sm text-[#0A0A0C] placeholder:text-[#4E5664]/60 focus:border-[#0049FC] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0C]"
                    >
                      Area in Lagos
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Isolo, Lekki, Victoria Island"
                      className="mt-2 h-11 w-full border border-[#0A0A0C]/20 bg-white px-3.5 text-sm text-[#0A0A0C] placeholder:text-[#4E5664]/60 focus:border-[#0049FC] focus:outline-none"
                    />
                    {errors.location && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0C]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-2 h-11 w-full border border-[#0A0A0C]/20 bg-white px-3.5 text-sm text-[#0A0A0C] focus:border-[#0049FC] focus:outline-none"
                    >
                      {ALL_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.whatsappTopic}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0A0A0C]"
                  >
                    Property Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.propertyNotes}
                    onChange={(e) => setForm({ ...form, propertyNotes: e.target.value })}
                    placeholder="Property size, sofa pieces, move-in timing, or fumigation focus..."
                    className="mt-2 w-full border border-[#0A0A0C]/20 bg-white p-3.5 text-sm text-[#0A0A0C] placeholder:text-[#4E5664]/60 focus:border-[#0049FC] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#0049FC] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#0039CC] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Enquiry</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.telHref}
                    className="text-xs font-semibold text-[#0A0A0C] hover:text-[#0049FC] underline-offset-4 hover:underline tabular-nums"
                  >
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
