import { Clock, MapPin, Phone, Users } from 'lucide-react';
import {
  ACADEMY_CONFIG,
  ACADEMY_FACILITIES,
  ACADEMY_IMAGES,
} from '../config/academy';
import { AdmissionForm } from '../components/AdmissionForm';
import { FacilityIcon, Reveal, SafeImage, WhatsAppButton } from '../components/MotionPrimitives';

export function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* About & Campus Hero */}
      <section className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">
                About &amp; Contact
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#F5F3EE] [text-wrap:balance]">
                {ACADEMY_CONFIG.name}
              </h1>
              <p className="font-display italic text-xl text-[#E8C96A]">
                “{ACADEMY_CONFIG.tagline}”
              </p>
              <p className="text-base text-[#A9B6CA] leading-relaxed">
                A dedicated {ACADEMY_CONFIG.subtitle.toLowerCase()} in Shahdadkot offering IX–XII
                Pre-Engineering &amp; Pre-Medical coaching, KG to Class 8 general tuition, and
                focused crash courses for jobs and scholarships (IBA Sukkur, Cadet College, and Dr.
                A Q Khan College).
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <WhatsAppButton
                  label="Message on WhatsApp"
                  variant="gold"
                  message="Assalam-o-Alaikum, I would like to contact The BEAMS Academy Shahdadkot."
                />
                <a
                  href={ACADEMY_CONFIG.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#0A1733]/70 px-5 py-2.5 text-sm font-medium text-[#F5F3EE] hover:border-[#E8C96A] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#E8C96A]" />
                  <span>Call {ACADEMY_CONFIG.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 aspect-[4/3]">
                <SafeImage
                  src={ACADEMY_IMAGES.campusExterior}
                  alt="The BEAMS Academy Shahdadkot building at golden hour"
                  className="h-full w-full object-cover"
                  fallbackLabel={ACADEMY_CONFIG.name}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="py-16 sm:py-24 border-b border-[#D4AF37]/15">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <Reveal className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-[#E8C96A]">Visit or Call</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F3EE]">
                  Campus details &amp; timings.
                </h2>
              </Reveal>

              <div className="divide-y divide-[#D4AF37]/15 border-y border-[#D4AF37]/15">
                <Reveal className="py-5 flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[#E8C96A] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div className="space-y-1">
                    <h3 className="font-sans text-sm font-semibold text-[#F5F3EE]">Location</h3>
                    <p className="text-sm text-[#A9B6CA] leading-relaxed">
                      {ACADEMY_CONFIG.location}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.06} className="py-5 flex items-start gap-4">
                  <Clock className="h-5 w-5 text-[#E8C96A] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div className="space-y-1">
                    <h3 className="font-sans text-sm font-semibold text-[#F5F3EE]">Class Timing</h3>
                    <p className="text-sm text-[#A9B6CA] tabular-nums">{ACADEMY_CONFIG.timing}</p>
                  </div>
                </Reveal>

                <Reveal delay={0.12} className="py-5 flex items-start gap-4">
                  <Users className="h-5 w-5 text-[#E8C96A] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div className="space-y-1">
                    <h3 className="font-sans text-sm font-semibold text-[#F5F3EE]">
                      Separate Arrangements
                    </h3>
                    <p className="text-sm text-[#A9B6CA]">
                      Separate classes for girls and a dedicated separate waiting area for female
                      students.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.18} className="py-5 flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[#E8C96A] shrink-0 mt-0.5" strokeWidth={1.7} />
                  <div className="space-y-1">
                    <h3 className="font-sans text-sm font-semibold text-[#F5F3EE]">
                      WhatsApp &amp; Call
                    </h3>
                    <a
                      href={ACADEMY_CONFIG.telHref}
                      className="text-sm text-[#F5E199] hover:underline tabular-nums"
                    >
                      {ACADEMY_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-6">
              <AdmissionForm compact />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Summary */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#E8C96A]">On Campus</p>
              <h2 className="font-display text-3xl font-semibold text-[#F5F3EE]">
                Facilities provided at our centre.
              </h2>
            </div>
            <WhatsAppButton
              label="Visit Campus Today"
              variant="outline"
              message="Assalam-o-Alaikum, I would like to visit The BEAMS Academy Shahdadkot campus today."
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACADEMY_FACILITIES.map((facility, idx) => (
              <Reveal
                key={facility.id}
                delay={idx * 0.05}
                className="glass-panel rounded-xl p-6 space-y-3"
              >
                <FacilityIcon iconKey={facility.iconKey} className="h-5 w-5 text-[#E8C96A]" />
                <h3 className="font-display text-xl font-semibold text-[#F5F3EE]">
                  {facility.title}
                </h3>
                <p className="text-sm text-[#A9B6CA] leading-relaxed">{facility.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
