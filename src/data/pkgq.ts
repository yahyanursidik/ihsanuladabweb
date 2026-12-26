/**
 * PKGQ is one three-month programme that covers four subjects, with one certificate.
 * Only what participants need is here: teaching loads, retention targets, and drafts the
 * Qur'an and fiqh teachers have not approved stay out of the site.
 */
export type Subject = { title: string; promise: string; points: string[]; result: string };

export const subjects: Subject[] = [
  {
    title: 'Memahami Anak dan Mengelola Halaqah',
    promise: 'Memahami siapa yang diajar, bagaimana anak belajar, dan bagaimana mengelola halaqah.',
    points: ['Mengenali anak yang diajar', 'Cara anak belajar', 'Pengelolaan halaqah'],
    result: 'Rancangan halaqah, observasi anak, dan praktik mengajar dasar.',
  },
  {
    title: "Merancang Pembelajaran Al-Qur'an yang Efektif",
    promise: 'Menentukan apa yang diajarkan, bagaimana mengajarkannya, dan bagaimana mengetahui anak sudah mampu.',
    points: ['Tujuan dan kemampuan awal anak', 'Mengajarkan huruf, bacaan, dan hafalan', 'Media belajar sederhana', 'Asesmen dan umpan balik'],
    result: "Paket pembelajaran Al-Qur'an yang siap dipakai di halaqah.",
  },
  {
    title: 'Mendampingi Anak dengan Beragam Kebutuhan Belajar',
    promise: 'Merespons kesulitan belajar dan perilaku anak dengan lebih tepat, serta bekerja sama dengan orang tua.',
    points: ['Kesulitan belajar dan perilaku', 'Batas peran guru', 'Perlindungan anak dan disiplin yang mendidik', 'Komunikasi dengan orang tua'],
    result: 'Portofolio pendampingan dan rencana dukungan anak.',
  },
  {
    title: "Praktik Profesional dan Pengembangan Guru Qur'an",
    promise: 'Mengajar, mengevaluasi pekerjaan sendiri, menerima supervisi, dan terus memperbaiki pembelajaran.',
    points: ['Keterampilan dasar mengajar', 'Observasi dan praktik mengajar', 'Supervisi dan perbaikan', "Amanah dan etika guru Qur'an"],
    result: 'Portofolio profesional dan uji praktik mengajar.',
  },
];

/** Weeks without a live session. Week 12 is the assessment. */
export const practiceWeeks = [4, 8, 11];
export const assessmentWeek = 12;

/** The three tracks run side by side. Names follow the team list on the About page. */
export const tracks = [
  { id: 'quran', title: "Al-Qur'an", teachers: ['Ustadz Rendi Rustandi, S.Pd.I.'], body: "Tahsin, tajwid, talaqqi, hafalan, dan adab terhadap Al-Qur'an. Ini inti PKGQ." },
  { id: 'teaching', title: 'Ilmu pendidikan dan keguruan', teachers: ['Yahya Nursidik, S.Pd, M.T.', 'Dr. H. Azis Lukman Praja, M.Si.'], body: 'Cara mengajar, psikologi pendidikan, dan bimbingan anak. Inilah isi keempat materi di atas.' },
  { id: 'faith', title: 'Aqidah dan fiqh ibadah', teachers: ['Ustadz Lanlan Tuhfatul Lanfas, B.A., M.A., Gr.'], body: 'Aqidah dasar, tauhid, landasan ibadah, dan fiqh praktis.' },
] as const;
