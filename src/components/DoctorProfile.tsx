import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  ShieldCheck,
  Heart,
  Sparkles,
  Clock,
  MapPin,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ZoomIn,
  X,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface DoctorProfileProps {
  lang: Language;
}

export const DoctorProfile: React.FC<DoctorProfileProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  const inlineVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSterilizationZoomed, setIsSterilizationZoomed] = useState(false);

  const commitments = [
    {
      icon: Heart,
      titleAr: 'رعاية إنسانية تركز على راحة المريض',
      titleFr: 'Soins humains et bienveillants',
      titleEn: 'Gentle, Patient-Centered Care',
      descAr:
        'نخصص وقتاً كافياً لكل مريض مع بروتوكولات تخدير موضعي ملائمة لتوفير أقصى درجات الراحة والهدوء طوال الجلسة.',
      descFr:
        'Nous mettons tout en œuvre pour apaiser l’anxiété dentaire grâce à des anesthésies douces et une écoute bienveillante.',
      descEn:
        'We alleviate dental anxiety with patient listening, gentle local anesthesia techniques, and unhurried compassionate care.',
    },
    {
      icon: Sparkles,
      titleAr: 'تجميل دقيق بمظهر طبيعي',
      titleFr: 'Esthétique précise et naturelle',
      titleEn: 'Natural & Flawless Aesthetic Finish',
      descAr:
        'نحرص في مركز ابتسامة الأفق على منحكم ابتسامة متناسقة مع ملامح الوجه وبألوان تضاهي بياض ولمعان الأسنان الطبيعية.',
      descFr:
        'Des facettes et éclaircissements conçus sur mesure pour sublimer votre visage tout en conservant une allure naturelle.',
      descEn:
        'Custom-designed veneers and whitening crafted to enhance facial balance with bright yet completely natural translucency.',
    },
    {
      icon: ShieldCheck,
      titleAr: 'أعلى معايير التعقيم والسلامة',
      titleFr: 'Stérilisation médicale rigoureuse',
      titleEn: 'Strict Hospital-Grade Sterilization',
      descAr:
        'نتبع بروتوكولات تعقيم صارمة لجميع الأدوات والأجهزة مع استخدام مستلزمات أحادية الاستعمال لضمان سلامتكم الكاملة.',
      descFr:
        'Application stricte des normes d’hygiène et d’asepsie avec traçabilité et matériel à usage unique.',
      descEn:
        'Rigorous medical asepsis protocols with automated autoclaves and single-use protective consumables for absolute safety.',
    },
    {
      icon: Award,
      titleAr: 'تجهيزات وتقنيات طبية متطورة',
      titleFr: 'Technologies et équipements de pointe',
      titleEn: 'Advanced Clinical Technology',
      descAr:
        'نعتمد على أحدث أجهزة التصوير الرقمي والمعدات الطبية المعتمدة لضمان دقة التشخيص وراحة المريض خلال العلاج.',
      descFr:
        'Équipements de pointe, imagerie radiologique numérique haute définition et matériel dentaire de dernière génération.',
      descEn:
        'State-of-the-art ergonomic dental chairs, digital diagnostic radiology, and clinically certified modern dental equipment.',
    },
  ];

  const getDoctorName = () => {
    if (isAr) return CLINIC_INFO.doctorNameAr;
    if (isEn) return CLINIC_INFO.doctorNameEn;
    return CLINIC_INFO.doctorNameFr;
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
    if (!isExpanded && !isSterilizationZoomed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isExpanded) closeExpandedVideo();
        if (isSterilizationZoomed) setIsSterilizationZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded, isSterilizationZoomed]);

  return (
    <section id="about" className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <p className="text-xs font-bold text-teal-700 tracking-wide mb-2">
            {isAr ? 'تعرف على طبيبكم' : isEn ? 'About the Practitioner' : 'À propos du praticien'}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            {getDoctorName()}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isAr
              ? 'خبرة طبية متميزة في علاج وتجميل الأسنان تجمع بين الدقة العلمية والشغف بابتسامة مشرقة وصحية.'
              : isEn
              ? 'Distinguished expertise in restorative and aesthetic dentistry, combining clinical precision with passion for healthy smiles.'
              : 'Une pratique dentaire moderne alliant rigueur médicale, technologies avancées et quête d’un sourire éclatant.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Clinic Video (horizontal inline, vertical when enlarged) & Quick Facts */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div
              id="clinic-video"
              className="scroll-mt-24 relative rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col shadow-sm"
            >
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

                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      {isAr ? 'داخل العيادة · فيديو' : isEn ? 'Inside the Clinic' : 'Au cœur du cabinet'}
                    </span>
                  </span>
                </div>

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

              <div className="p-4 bg-white border-t border-slate-100">
                <span className="text-xs font-semibold text-teal-700 block mb-0.5">
                  {isAr ? 'داخل قاعة العلاج' : isEn ? 'Modern Treatment Operatory' : 'Salle de soins moderne'}
                </span>
                <p className="text-sm font-bold text-slate-900">
                  {isAr
                    ? 'عناية فائقة وتركيز كامل مع كل حالة'
                    : isEn
                    ? 'Meticulous intervention with top-tier equipment'
                    : 'Intervention minutieuse avec un équipement de pointe'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-teal-700 mb-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs font-bold text-slate-500">
                    {isAr ? 'الموقع' : isEn ? 'Location' : 'Localisation'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {isAr ? 'المحاميد - مراكش' : 'Mhamid - Marrakech'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isAr ? 'حدائق الأبرار، عمارة 1' : 'Jardins Al Abrar, Imm. 1'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center gap-2 text-teal-700 mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold text-slate-500">
                    {isAr ? 'المواعيد' : isEn ? 'Schedule' : 'Disponibilité'}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {isAr ? 'الإثنين - السبت' : isEn ? 'Mon - Sat' : 'Du lundi au samedi'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isAr ? 'حجز مسبق واستعجالات' : isEn ? 'By appointment & emergency' : 'Sur rendez-vous et urgences'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Quote */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {isAr
                  ? 'رؤيتنا: ابتسامة صحية تدوم وثقة حقيقية تتجدد'
                  : isEn
                  ? 'Our Philosophy: Lasting Oral Health & Renewed Confidence'
                  : 'Notre vision : un sourire éclatant pour une confiance retrouvée'}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {isAr
                  ? 'في مركز ابتسامة الأفق (Horizon Smile) بمراكش، نؤمن بأن طب الأسنان هو فن إعادة رسم الثقة بالذات. يحرص الدكتور يوسف أيت أوزدي على دراسة كل حالة على حدة، ومناقشة كافة الخيارات المتاحة بشفافية تامة لتحديد العلاج الأنسب لاحتياجاتكم.'
                  : isEn
                  ? 'At Horizon Smile in Marrakech, Dr. Youssef Ait Ouzdi personally analyzes each case, discussing all viable options with complete transparency to formulate the best individualized treatment plan.'
                  : 'Au centre dentaire Horizon Smile à Marrakech, chaque patient bénéficie d’une approche sur mesure. Le Dr. Youssef Ait Ouzdi explique chaque étape avec pédagogie et transparence afin de proposer la solution la plus adaptée.'}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {commitments.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200/80 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center mb-3 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1.5">
                      {isAr ? item.titleAr : isEn ? item.titleEn : item.titleFr}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {isAr ? item.descAr : isEn ? item.descEn : item.descFr}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Sterilization Room Showcase */}
            <div
              onClick={() => setIsSterilizationZoomed(true)}
              className="p-3.5 sm:p-4 rounded-xl bg-slate-50 hover:bg-teal-50/40 border border-slate-200/80 transition-colors flex flex-col sm:flex-row items-center gap-4 cursor-pointer group"
            >
              <div className="relative w-full sm:w-32 aspect-[4/3] sm:aspect-square rounded-lg overflow-hidden bg-white border border-slate-200 shrink-0">
                <img
                  src={CLINIC_INFO.media.sterilizationRoom}
                  alt={
                    isAr
                      ? 'غرفة التعقيم الطبي في مركز ابتسامة الأفق مراكش'
                      : isEn
                      ? 'Dedicated sterilization room with autoclave at Horizon Smile Marrakech'
                      : 'Salle de stérilisation dédiée avec autoclave au Centre Horizon Smile Marrakech'
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-slate-800 flex items-center justify-center shadow-xs group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-700">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isAr
                      ? 'غرفة التعقيم المستقلة'
                      : isEn
                      ? 'Dedicated Sterilization Room'
                      : 'Salle de stérilisation dédiée'}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">
                  {isAr
                    ? 'أوتوكلاف طبي وتغليف معقم للأدوات'
                    : isEn
                    ? 'Medical Autoclave & Sealed Sterile Pouches'
                    : 'Autoclave médical et conditionnement stérile'}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isAr
                    ? 'فضاء مخصص لتنظيف وتعقيم وتغليف جميع الأدوات الطبية في أكياس معقمة قبل كل فحص وعلاج.'
                    : isEn
                    ? 'A dedicated space for cleaning, autoclave sterilization, and individual pouch sealing of instruments prior to every consultation.'
                    : 'Un espace dédié au nettoyage, à la stérilisation par autoclave et au conditionnement sous sachets scellés des instruments avant chaque soin.'}
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-teal-900 text-white flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-teal-800 flex items-center justify-center text-teal-300 shrink-0 font-serif text-2xl font-bold">
                “
              </div>
              <p className="text-xs sm:text-sm text-teal-50 leading-relaxed">
                {isAr
                  ? '«ابتسامتكم هي أول ما يراه العالم فيكم، ونحن هنا في مراكش لنجعلها أجمل ذكرى تدوم معكم كل يوم.»'
                  : isEn
                  ? '“Your smile is your first and most enduring impression. We are committed to making it your most confident asset every day.”'
                  : '« Votre sourire est votre plus belle carte de visite. Nous mettons notre savoir-faire au service de votre éclat au quotidien. »'}
                <span className="block font-semibold text-teal-300 mt-1 text-xs">
                  — {getDoctorName()}
                </span>
              </p>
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
      {/* Sterilization Room Lightbox Modal */}
      {isSterilizationZoomed && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSterilizationZoomed(false)}
          role="dialog"
          aria-modal="true"
          aria-label={
            isAr
              ? 'صورة غرفة التعقيم الطبي'
              : isEn
              ? 'Sterilization Room Photo'
              : 'Photo de la salle de stérilisation'
          }
        >
          <div
            className="relative max-w-xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-teal-700 block">
                  {isAr
                    ? 'غرفة التعقيم المستقلة'
                    : isEn
                    ? 'Dedicated Sterilization Room'
                    : 'Salle de stérilisation dédiée'}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {isAr
                    ? 'أوتوكلاف طبي وتغليف معقم للأدوات'
                    : isEn
                    ? 'Medical Autoclave & Sealed Sterile Pouches'
                    : 'Autoclave médical et conditionnement stérile'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSterilizationZoomed(false)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                aria-label={isAr ? 'إغلاق' : isEn ? 'Close' : 'Fermer'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-950 flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={CLINIC_INFO.media.sterilizationRoom}
                alt={
                  isAr
                    ? 'غرفة التعقيم الطبي في مركز ابتسامة الأفق مراكش'
                    : isEn
                    ? 'Dedicated sterilization room at Horizon Smile Marrakech'
                    : 'Salle de stérilisation dédiée au Centre Horizon Smile Marrakech'
                }
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
