import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { ACADEMY_CONFIG, buildWhatsAppUrl } from '../config/academy';

const CLASS_OPTIONS = [
  'XI–XII Pre-Engineering',
  'XI–XII Pre-Medical',
  'IX–X Matriculation',
  'KG to Class 8 General Tuition',
  'Crash Course — IBA Sukkur',
  'Crash Course — Cadet College',
  'Crash Course — Dr. A Q Khan College',
  'Crash Course — Jobs & Scholarships',
];

interface AdmissionFormProps {
  defaultClass?: string;
  compact?: boolean;
}

export function AdmissionForm({ defaultClass = CLASS_OPTIONS[0], compact = false }: AdmissionFormProps) {
  const [studentName, setStudentName] = useState('');
  const [selectedClass, setSelectedClass] = useState(defaultClass);
  const [parentPhone, setParentPhone] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanPhone = parentPhone.trim();

    if (cleanName.length < 2) {
      setError('Please enter the student name.');
      return;
    }

    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid parent phone number (at least 10 digits).');
      return;
    }

    setError('');
    const message = [
      `Assalam-o-Alaikum, I want to enquire about admission at ${ACADEMY_CONFIG.name}.`,
      `Student Name: ${cleanName}`,
      `Class / Program: ${selectedClass}`,
      `Parent Phone: ${cleanPhone}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);

    // Open WhatsApp via programmatic anchor click for reliable cross-browser handling
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  if (submittedUrl) {
    return (
      <div className={`glass-panel rounded-2xl ${compact ? 'p-6' : 'p-7 sm:p-9'} space-y-5`}>
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="h-6 w-6 text-[#E8C96A] shrink-0 mt-0.5" strokeWidth={1.8} />
          <div className="space-y-1.5">
            <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
              WhatsApp Enquiry Ready
            </h3>
            <p className="text-sm text-[#A9B6CA] leading-relaxed">
              Your admission details for <span className="text-[#F5F3EE] font-medium">{studentName}</span> ({selectedClass}) are ready to send to {ACADEMY_CONFIG.whatsappDisplay}.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#E8C96A] via-[#D4AF37] to-[#C29B28] px-5 py-3 text-sm font-semibold text-[#040A18] hover:brightness-110 transition-all"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            <span>Open WhatsApp Chat</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setSubmittedUrl(null)}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#CBD5E1] hover:border-[#D4AF37]/40 hover:text-[#F5F3EE] transition-colors cursor-pointer"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`glass-panel rounded-2xl ${compact ? 'p-6' : 'p-7 sm:p-9'} space-y-5`}
    >
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl font-semibold text-[#F5F3EE]">
          Admission Enquiry Form
        </h3>
        <p className="text-sm text-[#A9B6CA]">
          Submit to open WhatsApp with your details prefilled for our Shahdadkot campus desk.
        </p>
      </div>

      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-[#E2E8F0]">Student Name</span>
          <input
            type="text"
            required
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter full name of the student"
            className="w-full rounded-lg border border-[#D4AF37]/25 bg-[#040A18]/80 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#6B7E9A] focus:border-[#E8C96A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 transition-colors"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-[#E2E8F0]">Class / Program</span>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full rounded-lg border border-[#D4AF37]/25 bg-[#040A18]/80 px-4 py-3 text-sm text-[#F5F3EE] focus:border-[#E8C96A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 transition-colors"
          >
            {CLASS_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#071126] text-[#F5F3EE]">
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-[#E2E8F0]">Parent Phone Number</span>
          <input
            type="tel"
            required
            inputMode="tel"
            value={parentPhone}
            onChange={(e) => setParentPhone(e.target.value)}
            placeholder="03XX-XXXXXXX"
            className="w-full rounded-lg border border-[#D4AF37]/25 bg-[#040A18]/80 px-4 py-3 text-sm text-[#F5F3EE] tabular-nums placeholder:text-[#6B7E9A] focus:border-[#E8C96A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/25 transition-colors"
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-[#FCA5A5]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#E8C96A] via-[#D4AF37] to-[#C29B28] px-6 py-3.5 text-sm font-semibold text-[#040A18] hover:brightness-110 transition-all shadow-[0_12px_28px_-10px_rgba(212,175,55,0.55)] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E199]"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
        <span>Send Enquiry via WhatsApp</span>
      </button>

      <p className="text-xs text-[#8D9DB5] text-center tabular-nums">
        Opens WhatsApp to {ACADEMY_CONFIG.whatsappDisplay} · No advance online payment
      </p>
    </form>
  );
}
