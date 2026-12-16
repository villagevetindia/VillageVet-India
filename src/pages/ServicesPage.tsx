import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ServiceCard } from '../components/ServiceCard';
import { ALL_SERVICES } from '../data/content';
import type { AppRoute } from '../utils/router';

interface ServicesPageProps {
  onNavigate: (route: AppRoute) => void;
}

const BENTO_SPANS: Record<string, string> = {
  '01': 'lg:col-span-7',
  '02': 'lg:col-span-5',
  '03': 'lg:col-span-4',
  '04': 'lg:col-span-4',
  '05': 'lg:col-span-4',
  '06': 'lg:col-span-4',
  '07': 'lg:col-span-4',
  '08': 'lg:col-span-4',
};

export function ServicesPage({ onNavigate }: ServicesPageProps) {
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
            <p className="text-sm font-semibold text-[#B55317]">What We Do</p>
            <h1 className="mt-3 font-[Outfit] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#421704]">
              Our Services
            </h1>
            <p className="mt-4 font-[Outfit] text-xl font-semibold text-[#B55317] sm:text-2xl">
              Complete Livestock &amp; Poultry Solutions Under One Roof
            </p>
            <p className="mt-5 max-w-[66ch] text-base leading-relaxed text-[#421704]/80">
              At VillageVet India, we bring together veterinary support,
              livestock products, poultry solutions and digital services to make
              farming easier and more efficient. Our goal is to provide farmers
              with convenient access to essential services, reliable resources
              and innovative solutions that support healthier animals and better
              farm management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 8-Service Asymmetric Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {ALL_SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={idx}
              className={BENTO_SPANS[service.number] ?? 'lg:col-span-4'}
            />
          ))}
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-7xl rounded-3xl border border-[#421704]/10 bg-[#F5EFE6] px-6 py-12 sm:px-12 sm:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[#B55317]">
                Our Commitment
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#421704]/85 sm:text-lg">
                We are committed to making livestock and poultry farming more
                accessible, informed and technology-driven. By connecting
                farmers with the right resources, services and opportunities,
                VillageVet India aims to create a stronger and more sustainable
                farming community.
              </p>
              <p className="mt-5 font-[Outfit] text-xl font-bold tracking-tight text-[#421704] sm:text-2xl">
                VillageVet India – Your Trusted Partner in Livestock &amp;
                Poultry Development.
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate('/contact')}
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F5B81A] px-6 py-3 text-sm font-bold text-[#421704] transition-colors hover:bg-[#E09F0D]"
              >
                <span>Connect With Our Team</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
