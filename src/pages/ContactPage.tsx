import { motion } from 'motion/react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import {
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/SocialIcons';
import { CONTACT_DETAILS } from '../data/content';

export function ContactPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-[#421704]/10 bg-[#FDFBF7]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-sm font-semibold text-[#B55317]">Contact Us</p>
            <h1 className="mt-3 font-[Outfit] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#421704]">
              Connect With VillageVet India
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#421704]/80 sm:text-lg">
              Reach our helpline directly, follow our official farmer awareness
              channels, or send us a message using the inquiry form below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Two-Column Split Layout */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact & Community Channels */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* Direct Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#421704]/10 bg-[#FFFFFF] p-6 sm:p-7"
            >
              <h2 className="font-[Outfit] text-xl font-bold tracking-tight text-[#421704]">
                Direct Helpline &amp; Email
              </h2>
              <p className="mt-1.5 text-sm text-[#421704]/70">
                Speak directly with our support and partnership desk.
              </p>

              <div className="mt-6 space-y-4">
                <motion.a
                  href={CONTACT_DETAILS.phoneHref}
                  whileHover={{ y: -2, x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-4 rounded-xl border border-[#421704]/10 bg-[#FDFBF7] p-4 transition-colors duration-150 hover:border-[#F5B81A] hover:shadow-xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5B81A]/20 text-[#421704] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#421704]/65">
                      Phone / Helpline
                    </p>
                    <p className="mt-0.5 font-[Outfit] text-lg font-bold tabular-nums text-[#421704] transition-colors group-hover:text-[#B55317]">
                      {CONTACT_DETAILS.phoneDisplay}
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  href={CONTACT_DETAILS.emailHref}
                  whileHover={{ y: -2, x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-4 rounded-xl border border-[#421704]/10 bg-[#FDFBF7] p-4 transition-colors duration-150 hover:border-[#F5B81A] hover:shadow-xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#B55317]/12 text-[#B55317] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#421704]/65">
                      Email
                    </p>
                    <p className="mt-0.5 truncate font-[Outfit] text-base font-bold text-[#421704] transition-colors group-hover:text-[#B55317] sm:text-lg">
                      {CONTACT_DETAILS.email}
                    </p>
                  </div>
                </motion.a>
              </div>
            </motion.div>

            {/* Official Community & Social Cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-[#421704]/10 bg-[#F5EFE6]/80 p-6 sm:p-7"
            >
              <h2 className="font-[Outfit] text-xl font-bold tracking-tight text-[#421704]">
                Official Community Channels
              </h2>
              <p className="mt-1.5 text-sm text-[#421704]/70">
                Daily seasonal care tips, updates, and farmer awareness
                episodes.
              </p>

              <div className="mt-5 space-y-3">
                {/* WhatsApp Channel Card */}
                <motion.a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#421704]/15 bg-[#FFFFFF] p-4 transition-colors duration-200 hover:border-[#421704] hover:bg-[#25D366]/10 hover:shadow-xs"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5B81A]/20 text-[#421704] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#25D366]/20 group-hover:text-[#128C7E]">
                      <WhatsAppIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[Outfit] text-sm font-bold text-[#421704]">
                        WhatsApp Channel
                      </p>
                      <p className="truncate text-xs text-[#421704]/70">
                        Join our WhatsApp Channel for daily tips &amp; updates
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="hidden translate-x-1 whitespace-nowrap rounded-full bg-[#421704] px-2.5 py-1 text-[11px] font-semibold text-[#FDFBF7] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
                      Open Channel ↗
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#B55317] transition-all duration-150 group-hover:opacity-0 sm:group-hover:hidden"
                      aria-hidden="true"
                    />
                  </div>
                </motion.a>

                {/* Instagram Card */}
                <motion.a
                  href={CONTACT_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#421704]/15 bg-[#FFFFFF] p-4 transition-colors duration-200 hover:border-[#421704] hover:bg-[#E1306C]/10 hover:shadow-xs"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B55317]/12 text-[#B55317] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#E1306C]/18 group-hover:text-[#C13584]">
                      <InstagramIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[Outfit] text-sm font-bold text-[#421704]">
                        Instagram
                      </p>
                      <p className="truncate text-xs text-[#421704]/70">
                        Follow @vill.agevet
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="hidden translate-x-1 whitespace-nowrap rounded-full bg-[#421704] px-2.5 py-1 text-[11px] font-semibold text-[#FDFBF7] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
                      Open Channel ↗
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#B55317] transition-all duration-150 group-hover:opacity-0 sm:group-hover:hidden"
                      aria-hidden="true"
                    />
                  </div>
                </motion.a>

                {/* YouTube Channel Card */}
                <motion.a
                  href={CONTACT_DETAILS.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#421704]/15 bg-[#FFFFFF] p-4 transition-colors duration-200 hover:border-[#421704] hover:bg-[#FF0000]/8 hover:shadow-xs"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5B81A]/20 text-[#421704] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#FF0000]/15 group-hover:text-[#CC0000]">
                      <YouTubeIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[Outfit] text-sm font-bold text-[#421704]">
                        YouTube Channel
                      </p>
                      <p className="truncate text-xs text-[#421704]/70">
                        Subscribe on YouTube
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="hidden translate-x-1 whitespace-nowrap rounded-full bg-[#421704] px-2.5 py-1 text-[11px] font-semibold text-[#FDFBF7] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
                      Open Channel ↗
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#B55317] transition-all duration-150 group-hover:opacity-0 sm:group-hover:hidden"
                      aria-hidden="true"
                    />
                  </div>
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
