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
    <section id="booking" className="scroll-mt-20 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Direct Contact & Address */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#173B78]">
                Contact
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#101827] [text-wrap:balance]">
                Schedule a service with our Lagos desk.
              </h2>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#4A5568]">
                Share your location and service requirements to compose a clean WhatsApp booking
                message, or contact our team directly by phone.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#B9CBE8]/70 pt-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#173B78]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    Operations Office
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#101827]">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-[#4A5568]">{BUSINESS_INFO.serviceArea}</p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#173B78] hover:underline underline-offset-4"
                  >
                    <span>Open Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#173B78]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="mt-1 block text-base font-bold text-[#101827] tabular-nums hover:text-[#173B78] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Soft White & Silver Blue Enquiry Builder */}
          <div className="lg:col-span-7 bg-[#F5F7FB] p-7 sm:p-12 border border-[#B9CBE8]/75">
            {submittedMessage ? (
              <div data-testid="booking-confirmation" className="space-y-6">
                <div className="flex items-center gap-2.5 text-[#173B78]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-[#101827]">
                    WhatsApp Enquiry Ready
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4A5568]">
                  Open WhatsApp below to send your enquiry directly to{' '}
                  <span className="font-semibold text-[#101827] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                  .
                </p>

                <pre className="whitespace-pre-wrap border border-[#B9CBE8]/70 bg-white p-5 font-sans text-xs leading-relaxed text-[#101827]">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#173B78] px-6 text-sm font-semibold text-[#F5F7FB] transition-colors hover:bg-[#102B59] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-12 items-center gap-2 border border-[#B9CBE8] bg-white px-5 text-sm font-medium text-[#101827] transition-colors hover:bg-[#101827] hover:text-[#F5F7FB] whitespace-nowrap shrink-0"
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
                    className="inline-flex h-12 items-center px-4 text-sm font-medium text-[#4A5568] hover:text-[#101827] whitespace-nowrap shrink-0"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101827]"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your name"
                      className="mt-2 h-12 w-full border border-[#B9CBE8] bg-white px-4 text-sm text-[#101827] placeholder:text-[#4A5568]/60 focus:border-[#173B78] focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101827]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 ..."
                      className="mt-2 h-12 w-full border border-[#B9CBE8] bg-white px-4 text-sm text-[#101827] placeholder:text-[#4A5568]/60 focus:border-[#173B78] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101827]"
                    >
                      Area in Lagos
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Isolo, Lekki, VI"
                      className="mt-2 h-12 w-full border border-[#B9CBE8] bg-white px-4 text-sm text-[#101827] placeholder:text-[#4A5568]/60 focus:border-[#173B78] focus:outline-none"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#101827]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-2 h-12 w-full border border-[#B9CBE8] bg-white px-4 text-sm text-[#101827] focus:border-[#173B78] focus:outline-none"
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
                    className="block text-xs font-semibold uppercase tracking-wider text-[#101827]"
                  >
                    Property Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.propertyNotes}
                    onChange={(e) => setForm({ ...form, propertyNotes: e.target.value })}
                    placeholder="Property size, upholstery pieces, move-in timing, or fumigation focus..."
                    className="mt-2 w-full border border-[#B9CBE8] bg-white p-4 text-sm text-[#101827] placeholder:text-[#4A5568]/60 focus:border-[#173B78] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#173B78] px-7 text-sm font-semibold text-[#F5F7FB] transition-colors hover:bg-[#102B59] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Enquiry</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.telHref}
                    className="text-xs font-semibold text-[#101827] hover:text-[#173B78] underline-offset-4 hover:underline tabular-nums"
                  >
                    Or call {BUSINESS_INFO.phoneDisplay}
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
