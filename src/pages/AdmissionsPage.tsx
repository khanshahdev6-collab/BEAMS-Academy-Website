import { Clock, MapPin, Phone } from 'lucide-react';
import { ACADEMY_CONFIG, ADMISSION_STEPS } from '../config/academy';
import { AdmissionForm } from '../components/AdmissionForm';
import { Reveal, WhatsAppButton } from '../components/MotionPrimitives';

export function AdmissionsPage() {
  return (
    <div className="flex flex-col">
      {/* Page Hero & Interactive Form */}
      <section className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">
                Admissions · {ACADEMY_CONFIG.city}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#F5F3EE] [text-wrap:balance]">
                Reserve your seat for evening classes.
              </h1>
              <p className="text-base sm:text-lg text-[#A9B6CA] leading-relaxed">
                Complete the quick enquiry form with the student name, desired class or crash
                course, and parent phone number. Submitting opens WhatsApp directly to{' '}
                <span className="text-[#F5E199] tabular-nums">{ACADEMY_CONFIG.whatsappDisplay}</span>{' '}
                with your details prefilled.
              </p>

              <div className="space-y-3.5 pt-2 text-sm text-[#CBD5E1]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" />
                  <span>{ACADEMY_CONFIG.location}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" />
                  <span className="tabular-nums">
                    {ACADEMY_CONFIG.timing} · {ACADEMY_CONFIG.girlsNote}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" />
                  <a
                    href={ACADEMY_CONFIG.telHref}
                    className="hover:text-[#F5E199] transition-colors tabular-nums"
                  >
                    {ACADEMY_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <WhatsAppButton
                  label="Direct WhatsApp Chat"
                  variant="outline"
                  message="Assalam-o-Alaikum, I want to enquire about admissions at The BEAMS Academy Shahdadkot."
                />
                <a
                  href={ACADEMY_CONFIG.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-[#F5F3EE] hover:border-[#D4AF37]/45 transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#E8C96A]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AdmissionForm />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Steps Section */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">How to Enroll</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3EE]">
                Admissions in 4 simple steps.
              </h2>
            </div>
            <WhatsAppButton
              label="Need Help? Message Us"
              variant="gold"
              message="Assalam-o-Alaikum, I need help with the admission steps at The BEAMS Academy Shahdadkot."
            />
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
                <h3 className="font-display text-xl font-semibold text-[#F5F3EE]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A9B6CA] leading-relaxed">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
