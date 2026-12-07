import {
  BeforeAfterCase,
  FaqItem,
  TestimonialItem,
  TreatmentService,
} from '../types/clinic';

const mediaFiles = import.meta.glob('../assets/aistudio/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const asset = (name: string): string => mediaFiles[`../assets/aistudio/${name}`] ?? '';

export const CLINIC_INFO = {
  brandName: 'Horizon Smile',
  doctorNameAr: 'الدكتور يوسف أيت أوزدي',
  doctorNameFr: 'Dr. Youssef Ait Ouzdi',
  doctorNameEn: 'Dr. Youssef Ait Ouzdi',
  doctorTitleAr: 'طبيب وجراح الأسنان · تجميل وزراعة الأسنان',
  doctorTitleFr: 'Chirurgien-dentiste · Esthétique & Implantologie',
  doctorTitleEn: 'Dental Surgeon · Aesthetic & Implant Dentistry',
  phone: '06 60 13 22 63',
  phoneCompact: '0660132263',
  phoneTel: 'tel:+212660132263',
  landline: '05 24 20 87 25',
  landlineTel: 'tel:+212524208725',
  whatsappUrl: 'https://wa.me/212660132263',
  city: 'Marrakech',
  districtEn: 'Mhamid, Jardins Al Abrar',
  addressAr: 'حدائق الأبرار، GH1 رقم 19، عمارة 1، الطابق الثالث، المحاميد، مراكش',
  addressFr: 'GH1, N° 19, Immeuble 1, 3ème étage, Jardins Al Abrar, Mhamid, Marrakech',
  addressEn: 'GH1, N° 19, Building 1, 3rd Floor, Jardins Al Abrar, Mhamid, Marrakech',
  workingHoursAr: 'الإثنين - الجمعة: 09:30–13:30 و 15:00–19:00 · السبت: 09:30–13:30',
  workingHoursFr: 'Lun - Ven : 09h30–13h30 & 15h00–19h00 · Sam : 09h30–13h30',
  workingHoursEn: 'Mon - Fri: 9:30 AM–1:30 PM & 3:00–7:00 PM · Sat: 9:30 AM–1:30 PM',
  coordinates: {
    lat: 31.588672,
    lng: -8.0353184,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/Centre+dentaire+Horizon+Smile+-+Dr.+Youssef+Ait+Ouzdi+-+Mhamid+Marrakech/@31.5886765,-8.0327435,594m/data=!3m1!1e3!4m6!3m5!1s0xdafefa426f46d03:0xf11ef1a4a486ce1c!8m2!3d31.588672!4d-8.0353184!16s%2Fg%2F11z1t8zj_g',
  googleMapsReviewsUrl:
    'https://www.google.com/maps/place/Centre+dentaire+Horizon+Smile+-+Dr.+Youssef+Ait+Ouzdi+-+Mhamid+Marrakech/@31.5886765,-8.0327435,594m/data=!3m1!1e3!4m6!3m5!1s0xdafefa426f46d03:0xf11ef1a4a486ce1c!8m2!3d31.588672!4d-8.0353184!16s%2Fg%2F11z1t8zj_g',
  media: {
    logo: asset('2bd1f0a9-d215-4e76-a832-612380381029_removalai_preview_024ab1eb_024ab1eb.png'),
    doctorPortrait: asset('_HorizonSmile__centredentaire__marrakech__1__a3f849b3_a3f849b3.jpg'),
    surgeryAction: asset('5_ab0769aa_ab0769aa.jpg'),
    clinicVideo: asset('WhatsApp_Video_2026-12-06_at_15.47.39_d19db0e0_d19db0e0.mp4'),
    heroVideo: './assets/aistudio/IMG_3474_f2cb5770.MP4',
    sterilizationRoom: './assets/aistudio/WhatsApp_Image_2026-12-07_at_17.52.26_143c4138.jpeg',
  },
};

export const SERVICES_DATA: TreatmentService[] = [
  {
    id: 'whitening',
    titleAr: 'تبييض الأسنان الطبي',
    titleFr: 'Blanchiment dentaire médical',
    titleEn: 'Clinical Teeth Whitening',
    descriptionAr:
      'تفتيح آمن لدرجة لون الأسنان وإزالة التصبغات بمظهر طبيعي.',
    descriptionFr:
      'Éclaircissement de la teinte et élimination des taches pour un éclat naturel.',
    descriptionEn:
      'Safe shade brightening and stain removal for a radiant, natural smile.',
    iconName: 'Sparkles',
    featured: true,
  },
  {
    id: 'veneers',
    titleAr: 'ابتسامة هوليوود والقشور الخزفية',
    titleFr: 'Facettes dentaires en céramique',
    titleEn: 'Porcelain Dental Veneers',
    descriptionAr:
      'قشور خزفية رقيقة لتجميل الأسنان وتحسين مظهر الابتسامة.',
    descriptionFr:
      'Fines pellicules de céramique pour harmoniser la forme des dents et le sourire.',
    descriptionEn:
      'Thin custom porcelain shells to enhance tooth shape and smile aesthetics.',
    iconName: 'Smile',
    featured: true,
  },
  {
    id: 'prothesis',
    titleAr: 'زراعة الأسنان والتركيبات الثابتة',
    titleFr: 'Implantologie et prothèses fixes',
    titleEn: 'Dental Implants & Fixed Prosthetics',
    descriptionAr:
      'تعويض الأسنان المفقودة واستعادة القدرة على المضغ بمظهر طبيعي.',
    descriptionFr:
      'Remplacement des dents manquantes pour restaurer la mastication et l’esthétique.',
    descriptionEn:
      'Replacement of missing teeth to restore chewing comfort and natural look.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'cleaning',
    titleAr: 'تنظيف الأسنان وإزالة الجير',
    titleFr: 'Détartrage et polissage dentaire',
    titleEn: 'Scaling & Dental Polishing',
    descriptionAr:
      'إزالة التكلسات الجيرية والرواسب لحماية صحة اللثة والفم.',
    descriptionFr:
      'Élimination du tartre et des dépôts pour préserver la santé des gencives.',
    descriptionEn:
      'Removal of plaque and calculus to protect gums and ensure oral freshness.',
    iconName: 'CheckCircle2',
  },
  {
    id: 'endodontics',
    titleAr: 'علاج الجذور وحشو العصب',
    titleFr: 'Endodontie et traitement canalaire',
    titleEn: 'Root Canal Therapy (Endodontics)',
    descriptionAr:
      'علاج قنوات الجذور وتطهيرها لحماية السن الطبيعي وتخفيف الألم.',
    descriptionFr:
      'Soin et obturation des canaux pour soulager la douleur et conserver la dent.',
    descriptionEn:
      'Cleansing and sealing infected canals to preserve teeth and relieve pain.',
    iconName: 'HeartPulse',
  },
  {
    id: 'orthodontics',
    titleAr: 'تقويم الأسنان والمقومات الشفافة',
    titleFr: 'Orthodontie et aligneurs invisibles',
    titleEn: 'Orthodontics & Clear Aligners',
    descriptionAr:
      'تعديل اصطفاف الأسنان وتصحيح الإطباق باستخدام تقويم الأسنان أو القوالب الشفافة غير المرئية للحصول على ابتسامة متناسقة ومريحة.',
    descriptionFr:
      'Alignement des dents par appareils orthodontiques ou aligneurs transparents discrets, avec correction de l’occlusion pour un sourire harmonieux et équilibré.',
    descriptionEn:
      'Teeth alignment and bite correction using modern orthodontics or discreet clear aligners for a balanced, harmonious smile.',
    iconName: 'Activity',
  },
  {
    id: 'caries-care',
    titleAr: 'علاج تسوس الأسنان',
    titleFr: 'Soins des caries',
    titleEn: 'Cavity & Caries Treatment',
    descriptionAr:
      'علاج تسوس الأسنان وترميمها بحشوات تجميلية متينة للحفاظ على بنية السن الطبيعي ومظهره.',
    descriptionFr:
      'Traitement conservateur des caries et restaurations esthétiques en composite pour préserver la dent naturelle.',
    descriptionEn:
      'Conservative caries treatment and tooth-colored composite restorations to preserve natural tooth structure.',
    iconName: 'CheckCircle2',
  },
  {
    id: 'periodontal-debridement',
    titleAr: 'تنظيف ما تحت اللثة وعلاج أمراض اللثة',
    titleFr: 'Débridement sous-gingival et assainissement parodontal',
    titleEn: 'Subgingival Debridement & Periodontal Care',
    descriptionAr:
      'تنظيف عميق لما تحت اللثة لإزالة الجير والبكتيريا، تهدئة الالتهابات وحماية الأنسجة الداعمة للأسنان.',
    descriptionFr:
      'Nettoyage en profondeur sous les gencives pour éliminer le tartre et les bactéries, apaiser l’inflammation et préserver le soutien des dents.',
    descriptionEn:
      'Deep subgingival cleaning to remove tartar and bacteria, calm gum inflammation, and protect tooth-supporting tissues.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'pedodontics',
    titleAr: 'طب أسنان الأطفال',
    titleFr: 'Pédodontie',
    titleEn: 'Pediatric Dentistry',
    descriptionAr:
      'رعاية لطيفة ومخصصة لأسنان الأطفال تشمل الوقاية، متابعة نمو الأسنان وعلاج الأسنان اللبنية في جو هادئ ومطمئن.',
    descriptionFr:
      'Soins dentaires doux et adaptés aux enfants : prévention, suivi de la croissance dentaire et traitement des dents de lait en toute sérénité.',
    descriptionEn:
      'Gentle dental care tailored for children, covering prevention, dental growth monitoring, and comfortable primary tooth care.',
    iconName: 'Smile',
    imageSrc: './assets/aistudio/______________________________________________________Horizonsmile__Centredentaire__marrakech_eb2ad862.jpg',
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-hollywood-smile',
    treatmentType: 'veneers',
    imageSrc: './assets/aistudio/WhatsApp_Image_2026-12-07_at_16.07.11_d23af89b.jpeg',
    titleAr: 'تحول كامل للابتسامة — تجميل الأسنان الأمامية',
    titleFr: 'Transformation complète du sourire',
    titleEn: 'Complete Aesthetic Smile Makeover',
    categoryAr: 'هوليوود سمايل',
    categoryFr: 'Hollywood Smile',
    categoryEn: 'Hollywood Smile',
    descriptionAr:
      'تصحيح التآكل وتفاوت الطول وتوحيد لون الأسنان الأمامية للحصول على ابتسامة مشرقة ومتناسقة.',
    descriptionFr:
      'Correction de l’usure et harmonisation complète des dents antérieures pour un sourire lumineux et symétrique.',
    descriptionEn:
      'Full anterior restoration correcting wear, alignment, and shade for a balanced, radiant smile.',
  },
  {
    id: 'case-whitening-medical',
    treatmentType: 'whitening',
    imageSrc:
      asset('______________Blanchiment_dentaire_Horizonsmile__centredentaire__marrakech__Blanchiment__whiteni_77c41182_77c41182.jpg'),
    titleAr: 'تبييض طبي احترافي للأسنان',
    titleFr: 'Blanchiment dentaire professionnel',
    titleEn: 'Clinical Teeth Whitening Result',
    categoryAr: 'تبييض الأسنان',
    categoryFr: 'Blanchiment',
    categoryEn: 'Whitening',
    descriptionAr:
      'تفتيح ملحوظ للون الطبيعي للأسنان مع الحفاظ على شفافية المينا وبريق صحي خالٍ من الحساسية.',
    descriptionFr:
      'Éclaircissement notable de l’émail tout en préservant sa translucidité naturelle, sans sensibilité postopératoire.',
    descriptionEn:
      'Significant natural shade brightening while preserving enamel translucency with zero post-treatment sensitivity.',
  },
  {
    id: 'case-cleaning-whitening',
    treatmentType: 'cleaning',
    imageSrc:
      asset('_____________________horizonsmile__centredentaire__marrakech__blanchiment__whitening_f12fb0f4_f12fb0f4.jpg'),
    titleAr: 'علاج اللثة وإزالة التصبغات وتفتيح الأسنان',
    titleFr: 'Détartrage, soin gingival et éclaircissement',
    titleEn: 'Deep Cleaning, Stain Removal & Brightening',
    categoryAr: 'تنظيف وتلميع',
    categoryFr: 'Détartrage & soins',
    categoryEn: 'Cleaning & Care',
    descriptionAr:
      'إزالة الجير والتصبغات العميقة وتجميل حواف الأسنان السفلية والعلوية لإعادة النضارة للابتسامة.',
    descriptionFr:
      'Élimination complète des taches, traitement gingival et finitions esthétiques pour restaurer l’éclat naturel.',
    descriptionEn:
      'Complete calculus and stain removal with aesthetic finishing to restore healthy gums and natural brightness.',
  },
  {
    id: 'case-prosthetic-rehab',
    treatmentType: 'prothesis',
    imageSrc: asset('_Horizonsmile__centredentaire__marrakech_165829f6_165829f6.jpg'),
    titleAr: 'إعادة تأهيل الفك بالتركيبات الثابتة',
    titleFr: 'Réhabilitation prothétique fixe',
    titleEn: 'Fixed Prosthetic Smile Rehabilitation',
    categoryAr: 'تعويضات ثابتة',
    categoryFr: 'Prothèses fixes',
    categoryEn: 'Fixed Prosthetics',
    descriptionAr:
      'تعويض الأسنان المفقودة والمتضررة بتركيبة ثابتة مريحة تعيد للمريض القدرة على المضغ والابتسام بثقة.',
    descriptionFr:
      'Restauration fonctionnelle et esthétique de l’arcade supérieure par prothèse fixe confortable et naturelle.',
    descriptionEn:
      'Functional and aesthetic upper arch restoration with comfortable fixed prosthetics for confident smiling.',
  },
  {
    id: 'case-pedodontics',
    treatmentType: 'pedodontics',
    imageSrc:
      './assets/aistudio/______________________________________________________Horizonsmile__Centredentaire__marrakech_eb2ad862.jpg',
    titleAr: 'طب أسنان الأطفال — إزالة التصبغات وتنظيف الأسنان اللبنية',
    titleFr: 'Pédodontie — Nettoyage et soin des dents de lait',
    titleEn: 'Pediatric Dentistry — Gentle Stain Removal & Cleaning',
    categoryAr: 'طب أسنان الأطفال',
    categoryFr: 'Pédodontie',
    categoryEn: 'Pediatric Dentistry',
    descriptionAr:
      'إزالة لطيفة للتصبغات السطحية وتنظيف شامل لأسنان الطفل لاستعادة بريقها الطبيعي في جو هادئ ومطمئن.',
    descriptionFr:
      'Élimination douce des colorations superficielles et nettoyage complet des dents de l’enfant pour retrouver un sourire sain et lumineux.',
    descriptionEn:
      'Gentle removal of superficial stains and thorough cleaning of primary teeth to restore a bright, healthy smile in a calm setting.',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'review-lamiae',
    name: 'Lamiae Ariban',
    avatarLetter: 'L',
    avatarBg: 'bg-teal-600 text-white',
    reviewCount: '1 review',
    rating: 5,
    dateAr: 'منذ 5 أيام',
    dateFr: 'Il y a 5 jours',
    dateEn: '5 days ago',
    isNew: true,
    commentAr:
      'فريق رائع ومرحّب جداً.. مليكة في الاستقبال لطيفة للغاية، والدكتور يوسف محترف ومتواضع جداً. أنصحكم بزيارة عيادته للعناية بالأسنان.',
    commentFr:
      'Une équipe formidable et très accueillante... Malika, à l’accueil, est adorable, et le Dr. Youssef est très professionnel et humble. Je vous conseille vivement son cabinet.',
    commentEn:
      'Such a great team, and very welcoming.. Malika at reception is wonderful too, and Dr. Youssef is very professional and humble. I advise you to visit his clinic for dental care.',
    ownerReply: {
      dateAr: 'منذ 5 أيام',
      dateFr: 'Il y a 5 jours',
      dateEn: '5 days ago',
      textAr: 'شكراً لكم على ثقتكم وتقييمكم الرائع 🙏',
      textFr: 'Merci beaucoup pour votre confiance et votre aimable retour 🙏',
      textEn: 'Thank you so much for your trust and kind words 🙏',
    },
  },
  {
    id: 'review-letstravel',
    name: 'Letstravel Morocco',
    avatarLetter: 'L',
    avatarBg: 'bg-amber-100 text-amber-800 border border-amber-200',
    reviewCount: '3 reviews',
    rating: 5,
    dateAr: 'منذ شهرين',
    dateFr: 'Il y a 2 mois',
    dateEn: '2 months ago',
    commentAr:
      'كانت لدي تجربة ممتازة مع الدكتور يوسف، فقد قام بعمل رائع في علاج سني وأخذ الوقت الكافي للتأكد من إتقان كل شيء بعناية. أقدّر حقاً صبره واحترافيته.',
    commentFr:
      'J’ai eu une excellente expérience avec le Dr. Youssef. Il a fait un travail remarquable pour soigner ma dent en prenant le temps de tout réaliser avec précision. J’ai beaucoup apprécié sa patience et son professionnalisme.',
    commentEn:
      'I had a really great experience with Dr. Youssef. He did an excellent job fixing my tooth and took the time to make sure everything was done properly and carefully. I really appreciated his patience and professionalism.',
    ownerReply: {
      dateAr: 'منذ شهرين',
      dateFr: 'Il y a 2 mois',
      dateEn: '2 months ago',
      textAr: 'شكراً جزيلاً 🙏 يسعدني أنك راضٍ عن النتيجة.',
      textFr: 'Merci 🙏 Je suis ravi que vous soyez satisfait.',
      textEn: "Thank you 🙏 I'm glad you're satisfied.",
    },
  },
  {
    id: 'review-dodu',
    name: 'Do Du',
    avatarLetter: 'Do',
    avatarBg: 'bg-sky-600 text-white',
    reviewCount: '1 review',
    rating: 5,
    dateAr: 'منذ شهر',
    dateFr: 'Il y a 1 mois',
    dateEn: '1 month ago',
    commentAr:
      'تجربة رائعة مع الدكتور يوسف أيت وازدي. طبيب محترف وخلوق يهتم براحة المريض ويشرح كل شيء بوضوح. قمت بإزالة تصبغات الأسنان وكانت النتيجة جميلة جداً وأعجبني حرصه على الحفاظ على الأسنان الطبيعية. شكراً له على حسن الاستقبال والعمل المتقن أنصح به بكل سرور.',
    commentFr:
      'Excellente expérience avec le Dr. Youssef Ait Ouzdi. Un praticien professionnel et bienveillant qui veille au confort du patient et explique chaque étape clairement. Un résultat superbe, dans le plus grand respect des dents naturelles.',
    commentEn:
      'Wonderful experience with Dr. Youssef Ait Ouzdi. A professional and courteous doctor who prioritizes patient comfort and explains everything clearly. Very natural stain removal result.',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    questionAr: 'هل عملية خلع الأسنان مؤلمة وهل تستخدمون التخدير الموضعي؟',
    questionFr: 'L’extraction dentaire est-elle douloureuse et utilisez-vous une anesthésie ?',
    questionEn: 'Is tooth extraction painful and do you use local anesthesia?',
    answerAr:
      'يتم إجراء خلع الأسنان باستخدام التخدير الموضعي المناسب للحد من الانزعاج، مع توفير التوجيهات الطبية اللازمة للعناية بمكان الخلع.',
    answerFr:
      'Vous ne ressentez aucune douleur pendant l’intervention grâce à une anesthésie locale efficace. Nous veillons à votre confort absolu et vous prodiguons tous les conseils postopératoires nécessaires.',
    answerEn:
      'You will not feel pain during extraction thanks to effective local anesthesia. We ensure your absolute comfort and provide clear post-extraction care guidelines.',
  },
  {
    questionAr: 'كم تستغرق جلسة تنظيف الأسنان وإزالة الجير؟',
    questionFr: 'Combien de temps dure une séance de détartrage et de polissage ?',
    questionEn: 'How long does a dental scaling and polishing session take?',
    answerAr:
      'تستغرق جلسة التنظيف وإزالة التكلسات الجيرية عادة ما بين 30 إلى 45 دقيقة، حيث تتم إزالة الجير المترسب فوق وتحت اللثة بأجهزة الموجات الصوتية الحديثة مع تلميع الأسنان لحماية اللثة وانتعاش الفم.',
    answerFr:
      'La séance de détartrage dure généralement entre 30 et 45 minutes. Elle permet d’éliminer le tartre et la plaque dentaire grâce à des appareils à ultrasons modernes et de polir les dents.',
    answerEn:
      'A scaling and polishing session typically takes between 30 and 45 minutes, effectively removing calculus using ultrasonic technology and polishing for optimal gum health.',
  },
  {
    questionAr: 'متى يجب اصطحاب الطفل لأول زيارة لطبيب الأسنان؟',
    questionFr: 'À quel âge faut-il amener un enfant chez le dentiste pour la première fois ?',
    questionEn: 'When should a child have their first dental visit?',
    answerAr:
      'ننصح بزيارة طفلكم الأولى لطبيب الأسنان مع ظهور أول سن لبني أو في حدود عامه الأول، وذلك لمتابعة نمو الأسنان، الكشف المبكر عن أي تسوس، وتعويد الطفل على بيئة العيادة بطريقة هادئة ومحببة.',
    answerFr:
      'Il est recommandé de consulter dès l’apparition de la première dent de lait ou vers l’âge d’un an, afin de prévenir les caries précoces et d’habituer l’enfant au cabinet dentaire en douceur.',
    answerEn:
      'We recommend a first visit upon eruption of the first primary tooth or around age one, ensuring early preventive guidance and a positive introduction to dental care.',
  },
  {
    questionAr: 'هل تشمل خدمات العيادة علاج التهابات اللثة ونزيفها؟',
    questionFr: 'Traitez-vous les gingivites et les problèmes de saignement des gencives ?',
    questionEn: 'Do you treat gum inflammation and bleeding gums?',
    answerAr:
      'نعم، نقدم رعاية شاملة للثة تشمل تشخيص التهابات اللثة، إزالة الجير والتكلسات المسببة للنزيف، وتقديم الإرشادات العلاجية لاستعادة صحة الأنسجة المحيطة بالأسنان.',
    answerFr:
      'Oui, nous prenons en charge les soins parodontaux, incluant le traitement des gingivites, le détartrage-surfaçage et les conseils d’hygiène pour restaurer la santé gingivale.',
    answerEn:
      'Yes, we provide comprehensive periodontal care including diagnosis of gum inflammation, professional scaling to stop bleeding, and hygiene instructions for healthy tissues.',
  },
  {
    questionAr: 'هل توفرون تقويم الأسنان بالمقومات الشفافة إضافة إلى التقويم التقليدي؟',
    questionFr: 'Proposez-vous des aligneurs invisibles en plus de l’orthodontie classique ?',
    questionEn: 'Do you offer clear aligners in addition to traditional orthodontics?',
    answerAr:
      'نعم، نوفر حلول تقويم الأسنان المناسبة لكل حالة، بما في ذلك القوالب الشفافة القابلة للإزالة، والتي تتميز بمظهرها غير المرئي وراحتها مع تسهيل العناية اليومية بنظافة الفم والأسنان.',
    answerFr:
      'Oui, nous proposons des solutions d’orthodontie adaptées à chaque patient, incluant les aligneurs transparents amovibles. Discrets et confortables, ils permettent de réaligner les dents progressivement tout en facilitant l’hygiène bucco-dentaire au quotidien.',
    answerEn:
      'Yes, we offer tailored orthodontic options including removable clear aligners. Discreet and comfortable, they gradually align your teeth while making daily brushing and oral hygiene easy.',
  },
];
