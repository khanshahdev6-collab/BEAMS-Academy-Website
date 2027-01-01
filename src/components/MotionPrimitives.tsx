import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
  Droplets,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Sun,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, type FacilityItem } from '../config/academy';

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  className?: string;
}

export function AnimatedCounter({ target, suffix = '', className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 24, stiffness: 120 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      motionValue.set(target);
    }
  }, [inView, target, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplay(Math.round(latest));
    });
    return () => unsubscribe();
  }, [springValue]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
      {suffix}
    </span>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  positionClass?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  positionClass = 'object-center',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0D1E42] via-[#071126] to-[#040A18] text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="h-9 w-9 text-[#D4AF37]/80 mb-3" strokeWidth={1.5} />
        <p className="font-display text-base text-[#F5F3EE]/90">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${positionClass}`}
      loading="lazy"
    />
  );
}

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: 'gold' | 'outline' | 'subtle';
  className?: string;
  fullWidth?: boolean;
}

export function WhatsAppButton({
  label = 'WhatsApp Enquiry',
  message = DEFAULT_WHATSAPP_MESSAGE,
  variant = 'gold',
  className = '',
  fullWidth = false,
}: WhatsAppButtonProps) {
  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    gold: 'bg-gradient-to-r from-[#E8C96A] via-[#D4AF37] to-[#C29B28] text-[#040A18] font-semibold hover:brightness-110 shadow-[0_10px_28px_-10px_rgba(212,175,55,0.55)]',
    outline:
      'border border-[#D4AF37]/45 bg-[#0A1733]/70 text-[#F5E199] font-medium hover:bg-[#D4AF37]/12 hover:border-[#E8C96A]',
    subtle:
      'text-[#E8C96A] hover:text-[#F8E8AA] font-medium underline underline-offset-4 decoration-[#D4AF37]/40 hover:decoration-[#E8C96A]',
  };

  if (variant === 'subtle') {
    return (
      <a
        href={buildWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C96A] rounded ${variantClasses[variant]} ${className}`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 text-sm whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E199] focus-visible:ring-offset-2 focus-visible:ring-offset-[#040A18] ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2} />
      <span>{label}</span>
    </a>
  );
}

export function FacilityIcon({
  iconKey,
  className = 'h-5 w-5',
}: {
  iconKey: FacilityItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'ac':
      return <Snowflake className={className} strokeWidth={1.65} />;
    case 'water':
      return <Droplets className={className} strokeWidth={1.65} />;
    case 'solar':
      return <Sun className={className} strokeWidth={1.65} />;
    case 'cctv':
      return <ShieldCheck className={className} strokeWidth={1.65} />;
    case 'waiting':
      return <Users className={className} strokeWidth={1.65} />;
  }
}
