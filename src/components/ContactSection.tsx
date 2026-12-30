import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { STORE_CONFIG, buildWhatsAppUrl } from '../data/storeConfig';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setError('Please fill in your name, phone number, and message.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappHref = buildWhatsAppUrl(
    name.trim() || phone.trim() || message.trim()
      ? `Hello ${STORE_CONFIG.name}, I am ${name.trim() || 'a customer'} (${phone.trim() || 'phone not provided'}). ${message.trim() || 'I would like to check phone availability.'}`
      : `Hello ${STORE_CONFIG.name}, I would like to inquire about a smartphone.`
  );

  return (
    <section
      id="contact"
      className="border-t border-[#161513]/8 bg-[#F1EFEA]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#9A6B2F]">Contact & Location</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#161513] sm:text-4xl">
            Visit the store or send a quick inquiry
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
            Check live stock, ask about exchange pricing, or confirm EMI
            eligibility before you drop by.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left column: Contact Form */}
          <div className="rounded-2xl bg-white p-6 shadow-xs sm:p-8 lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-[#161513]">
              Send us a message
            </h3>
            <p className="mt-1 text-sm text-[#5C5852]">
              Leave your details and our showroom team will get back to you.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-[#FAF9F6] p-6 text-center">
                <CheckCircle2 className="mx-auto h-9 w-9 text-[#1E7E54]" />
                <h4 className="mt-3 font-display text-lg font-semibold text-[#161513]">
                  Inquiry received
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C5852]">
                  Thank you, <span className="font-medium text-[#161513]">{name}</span>.
                  For the fastest reply, you can also send this message directly on
                  WhatsApp.
                </p>
                <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#161513] px-5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2825]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open in WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-[#161513]/15 px-5 text-sm font-semibold text-[#161513] transition-colors hover:bg-[#F1EFEA]"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#161513]"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#161513]/15 bg-[#FAF9F6] px-3.5 text-sm text-[#161513] placeholder:text-[#5C5852]/70 transition-colors focus:border-[#9A6B2F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#161513]"
                  >
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#161513]/15 bg-[#FAF9F6] px-3.5 text-sm text-[#161513] tabular-nums placeholder:text-[#5C5852]/70 transition-colors focus:border-[#9A6B2F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#161513]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Which phone model, accessory, or EMI plan are you interested in?"
                    className="mt-1.5 w-full resize-none rounded-lg border border-[#161513]/15 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#161513] placeholder:text-[#5C5852]/70 transition-colors focus:border-[#9A6B2F] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#A63A2B]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#161513] px-5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2825] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A6B2F]"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#161513]/15 px-5 text-sm font-semibold text-[#161513] transition-colors hover:bg-[#F1EFEA] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#1E7E54]" />
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right column: Replaceable store details + Google Map placeholder */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-2xl bg-white p-6 shadow-xs sm:p-7">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EFEA] text-[#9A6B2F]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#5C5852]">
                      Shop Address · Editable Placeholder
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#161513]">
                      {STORE_CONFIG.addressLine1}
                    </p>
                    <p className="text-sm text-[#5C5852]">
                      {STORE_CONFIG.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#161513]/8 pt-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EFEA] text-[#9A6B2F]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#5C5852]">
                      Phone Number · Editable Placeholder
                    </p>
                    <a
                      href={`tel:${STORE_CONFIG.phoneHref}`}
                      className="mt-1 inline-block text-sm font-semibold text-[#161513] tabular-nums transition-colors hover:text-[#9A6B2F]"
                    >
                      {STORE_CONFIG.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#5C5852]">
                      {STORE_CONFIG.phoneNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-[#161513]/8 pt-5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1EFEA] text-[#9A6B2F]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#5C5852]">
                      Opening Hours · Editable Placeholder
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#161513] tabular-nums">
                      {STORE_CONFIG.hoursPrimary}
                    </p>
                    <p className="text-xs text-[#5C5852]">
                      {STORE_CONFIG.hoursSecondary}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map placeholder */}
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-white shadow-xs">
              {STORE_CONFIG.googleMapsEmbedUrl ? (
                <iframe
                  title="Shree Tech Mobile Store location map"
                  src={STORE_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 lg:h-full lg:min-h-[230px]"
                />
              ) : (
                <div className="relative flex h-64 w-full flex-col items-center justify-center overflow-hidden bg-[#ECE9E1] p-6 text-center lg:h-full lg:min-h-[230px]">
                  {/* Subtle architectural street-grid background */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full text-[#161513]/8"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id="store-map-grid"
                        width="48"
                        height="48"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 48 0 L 0 0 0 48"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#store-map-grid)" />
                    <path
                      d="M -20 170 Q 160 120 340 165 T 700 110"
                      fill="none"
                      stroke="rgba(255,255,255,0.72)"
                      strokeWidth="14"
                    />
                    <path
                      d="M 180 -20 L 245 320"
                      fill="none"
                      stroke="rgba(255,255,255,0.6)"
                      strokeWidth="10"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#161513] text-[#FAF9F6] shadow-md">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <p className="mt-3 font-display text-base font-semibold text-[#161513]">
                      Google Map Embed Placeholder
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#5C5852]">
                      Paste your Google Maps embed URL in{' '}
                      <span className="font-medium text-[#161513]">
                        storeConfig.ts
                      </span>{' '}
                      to display an interactive map here.
                    </p>
                    <a
                      href={STORE_CONFIG.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-4 text-xs font-semibold text-[#161513] shadow-xs transition-colors hover:bg-[#FAF9F6]"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
