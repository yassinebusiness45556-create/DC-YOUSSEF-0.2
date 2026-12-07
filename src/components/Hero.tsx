import React from 'react';
import {
  Phone,
  Calendar,
  MapPin,
  CheckCircle2,
  Star,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { BEFORE_AFTER_CASES, CLINIC_INFO } from '../data/clinicData';
import { Language } from '../types/clinic';

interface HeroProps {
  lang: Language;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onBookClick }) => {
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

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
                  ? 'في عيادة ومركز طب وتجميل الأسنان ابتسامة الأفق بالمحاميد مراكش، نوفر لكم رعاية فموية متكاملة وطب أسنان علاجي وتجميلي: تبييض الأسنان الطبي، القشور الخزفية، زراعة الأسنان، تقويم الأسنان والمقومات الشفافة، وعلاج الجذور بأحدث التجهيزات الدقيقة وتحت تخدير موضعي لتأمين راحة المريض.'
                  : isEn
                  ? 'Your dental clinic in Mhamid, Marrakech for comprehensive oral care and aesthetic dentistry: clinical teeth whitening, Hollywood Smile veneers, dental implants, orthodontics & clear aligners, and endodontics with optimal patient comfort.'
                  : 'Votre cabinet et centre dentaire à Mhamid, Marrakech, pour des soins dentaires complets et une dentisterie esthétique de précision : éclaircissement dentaire, facettes, implants, orthodontie et aligneurs invisibles, dans le plus grand respect du confort du patient.'}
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

          {/* Authentic Clinical Operatory Photo & Before/After Highlight */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none space-y-3">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-teal-900/20 bg-white group">
                <div className="relative h-[290px] sm:h-[330px] w-full bg-[#004E56] overflow-hidden">
                  <img
                    src={CLINIC_INFO.media.surgeryAction}
                    alt={
                      isAr
                        ? 'الدكتور يوسف أيت أوزدي أثناء جلسة علاج الأسنان في مراكش'
                        : isEn
                        ? 'Dr. Youssef Ait Ouzdi performing dental care in Marrakech'
                        : 'Dr. Youssef Ait Ouzdi lors d’un soin dentaire au cabinet à Marrakech'
                    }
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#003137]/40 via-transparent to-transparent pointer-events-none" />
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

              {/* Hollywood Smile Before & After Photo Card */}
              <a
                href="#cases"
                className="flex items-center gap-4 p-3 rounded-xl shadow-sm border border-slate-200 bg-white hover:border-teal-300 hover:shadow-md transition-all group"
              >
                <div className="relative w-24 aspect-[3/4] rounded-lg overflow-hidden bg-[#002B30] shrink-0">
                  <img
                    src={BEFORE_AFTER_CASES[0].imageSrc}
                    alt={
                      isAr
                        ? BEFORE_AFTER_CASES[0].titleAr
                        : isEn
                        ? BEFORE_AFTER_CASES[0].titleEn
                        : BEFORE_AFTER_CASES[0].titleFr
                    }
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-700">
                    <span>
                      {isAr
                        ? BEFORE_AFTER_CASES[0].categoryAr
                        : isEn
                        ? BEFORE_AFTER_CASES[0].categoryEn
                        : BEFORE_AFTER_CASES[0].categoryFr}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500 font-semibold">
                      {isAr ? 'قبل وبعد' : isEn ? 'Before & After' : 'Avant / Après'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                    {isAr
                      ? BEFORE_AFTER_CASES[0].titleAr
                      : isEn
                      ? BEFORE_AFTER_CASES[0].titleEn
                      : BEFORE_AFTER_CASES[0].titleFr}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {isAr
                      ? BEFORE_AFTER_CASES[0].descriptionAr
                      : isEn
                      ? BEFORE_AFTER_CASES[0].descriptionEn
                      : BEFORE_AFTER_CASES[0].descriptionFr}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 pt-0.5">
                    <span>
                      {isAr ? 'معاينة النتائج' : isEn ? 'View before & after' : 'Voir la galerie avant-après'}
                    </span>
                    {isAr ? (
                      <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    )}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
