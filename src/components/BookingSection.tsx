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

const FIELD_CLASS =
  'mt-2 h-12 w-full border border-[#B9CBE8]/25 bg-white/[0.04] px-4 text-sm text-[#F4F7FC] placeholder:text-[#8CA0BC]/70 transition-colors focus:border-[#8FB7F5] focus:bg-white/[0.07] focus:outline-none';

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
    <section
      id="booking"
      className="relative scroll-mt-20 ambient-illumination-deep border-t border-[#B9CBE8]/10 bg-[#07111F] text-[#F4F7FC] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left: Direct Contact & Address */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8FB7F5]">
                Contact
              </p>
              <h2 className="mt-3 font-display text-sheen text-[clamp(2rem,3.8vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.025em] [text-wrap:balance]">
                Schedule a service with our Lagos desk.
              </h2>
              <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#A7B7CD]">
                Share your location and service requirements to compose a clean WhatsApp booking
                message, or contact our team directly by phone.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#B9CBE8]/15 pt-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#8FB7F5]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8CA0BC]">
                    Operations Office
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F7FC]">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-[#8CA0BC]">{BUSINESS_INFO.serviceArea}</p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#8FB7F5] hover:underline underline-offset-4"
                  >
                    <span>Open Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#8FB7F5]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8CA0BC]">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="mt-1 block text-base font-bold text-[#F4F7FC] tabular-nums hover:text-[#8FB7F5] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Elevated Dark Glass Enquiry Builder */}
          <div className="lg:col-span-7 ambient-illumination-deeper border border-[#B9CBE8]/15 bg-[#0B1626] p-7 shadow-[0_30px_80px_rgba(3,9,18,0.45)] sm:p-12">
            {submittedMessage ? (
              <div data-testid="booking-confirmation" className="space-y-6">
                <div className="flex items-center gap-2.5 text-[#8FB7F5]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-[#F4F7FC]">
                    WhatsApp Enquiry Ready
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#A7B7CD]">
                  Open WhatsApp below to send your enquiry directly to{' '}
                  <span className="font-semibold text-[#F4F7FC] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                  .
                </p>

                <pre className="whitespace-pre-wrap border border-[#B9CBE8]/15 bg-[#07111F] p-5 font-sans text-xs leading-relaxed text-[#E8EEF7]">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#8FB7F5] px-6 text-sm font-semibold text-[#07111F] transition-colors hover:bg-[#B7D0FA] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-12 items-center gap-2 border border-[#B9CBE8]/25 bg-white/[0.05] px-5 text-sm font-medium text-[#F4F7FC] transition-colors hover:border-[#8FB7F5] hover:bg-white/[0.09] whitespace-nowrap shrink-0"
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
                    className="inline-flex h-12 items-center px-4 text-sm font-medium text-[#8CA0BC] hover:text-[#F4F7FC] whitespace-nowrap shrink-0"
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
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C3D1E4]"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your name"
                      className={FIELD_CLASS}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C3D1E4]"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 ..."
                      className={`${FIELD_CLASS} tabular-nums`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C3D1E4]"
                    >
                      Area in Lagos
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Isolo, Lekki, VI"
                      className={FIELD_CLASS}
                    />
                    {errors.location && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C3D1E4]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={`${FIELD_CLASS} [&>option]:bg-[#0B1626] [&>option]:text-[#F4F7FC]`}
                    >
                      {ALL_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.whatsappTopic}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#FCA5A5]">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C3D1E4]"
                  >
                    Property Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.propertyNotes}
                    onChange={(e) => setForm({ ...form, propertyNotes: e.target.value })}
                    placeholder="Property size, upholstery pieces, move-in timing, or fumigation focus..."
                    className="mt-2 w-full border border-[#B9CBE8]/25 bg-white/[0.04] p-4 text-sm text-[#F4F7FC] placeholder:text-[#8CA0BC]/70 transition-colors focus:border-[#8FB7F5] focus:bg-white/[0.07] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#8FB7F5] px-7 text-sm font-semibold text-[#07111F] shadow-[0_10px_35px_rgba(66,119,204,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#B7D0FA] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Enquiry</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.telHref}
                    className="text-xs font-semibold text-[#C3D1E4] hover:text-[#8FB7F5] underline-offset-4 hover:underline tabular-nums"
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
