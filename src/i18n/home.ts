import type { BoardRole } from '../data/foundation';
import type { ProgramId } from '../data/programs';

export const locales = ['id', 'en', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const localeMeta: Record<Locale, { label: string; path: string; dir: 'ltr' | 'rtl'; og: string }> = {
  id: { label: 'Indonesia', path: '/', dir: 'ltr', og: 'id_ID' },
  en: { label: 'English', path: '/en/', dir: 'ltr', og: 'en_US' },
  ar: { label: 'العربية', path: '/ar/', dir: 'rtl', og: 'ar_SA' },
};

export type RoomId = 'iapa' | 'father' | 'fitrah' | 'hbl' | 'deenup' | 'ushuluna';
export type EducatorId = 'hta' | 'pkgq' | 'iaiee';
type Titled = { title: string; body: string };

export type HomeCopy = {
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  brandKind: string;
  nav: {
    label: string; bottomLabel: string; language: string; menu: string;
    home: string; family: string; programs: string; legal: string; about: string; careers: string; lms: string; contact: string;
    /** Short forms for the bottom bar. */
    aboutShort: string; contactShort: string;
    nonprofit: string; support: string; forms: string; allPrograms: string; crumbs: string; contactMessage: string;
  };
  hero: { title: string; lead: string; primary: string; secondary: string; art: string };
  /** Three plain answers. The deed articles behind them are not quoted on the site. */
  nonprofit: { title: string; body: string; answers: (Titled & { to: 'programs' | 'support' | 'legal'; action: string })[] };
  family: { title: string; body: string; more: string; rooms: Record<RoomId, { room: string; who: string; need: string }> };
  steps: { title: string; items: Titled[] };
  educators: { title: string; body: string; art: string; items: Record<EducatorId, string> };
  catalogue: {
    title: string; body: string; languageNote?: string;
    form: string; search: string; placeholder: string; need: string; view: string;
    groups: Record<'all' | 'keluarga' | 'anak' | 'dewasa' | 'pendidik', string>;
    formsTitle: string; formsBody: string;
    count: string; countFor: string; emptyTitle: string; emptyBody: string; reset: string;
  };
  legal: {
    title: string; body: string; tableCaption: string;
    rows: { key: 'decree' | 'register' | 'deed' | 'nib'; label: string; note: string; value?: string }[];
    boardTitle: string; roles: Record<BoardRole, string>; verify: string; verifyNib: string;
  };
  support: { title: string; body: string; art: string; ways: (Titled & { action: string; kind: 'consult' | 'volunteer' | 'give' })[]; giveMessage: string };
  footer: { statement: string; address: string; contact: string; follow: string; navLabel: string; legal: string };
  stones: [string, string, string, string];
};

const id: HomeCopy = {
  meta: {
    title: 'Yayasan Pendidikan Ihsanul Adab: yayasan nirlaba untuk keluarga',
    description: 'Yayasan nirlaba terdaftar di Bandung Barat yang mendampingi ayah, ibu, anak, dan pendidik melalui pendidikan Islam. Lihat program keluarga dan legalitas kami.',
    ogAlt: 'Ilustrasi rumah saat fajar dengan ruang-ruang yang menyala',
  },
  skip: 'Lewati ke konten utama',
  brandKind: 'Yayasan Pendidikan',
  nav: {
    label: 'Navigasi utama', bottomLabel: 'Navigasi bawah', language: 'Pilih bahasa', menu: 'Menu',
    home: 'Beranda', family: 'Untuk keluarga', programs: 'Program', legal: 'Legalitas', about: 'Tentang kami',
    careers: 'Karir dan pengabdian', lms: 'Akses LMS', contact: 'Hubungi kami',
    aboutShort: 'Tentang', contactShort: 'Hubungi', nonprofit: 'Tentang status nirlaba', support: 'Cara mendukung', forms: 'Formulir pendaftaran', allPrograms: 'Lihat semua program', crumbs: 'Jejak halaman',
    contactMessage: 'Assalamu’alaikum, saya ingin bertanya tentang program Yayasan Pendidikan Ihsanul Adab.',
  },
  hero: {
    title: 'Keluarga kuat tumbuh dari rumah yang belajar.',
    lead: 'Ihsanul Adab adalah yayasan nirlaba yang mendampingi ayah, ibu, anak, dan pendidik melalui pendidikan Islam.',
    primary: 'Lihat program keluarga', secondary: 'Periksa legalitas',
    art: 'Setiap ruang di rumah ini adalah satu program. Pilih ruang untuk membacanya.',
  },
  nonprofit: {
    title: 'Nirlaba, untuk keluarga dan pendidik.',
    body: 'Tiga hal yang perlu Anda tahu sebelum belajar atau berdonasi.',
    answers: [
      { to: 'programs', title: 'Siapa yang kami dampingi?', body: 'Orang tua, anak, remaja, muslim dewasa, guru, dan lembaga pendidikan Islam.', action: 'Lihat semua program' },
      { to: 'support', title: 'Ke mana biaya dan donasi dipakai?', body: 'Sebagian program berbiaya. Biaya peserta dan donasi sama-sama dipakai untuk menjalankan misi yayasan.', action: 'Lihat cara mendukung' },
      { to: 'legal', title: 'Apakah yayasan ini resmi?', body: 'Ya. Yayasan ini berbadan hukum dan memiliki NIB. Nomornya bisa Anda cocokkan di situs pemerintah.', action: 'Periksa legalitas' },
    ],
  },
  family: {
    title: 'Satu rumah, enam ruang untuk bertumbuh.',
    body: 'Setiap anggota keluarga punya kebutuhan yang berbeda. Kami menyiapkan satu ruang belajar untuk masing-masing.',
    more: 'Pelajari',
    rooms: {
      iapa: { room: 'Ruang keluarga', who: 'Untuk ayah dan ibu', need: 'Belajar mengasuh dengan tenang: memahami anak, menata emosi, dan membangun rutinitas rumah yang bisa dijalankan.' },
      father: { room: 'Teras', who: 'Untuk ayah dan calon ayah', need: 'Pulang bukan hanya sampai di rumah, tetapi hadir sebagai suami dan ayah.' },
      fitrah: { room: 'Sudut baca', who: 'Untuk muslimah', need: 'Ruang tenang untuk menata iman, memahami diri, dan menguatkan peran.' },
      hbl: { room: 'Meja belajar', who: 'Untuk anak 3 sampai 12 tahun', need: 'Belajar dari rumah bersama orang tua, dengan ritme dan panduan yang jelas.' },
      deenup: { room: 'Loteng', who: 'Untuk remaja 13 sampai 18 tahun', need: 'Tempat bertanya tentang iman, pertemanan, dan dunia digital.' },
      ushuluna: { room: 'Fondasi', who: 'Untuk pemula dan mualaf', need: 'Rumah berdiri di atas dasarnya. Ushuluna mengajarkan tauhid, adab, dan ibadah secara bertahap, lewat audio dan bacaan yang bisa diulang.' },
    },
  },
  steps: {
    title: 'Didampingi, selangkah demi selangkah.',
    items: [
      { title: 'Petakan kebutuhan', body: 'Mulai dari peran, usia, atau tantangan keluarga Anda.' },
      { title: 'Belajar bersama', body: 'Ikuti kelas, komunitas, atau pendampingan yang sesuai.' },
      { title: 'Amalkan di rumah', body: 'Ubah ilmu menjadi kebiasaan kecil yang dapat dijaga.' },
    ],
  },
  educators: {
    title: 'Di belakang keluarga, ada guru yang disiapkan.',
    body: 'Anak belajar di rumah dan di sekolah. Karena itu kami juga membina guru, kepala sekolah, dan lembaga.',
    art: 'Ilustrasi pendopo belajar dengan papan tulis, bangku, dan mushaf di atas rehal',
    items: {
      hta: 'Pengembangan guru dan kepala sekolah.',
      pkgq: 'Penguatan guru Al-Qur’an anak selama tiga bulan.',
      iaiee: 'Pendampingan mutu untuk lembaga pendidikan Islam.',
    },
  },
  catalogue: {
    title: 'Cari program yang Anda butuhkan.',
    body: 'Sembilan program untuk keluarga, anak, orang dewasa, dan pendidik.',
    form: 'Cari program', search: 'Cari program', placeholder: 'Nama atau kebutuhan belajar', need: 'Kebutuhan belajar', view: 'Lihat program',
    groups: { all: 'Semua kebutuhan', keluarga: 'Orang tua dan keluarga', anak: 'Anak dan remaja', dewasa: 'Muslim dewasa', pendidik: 'Pendidik dan lembaga' },
    formsTitle: 'Sudah tahu kelasnya?', formsBody: 'Formulir pendaftaran kelas yang dibuka ada di halaman tautan kami.',
    count: '{n} program', countFor: '{n} program untuk "{q}"',
    emptyTitle: 'Program belum ditemukan.', emptyBody: 'Coba kata lain atau tampilkan semua kebutuhan.', reset: 'Tampilkan semua',
  },
  legal: {
    title: 'Terdaftar resmi dan dapat diperiksa.',
    body: 'Cocokkan nomor di bawah ini langsung di situs pemerintah.',
    tableCaption: 'Dokumen legal yayasan',
    rows: [
      { key: 'decree', label: 'Pengesahan badan hukum', note: 'Keputusan Menteri Hukum RI, 21 Mei 2025' },
      { key: 'register', label: 'Daftar Yayasan', note: 'Ditjen Administrasi Hukum Umum, 21 Mei 2025' },
      { key: 'deed', label: 'Akta pendirian', value: 'Nomor 11, 19 Mei 2025', note: 'Notaris Refi Juwono Ranadi, S.H., M.Kn., Kota Cilegon' },
      { key: 'nib', label: 'Izin operasional (NIB)', note: 'Terbit 28 Mei 2025 untuk Kegiatan Penunjang Pendidikan, KBLI 85500' },
    ],
    boardTitle: 'Organ yayasan',
    roles: { trustee: 'Ketua Pembina', chair: 'Ketua Pengurus', secretary: 'Sekretaris', treasurer: 'Bendahara', supervisor: 'Ketua Pengawas' },
    verify: 'Periksa di situs AHU', verifyNib: 'Periksa NIB di OSS',
  },
  support: {
    title: 'Pintu ini terbuka untuk Anda.',
    body: 'Datang untuk belajar, membantu, atau menguatkan keluarga lain.',
    art: 'Ilustrasi pintu rumah yang terbuka dengan empat pasang sandal di teras',
    ways: [
      { kind: 'consult', title: 'Mulai belajar', body: 'Ceritakan kebutuhan keluarga Anda. Kami bantu memilih program.', action: 'Konsultasi program' },
      { kind: 'volunteer', title: 'Ikut mengabdi', body: 'Bantu mengajar, membuat media, atau mengelola kegiatan.', action: 'Lihat peran' },
      { kind: 'give', title: 'Beri dukungan', body: 'Donasi dan kemitraan membantu program terus berjalan.', action: 'Tanyakan caranya' },
    ],
    giveMessage: 'Assalamu’alaikum, saya ingin mengetahui cara mendukung Yayasan Pendidikan Ihsanul Adab.',
  },
  footer: {
    statement: 'Mendidik dengan adab. Menumbuhkan dengan ilmu. Mengokohkan dengan amal.',
    address: 'Alamat', contact: 'Kontak', follow: 'Ikuti kami', navLabel: 'Navigasi footer',
    legal: 'Yayasan nirlaba berbadan hukum Indonesia',
  },
  stones: ['Tauhid', 'Adab', 'Ilmu', 'Amal'],
};

const en: HomeCopy = {
  meta: {
    title: 'Ihsanul Adab: an Indonesian nonprofit foundation for families',
    description: 'A registered nonprofit foundation in West Java, Indonesia, supporting parents, children and educators through Islamic education. See our family programmes and legal registration.',
    ogAlt: 'Illustration of a house at dawn with its rooms lit',
  },
  skip: 'Skip to main content',
  brandKind: 'Education Foundation',
  nav: {
    label: 'Main navigation', bottomLabel: 'Bottom navigation', language: 'Choose a language', menu: 'Menu',
    home: 'Home', family: 'For families', programs: 'Programmes', legal: 'Legal status', about: 'About us',
    careers: 'Work and volunteer', lms: 'Learning portal', contact: 'Contact us',
    aboutShort: 'About', contactShort: 'Contact', nonprofit: 'About our nonprofit status', support: 'Ways to help', forms: 'Registration forms', allPrograms: 'See all programmes', crumbs: 'Breadcrumb',
    contactMessage: 'Hello, I would like to ask about the programmes of Yayasan Pendidikan Ihsanul Adab.',
  },
  hero: {
    title: 'Strong families grow in homes that keep learning.',
    lead: 'Ihsanul Adab is an Indonesian nonprofit foundation supporting parents, children and educators through Islamic education.',
    primary: 'See family programmes', secondary: 'Check our legal status',
    art: 'Each room in this house is a programme. Choose a room to read about it.',
  },
  nonprofit: {
    title: 'Nonprofit, for families and educators.',
    body: 'Three things to know before you learn with us or give.',
    answers: [
      { to: 'programs', title: 'Who do you support?', body: 'Parents, children, teenagers, adult Muslims, teachers and Islamic education institutions.', action: 'See all programmes' },
      { to: 'support', title: 'Where do fees and donations go?', body: 'Some programmes charge a fee. Participant fees and donations are both used to carry out the foundation’s mission.', action: 'See ways to help' },
      { to: 'legal', title: 'Is the foundation official?', body: 'Yes. It is a registered legal entity with an operating licence (NIB). You can match the numbers on government websites.', action: 'Check our legal status' },
    ],
  },
  family: {
    title: 'One house, six rooms to grow in.',
    body: 'Every member of a family needs something different. We have prepared a place to learn for each of them.',
    more: 'Read about',
    rooms: {
      iapa: { room: 'The living room', who: 'For mothers and fathers', need: 'Calmer parenting: understanding a child, handling strong feelings, and building home routines that last.' },
      father: { room: 'The front porch', who: 'For fathers and fathers-to-be', need: 'Coming home means more than arriving. It means being present as a husband and father.' },
      fitrah: { room: 'The reading corner', who: 'For Muslim women', need: 'A quiet place to tend to faith, self-understanding and the roles they carry.' },
      hbl: { room: 'The study table', who: 'For children aged 3 to 12', need: 'Learning at home alongside parents, with a clear rhythm and guidance.' },
      deenup: { room: 'The attic', who: 'For teenagers aged 13 to 18', need: 'Somewhere to ask about faith, friendship and life online.' },
      ushuluna: { room: 'The foundation', who: 'For beginners and new Muslims', need: 'A house stands on its base. Ushuluna teaches belief, good character and worship step by step, through audio and reading you can return to.' },
    },
  },
  steps: {
    title: 'Support, one step at a time.',
    items: [
      { title: 'Map the need', body: 'Start from your role, your child’s age, or a challenge at home.' },
      { title: 'Learn together', body: 'Join the class, community or mentoring that fits.' },
      { title: 'Practise at home', body: 'Turn what you learn into small habits you can keep.' },
    ],
  },
  educators: {
    title: 'Behind every family, a teacher who is prepared.',
    body: 'Children learn at home and at school, so we also train teachers, school leaders and institutions.',
    art: 'Illustration of an open learning pavilion with a board, benches and a book on a stand',
    items: {
      hta: 'Professional development for teachers and head teachers.',
      pkgq: 'Three months of training for children’s Qur’an teachers.',
      iaiee: 'Quality support for Islamic education institutions.',
    },
  },
  catalogue: {
    title: 'Find the programme you need.',
    body: 'Nine programmes for families, children, adults and educators.',
    languageNote: 'Each has a summary in English. The full pages are in Indonesian.',
    form: 'Search programmes', search: 'Search programmes', placeholder: 'Name or learning need', need: 'Who it is for', view: 'View programme',
    groups: { all: 'Everyone', keluarga: 'Parents and families', anak: 'Children and teenagers', dewasa: 'Adults', pendidik: 'Educators and institutions' },
    formsTitle: 'Already know your class?', formsBody: 'Registration forms for open classes are on our links page, in Indonesian.',
    count: 'Programmes shown: {n}', countFor: 'Programmes shown for "{q}": {n}',
    emptyTitle: 'No programme found.', emptyBody: 'Try another word, or show every programme.', reset: 'Show all',
  },
  legal: {
    title: 'Officially registered, open to checking.',
    body: 'Match the numbers below on the Indonesian government’s own websites.',
    tableCaption: 'Legal documents of the foundation',
    rows: [
      { key: 'decree', label: 'Legal entity approval', note: 'Decree of the Minister of Law of the Republic of Indonesia, 21 May 2025' },
      { key: 'register', label: 'Foundation Register', note: 'Directorate General of General Legal Administration (AHU), 21 May 2025' },
      { key: 'deed', label: 'Deed of establishment', value: 'No. 11, 19 May 2025', note: 'Notary Refi Juwono Ranadi, S.H., M.Kn., Cilegon' },
      { key: 'nib', label: 'Operating licence (NIB)', note: 'Issued 28 May 2025 for educational support activities, KBLI code 85500' },
    ],
    boardTitle: 'Governing organs',
    roles: { trustee: 'Chair, Board of Trustees', chair: 'Chair, Executive Board', secretary: 'Secretary', treasurer: 'Treasurer', supervisor: 'Chair, Supervisory Board' },
    verify: 'Check on the AHU website', verifyNib: 'Check the NIB on OSS',
  },
  support: {
    title: 'This door is open to you.',
    body: 'Come to learn, to help, or to stand with another family.',
    art: 'Illustration of an open front door with four pairs of sandals on the step',
    ways: [
      { kind: 'consult', title: 'Start learning', body: 'Tell us what your family needs. We will help you choose a programme.', action: 'Ask about programmes' },
      { kind: 'volunteer', title: 'Lend your skills', body: 'Help with teaching, media or running activities.', action: 'See the roles' },
      { kind: 'give', title: 'Give support', body: 'Donations and partnerships help the programmes continue.', action: 'Ask how to give' },
    ],
    giveMessage: 'Hello, I would like to know how to support Yayasan Pendidikan Ihsanul Adab.',
  },
  footer: {
    statement: 'Teaching with good character. Growing through knowledge. Made firm by good deeds.',
    address: 'Address', contact: 'Contact', follow: 'Follow us', navLabel: 'Footer navigation',
    legal: 'A nonprofit foundation incorporated in Indonesia',
  },
  stones: ['Belief', 'Character', 'Knowledge', 'Deeds'],
};

const ar: HomeCopy = {
  meta: {
    title: 'مؤسسة إحسان الأدب التعليمية: مؤسسة غير ربحية لخدمة الأسرة',
    description: 'مؤسسة إندونيسية غير ربحية مسجّلة رسميًا في جاوة الغربية، ترافق الآباء والأمهات والأبناء والمربّين بالتربية الإسلامية. تعرّف على برامج الأسرة ووضعنا القانوني.',
    ogAlt: 'رسم لبيت وقت الفجر وغرفه مضاءة',
  },
  skip: 'انتقل إلى المحتوى الرئيسي',
  brandKind: 'مؤسسة تعليمية',
  nav: {
    label: 'التنقل الرئيسي', bottomLabel: 'التنقل السفلي', language: 'اختر اللغة', menu: 'القائمة',
    home: 'الرئيسية', family: 'للأسرة', programs: 'البرامج', legal: 'الوضع القانوني', about: 'من نحن',
    careers: 'العمل والتطوع', lms: 'منصة التعلم', contact: 'تواصل معنا',
    aboutShort: 'من نحن', contactShort: 'تواصل', nonprofit: 'عن كوننا مؤسسة غير ربحية', support: 'طرق المساندة', forms: 'استمارات التسجيل', allPrograms: 'شاهد جميع البرامج', crumbs: 'مسار الصفحة',
    contactMessage: 'السلام عليكم، أودّ السؤال عن برامج مؤسسة إحسان الأدب التعليمية.',
  },
  hero: {
    title: 'الأسرة القوية تنمو في بيتٍ يتعلّم.',
    lead: 'إحسان الأدب مؤسسة إندونيسية غير ربحية، ترافق الآباء والأمهات والأبناء والمربّين بالتربية الإسلامية.',
    primary: 'برامج الأسرة', secondary: 'تحقّق من وضعنا القانوني',
    art: 'كل غرفة في هذا البيت برنامج. اختر غرفة لتقرأ عنها.',
  },
  nonprofit: {
    title: 'غير ربحية، لأجل الأسرة والمربّين.',
    body: 'ثلاثة أمور يحسن أن تعرفها قبل أن تتعلّم معنا أو تتبرّع.',
    answers: [
      { to: 'programs', title: 'من نرافق؟', body: 'الآباء والأمهات والأطفال والناشئة والكبار والمعلّمين ومؤسسات التعليم الإسلامي.', action: 'شاهد جميع البرامج' },
      { to: 'support', title: 'فيمَ تُصرف الرسوم والتبرعات؟', body: 'بعض البرامج برسوم. وتُستخدم رسوم المشاركين والتبرعات معًا في تنفيذ رسالة المؤسسة.', action: 'شاهد طرق المساندة' },
      { to: 'legal', title: 'هل المؤسسة مسجّلة رسميًا؟', body: 'نعم. للمؤسسة شخصية قانونية ورخصة تشغيل (NIB)، ويمكنك مطابقة الأرقام في المواقع الحكومية.', action: 'تحقّق من وضعنا القانوني' },
    ],
  },
  family: {
    title: 'بيت واحد، وستّ غرف للنمو.',
    body: 'لكل فرد في الأسرة حاجة مختلفة، وقد هيّأنا لكل واحد منهم مكانًا يتعلّم فيه.',
    more: 'اقرأ عن',
    rooms: {
      iapa: { room: 'غرفة الجلوس', who: 'للآباء والأمهات', need: 'تربية أهدأ: فهم الطفل، وضبط الانفعالات، وبناء عادات منزلية يمكن الاستمرار عليها.' },
      father: { room: 'شرفة البيت', who: 'للآباء والمقبلين على الأبوّة', need: 'العودة إلى البيت ليست مجرد وصول، بل حضور الزوج والأب مع أهله.' },
      fitrah: { room: 'ركن القراءة', who: 'للمرأة المسلمة', need: 'مكان هادئ لتقوية الإيمان وفهم النفس والقيام بالأدوار.' },
      hbl: { room: 'طاولة الدرس', who: 'للأطفال من 3 إلى 12 سنة', need: 'تعلّم في البيت مع الوالدين، بنظام وتوجيه واضحين.' },
      deenup: { room: 'العُلّيّة', who: 'للناشئة من 13 إلى 18 سنة', need: 'مكان للسؤال عن الإيمان والصداقة والحياة الرقمية.' },
      ushuluna: { room: 'الأساس', who: 'للمبتدئين والمسلمين الجدد', need: 'لا يقوم البيت إلا على أساسه. يعلّم «أصولنا» التوحيد والأدب والعبادة بالتدرّج، بمواد صوتية ومقروءة يمكن الرجوع إليها.' },
    },
  },
  steps: {
    title: 'نرافقكم خطوةً بخطوة.',
    items: [
      { title: 'حدّد الحاجة', body: 'ابدأ من دورك، أو عمر طفلك، أو تحدٍّ تعيشه أسرتك.' },
      { title: 'تعلّم مع غيرك', body: 'التحق بالدرس أو المجموعة أو الإرشاد المناسب.' },
      { title: 'طبّق في البيت', body: 'حوّل العلم إلى عادات صغيرة تحافظ عليها.' },
    ],
  },
  educators: {
    title: 'وراء كل أسرة معلّم أُحسن إعداده.',
    body: 'يتعلّم الأطفال في البيت والمدرسة، ولذلك ندرّب أيضًا المعلّمين ومديري المدارس ونساند المؤسسات.',
    art: 'رسم لرواق تعليمي مفتوح فيه سبورة ومقاعد وكتاب على حامل',
    items: {
      hta: 'تطوير مهني للمعلّمين ومديري المدارس.',
      pkgq: 'تدريب لمدة ثلاثة أشهر لمعلّمي القرآن للأطفال.',
      iaiee: 'مساندة مؤسسات التعليم الإسلامي في الجودة.',
    },
  },
  catalogue: {
    title: 'ابحث عن البرنامج الذي تحتاجه.',
    body: 'تسعة برامج للأسر والأطفال والكبار والمربّين.',
    languageNote: 'لكل برنامج ملخّص بالعربية، والصفحات الكاملة بالإندونيسية.',
    form: 'البحث في البرامج', search: 'ابحث في البرامج', placeholder: 'اسم البرنامج أو الحاجة', need: 'الفئة', view: 'عرض البرنامج',
    groups: { all: 'الجميع', keluarga: 'الوالدان والأسرة', anak: 'الأطفال والناشئة', dewasa: 'الكبار', pendidik: 'المربّون والمؤسسات' },
    formsTitle: 'هل تعرف الدرس الذي تريده؟', formsBody: 'استمارات التسجيل في الدروس المفتوحة منشورة في صفحة روابطنا بالإندونيسية.',
    count: 'عدد البرامج: {n}', countFor: 'عدد البرامج لعبارة «{q}»: {n}',
    emptyTitle: 'لم نعثر على برنامج.', emptyBody: 'جرّب كلمة أخرى أو اعرض جميع البرامج.', reset: 'عرض الكل',
  },
  legal: {
    title: 'مسجّلة رسميًا ويمكن التحقق منها.',
    body: 'طابق الأرقام التالية مباشرة على المواقع الحكومية الإندونيسية.',
    tableCaption: 'الوثائق القانونية للمؤسسة',
    rows: [
      { key: 'decree', label: 'اعتماد الشخصية القانونية', note: 'قرار وزير القانون في جمهورية إندونيسيا، 21 مايو 2025' },
      { key: 'register', label: 'سجل المؤسسات', note: 'المديرية العامة لإدارة القانون العام (AHU)، 21 مايو 2025' },
      { key: 'deed', label: 'عقد التأسيس', value: 'رقم 11، بتاريخ 19 مايو 2025', note: 'كاتب العدل Refi Juwono Ranadi, S.H., M.Kn.\u200e، مدينة تشيليغون' },
      { key: 'nib', label: 'رخصة التشغيل (NIB)', note: 'صدرت في 28 مايو 2025 لأنشطة دعم التعليم، رمز النشاط KBLI 85500' },
    ],
    boardTitle: 'أجهزة المؤسسة',
    roles: { trustee: 'رئيس مجلس الأمناء', chair: 'رئيس مجلس الإدارة', secretary: 'أمين السر', treasurer: 'أمين الصندوق', supervisor: 'رئيس مجلس الرقابة' },
    verify: 'تحقّق في موقع AHU', verifyNib: 'تحقّق من رقم NIB في موقع OSS',
  },
  support: {
    title: 'هذا الباب مفتوح لكم.',
    body: 'تعالوا للتعلّم، أو للمساعدة، أو للوقوف مع أسرة أخرى.',
    art: 'رسم لباب بيت مفتوح وأمامه أربعة أزواج من النعال',
    ways: [
      { kind: 'consult', title: 'ابدأ التعلّم', body: 'أخبرنا بما تحتاجه أسرتك، وسنساعدك على اختيار البرنامج.', action: 'اسأل عن البرامج' },
      { kind: 'volunteer', title: 'شارك بخبرتك', body: 'ساعد في التعليم أو الإعلام أو إدارة الأنشطة.', action: 'اطّلع على الأدوار' },
      { kind: 'give', title: 'قدّم الدعم', body: 'التبرعات والشراكات تساعد البرامج على الاستمرار.', action: 'اسأل عن طريقة الدعم' },
    ],
    giveMessage: 'السلام عليكم، أودّ معرفة كيفية دعم مؤسسة إحسان الأدب التعليمية.',
  },
  footer: {
    statement: 'نربّي بالأدب، وننمّي بالعلم، ونثبّت بالعمل.',
    address: 'العنوان', contact: 'التواصل', follow: 'تابعونا', navLabel: 'روابط التذييل',
    legal: 'مؤسسة غير ربحية ذات شخصية قانونية في إندونيسيا',
  },
  stones: ['التوحيد', 'الأدب', 'العلم', 'العمل'],
};

export const homeCopy: Record<Locale, HomeCopy> = { id, en, ar };

/** Catalogue text for the languages that programs.ts does not cover. */
export const programCopy: Record<Exclude<Locale, 'id'>, Record<ProgramId, { audience: string; summary: string }>> = {
  en: {
    iapa: { audience: 'Fathers, mothers and carers', summary: 'Understand what children need, manage your own responses, and build family routines that work.' },
    father: { audience: 'Fathers, husbands and fathers-to-be', summary: 'Learning, reflection and community for men who want to be present and lead their families well.' },
    fitrah: { audience: 'Adult Muslim women', summary: 'Find a clear direction, understand yourself, and carry your roles with realistic steps.' },
    ushuluna: { audience: 'Adults, beginners and new Muslims', summary: 'The basics of Islam in a clear order, with audio and reading that fit around daily life.' },
    hbl: { audience: 'Children aged 3 to 12 and their parents', summary: 'Build a rhythm of learning at home, with structured guidance and active parents.' },
    hta: { audience: 'Teachers, head teachers and trainees', summary: 'Work through real school cases and leave with tools that can be used in class.' },
    pkgq: { audience: 'Current and future Qur’an teachers for early years and primary', summary: 'Three months of online training for children’s Qur’an teachers, from understanding children to teaching practice.' },
    iaiee: { audience: 'Foundations and Islamic schools', summary: 'Review an institution’s condition, then improve curriculum, supervision and governance.' },
    deenup: { audience: 'Teenagers aged 13 to 18', summary: 'Face school, family, friendship and life online with faith and good character.' },
  },
  ar: {
    iapa: { audience: 'الآباء والأمهات ومقدّمو الرعاية', summary: 'افهم احتياجات طفلك، واضبط ردود أفعالك، وابنِ عادات أسرية قابلة للتطبيق.' },
    father: { audience: 'الآباء والأزواج والمقبلون على الأبوّة', summary: 'تعلّم وتأمّل وصحبة لمن يريد أن يكون حاضرًا في أسرته قائمًا بمسؤوليته.' },
    fitrah: { audience: 'النساء المسلمات البالغات', summary: 'وضوح في الاتجاه، وفهم للنفس، وقيام بالأدوار بخطوات واقعية.' },
    ushuluna: { audience: 'الكبار والمبتدئون والمسلمون الجدد', summary: 'أساسيات الإسلام بترتيب واضح، بمواد صوتية ومقروءة تناسب يومك.' },
    hbl: { audience: 'الأطفال من 3 إلى 12 سنة ووالدوهم', summary: 'نظام للتعلّم في البيت بتوجيه منظّم ومشاركة فاعلة من الوالدين.' },
    hta: { audience: 'المعلّمون ومديرو المدارس والمتدرّبون', summary: 'دراسة حالات مدرسية واقعية وأدوات يمكن تطبيقها في الصف.' },
    pkgq: { audience: 'معلّمو القرآن للروضة والابتدائي، الحاليون والمستقبليون', summary: 'تدريب عن بُعد لمدة ثلاثة أشهر لمعلّمي القرآن للأطفال، من فهم الطفل إلى التطبيق العملي.' },
    iaiee: { audience: 'المؤسسات والمدارس الإسلامية', summary: 'تشخيص وضع المؤسسة ثم تحسين المنهج والإشراف والإدارة.' },
    deenup: { audience: 'الناشئة من 13 إلى 18 سنة', summary: 'مواجهة المدرسة والأسرة والصداقة والعالم الرقمي بالإيمان والأدب.' },
  },
};
