import type { ProgramId } from '../data/programs';
import type { Locale } from './home';

type Pair = [title: string, body: string];

/** Text shared by the pages below the homepage. */
export type SiteCopy = {
  note: { title: string; body: string; nib: string; link: string };
  house: { body: string; link: string };
  /** What each programme is in the house, as a full sentence. */
  places: Record<ProgramId, string>;
  /** The three teachers' rooms. The six family rooms are described in home.ts. */
  educatorNeeds: Record<'hta' | 'pkgq' | 'iaiee', string>;
};

export const siteCopy: Record<Locale, SiteCopy> = {
  id: {
    note: {
      title: 'Dijalankan oleh yayasan nirlaba.',
      body: 'Yayasan ini didirikan untuk tujuan sosial. Biaya peserta dan donasi sama-sama dipakai untuk menjalankan misinya.',
      nib: 'Untuk kegiatan penunjang pendidikan', link: 'Lihat legalitas lengkap',
    },
    house: { body: 'Yayasan ini kami bayangkan sebagai satu rumah. Setiap program adalah satu ruang.', link: 'Lihat ruang lainnya' },
    places: {
      iapa: 'Ini ruang keluarga kami.', father: 'Ini teras rumah kami.', fitrah: 'Ini sudut baca kami.',
      hbl: 'Ini meja belajar kami.', deenup: 'Ini loteng kami.', ushuluna: 'Ini fondasi rumah kami.',
      hta: 'Ini ruang guru kami.', pkgq: 'Ini serambi talaqqi kami.', iaiee: 'Ini meja rancang kami.',
    },
    educatorNeeds: {
      hta: 'Guru dan kepala sekolah membahas kasus nyata di sini, lalu pulang membawa alat kerja.',
      pkgq: 'Bacaan calon guru disimak dan diperbaiki di sini, sebelum mereka membimbing bacaan anak.',
      iaiee: 'Kondisi lembaga dibaca lebih dulu di sini, lalu perbaikannya disusun bertahap.',
    },
  },
  en: {
    note: {
      title: 'Run by a nonprofit foundation.',
      body: 'The foundation was established for social purposes. Participant fees and donations are both used to carry out its mission.',
      nib: 'For educational support activities', link: 'See the full legal record',
    },
    house: { body: 'We picture the foundation as one house. Each programme is a room in it.', link: 'See the other rooms' },
    places: {
      iapa: 'This is our living room.', father: 'This is our front porch.', fitrah: 'This is our reading corner.',
      hbl: 'This is our study table.', deenup: 'This is our attic.', ushuluna: 'This is what our house stands on.',
      hta: 'This is our staff room.', pkgq: 'This is our recitation veranda.', iaiee: 'This is our drafting table.',
    },
    educatorNeeds: {
      hta: 'Teachers and head teachers work through real cases here and leave with tools they can use.',
      pkgq: 'Future teachers have their own recitation heard and corrected here before they guide children.',
      iaiee: 'An institution’s condition is read here first, then improvements are planned in stages.',
    },
  },
  ar: {
    note: {
      title: 'تديره مؤسسة غير ربحية.',
      body: 'أُنشئت المؤسسة لأغراض اجتماعية. وتُستخدم رسوم المشاركين والتبرعات معًا في تنفيذ رسالتها.',
      nib: 'لأنشطة دعم التعليم', link: 'اطّلع على السجل القانوني كاملًا',
    },
    house: { body: 'نتخيّل المؤسسة بيتًا واحدًا، وكل برنامج غرفة فيه.', link: 'شاهد الغرف الأخرى' },
    places: {
      iapa: 'هذه غرفة الجلوس في بيتنا.', father: 'هذه شرفة بيتنا.', fitrah: 'هذا ركن القراءة في بيتنا.',
      hbl: 'هذه طاولة الدرس في بيتنا.', deenup: 'هذه عُلّيّة بيتنا.', ushuluna: 'هذا أساس بيتنا.',
      hta: 'هذه غرفة المعلّمين عندنا.', pkgq: 'هذا رواق التلقّي عندنا.', iaiee: 'هذه طاولة التخطيط عندنا.',
    },
    educatorNeeds: {
      hta: 'هنا يناقش المعلّمون ومديرو المدارس حالات واقعية، ويخرجون بأدوات يستخدمونها في عملهم.',
      pkgq: 'هنا تُسمع تلاوة معلّم المستقبل وتُصحّح قبل أن يعلّم الأطفال.',
      iaiee: 'هنا يُقرأ وضع المؤسسة أولًا، ثم يُخطّط للتحسين على مراحل.',
    },
  },
};

type LocalText = {
  programLabels: {
    who: string; format: string; focus: string; topics: string; prepare: string; prepareBody: string; ask: string;
    questions: string; related: string; fullPage: string; message: string;
    lastQuestion: { question: string; answer: string };
    scholarshipQuestion: { question: string; answer: string };
  };
  about: {
    title: string; description: string; h1: string; lead: string; houseTitle: string; houseBody: string; houseLink: string;
    missionTitle: string; mission: Pair[]; valuesTitle: string; values: Pair[]; team: string; teamLink: string;
  };
  careers: {
    title: string; description: string; h1: string; lead: string; ask: string; message: string;
    pathsTitle: string; pathsBody: string; paths: Pair[]; stepsTitle: string; steps: Pair[]; valuesTitle: string; values: Pair[];
  };
};

/** Labels and pages that exist in English and Arabic as summaries of the Indonesian originals. */
export const localText: Record<Exclude<Locale, 'id'>, LocalText> = {
  en: {
    programLabels: {
      who: 'Who it is for', format: 'How it runs', focus: 'Main focus', topics: 'What you will work on.',
      prepare: 'Before you contact us.', prepareBody: 'These three things make the first conversation easier.', ask: 'Ask on WhatsApp',
      questions: 'Questions people ask.', related: 'Programmes that go well with this one.',
      fullPage: 'This is a summary. Read the full page in Indonesian',
      message: 'Hello, I would like to know more about {name}: available classes or services, requirements, schedule and fees.',
      scholarshipQuestion: { question: 'Do participants pay?', answer: 'No. Participants study on a scholarship. Ask the team about the next start date, places and the terms of the scholarship.' },
      lastQuestion: { question: 'How do I find out about dates, fees and places?', answer: 'Contact the team, name the programme and describe what you need. Ask about current classes or services, dates, fees, requirements and how to register before you decide.' },
    },
    about: {
      title: 'About us: Ihsanul Adab Education Foundation',
      description: 'Who we are, how we work and how the foundation is governed: a registered Indonesian nonprofit supporting families, teachers and Islamic education institutions.',
      h1: 'A foundation that starts at home.',
      lead: 'We help families, teachers and institutions plan their learning. It is centred on belief in one God, shaped by good character, guided by knowledge and meant to end in good deeds.',
      houseTitle: 'One house for the whole family.',
      houseBody: 'Many families want to raise their children with Islam but have no clear map. Our classes, communities and training connect with one another, so each person finds a room that fits.', houseLink: 'See all programmes',
      missionTitle: 'What we set out to do.',
      mission: [
        ['Learning in stages', 'Education of good quality that connects belief, character, Islamic knowledge and practice, for different ages.'],
        ['Strong families and institutions', 'Families are our main partners. We also help teachers and institutions build healthy ways of working.'],
        ['Outreach and training', 'We share knowledge through classes, media, communities and mentoring, and prepare trustworthy teachers and leaders.'],
      ],
      valuesTitle: 'Six values behind our decisions.',
      values: [
        ['Belief at the centre', 'Every activity should strengthen devotion to Allah.'],
        ['Character before knowledge', 'How we learn, ask, serve and speak matters as much as what we learn.'],
        ['Knowledge that is lived', 'People should understand a principle and then practise it at home, in class and in society.'],
        ['The family first', 'Children’s education grows stronger through parents and healthy communication at home.'],
        ['Professional and trustworthy', 'Programmes are run with order, openness, discipline and responsibility.'],
        ['Current, with a clear direction', 'We use modern media and methods in moderation and within Islamic limits.'],
      ],
      team: 'Our team and teachers are listed on the Indonesian page.', teamLink: 'See the team in Indonesian',
    },
    careers: {
      title: 'Work and volunteer with Ihsanul Adab',
      description: 'Five ways to contribute to a nonprofit education foundation in Indonesia: volunteering, internships, teaching, operations and strategy.',
      h1: 'Come in and lend a hand.',
      lead: 'Contribute to Islamic education in a role that suits your abilities, your time and your stage of growth.',
      ask: 'Tell us you are interested', message: 'Hello, I would like to contribute to Ihsanul Adab. My area of interest is:',
      pathsTitle: 'Five ways to contribute.', pathsBody: 'These are areas of contribution. They are not a list of vacancies that are always open.',
      paths: [
        ['Volunteering', 'Share time and skills in education, media, social work, administration or community activities.'],
        ['Internships and practical study', 'For students of education, psychology, communication, design, management and related fields.'],
        ['Teaching', 'Accompany learners and pass on Islamic values through well-planned learning.'],
        ['Administration and operations', 'Look after administration, finance, technical work, documentation and service.'],
        ['Management and strategy', 'Support governance, programme development, partnerships and the foundation’s growth.'],
      ],
      stepsTitle: 'How to begin.',
      steps: [
        ['Choose a path', 'Read the five areas and pick the one closest to what you can offer.'],
        ['Take stock', 'Note your experience, skills, available time and what you hope to learn.'],
        ['Write to us', 'Send a short introduction. We will discuss needs, limits and a form of contribution that could work.'],
      ],
      valuesTitle: 'What we look after when working together.',
      values: [
        ['A sincere intention', 'Contribution is an act of worship and a way to benefit others.'],
        ['Good conduct', 'We work with trust, empathy, good communication and mutual respect.'],
        ['Continued growth', 'We stay open to learning, evaluation and better ways of working.'],
        ['Readiness to serve', 'Education needs patience, care and attention to detail.'],
      ],
    },
  },
  ar: {
    programLabels: {
      who: 'لمن هذا البرنامج', format: 'طريقة التعلّم', focus: 'المحور الرئيس', topics: 'ما الذي ستعمل عليه.',
      prepare: 'قبل أن تتواصل معنا.', prepareBody: 'هذه الأمور الثلاثة تجعل المحادثة الأولى أسهل.', ask: 'اسأل عبر واتساب',
      questions: 'أسئلة يطرحها الناس.', related: 'برامج تكمّل هذا البرنامج.',
      fullPage: 'هذا ملخّص. اقرأ الصفحة كاملة بالإندونيسية',
      message: 'السلام عليكم، أودّ معرفة المزيد عن {name}: الدروس أو الخدمات المتاحة والشروط والمواعيد والرسوم.',
      scholarshipQuestion: { question: 'هل يدفع المشاركون رسومًا؟', answer: 'لا. يدرس المشاركون بمنحة. اسأل الفريق عن موعد البدء القادم والأماكن المتاحة وشروط المنحة.' },
      lastQuestion: { question: 'كيف أعرف المواعيد والرسوم والأماكن المتاحة؟', answer: 'تواصل مع الفريق واذكر اسم البرنامج وما تحتاجه. واسأل عن الدروس أو الخدمات المتاحة حاليًا والمواعيد والرسوم والشروط وطريقة التسجيل قبل أن تقرّر.' },
    },
    about: {
      title: 'من نحن: مؤسسة إحسان الأدب التعليمية',
      description: 'من نحن وكيف نعمل وكيف تُدار المؤسسة: مؤسسة إندونيسية غير ربحية مسجّلة تساند الأسر والمعلّمين ومؤسسات التعليم الإسلامي.',
      h1: 'مؤسسة تبدأ من البيت.',
      lead: 'نعين الأسر والمعلّمين والمؤسسات على ترتيب مسيرة التعلّم: محورها التوحيد، ويصونها الأدب، ويهديها العلم، وثمرتها العمل.',
      houseTitle: 'بيت واحد للأسرة كلها.',
      houseBody: 'تريد أسر كثيرة أن تربّي أبناءها على الإسلام، لكنها لا تملك خريطة واضحة. دروسنا ومجموعاتنا وتدريباتنا مترابطة، ليجد كل فرد الغرفة التي تناسبه.', houseLink: 'شاهد جميع البرامج',
      missionTitle: 'ما نسعى إليه.',
      mission: [
        ['تعلّم متدرّج', 'تعليم جيّد يربط بين التوحيد والأدب والعلم الشرعي والعمل، لمختلف الأعمار.'],
        ['أسر ومؤسسات قوية', 'الأسرة شريكنا الأول، ونساعد المعلّمين والمؤسسات على بناء نظم عمل سليمة.'],
        ['الدعوة والتأهيل', 'ننشر العلم بالدروس والإعلام والمجموعات والإرشاد، ونُعدّ معلّمين وقادة أمناء.'],
      ],
      valuesTitle: 'ست قيم توجّه قراراتنا.',
      values: [
        ['التوحيد هو المحور', 'كل نشاط تعليمي غايته تقوية العبودية لله.'],
        ['الأدب قبل العلم', 'نعتني بطريقة التعلّم والسؤال والخدمة والحديث، لينمو العلم مع الخُلق.'],
        ['علم يُعمل به', 'يفهم المشارك الأصل ثم يطبّقه في البيت والصف والمجتمع.'],
        ['الأسرة في المركز', 'تقوى تربية الأبناء بدور الوالدين وبالتواصل السليم داخل الأسرة.'],
        ['الإتقان والأمانة', 'تُدار البرامج بنظام وشفافية وانضباط ومسؤولية.'],
        ['مواكبة بلا ضياع للوجهة', 'نستخدم الوسائل الحديثة بقدر الحاجة وضمن حدود الإسلام.'],
      ],
      team: 'أسماء الفريق والمعلّمين منشورة في الصفحة الإندونيسية.', teamLink: 'شاهد الفريق بالإندونيسية',
    },
    careers: {
      title: 'العمل والتطوع مع إحسان الأدب',
      description: 'خمسة طرق للمساهمة في مؤسسة تعليمية غير ربحية في إندونيسيا: التطوع والتدريب العملي والتعليم والتشغيل والتخطيط.',
      h1: 'تفضّل وشارك معنا.',
      lead: 'ساهم في التربية الإسلامية بدور يناسب قدرتك ووقتك ومرحلة نموّك.',
      ask: 'أخبرنا برغبتك', message: 'السلام عليكم، أودّ المساهمة مع إحسان الأدب. المجال الذي يهمّني هو:',
      pathsTitle: 'خمسة مجالات للمساهمة.', pathsBody: 'هذه مجالات للمساهمة، وليست قائمة وظائف شاغرة على الدوام.',
      paths: [
        ['التطوع', 'شارك بوقتك وخبرتك في التعليم أو الإعلام أو العمل الاجتماعي أو الإدارة أو أنشطة المجموعات.'],
        ['التدريب العملي', 'لطلاب التربية وعلم النفس والاتصال والتصميم والإدارة والتخصصات القريبة منها.'],
        ['التعليم', 'رافق المتعلّمين واغرس القيم الإسلامية من خلال تعليم منظّم.'],
        ['الإدارة والتشغيل', 'اعتنِ بالإدارة والمالية والأعمال الفنية والتوثيق والخدمة.'],
        ['القيادة والتخطيط', 'ساند الحوكمة وتطوير البرامج والشراكات ونموّ المؤسسة.'],
      ],
      stepsTitle: 'كيف تبدأ.',
      steps: [
        ['اختر المجال', 'اقرأ المجالات الخمسة واختر الأقرب إلى ما تستطيع تقديمه.'],
        ['راجع استعدادك', 'دوّن خبرتك ومهاراتك ووقتك المتاح وما تريد أن تتعلّمه.'],
        ['اكتب إلينا', 'أرسل تعريفًا قصيرًا بنفسك، ثم نناقش الحاجة وحدود الدور وشكل المساهمة الممكن.'],
      ],
      valuesTitle: 'ما نحافظ عليه حين نعمل معًا.',
      values: [
        ['النية الصادقة', 'المساهمة عبادة وباب لنفع الناس.'],
        ['حسن الأدب', 'نعمل بأمانة وتعاطف وتواصل حسن واحترام متبادل.'],
        ['النمو المستمر', 'ننفتح على التعلّم والتقويم وتحسين طريقة العمل.'],
        ['الاستعداد للخدمة', 'التربية تحتاج إلى الصبر والدقة والعناية.'],
      ],
    },
  },
};
