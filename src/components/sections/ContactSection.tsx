import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { BRAND } from '../../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please write a message of at least 10 characters.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleCopyEmail = async () => {
    if (!BRAND.verifiedEmail) return;
    try {
      await navigator.clipboard.writeText(BRAND.verifiedEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  return (
    <section id="contact" className="relative py-28 px-5 lg:px-10 border-t border-[#C7CCD2]/10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Monumental TS Monogram & Verified Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 flex flex-col gap-7"
        >
          <div className="w-20 h-20 rounded-sm obsidian-glass border-[#C7CCD2]/35 flex items-center justify-center font-editorial text-4xl font-semibold text-chrome">
            {BRAND.monogram}
          </div>

          <div>
            <span className="font-mono-tech text-[11px] tracking-[0.28em] text-[#8E95A0] uppercase">
              08 // CONTACT
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl text-chrome font-semibold mt-2 leading-tight">
              LET&apos;S CREATE SOMETHING MEANINGFUL.
            </h2>
          </div>

          <div className="obsidian-glass rounded-sm p-6 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8E95A0] uppercase">
                IDENTITY
              </span>
              <span className="font-editorial text-2xl text-[#F4F1EA]">{BRAND.fullName}</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-[#C7CCD2]">
              <MapPin className="w-4 h-4 text-[#8E95A0]" />
              <span>{BRAND.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#C7CCD2]/15">
              <a
                href={BRAND.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/25 bg-[#08090B]/70 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#F4F1EA] hover:border-white hover:bg-white/10 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/25 bg-[#08090B]/70 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#F4F1EA] hover:border-white hover:bg-white/10 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              {BRAND.verifiedEmail && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#C7CCD2]/25 bg-[#08090B]/70 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#C7CCD2] hover:border-white hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
                </button>
              )}
            </div>
          </div>
          <div className="pt-4 border-t border-[#C7CCD2]/15 flex items-center gap-4">
            <img
              src="/frames/ezgif-frame-001.jpg"
              alt="Taufique Shaikh"
              loading="lazy"
              className="w-16 h-16 rounded-sm object-cover object-top grayscale contrast-125 border border-[#C7CCD2]/25 shrink-0"
            />
            <div>
              <p className="font-editorial italic text-xl sm:text-2xl text-[#F4F1EA] leading-snug">
                &ldquo;If you are building something thoughtful, I would be glad to talk.&rdquo;
              </p>
              <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#8E95A0] uppercase mt-1.5">
                {BRAND.firstName} {BRAND.lastName} — {BRAND.identity}
              </p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-6 obsidian-glass rounded-sm p-7 sm:p-9"
        >
          <span className="font-mono-tech text-[10px] tracking-[0.24em] text-[#8E95A0] uppercase block mb-5">
            SEND A MESSAGE
          </span>

          {submitted ? (
            <div className="p-6 rounded-sm bg-[#08090B]/80 border border-[#F4F1EA]/30 flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-[#F4F1EA]">
                <Check className="w-5 h-5" />
                <span className="font-editorial text-2xl">Message Prepared</span>
              </div>
              <p className="text-sm text-[#C7CCD2] leading-relaxed">
                Thank you for reaching out to Taufique Shaikh. Your message passed validation. You can also connect directly on LinkedIn or GitHub for immediate follow-up.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="self-start px-4 py-2 rounded-sm border border-[#C7CCD2]/30 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#F4F1EA] hover:border-white transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C7CCD2] uppercase block mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-3 rounded-sm bg-[#08090B]/80 border border-[#C7CCD2]/20 text-sm text-[#F4F1EA] placeholder:text-[#8E95A0]/60 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C7CCD2] uppercase block mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 rounded-sm bg-[#08090B]/80 border border-[#C7CCD2]/20 text-sm text-[#F4F1EA] placeholder:text-[#8E95A0]/60 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C7CCD2] uppercase block mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your idea, collaboration, or opportunity..."
                  required
                  className="w-full px-4 py-3 rounded-sm bg-[#08090B]/80 border border-[#C7CCD2]/20 text-sm text-[#F4F1EA] placeholder:text-[#8E95A0]/60 focus:outline-none focus:border-white transition-colors resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-mono-tech text-red-300 bg-red-950/40 border border-red-400/30 px-3.5 py-2.5 rounded-sm">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm bg-[#F4F1EA] text-[#08090B] font-mono-tech text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
