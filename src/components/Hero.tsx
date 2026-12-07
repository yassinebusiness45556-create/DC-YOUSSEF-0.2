import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  Calendar,
  MapPin,
  CheckCircle2,
  Star,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
} from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface HeroProps {
  lang: Language;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onBookClick }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const getDoctorName = () => {
    if (isAr) return CLINIC_INFO.doctorNameAr;
    if (isEn) return CLINIC_INFO.doctorNameEn;
    return CLINIC_INFO.doctorNameFr;
  };

  const getDoctorTitle = () => {
    if (isAr) return CLINIC_INFO.doctorTitleAr;
    if (isEn) return CLINIC_INFO.doctorTitleEn;
    return CLINIC_INFO.doctorTitleFr;
  };

  const getAddress = () => {
    if (isAr) return CLINIC_INFO.addressAr;
    if (isEn) return CLINIC_INFO.addressEn;
    return CLINIC_INFO.addressFr;
  };

  const toggleInlinePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = inlineVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleInlineMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = inlineVideoRef.current;
    if (!video) return;
    video.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const openExpandedVideo = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (inlineVideoRef.current && !inlineVideoRef.current.paused) {
      inlineVideoRef.current.pause();
      setIsPlaying(false);
    }
    setIsExpanded(true);
  };

  const closeExpandedVideo = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.pause();
    }
    setIsExpanded(false);
    if (inlineVideoRef.current) {
      inlineVideoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeExpandedVideo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:py-20 bg-linear-to-b from-teal-50/60 via-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean unboxed trust kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-800">
              <span>{isAr ? 'مركز طب وتجميل الأسنان المعتمد' : isEn ? 'Certified Modern Dental Clinic' : 'Centre dentaire certifié et moderne'}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-600">{isAr ? 'مراكش - المحاميد' : 'Marrakech - Mhamid'}</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="inline-flex items-center gap-1 text-amber-700 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>5.0 Google</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.25] text-balance">
              {isAr ? (
                <>
                  ابتسامتكم المثالية تبدأ في{' '}
                  <span className="text-teal-700">مركز ابتسامة الأفق</span> بمراكش
                </>
              ) : isEn ? (
                <>
                  Your Exceptional Smile Starts at{' '}
                  <span className="text-teal-700">Horizon Smile Clinic</span> Marrakech
                </>
              ) : (
                <>
                  Votre sourire d’exception au{' '}
                  <span className="text-teal-700">Centre Horizon Smile</span> Marrakech
                </>
              )}
            </h1>

            {/* Doctor subtitle & prose */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg font-bold text-teal-900">
                {isAr
                  ? `بإشراف ${getDoctorName()}`
                  : isEn
                  ? `Led by ${getDoctorName()}`
                  : `Sous la direction du ${getDoctorName()}`}
                <span className="mx-2 text-slate-300">·</span>
                <span className="text-xs sm:text-sm font-medium text-slate-500">
                  {isAr ? 'طبيب وجراح الأسنان' : isEn ? 'Dental Surgeon' : 'Chirurgien-dentiste'}
                </span>
              </p>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {isAr
                  ? 'في عيادة ومركز طب وتجميل الأسنان ابتسامة الأفق بالمحاميد مراكش، نوفر لكم رعاية فموية متكاملة وطب أسنان علاجي وتجميلي: تبييض الأسنان الطبي، القشور الخزفية، زراعة الأسنان وعلاج الجذور بأحدث التجهيزات الدقيقة وتحت تخدير موضعي لتأمين راحة المريض.'
                  : isEn
                  ? 'Your dental clinic in Mhamid, Marrakech for comprehensive oral care and aesthetic dentistry: clinical teeth whitening, Hollywood Smile veneers, dental implants, and endodontics with optimal patient comfort.'
                  : 'Votre cabinet et centre dentaire à Mhamid, Marrakech, pour des soins dentaires complets et une dentisterie esthétique de précision : éclaircissement dentaire, facettes et implants, dans le plus grand respect du confort du patient.'}
              </p>
            </div>

            {/* Key Clinical Standards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{isAr ? 'أحدث التجهيزات الطبية' : isEn ? 'Modern Dental Tech' : 'Équipements modernes'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{isAr ? 'عناية فائقة براحة المريض' : isEn ? 'Patient Comfort Focus' : 'Confort du patient'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{isAr ? 'تعقيم طبي صارم 100%' : isEn ? '100% Sterilization' : 'Stérilisation stricte'}</span>
              </div>
            </div>

            {/* Action Buttons - 1 clear primary CTA + quiet secondary links */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookClick}
                className="px-6 py-3.5 text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 rounded-xl shadow-md shadow-teal-600/20 transition-all flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4" />
                <span>{isAr ? 'احجز موعدك الآن' : isEn ? 'Book Appointment' : 'Prendre rendez-vous'}</span>
              </button>

              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 fill-emerald-600" />
                <span>{isAr ? 'واتساب مباشر' : isEn ? 'WhatsApp Direct' : 'WhatsApp direct'}</span>
              </a>

              <a
                href={CLINIC_INFO.phoneTel}
                className="px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span dir="ltr" className="tabular-nums">{CLINIC_INFO.phone}</span>
              </a>
            </div>

            {/* Address line */}
            <div className="pt-1 flex items-start gap-2 text-xs text-slate-500">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span>{getAddress()}</span>
            </div>
          </div>

          {/* Horizontal Clinic Video Preview (expands to full vertical view on click) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none space-y-3">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-teal-900/20 bg-white">
                {/* Landscape / Horizontal Video Frame */}
                <div
                  onClick={openExpandedVideo}
                  className="relative aspect-video w-full bg-[#002B30] overflow-hidden cursor-pointer group"
                >
                  <video
                    ref={inlineVideoRef}
                    src={CLINIC_INFO.media.heroVideo}
                    poster={CLINIC_INFO.media.doctorPortrait}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                    autoPlay
                    muted={isMuted}
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20 pointer-events-none" />

                  {/* Top badge */}
                  <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>
                        {isAr ? 'داخل العيادة · فيديو' : isEn ? 'Inside the Clinic' : 'Au cœur du cabinet'}
                      </span>
                    </span>
                  </div>

                  {/* Bottom video controls */}
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleInlinePlay}
                        className="p-2 rounded-lg bg-black/55 hover:bg-black/75 text-white backdrop-blur-md transition-colors cursor-pointer"
                        aria-label={isPlaying ? 'Pause' : 'Play'}
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                      </button>

                      <button
                        type="button"
                        onClick={toggleInlineMute}
                        className="p-2 rounded-lg bg-black/55 hover:bg-black/75 text-white backdrop-blur-md transition-colors cursor-pointer"
                        aria-label={isMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={openExpandedVideo}
                      className="px-3 py-1.5 rounded-lg bg-teal-600/95 hover:bg-teal-500 text-white text-xs font-bold backdrop-blur-md shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                      aria-label={isAr ? 'تكبير الفيديو' : isEn ? 'Expand video' : 'Agrandir la vidéo'}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تكبير العرض' : isEn ? 'Full View' : 'Agrandir'}</span>
                    </button>
                  </div>
                </div>

                {/* Doctor Identity Footer */}
                <div className="p-4 bg-white border-t border-slate-100 text-slate-900">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-base text-slate-900">{getDoctorName()}</h2>
                      <p className="text-xs text-teal-700 font-medium">{getDoctorTitle()}</p>
                    </div>
                    <div className="flex items-center gap-1 text-amber-700 text-xs font-bold tabular-nums shrink-0 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/70">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>5.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Modal: Switches display to full vertical format */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeExpandedVideo}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'عرض الفيديو الكامل' : isEn ? 'Expanded Clinic Video' : 'Vidéo du cabinet en grand format'}
        >
          <div
            className="relative flex flex-col items-center max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white mb-3 px-1">
              <div>
                <p className="text-sm font-bold">{getDoctorName()}</p>
                <p className="text-xs text-teal-300">{CLINIC_INFO.brandName} · Marrakech</p>
              </div>
              <button
                type="button"
                onClick={closeExpandedVideo}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                aria-label={isAr ? 'إغلاق' : isEn ? 'Close' : 'Fermer'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[82vh] aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-2xl border border-white/15">
              <video
                ref={modalVideoRef}
                src={CLINIC_INFO.media.heroVideo}
                className="w-full h-full object-contain bg-black"
                autoPlay
                controls
                playsInline
                loop
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
