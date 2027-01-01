import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { ACADEMY_CONFIG, ACADEMY_TEACHERS } from '../config/academy';
import { LUXURY_EASE, Reveal, WhatsAppButton } from '../components/MotionPrimitives';

const SUBJECT_FILTERS = ['All Subjects', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];

export function TeachersPage() {
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');

  const visibleTeachers =
    selectedSubject === 'All Subjects'
      ? ACADEMY_TEACHERS
      : ACADEMY_TEACHERS.filter((t) => t.subject === selectedSubject);

  return (
    <div className="flex flex-col">
      {/* Page Hero */}
      <section className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#E8C96A]">
              Faculty Directory · {ACADEMY_CONFIG.city}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] text-[#F5F3EE] [text-wrap:balance]">
              Six subject specialists committed to student clarity.
            </h1>
            <p className="text-base sm:text-lg text-[#A9B6CA] leading-relaxed">
              Every core subject across IX–XII Pre-Engineering, Pre-Medical, and foundation tracks
              is taught by a dedicated specialist during our daily 3:00 PM to 8:00 PM schedule.
            </p>
            <div className="pt-2">
              <WhatsAppButton
                label="Ask About Teacher Schedules"
                variant="gold"
                message="Assalam-o-Alaikum, please share the subject teacher timetable at The BEAMS Academy Shahdadkot."
              />
            </div>
          </div>

          {/* Interactive Subject Filter */}
          <div
            role="tablist"
            aria-label="Filter faculty by subject"
            className="mt-12 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#D4AF37]/20 bg-[#071126]/80 p-1.5"
          >
            {SUBJECT_FILTERS.map((subject) => {
              const active = selectedSubject === subject;
              return (
                <button
                  key={subject}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSubject(subject)}
                  className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A] ${
                    active
                      ? 'bg-gradient-to-r from-[#E8C96A] to-[#D4AF37] text-[#040A18] font-semibold'
                      : 'text-[#A9B6CA] hover:text-[#F5F3EE] hover:bg-white/[0.04]'
                  }`}
                >
                  {subject}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTeachers.map((teacher, idx) => (
              <motion.article
                key={teacher.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: LUXURY_EASE }}
                className="glass-panel glass-panel-hover rounded-2xl p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="h-16 w-16 rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#142954] via-[#0B1936] to-[#040A18] flex items-center justify-center font-display text-xl font-semibold text-[#F5E199]"
                    >
                      {teacher.initials}
                    </div>
                    <BookOpen className="h-5 w-5 text-[#D4AF37]/70" strokeWidth={1.6} />
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#E8C96A]">{teacher.subject}</p>
                    <h2 className="font-display text-2xl font-semibold text-[#F5F3EE]">
                      {teacher.name}
                    </h2>
                    <p className="text-xs text-[#8D9DB5]">{teacher.disciplineArea}</p>
                  </div>

                  <p className="text-sm text-[#A9B6CA] leading-relaxed">{teacher.focus}</p>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <WhatsAppButton
                    label={`Enquire for ${teacher.subject}`}
                    variant="subtle"
                    message={`Assalam-o-Alaikum, I would like class timing details for ${teacher.name} (${teacher.subject}) at The BEAMS Academy Shahdadkot.`}
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="glass-panel rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3EE]">
                Meet our faculty at the Shahdadkot campus.
              </h2>
              <p className="text-sm text-[#A9B6CA]">
                Visit us at {ACADEMY_CONFIG.location} between {ACADEMY_CONFIG.timing} to speak with
                our academic desk.
              </p>
            </div>
            <WhatsAppButton
              label="Book a Campus Visit"
              variant="gold"
              message="Assalam-o-Alaikum, I would like to visit The BEAMS Academy Shahdadkot to meet the academic desk."
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
