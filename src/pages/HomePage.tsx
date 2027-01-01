import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import {
  ACADEMY_CLASSES,
  ACADEMY_CONFIG,
  ACADEMY_FACILITIES,
  ACADEMY_IMAGES,
  ACADEMY_TEACHERS,
  ADMISSION_STEPS,
  FAQ_ITEMS,
  MARQUEE_ITEMS,
  type PageRoute,
} from '../config/academy';
import {
  AnimatedCounter,
  FacilityIcon,
  LUXURY_EASE,
  Reveal,
  SafeImage,
  WhatsAppButton,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[86svh] flex items-center overflow-hidden border-b border-[#D4AF37]/15">
        {/* Background classroom photo with measured contrast scrim */}
        <motion.div
          initial={{ scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.15, ease: LUXURY_EASE }}
          className="absolute inset-0 -z-10"
        >
          <SafeImage
            src={ACADEMY_IMAGES.heroClassroom}
            alt="Students studying in a sunlit classroom at The BEAMS Academy Shahdadkot"
            className="h-full w-full object-cover"
            positionClass="object-center"
            fallbackLabel={ACADEMY_CONFIG.name}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#040A18]/96 via-[#040A18]/82 to-[#040A18]/48"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#040A18] via-transparent to-[#040A18]/55"
          />
        </motion.div>

        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
            <div className="lg:col-span-8 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
                className="text-xs sm:text-sm font-medium tracking-wide text-[#E8C96A]"
              >
                {ACADEMY_CONFIG.subtitle}
                <span aria-hidden="true" className="mx-2.5 text-[#D4AF37]/50">
                  ·
                </span>
                Shahdadkot
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.16, ease: LUXURY_EASE }}
                className="font-display text-[clamp(2.35rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-[#F5F3EE] max-w-3xl [text-wrap:balance]"
              >
                Walk in with your dreams, walk out with your{' '}
                <span className="gold-gradient-text italic font-medium">bright future.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28, ease: LUXURY_EASE }}
                className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl"
              >
                Structured evening coaching for IX–XII Pre-Engineering &amp; Pre-Medical, KG to
                Class 8 general tuition, and crash courses for jobs and scholarships — IBA Sukkur,
                Cadet College, and Dr. A Q Khan College.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: LUXURY_EASE }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <WhatsAppButton
                  label="Admission Enquiry on WhatsApp"
                  message="Assalam-o-Alaikum, I would like to enquire about admission at The BEAMS Academy Shahdadkot."
                  variant="gold"
                  className="px-6 py-3.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => onNavigate('classes')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#F5F3EE]/25 bg-[#040A18]/55 backdrop-blur-md px-6 py-3.5 text-sm font-medium text-[#F5F3EE] hover:border-[#E8C96A]/65 hover:text-[#F5E199] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A]"
                >
                  <span>Explore Classes</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-[#A9B6CA]"
              >
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <Clock className="h-4 w-4 text-[#D4AF37]" strokeWidth={1.7} />
                  {ACADEMY_CONFIG.timing}
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-[#D4AF37]/40">
                  ·
                </span>
                <span>{ACADEMY_CONFIG.girlsNote}</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#D4AF37]/40">
                  ·
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#D4AF37]" strokeWidth={1.7} />
                  AGS School, Shahdadkot
                </span>
              </motion.div>
            </div>

            {/* Floating Glass Factual Stat Cards (strictly real facts from prompt) */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.42, ease: LUXURY_EASE }}
              className="lg:col-span-4 grid grid-cols-2 gap-3.5"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel rounded-xl p-5"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#F5E199]">
                  <AnimatedCounter target={6} />
                </div>
                <p className="mt-1.5 text-xs text-[#A9B6CA] leading-snug">
                  Subject Specialist Teachers
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="glass-panel rounded-xl p-5"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#F5E199]">
                  <AnimatedCounter target={5} suffix=" hrs" />
                </div>
                <p className="mt-1.5 text-xs text-[#A9B6CA] leading-snug tabular-nums">
                  Daily Evening (3–8 PM)
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
                className="glass-panel rounded-xl p-5"
              >
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#F5E199]">
                  <AnimatedCounter target={5} />
                </div>
                <p className="mt-1.5 text-xs text-[#A9B6CA] leading-snug">
                  Core Campus Facilities
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
                className="glass-panel rounded-xl p-5"
              >
                <div className="font-display text-2xl sm:text-3xl font-semibold text-[#F5E199] leading-tight pt-1">
                  IX–XII
                </div>
                <p className="mt-2 text-xs text-[#A9B6CA] leading-snug">
                  Plus KG–8 &amp; Crash Courses
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. GOLD MARQUEE STRIP */}
      <div
        aria-label="Academy highlights"
        className="relative overflow-hidden bg-gradient-to-r from-[#B89322] via-[#DFBC4E] to-[#B89322] text-[#040A18] py-3.5 border-y border-[#F8E8AA]/50"
      >
        <div className="flex w-max animate-beams-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap px-6"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="ml-12 h-1.5 w-1.5 rotate-45 bg-[#040A18]/55" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. WHY BEAMS (Asymmetric Editorial Bento) */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">Why BEAMS Academy</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#F5F3EE] [text-wrap:balance]">
                A disciplined, comfortable campus built for uninterrupted learning.
              </h2>
            </div>
            <WhatsAppButton
              label="Ask About Admission"
              variant="outline"
              message="Assalam-o-Alaikum, I would like to visit The BEAMS Academy Shahdadkot and ask about admissions."
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large photographic focal card */}
            <Reveal className="lg:col-span-7 glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col">
              <div className="relative h-64 sm:h-80 lg:h-full min-h-[300px] overflow-hidden">
                <SafeImage
                  src={ACADEMY_IMAGES.libraryHall}
                  alt="Calm air-conditioned study hall at The BEAMS Academy"
                  className="h-full w-full object-cover"
                  fallbackLabel="Air-Conditioned Study Environment"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040A18]/92 via-[#040A18]/35 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 space-y-2">
                  <p className="text-xs font-medium text-[#E8C96A]">Campus Environment</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3EE]">
                    Solar-powered AC classrooms with zero load-shedding pauses.
                  </h3>
                  <p className="text-sm text-[#CBD5E1] max-w-xl leading-relaxed">
                    Every evening session from 3:00 PM to 8:00 PM continues smoothly under reliable
                    solar power, clean cold drinking water, and CCTV security.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Stacked editorial pillars */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <Reveal delay={0.1} className="glass-panel glass-panel-hover rounded-2xl p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#E8C96A] tabular-nums">01 · Dedicated Faculty</p>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                    Six subject specialists under one roof.
                  </h3>
                  <p className="text-sm text-[#A9B6CA] leading-relaxed">
                    Clear, dedicated instruction in English, Mathematics, Physics, Chemistry, and
                    Biology for school, college, and entrance preparation.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="glass-panel glass-panel-hover rounded-2xl p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#E8C96A] tabular-nums">02 · Respectful &amp; Secure</p>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                    Separate classes and waiting area for girls.
                  </h3>
                  <p className="text-sm text-[#A9B6CA] leading-relaxed">
                    Designed with families of Shahdadkot in mind — offering separate classes for
                    female students, a private waiting area, and full CCTV supervision.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="h-px gold-hairline" />
      </div>

      {/* 4. CLASSES PREVIEW */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">Academic Programs</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#F5F3EE] [text-wrap:balance]">
                From early foundations to Pre-Entrance crash courses.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('classes')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5E199] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View All Classes</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <WhatsAppButton
                label="Ask Class Timings"
                variant="gold"
                message="Assalam-o-Alaikum, please share class timings and admission details for The BEAMS Academy Shahdadkot."
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACADEMY_CLASSES.slice(0, 3).map((cls, idx) => (
              <Reveal
                key={cls.id}
                delay={idx * 0.08}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#081329]">
                  <SafeImage
                    src={cls.image}
                    alt={cls.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    positionClass={cls.imagePosition || 'object-center'}
                    fallbackLabel={cls.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040A18]/80 via-transparent to-transparent"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col gap-4">
                  <div className="space-y-2">
                    <p className="text-xs text-[#E8C96A] tabular-nums">
                      {cls.index} · {cls.categoryLabel}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F3EE]">
                      {cls.title}
                    </h3>
                    <p className="text-sm text-[#A9B6CA] leading-relaxed">{cls.summary}</p>
                  </div>
                  <p className="text-xs text-[#CBD5E1] pt-1">
                    {cls.subjects.join(' · ')}
                  </p>
                  <div className="mt-auto pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
                    <WhatsAppButton
                      label="Enquire Now"
                      variant="subtle"
                      message={`Assalam-o-Alaikum, I would like admission details for ${cls.title} at The BEAMS Academy Shahdadkot.`}
                    />
                    <button
                      type="button"
                      onClick={() => onNavigate('classes')}
                      className="text-xs text-[#A9B6CA] hover:text-[#F5F3EE] transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Wide secondary highlight strip for KG-8 + Crash Courses */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACADEMY_CLASSES.slice(3).map((cls, idx) => (
              <Reveal
                key={cls.id}
                delay={0.1 + idx * 0.08}
                className="glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-xs text-[#E8C96A] tabular-nums">
                    {cls.index} · {cls.categoryLabel}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                    {cls.title}
                  </h3>
                  <p className="text-sm text-[#A9B6CA] leading-relaxed">{cls.summary}</p>
                  <p className="text-xs sm:text-sm text-[#E8C96A]/90 pt-1">
                    {cls.subjects.join(' · ')}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3 border-t border-white/[0.08]">
                  <WhatsAppButton
                    label="Enquire on WhatsApp"
                    variant="subtle"
                    message={`Assalam-o-Alaikum, please share details about ${cls.title} at The BEAMS Academy Shahdadkot.`}
                  />
                  <button
                    type="button"
                    onClick={() => onNavigate('classes')}
                    className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1] hover:text-[#F5E199] transition-colors cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="h-px gold-hairline" />
      </div>

      {/* 5. TEACHERS PREVIEW */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">Faculty</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#F5F3EE] [text-wrap:balance]">
                Guided by six dedicated subject specialists.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('teachers')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5E199] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View Faculty Directory</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <WhatsAppButton
                label="Message Academy Desk"
                variant="outline"
                message="Assalam-o-Alaikum, I would like to know the class schedule of the subject teachers at The BEAMS Academy Shahdadkot."
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACADEMY_TEACHERS.map((teacher, idx) => (
              <Reveal
                key={teacher.id}
                delay={idx * 0.06}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex items-center gap-5"
              >
                <div
                  aria-hidden="true"
                  className="h-14 w-14 rounded-xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#132852] to-[#061024] flex items-center justify-center shrink-0 font-display text-lg font-semibold text-[#F5E199]"
                >
                  {teacher.initials}
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-display text-lg font-semibold text-[#F5F3EE] truncate">
                    {teacher.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#E8C96A]">{teacher.subject}</p>
                  <p className="text-xs text-[#A9B6CA] truncate">{teacher.disciplineArea}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="h-px gold-hairline" />
      </div>

      {/* 6. FACILITIES */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">Campus Facilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#F5F3EE] [text-wrap:balance]">
                Thoughtful comfort, safety, and uninterrupted focus.
              </h2>
              <p className="text-sm sm:text-base text-[#A9B6CA] leading-relaxed">
                Visit our campus at {ACADEMY_CONFIG.location} during evening hours (
                {ACADEMY_CONFIG.timing}) to inspect every classroom and student facility in person.
              </p>
              <div className="pt-2">
                <WhatsAppButton
                  label="Schedule a Campus Visit"
                  variant="gold"
                  message="Assalam-o-Alaikum, I would like to visit The BEAMS Academy Shahdadkot campus to see the classrooms and facilities."
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/20 aspect-[4/3] mt-4">
                <SafeImage
                  src={ACADEMY_IMAGES.campusExterior}
                  alt="Modern academy campus with solar rooftop panels at golden hour"
                  className="h-full w-full object-cover"
                  fallbackLabel="Solar-Powered Campus"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-[#D4AF37]/15 border-y border-[#D4AF37]/15">
              {ACADEMY_FACILITIES.map((facility, idx) => (
                <Reveal
                  key={facility.id}
                  delay={idx * 0.06}
                  className="py-7 flex items-start gap-5 group"
                >
                  <div className="h-12 w-12 rounded-xl border border-[#D4AF37]/30 bg-[#0A1733] flex items-center justify-center shrink-0 text-[#E8C96A] group-hover:border-[#E8C96A]/65 group-hover:bg-[#D4AF37]/10 transition-colors">
                    <FacilityIcon iconKey={facility.iconKey} className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#E8C96A]/80 tabular-nums">{facility.index}</p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F3EE]">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-[#A9B6CA] leading-relaxed">{facility.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="h-px gold-hairline" />
      </div>

      {/* 7. ADMISSIONS STEPS */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">Admissions Process</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#F5F3EE] [text-wrap:balance]">
                Four simple steps to join our next evening batch.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F5E199] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Admission Form</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <WhatsAppButton
                label="Start on WhatsApp"
                variant="gold"
                message="Assalam-o-Alaikum, I want to start the admission process at The BEAMS Academy Shahdadkot."
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADMISSION_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.08}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col gap-4"
              >
                <span className="font-display text-3xl font-semibold gold-gradient-text tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F5F3EE] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A9B6CA] leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="h-px gold-hairline" />
      </div>

      {/* 8. FAQ */}
      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center space-y-3 mb-12 sm:mb-14">
            <p className="text-xs font-medium tracking-wide text-[#E8C96A]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3EE] [text-wrap:balance]">
              Clear answers for students &amp; parents.
            </h2>
          </Reveal>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={item.question} delay={idx * 0.04}>
                  <div className="glass-panel rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A]"
                    >
                      <span className="font-sans text-sm sm:text-base font-medium text-[#F5F3EE]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#E8C96A] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm text-[#A9B6CA] leading-relaxed border-t border-white/[0.06] pt-4">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10 text-center">
            <WhatsAppButton
              label="Have Another Question? Ask on WhatsApp"
              variant="outline"
              message="Assalam-o-Alaikum, I have a question about The BEAMS Academy Shahdadkot."
            />
          </Reveal>
        </div>
      </section>

      {/* 9. FINAL CALL TO ACTION */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 px-6 py-16 sm:px-12 sm:py-20 text-center">
            <div className="absolute inset-0 -z-10">
              <SafeImage
                src={ACADEMY_IMAGES.campusExterior}
                alt="The BEAMS Academy Shahdadkot campus exterior"
                className="h-full w-full object-cover"
                fallbackLabel={ACADEMY_CONFIG.name}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#040A18]/92 via-[#07142F]/88 to-[#040A18]/94"
              />
            </div>

            <div className="mx-auto max-w-2xl space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#E8C96A]">
                Admissions Desk · {ACADEMY_CONFIG.city}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F3EE] leading-tight [text-wrap:balance]">
                Begin your preparation at The BEAMS Academy Shahdadkot.
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {ACADEMY_CONFIG.location}
                <br />
                <span className="tabular-nums">
                  {ACADEMY_CONFIG.timing} · {ACADEMY_CONFIG.girlsNote}
                </span>
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="gold"
                  className="px-7 py-3.5 text-sm"
                />
                <a
                  href={ACADEMY_CONFIG.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#F5F3EE]/30 bg-[#040A18]/65 px-7 py-3.5 text-sm font-medium text-[#F5F3EE] hover:border-[#E8C96A] hover:text-[#F5E199] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#E8C96A]" />
                  <span>Call {ACADEMY_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
