import { useState, useEffect, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Mail, MessageSquareQuote, Send, ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

const PROJECT_TYPES = [
  'Graphic Design',
  'Twitch & Streaming Branding',
  'Animated Alerts & Emotes',
  'VTuber & Character Design',
  'CG & Digital Art',
  'Website Design',
  'Custom Creative Collaboration',
];

const BUDGET_RANGES = [
  'Exploring / Under $250',
  '$250 – $500',
  '$500 – $1,200',
  '$1,200 – $2,500',
  '$2,500+',
  'Let’s discuss scope first',
];

interface CommunityAndContactSectionProps {
  preselectedType: string;
}

export function CommunityAndContactSection({
  preselectedType,
}: CommunityAndContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Community verified feedback note composer (honest replacement for unprovided testimonials)
  const [communityQuotes, setCommunityQuotes] = useState<
    { id: string; author: string; role: string; text: string }[]
  >([]);
  const [showNoteComposer, setShowNoteComposer] = useState(false);
  const [noteAuthor, setNoteAuthor] = useState('');
  const [noteRole, setNoteRole] = useState('');
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    if (preselectedType) {
      const matched = PROJECT_TYPES.find(
        (t) => t.toLowerCase() === preselectedType.toLowerCase()
      );
      setProjectType(matched ?? preselectedType);
    }
  }, [preselectedType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email address, and a brief note about your vision.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const handleAddCommunityNote = (e: FormEvent) => {
    e.preventDefault();
    if (!noteAuthor.trim() || !noteText.trim()) return;
    setCommunityQuotes((prev) => [
      {
        id: String(Date.now()),
        author: noteAuthor.trim(),
        role: noteRole.trim() || 'Creative Collaborator',
        text: noteText.trim(),
      },
      ...prev,
    ]);
    setNoteAuthor('');
    setNoteRole('');
    setNoteText('');
    setShowNoteComposer(false);
  };

  const handleSocialAction = async (id: string, value: string, href: string) => {
    if (id === 'email') {
      window.location.href = href;
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Testimonials / Community Section */}
      <section
        id="community"
        className="relative border-t border-white/10 bg-[#09070D] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
                Community &amp; Collaboration
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                Words From The{' '}
                <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                  Creative Community.
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowNoteComposer((prev) => !prev)}
              className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-white/20 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF4FA3]/60 hover:text-[#FFB6D9] lg:self-auto"
            >
              <MessageSquareQuote className="h-4 w-4 text-[#FF4FA3]" />
              <span>{showNoteComposer ? 'Close Feedback Form' : 'Share Verified Feedback'}</span>
            </button>
          </div>

          {showNoteComposer && (
            <form
              onSubmit={handleAddCommunityNote}
              className="am-glass mt-8 rounded-2xl p-6 sm:p-8"
            >
              <p className="font-display text-lg font-semibold text-white">
                Add a Collaborator Reflection
              </p>
              <p className="mt-1 text-xs text-white/60">
                Preview how verified client reflections appear in the studio showcase.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={noteAuthor}
                  onChange={(e) => setNoteAuthor(e.target.value)}
                  placeholder="Your name or creator handle"
                  required
                  className="rounded-lg border border-white/15 bg-[#09070D]/80 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FF4FA3] focus:outline-none"
                />
                <input
                  type="text"
                  value={noteRole}
                  onChange={(e) => setNoteRole(e.target.value)}
                  placeholder="Role or channel (e.g. Twitch Streamer)"
                  className="rounded-lg border border-white/15 bg-[#09070D]/80 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#FF4FA3] focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Share your experience working with AM Studio..."
                required
                className="mt-4 w-full rounded-lg border border-white/15 bg-[#09070D]/80 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FF4FA3] focus:outline-none"
              />
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg bg-[#FF4FA3] px-5 py-2 text-xs font-semibold text-[#09070D] hover:bg-[#FFB6D9]"
                >
                  Preview Reflection Card
                </button>
              </div>
            </form>
          )}

          {/* Editorial Community Cards (No Fabricated Client Quotes) */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {communityQuotes.length > 0 ? (
              communityQuotes.map((quote) => (
                <motion.blockquote
                  key={quote.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="am-glass am-glass-hover flex flex-col justify-between rounded-2xl p-7 lg:col-span-6"
                >
                  <p className="font-serif-accent text-xl leading-relaxed text-white/90 sm:text-2xl">
                    &ldquo;{quote.text}&rdquo;
                  </p>
                  <footer className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-display text-sm font-semibold text-white">
                      {quote.author}
                    </p>
                    <p className="text-xs text-[#FFB6D9]">{quote.role}</p>
                  </footer>
                </motion.blockquote>
              ))
            ) : (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="am-glass rounded-2xl p-7 lg:col-span-7"
                >
                  <p className="text-xs font-medium tracking-[0.18em] text-[#FFB6D9]">
                    Verified Testimonials Policy
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    Authentic Client Stories Only.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    AM Studio publishes testimonials exclusively from verified commissioned
                    collaborations with real creators, streamers, and brands. As new client
                    releases go live, their direct words are featured right here — never
                    synthetic or placeholder quotes.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="am-glass flex flex-col justify-between rounded-2xl p-7 lg:col-span-5"
                >
                  <div>
                    <p className="text-xs font-medium tracking-[0.18em] text-[#9B5CFF]">
                      Studio Promise
                    </p>
                    <p className="mt-3 font-serif-accent text-2xl leading-snug text-white">
                      &ldquo;Every creator deserves a visual identity crafted with originality,
                      precision, and genuine care.&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/10 pt-4 text-xs text-white/60">
                    Annabella Miles · Founder, AM Studio
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative border-t border-white/10 bg-[#0D0914] py-20 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[580px] -translate-x-1/2 rounded-full bg-[#FF4FA3]/10 blur-[150px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Info & Social Links */}
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.2em] text-[#FFB6D9]">
                Start a Creative Collaboration
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                Have An Idea?{' '}
                <span className="font-serif-accent font-semibold text-[#FFB6D9]">
                  Let&apos;s Make It Real.
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75">
                Whether you&apos;re a streamer, content creator, gamer, brand, or fellow creative,
                I&apos;d love to turn your vision into something extraordinary.
              </p>

              {/* Social Links (Editable Placeholders + Direct Email) */}
              <div className="mt-10">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-[0.18em] text-white/55">
                    Connect &amp; Channels
                  </p>
                  <p className="text-[11px] text-white/45">
                    Placeholder handles editable before launch
                  </p>
                </div>

                <div className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#09070D]/75">
                  {SOCIAL_LINKS.map((item) => {
                    const copied = copiedId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          handleSocialAction(item.id, item.handlePlaceholder, item.href)
                        }
                        className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4FA3]"
                      >
                        <div>
                          <p className="font-display text-sm font-semibold text-white">
                            {item.label}
                          </p>
                          <p className="text-xs text-white/55">{item.handlePlaceholder}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFB6D9]">
                          {item.id === 'email' ? (
                            <>
                              <Mail className="h-3.5 w-3.5" />
                              <span>Email</span>
                            </>
                          ) : copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#FF4FA3]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 opacity-75" />
                              <span>Copy handle</span>
                            </>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Interactive Project Form */}
            <div className="lg:col-span-7">
              <div className="am-glass rounded-2xl p-6 sm:p-9">
                {submitted ? (
                  <div className="flex flex-col items-start justify-center py-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF4FA3]/20 text-[#FF4FA3]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-white">
                      Your Project Brief Is Ready
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                      Thank you, <span className="font-semibold text-white">{name}</span>. Your
                      inquiry for <span className="text-[#FFB6D9]">{projectType}</span> ({budget})
                      has been prepared. You can send it directly to Anna&apos;s inbox below or
                      submit another note.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:annabellamiles05@gmail.com?subject=${encodeURIComponent(
                          `AM Studio Inquiry: ${projectType} (${name})`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType}\nBudget: ${budget}\n\n${message}`
                        )}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FF4FA3] px-5 py-2.5 text-sm font-semibold text-[#09070D] hover:bg-[#FFB6D9]"
                      >
                        <span>Open in Email Client</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setMessage('');
                        }}
                        className="min-h-[44px] rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium tracking-wide text-white/75"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name or creator alias"
                          required
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09070D]/80 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#FF4FA3] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium tracking-wide text-white/75"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          required
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09070D]/80 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#FF4FA3] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-type"
                          className="block text-xs font-medium tracking-wide text-white/75"
                        >
                          Project Type
                        </label>
                        <select
                          id="contact-type"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09070D]/90 px-4 py-3 text-sm text-white transition-colors focus:border-[#FF4FA3] focus:outline-none"
                        >
                          {PROJECT_TYPES.map((type) => (
                            <option key={type} value={type} className="bg-[#09070D] text-white">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="block text-xs font-medium tracking-wide text-white/75"
                        >
                          Project Budget
                        </label>
                        <select
                          id="contact-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="mt-2 w-full rounded-lg border border-white/15 bg-[#09070D]/90 px-4 py-3 text-sm text-white transition-colors focus:border-[#FF4FA3] focus:outline-none"
                        >
                          {BUDGET_RANGES.map((range) => (
                            <option key={range} value={range} className="bg-[#09070D] text-white">
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium tracking-wide text-white/75"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about your vision, theme, favorite colors, timeline, and creative goals..."
                        required
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#09070D]/80 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-colors focus:border-[#FF4FA3] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#FFB6D9]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FF4FA3] px-6 py-3.5 text-sm font-semibold text-[#09070D] transition-all duration-200 hover:bg-[#FFB6D9] hover:shadow-[0_12px_32px_-8px_rgba(255,79,163,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB6D9]"
                    >
                      <span>Let&apos;s Create Something Amazing</span>
                      <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
