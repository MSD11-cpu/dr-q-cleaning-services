import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/business';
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
  service: SERVICES[0].whatsappTopic,
  propertyNotes: '',
};

export function BookingContactSection() {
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
    const msg = buildWhatsAppEnquiryMessage(form);
    setSubmittedMessage(msg);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context; WhatsApp launch remains available
    }
  };

  return (
    <section id="booking" className="bg-[#FBF9F5] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Verified Contact Information */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0F513E]">
                Booking &amp; Contact
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-tight text-[#111C18] [text-wrap:balance]">
                Schedule your site visit or direct WhatsApp quote.
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5B54]">
                Share your property location and cleaning requirements. Your enquiry formats
                instantly into a structured WhatsApp dispatch message for our Lagos team.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#111C18]/12 pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0F513E]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5B54]">
                    Verified Base Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#111C18]">
                    {BUSINESS_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-[#4B5B54]">
                    Service Area: {BUSINESS_INFO.serviceArea}
                  </p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0F513E] underline-offset-4 hover:underline"
                  >
                    <span>Directions on Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#0F513E]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5B54]">
                    Telephone &amp; WhatsApp Desk
                  </p>
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="mt-1 block text-base font-semibold text-[#111C18] tabular-nums underline-offset-4 hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay} ({BUSINESS_INFO.phoneInternational})
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking & Enquiry Form */}
          <div className="lg:col-span-7 border border-[#111C18]/12 bg-white p-6 sm:p-10">
            {submittedMessage ? (
              <div data-testid="booking-confirmation" className="space-y-6">
                <div className="flex items-center gap-2.5 text-[#0F513E]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold text-[#111C18]">
                    Enquiry Ready for WhatsApp
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#4B5B54]">
                  Click below to open WhatsApp with your structured booking details pre-filled for{' '}
                  <span className="font-semibold text-[#111C18]">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                  .
                </p>

                <pre className="whitespace-pre-wrap border border-[#111C18]/12 bg-[#FBF9F5] p-4 font-sans text-xs leading-relaxed text-[#111C18]">
                  {submittedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#0B2B22] px-6 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#124033] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Open in WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-12 items-center gap-2 border border-[#111C18]/20 px-5 text-sm font-medium text-[#111C18] transition-colors hover:bg-[#F1EDE4] whitespace-nowrap shrink-0"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMessage(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="inline-flex h-12 items-center px-4 text-sm font-medium text-[#4B5B54] hover:text-[#111C18] whitespace-nowrap shrink-0"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111C18]"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g. Chidi Nwosu"
                      className="mt-2 h-11 w-full border border-[#111C18]/20 bg-[#FBF9F5] px-3.5 text-sm text-[#111C18] placeholder:text-[#4B5B54]/60 focus:border-[#0B2B22] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111C18]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 0803 000 0000"
                      className="mt-2 h-11 w-full border border-[#111C18]/20 bg-[#FBF9F5] px-3.5 text-sm text-[#111C18] placeholder:text-[#4B5B54]/60 focus:border-[#0B2B22] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111C18]"
                    >
                      Location / Area in Lagos
                    </label>
                    <input
                      id="booking-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Isolo, Lekki Phase 1, Ikeja"
                      className="mt-2 h-11 w-full border border-[#111C18]/20 bg-[#FBF9F5] px-3.5 text-sm text-[#111C18] placeholder:text-[#4B5B54]/60 focus:border-[#0B2B22] focus:outline-none"
                    />
                    {errors.location && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111C18]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="mt-2 h-11 w-full border border-[#111C18]/20 bg-[#FBF9F5] px-3.5 text-sm text-[#111C18] focus:border-[#0B2B22] focus:outline-none"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.whatsappTopic}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#111C18]"
                  >
                    Property Details &amp; Preferred Date (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.propertyNotes}
                    onChange={(e) => setForm({ ...form, propertyNotes: e.target.value })}
                    placeholder="Number of bedrooms, sofa count, post-construction status, or preferred timing..."
                    className="mt-2 w-full border border-[#111C18]/20 bg-[#FBF9F5] p-3.5 text-sm text-[#111C18] placeholder:text-[#4B5B54]/60 focus:border-[#0B2B22] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2.5 bg-[#0B2B22] px-7 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#124033] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Enquiry</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.telHref}
                    className="text-xs font-semibold text-[#0F513E] underline-offset-4 hover:underline tabular-nums"
                  >
                    Or call {BUSINESS_INFO.phoneDisplay} directly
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
