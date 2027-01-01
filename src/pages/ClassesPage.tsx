import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import {
  ACADEMY_CLASSES,
  ACADEMY_CONFIG,
  type ClassCategory,
  type PageRoute,
} from '../config/academy';
import { LUXURY_EASE, Reveal, SafeImage, WhatsAppButton } from '../components/MotionPrimitives';

const FILTERS: { id: ClassCategory; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'matric-inter', label: 'IX–XII Streams' },
  { id: 'kg-8', label: 'KG–8 Tuition' },
  { id: 'crash', label: 'Crash Courses' },
];

interface ClassesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ClassesPage({ onNavigate }: ClassesPageProps) {
  const [activeFilter, setActiveFilter] = useState<ClassCategory>('all');

  const visibleClasses =
    activeFilter === 'all'
      ? ACADEMY_CLASSES
      : ACADEMY_CLASSES.filter((item) => item.category === activeFilter);

  return (
    <div className="flex flex-col">
      {/* Page Hero */}
      <section className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#E8C96A]">
              Academic Programs · {ACADEMY_CONFIG.city}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] text-[#F5F3EE] [text-wrap:balance]">
              Classes &amp; Pre-Entrance Crash Courses.
            </h1>
            <p className="text-base sm:text-lg text-[#A9B6CA] leading-relaxed">
              IX–XII Pre-Engineering &amp; Pre-Medical, KG to Class 8 general tuition, and focused
              crash courses for jobs and scholarships (IBA Sukkur, Cadet College, Dr. A Q Khan
              College).
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <WhatsAppButton
                label="Ask About Admission on WhatsApp"
                variant="gold"
                message="Assalam-o-Alaikum, please share details about classes and batch timings at The BEAMS Academy Shahdadkot."
              />
              <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#CBD5E1] tabular-nums">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                {ACADEMY_CONFIG.timing} · {ACADEMY_CONFIG.girlsNote}
              </span>
            </div>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter academic programs"
            className="mt-12 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D4AF37]/20 bg-[#071126]/80 p-1.5"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A] ${
                    active
                      ? 'bg-gradient-to-r from-[#E8C96A] to-[#D4AF37] text-[#040A18] font-semibold'
                      : 'text-[#A9B6CA] hover:text-[#F5F3EE] hover:bg-white/[0.04]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Class Cards */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-8">
          {visibleClasses.map((cls, idx) => (
            <motion.article
              key={cls.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: LUXURY_EASE }}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[240px] bg-[#081329]">
                <SafeImage
                  src={cls.image}
                  alt={cls.title}
                  className="h-full w-full object-cover"
                  positionClass={cls.imagePosition || 'object-center'}
                  fallbackLabel={cls.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040A18]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#040A18]/35"
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#E8C96A] tabular-nums">
                    {cls.index} · {cls.categoryLabel} · {cls.level}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3EE]">
                    {cls.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#A9B6CA] leading-relaxed">
                    {cls.summary}
                  </p>

                  <div className="pt-3 border-t border-white/[0.08] space-y-1.5">
                    <p className="text-xs text-[#8D9DB5]">Core Focus &amp; Subjects</p>
                    <p className="text-sm text-[#F5E199]">{cls.subjects.join(' · ')}</p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#CBD5E1] pt-1 tabular-nums">
                    Schedule: {cls.schedule}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <WhatsAppButton
                    label={`Enquire for ${cls.category === 'crash' ? 'Crash Course' : cls.level}`}
                    variant="gold"
                    message={`Assalam-o-Alaikum, I would like admission details for ${cls.title} at The BEAMS Academy Shahdadkot.`}
                  />
                  <button
                    type="button"
                    onClick={() => onNavigate('admissions')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-[#F5E199] transition-colors cursor-pointer"
                  >
                    <span>Admission Form</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="glass-panel rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3EE]">
                Not sure which class or crash course fits best?
              </h2>
              <p className="text-sm text-[#A9B6CA]">
                Message our academy desk on WhatsApp for guidance on IX–XII streams, KG–8 tuition,
                or entrance test batches.
              </p>
            </div>
            <WhatsAppButton
              label="Get Program Guidance"
              variant="gold"
              message="Assalam-o-Alaikum, please guide me on choosing the right class or crash course at The BEAMS Academy Shahdadkot."
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
