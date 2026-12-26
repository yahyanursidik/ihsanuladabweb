import type { ProgramId } from '../data/programs';
import type { Locale } from './home';

type Pair = [title: string, body: string];
type ProgramText = {
  format: string;
  focus: string;
  topics: Pair[];
  preparation: string[];
  questions: Pair[];
};

/**
 * English and Arabic summaries of the programme pages. They restate what the Indonesian
 * pages and data/programs.ts say, so change them together. Audience and summary are in home.ts.
 */
export const programText: Record<Exclude<Locale, 'id'>, Record<ProgramId, ProgramText>> = {
  en: {
    iapa: {
      format: 'Webinars, a staged class and themed classes', focus: 'Parenting, communication and good conduct at home',
      topics: [
        ['Calm yourself first', 'Pause, read your own feelings, and choose a response before correcting a child.'],
        ['Understand the need', 'Recognise age, stage of development, and the message behind behaviour.'],
        ['Guide with kindness', 'Set limits that are clear, consistent and gentle, and that protect the child’s dignity.'],
        ['Build a rhythm', 'Repeat small habits until they become a healthier family routine.'],
      ],
      preparation: ['Note your child’s age and one parenting situation you want to improve.', 'Look at your family’s routine and the time you have for learning.', 'Choose one small habit to practise with your partner or another carer.'],
      questions: [
        ['Is it only for mothers?', 'No. It is for fathers and mothers. Other carers at home can ask the team which class suits their role.'],
        ['Should I choose a webinar or the staged class?', 'Webinars and themed classes deal with one need. The staged class suits parents who want to work on their parenting as a whole. Tell the team your child’s age and the challenge you face.'],
        ['Do I bring my child?', 'The classes are for parents. Attendance and activities with children depend on the class, so check with the team before you register.'],
      ],
    },
    father: {
      format: 'Learning, reflection and community', focus: 'Being present and leading a family well',
      topics: [
        ['As a servant of Allah', 'Every role begins with devotion, worship and trust.'],
        ['As a husband', 'Learning to be present, listen, communicate and share responsibility.'],
        ['As a father', 'Working towards closeness, good example, teaching and the sense of safety a family needs.'],
        ['As a leader', 'Making decisions calmly, firmly and responsibly, without losing gentleness.'],
      ],
      preparation: ['Decide which role needs your attention most right now.', 'Note one difficulty with communication or presence at home, without exposing private family matters.', 'Set aside time to learn and to try small changes in your family’s routine.'],
      questions: [
        ['Can I join if I have no children yet?', 'Yes. The programme is also for husbands and for men preparing to become fathers.'],
        ['Do I have to share personal problems?', 'No. You do not need to reveal private details. Keep questions in proportion and follow the group rules the teacher explains.'],
        ['Are the activities always outdoors?', 'The programme centres on learning, reflection, practice and community. Outdoor activities depend on what is being held, so ask about the format, place and dates.'],
      ],
    },
    fitrah: {
      format: 'Themed classes, a two-semester class and mentoring', focus: 'Faith, self, roles and good deeds',
      topics: [
        ['Belief and character', 'Starting from one’s place before Allah, the manners of learning and care for the heart.'],
        ['Self, feelings and healthy limits', 'Knowing yourself in proportion, so that pressure can be met with calm and responsibility.'],
        ['Relationships and roles at home', 'Communication, preparing for marriage, the roles of wife and mother, and the culture of a home.'],
        ['A better ordered life', 'Workable steps for worship, health, the household, learning and contribution.'],
      ],
      preparation: ['Consider your stage of life and the learning need closest to you.', 'Choose study times that fit your daily responsibilities.', 'Write your questions in general terms and protect your own and your family’s privacy.'],
      questions: [
        ['Is it only for married women?', 'No. It is for adult Muslim women, including those preparing for marriage, wives and mothers. Topics can follow your stage of life.'],
        ['How do themed classes differ from the main programme?', 'A webinar or themed class covers one need. The Fitrah Class Program runs over two semesters. Ask about topics, assignments and mentoring for the class now available.'],
        ['How is privacy protected in discussions?', 'Participants are guided to ask politely and not to reveal private matters. Ask about group rules and mentoring before you join. The programme does not replace clinical care.'],
      ],
    },
    ushuluna: {
      format: 'Audio, PDF, notes and practice', focus: 'Belief, character and basic worship',
      topics: [
        ['Belief', 'The questions on which every deed depends, and what the oneness of God means in conviction and action.'],
        ['The manners of learning', 'Intention, respect for evidence and teachers, and care with differences and online content.'],
        ['Daily worship', 'Purification, prayer, fasting and the basic rulings needed every day.'],
        ['Character and real life', 'Conduct at home and at work, care of the heart, and everyday decisions weighed with faith.'],
      ],
      preparation: ['Have a device ready for listening to audio and reading PDFs.', 'Choose a quiet study time that you can repeat.', 'Keep notes for questions, new terms and steps to practise.'],
      questions: [
        ['Do I need to know Arabic terms?', 'No. The programme is also for beginners. Start with the basics and note any term you want to ask about.'],
        ['What if I have little time?', 'Listen to the audio when you can, then read the PDF when you are able to concentrate. Leave time for notes and review.'],
        ['Is this a Qur’an recitation class?', 'No. Ushuluna covers the foundations of Islam: belief, character and worship. If recitation is your main need, ask the team which path is available.'],
      ],
    },
    hbl: {
      format: 'Learning at home with a parent or carer', focus: 'Islamic knowledge, core subjects and life skills',
      topics: [
        ['Islamic knowledge and the Qur’an', 'Belief, character, daily worship, the life of the Prophet, recitation and memorisation.'],
        ['Core subjects', 'Indonesian, basic English, mathematics, science and reading.'],
        ['Life skills and projects', 'Independence at home, creativity, healthy habits, communication and simple family projects.'],
        ['Support for parents', 'Weekly guidance, consultation, progress reports and a parents’ forum.'],
      ],
      preparation: ['Note your child’s age, learning experience and need for support.', 'Decide who will accompany your child and when.', 'Prepare a simple place to learn, and talk about the rhythm of screens, play, movement and rest.'],
      questions: [
        ['Can a child simply follow online classes alone?', 'No. A parent or carer has the main role, above all in the early years. Learning at home includes hands-on activity, good habits, exploration and independence.'],
        ['How do we choose the right level?', 'The levels described are early years, ages 3 to 6, and primary, ages 6 to 12. Tell the team your child’s age, experience and readiness.'],
        ['What should we ask about formal education status?', 'Before registering, ask for a written explanation of the status of the service, records of learning, administrative rules and routes to further education.'],
      ],
    },
    hta: {
      format: 'Webinars, workshops and professional mentoring', focus: 'Teaching, leadership and school culture',
      topics: [
        ['Webinars for educators', 'Themed sessions on real problems in Islamic schools: leadership, conduct, parents, classes and quality.'],
        ['School solution workshops', 'Case-based work on tools, supervision, problem maps and next steps.'],
        ['School Leadership Circle', 'For heads and deputies: reading data, leading teachers, protecting culture and deciding calmly.'],
        ['Teacher Growth Program', 'Teaching skills, conduct, classroom management, communication and assessment.'],
      ],
      preparation: ['Choose one classroom case or leadership problem you want to work on.', 'Bring a sample of teaching material or a workflow, without students’ personal data.', 'Decide on a small step you can try and review with your team.'],
      questions: [
        ['Can trainee teachers join?', 'Yes. The team can help you choose a webinar or teacher programme that fits your experience.'],
        ['Teacher programme or leadership programme?', 'The Teacher Growth Program is about teaching and the classroom. The School Leadership Circle is about leading and managing a team. Workshops suit a need for a specific tool.'],
        ['How does it differ from IAIEE?', 'This academy develops people: teachers and leaders. IAIEE supports the institution’s quality system. The two can complement each other.'],
      ],
    },
    pkgq: {
      format: 'Online, three months', focus: 'Recitation, Islamic knowledge and teaching children',
      topics: [
        ['Understanding children', 'How children learn and how to run a Qur’an circle. You prepare a circle plan and first teaching practice.'],
        ['Planning lessons', 'What to teach, how to teach it, and how to know a child has learned it. You prepare a lesson plan ready to use.'],
        ['Supporting different needs', 'Responding well to learning difficulties and behaviour, together with parents. You prepare a support plan and a case portfolio.'],
        ['Professional practice', 'Teaching, reviewing your own work and accepting supervision. You complete a portfolio and a practical assessment.'],
      ],
      preparation: ['Note your experience of learning the Qur’an and of teaching, if any.', 'Prepare a device, a microphone, a connection and a quiet place for online recitation.', 'Set aside twelve weeks for live sessions, regular review and practical tasks.'],
      questions: [
        ['Must I take all four subjects?', 'Yes. Together they are one programme, completed in three months, with one certificate.'],
        ['How do I begin?', 'New participants take an orientation and a first assessment before the lessons start.'],
        ['Must I have memorised a set amount?', 'The programme page does not set a minimum. Describe your situation to the team and ask about the current requirements.'],
        ['Is the certificate a state teaching licence?', 'No. It is the foundation’s own training certificate. Completing the programme does not mean automatic placement in a job.'],
      ],
    },
    iaiee: {
      format: 'Online, on site or both', focus: 'Diagnosis, priorities and quality support',
      topics: [
        ['Reading the institution', 'Curriculum, teaching, staff, governance, culture and documents, based on the evidence available.'],
        ['Curriculum and supervision', 'Aligned teaching material, observation tools, and follow-up that develops teachers.'],
        ['Leaders and teams', 'Support for heads, coordinators and managers in finding priorities and moving a team.'],
        ['A plan in stages', 'Priorities for 30, 90 and up to 180 days, so that the team is not overloaded.'],
      ],
      preparation: ['Summarise the institution’s profile, levels, team size and main challenge.', 'Name a person in charge and the priorities for the first conversation.', 'List the documents you have, and agree on access and confidentiality before sharing data.'],
      questions: [
        ['Which documents do we need at first?', 'A profile of the institution and a summary of the problem. The rest is agreed together. Please do not send personal data of students or staff before access has been agreed.'],
        ['Do you guarantee an accreditation result?', 'No. We help put systems, processes and evidence in order. The result is decided by the authorities.'],
        ['Who should take part?', 'A person who understands the institution’s needs and can coordinate with leaders and staff. Teachers and others join according to the agreed scope.'],
      ],
    },
    deenup: {
      format: 'Short lessons and a guided community', focus: 'Faith, character, friendship and digital habits',
      topics: [
        ['Knowing your role', 'Belief, character, basic worship, Muslim identity and honest self-reflection.'],
        ['Your life, your challenges', 'Feelings, family, friendship, lifestyle, technology and social pressure.'],
        ['Your future', 'Direction in study, contribution, leadership, choice of company and responsible plans.'],
        ['A guided community', 'Mentors guide the discussion, boys and girls keep clear limits, and no one is shamed or ranked.'],
      ],
      preparation: ['Talk about joining with your parents or guardian.', 'Choose one challenge in study, friendship or digital habits that you want to improve.', 'Prepare a device and a time that does not disturb school or worship.'],
      questions: [
        ['Do parents need to be involved?', 'Participants are 13 to 18 years old, so please discuss joining with a parent or guardian. Ask the team about consent, group rules and supervision.'],
        ['Do I have to begin at level one?', 'The levels move from yourself, to daily challenges, to your future. The team can explain where to start.'],
        ['Does everything happen face to face?', 'No. Lessons are on the learning portal and in community activities. In-person events are announced, so check the place, dates, fees and supervision.'],
      ],
    },
  },
  ar: {
    iapa: {
      format: 'لقاءات عبر الإنترنت ودورة متدرّجة ودروس متخصصة', focus: 'التربية والتواصل والأدب في البيت',
      topics: [
        ['اهدأ أولًا', 'توقّف قليلًا، وافهم مشاعرك، واختر ردّك قبل أن توجّه طفلك.'],
        ['افهم الحاجة', 'تعرّف على عمر الطفل ومرحلة نموّه والرسالة التي وراء سلوكه.'],
        ['وجّه بالأدب', 'ضع حدودًا واضحة ثابتة لطيفة تحفظ كرامة الطفل.'],
        ['ابنِ نظامًا يوميًا', 'كرّر العادات الصغيرة حتى تصير نظامًا أسريًا أصحّ.'],
      ],
      preparation: ['دوّن عمر طفلك وموقفًا تربويًا واحدًا تريد تحسينه.', 'انظر إلى نظام أسرتك والوقت المتاح للتعلّم.', 'اختر عادة صغيرة تتدرّب عليها مع زوجك أو من يشاركك رعاية الطفل.'],
      questions: [
        ['هل البرنامج للأمهات فقط؟', 'لا، بل هو للآباء والأمهات. ويمكن لمن يرعى الطفل في البيت أن يسأل الفريق عن الدرس المناسب لدوره.'],
        ['أأختار اللقاء المفرد أم الدورة المتدرّجة؟', 'اللقاءات والدروس المتخصصة تعالج حاجة محددة، والدورة المتدرّجة لمن يريد مراجعة تربيته بصورة أشمل. أخبر الفريق بعمر طفلك والتحدي الذي تواجهه.'],
        ['هل أحضر طفلي معي؟', 'الدروس موجّهة للوالدين. أما الحضور والأنشطة مع الأطفال فتختلف من درس إلى آخر، فاسأل الفريق قبل التسجيل.'],
      ],
    },
    father: {
      format: 'تعلّم وتأمّل وصحبة', focus: 'حضور الأب وقيادته لأسرته',
      topics: [
        ['عبدًا لله', 'كل دور يبدأ من العبودية والعبادة وحمل الأمانة.'],
        ['زوجًا', 'أن يتعلّم الحضور والإصغاء والتواصل والمشاركة في المسؤولية.'],
        ['أبًا', 'أن يسعى إلى القرب والقدوة والتربية والأمان الذي تحتاجه الأسرة.'],
        ['قائدًا', 'أن يتخذ القرار بهدوء وحزم ومسؤولية من غير أن يفقد اللين.'],
      ],
      preparation: ['حدّد الدور الذي يحتاج إلى عنايتك أكثر الآن.', 'دوّن صعوبة واحدة في التواصل أو الحضور داخل البيت، من غير كشف أسرار الأسرة.', 'خصّص وقتًا للتعلّم وتجربة خطوات صغيرة في يوم أسرتك.'],
      questions: [
        ['هل أشارك وليس لي أولاد بعد؟', 'نعم. البرنامج أيضًا للأزواج ولمن يستعدّ للأبوّة.'],
        ['هل يلزمني أن أحكي مشكلاتي الخاصة؟', 'لا. لا حاجة إلى كشف التفاصيل الخاصة. اسأل بقدر الحاجة والتزم بآداب المجموعة التي يبيّنها المعلّم.'],
        ['هل الأنشطة دائمًا في الهواء الطلق؟', 'أساس البرنامج التعلّم والتأمّل والتطبيق والصحبة. أما الأنشطة الخارجية فبحسب ما يُقام، فاسأل عن الشكل والمكان والموعد.'],
      ],
    },
    fitrah: {
      format: 'دروس متخصصة وبرنامج من فصلين وإرشاد', focus: 'الإيمان والنفس والأدوار والعمل الصالح',
      topics: [
        ['التوحيد وأدب المسلمة', 'البدء من مقام العبودية لله وأدب طلب العلم وصيانة القلب.'],
        ['النفس والمشاعر والحدود السليمة', 'معرفة النفس باعتدال، لمواجهة الضغوط بهدوء ومسؤولية.'],
        ['العلاقات والأدوار في البيت', 'التواصل والاستعداد للزواج ودور الزوجة والأم وبناء جوّ البيت.'],
        ['حياة أكثر ترتيبًا', 'خطوات ممكنة في العبادة والصحة وتدبير البيت والتعلّم والعطاء.'],
      ],
      preparation: ['تأمّلي مرحلتك الحالية وأقرب حاجاتك إلى التعلّم.', 'اختاري وقتًا للدراسة يناسب مسؤولياتك اليومية.', 'اكتبي أسئلتك بصيغة عامة تحفظ خصوصيتك وخصوصية أسرتك.'],
      questions: [
        ['هل البرنامج للمتزوجات فقط؟', 'لا. هو للمسلمات البالغات، ومنهن المقبلات على الزواج والزوجات والأمهات. ويمكن اختيار الموضوعات بحسب مرحلة الحياة.'],
        ['ما الفرق بين الدروس المتخصصة والبرنامج الرئيس؟', 'الدرس المتخصص يعالج حاجة واحدة، أما Fitrah Class Program فيمتد على فصلين. اسألي عن الموضوعات والواجبات والإرشاد في الدورة المتاحة.'],
        ['كيف تُحفظ الخصوصية في النقاش؟', 'تُوجَّه المشاركات إلى السؤال بأدب وعدم كشف ما لا حاجة إلى كشفه. اسألي عن آداب المجموعة ونظام الإرشاد قبل الالتحاق. والبرنامج لا يغني عن العلاج المتخصص.'],
      ],
    },
    ushuluna: {
      format: 'مواد صوتية وملفات PDF وتدوين وتطبيق', focus: 'التوحيد والأدب وأساسيات العبادة',
      topics: [
        ['العقيدة والتوحيد', 'الأصول التي يقوم عليها كل عمل، ومعنى التوحيد في الاعتقاد والعمل.'],
        ['أدب التعلّم', 'النية، واحترام الدليل والمعلّم، والتأنّي أمام الخلاف والمحتوى الرقمي.'],
        ['العبادة اليومية', 'الطهارة والصلاة والصيام وما يحتاجه المسلم من الأحكام الأساسية.'],
        ['الأخلاق وواقع الحياة', 'السلوك في البيت والعمل، وتزكية القلب، ووزن القرارات اليومية بميزان الإيمان.'],
      ],
      preparation: ['جهّز جهازًا للاستماع إلى الصوتيات وقراءة ملفات PDF.', 'اختر وقتًا هادئًا للدراسة تستطيع تكراره.', 'احتفظ بدفتر للأسئلة والمصطلحات الجديدة وخطوات التطبيق.'],
      questions: [
        ['هل يلزمني فهم المصطلحات العربية؟', 'لا. البرنامج للمبتدئين أيضًا. ابدأ بالأساسيات ودوّن كل مصطلح تريد السؤال عنه.'],
        ['ماذا لو كان وقتي ضيقًا؟', 'استمع إلى الصوتيات حين يتيسّر، ثم اقرأ الملف حين تستطيع التركيز. وخصّص وقتًا للتدوين والمراجعة.'],
        ['هل هو درس لتحسين التلاوة؟', 'لا. يعتني «أصولنا» بأسس الدين: التوحيد والأدب والعبادة. فإن كانت حاجتك إلى التلاوة فاسأل الفريق عن المسار المتاح.'],
      ],
    },
    hbl: {
      format: 'تعلّم في البيت مع أحد الوالدين أو المرافق', focus: 'العلم الشرعي والمواد الأساسية ومهارات الحياة',
      topics: [
        ['العلم الشرعي والقرآن', 'العقيدة والأدب والعبادة اليومية والسيرة النبوية والتلاوة والحفظ.'],
        ['المواد الأساسية', 'اللغة الإندونيسية ومبادئ الإنجليزية والرياضيات والعلوم والقراءة.'],
        ['مهارات الحياة والمشاريع', 'الاستقلالية في البيت والإبداع والعادات الصحية والتواصل ومشاريع أسرية بسيطة.'],
        ['مساندة الوالدين', 'توجيه أسبوعي واستشارة وتقارير عن تقدّم الطفل وملتقى للوالدين.'],
      ],
      preparation: ['دوّن عمر طفلك وخبرته في التعلّم وحاجته إلى المرافقة.', 'حدّد من سيرافق الطفل ومتى.', 'هيّئ مكانًا بسيطًا للتعلّم، وتحدّثوا عن تنظيم الشاشات واللعب والحركة والراحة.'],
      questions: [
        ['هل يكفي أن يتابع الطفل الدروس وحده عبر الإنترنت؟', 'لا. للوالد أو المرافق الدور الأول، ولا سيما في السنوات المبكرة. والتعلّم في البيت يشمل النشاط العملي وتعويد الأدب والاستكشاف والاستقلالية.'],
        ['كيف نختار المرحلة المناسبة؟', 'المرحلتان المذكورتان هما الطفولة المبكرة من 3 إلى 6 سنوات، والابتدائية من 6 إلى 12 سنة. أخبروا الفريق بعمر الطفل وخبرته واستعداده.'],
        ['ماذا نسأل عن الوضع الدراسي الرسمي؟', 'قبل التسجيل، اطلبوا بيانًا مكتوبًا عن صفة الخدمة ووثائق نتائج التعلّم والأحكام الإدارية ومسارات مواصلة الدراسة.'],
      ],
    },
    hta: {
      format: 'لقاءات عبر الإنترنت وورش عمل وإرشاد مهني', focus: 'التعليم والقيادة وثقافة المدرسة',
      topics: [
        ['لقاءات للمربّين', 'جلسات عن مشكلات واقعية في المدارس الإسلامية: القيادة والأدب وأولياء الأمور والصف والجودة.'],
        ['ورش لحلول المدرسة', 'عمل على حالات واقعية لإعداد الأدوات ونظام الإشراف وخريطة المشكلات والخطوات التالية.'],
        ['School Leadership Circle', 'للمديرين ووكلائهم: قراءة البيانات وقيادة المعلّمين وحفظ الثقافة واتخاذ القرار بهدوء.'],
        ['Teacher Growth Program', 'مهارات التدريس وأدب المعلّم وإدارة الصف والتواصل والتقويم.'],
      ],
      preparation: ['اختر حالة صفية أو مشكلة قيادية واحدة تريد معالجتها.', 'جهّز نموذجًا من موادك أو من نظام عملك، بلا بيانات شخصية للطلاب.', 'حدّد خطوة صغيرة تجرّبها وتراجعها مع فريقك.'],
      questions: [
        ['هل يشارك من يستعدّ ليكون معلّمًا؟', 'نعم. ويساعدك الفريق على اختيار اللقاء أو البرنامج المناسب لخبرتك.'],
        ['برنامج المعلّم أم برنامج القيادة؟', 'يعتني Teacher Growth Program بالتدريس والصف، ويعتني School Leadership Circle بالقيادة وإدارة الفريق. أما الورش فلمن يحتاج إلى أداة محددة.'],
        ['ما الفرق بينه وبين IAIEE؟', 'هذه الأكاديمية تنمّي المعلّمين والقادة، أما IAIEE فيساند نظام الجودة في المؤسسة. ويمكن أن يكمّل أحدهما الآخر.'],
      ],
    },
    pkgq: {
      format: 'عبر الإنترنت، لمدة ثلاثة أشهر', focus: 'التلاوة والعلم الشرعي وتعليم الأطفال',
      topics: [
        ['فهم الطفل', 'كيف يتعلّم الأطفال وكيف تُدار الحلقة. وتُعدّ خطة حلقة وتطبيقًا أوليًّا للتعليم.'],
        ['تخطيط الدروس', 'ماذا نعلّم وكيف نعلّم وكيف نعرف أن الطفل أتقن. وتُعدّ خطة دروس جاهزة للاستخدام.'],
        ['مراعاة احتياجات الأطفال', 'التعامل الأنسب مع صعوبات التعلّم والسلوك بالتعاون مع الوالدين. وتُعدّ خطة دعم وملف حالة.'],
        ['الممارسة المهنية', 'التعليم وتقويم العمل وقبول الإشراف. وتُنجز ملفًا مهنيًّا واختبارًا عمليًّا.'],
      ],
      preparation: ['دوّن خبرتك في تعلّم القرآن وفي تعليمه إن وُجدت.', 'جهّز جهازًا وميكروفونًا واتصالًا ومكانًا هادئًا للتلقّي عبر الإنترنت.', 'خصّص اثني عشر أسبوعًا للقاءات المباشرة والمراجعة والمهام العملية.'],
      questions: [
        ['هل يجب دراسة المواد الأربع كلها؟', 'نعم. هي برنامج واحد يُنجز في ثلاثة أشهر، وله شهادة واحدة.'],
        ['كيف أبدأ؟', 'يحضر المشارك الجديد لقاءً تعريفيًّا وتقويمًا أوليًّا قبل بدء الدروس.'],
        ['هل يُشترط حفظ مقدار معيّن؟', 'لا تذكر صفحة البرنامج حدًّا أدنى. صِف حالك للفريق واسأل عن الشروط الحالية.'],
        ['هل الشهادة رخصة تعليم حكومية؟', 'لا. هي شهادة تدريب داخلية من المؤسسة، ولا يعني إتمام البرنامج التوظيف تلقائيًا.'],
      ],
    },
    iaiee: {
      format: 'عبر الإنترنت أو في الموقع أو بالجمع بينهما', focus: 'التشخيص والأولويات ومساندة الجودة',
      topics: [
        ['قراءة وضع المؤسسة', 'المنهج والتعليم والعاملون والإدارة والثقافة والوثائق، بناءً على الأدلة المتاحة.'],
        ['المنهج والإشراف', 'مواد تعليمية متّسقة وأدوات ملاحظة ومتابعة تنمّي المعلّم.'],
        ['القادة وفرق العمل', 'مساندة المديرين والمنسّقين في تحديد الأولويات وتحريك الفريق.'],
        ['خطة على مراحل', 'أولويات لمدة 30 و90 وحتى 180 يومًا، كي لا يُرهَق الفريق.'],
      ],
      preparation: ['لخّص تعريف المؤسسة ومراحلها وعدد العاملين والتحدي الأكبر.', 'سمِّ مسؤولًا للتواصل وحدّد أولويات اللقاء الأول.', 'أعدّ قائمة بالوثائق المتاحة، واتفقوا على الاطلاع والسرية قبل مشاركة البيانات.'],
      questions: [
        ['ما الوثائق المطلوبة في البداية؟', 'تعريف بالمؤسسة وملخّص للمشكلة، ثم يُتفق على الباقي. ونرجو عدم إرسال بيانات شخصية للطلاب أو العاملين قبل الاتفاق على آلية الاطلاع.'],
        ['هل تضمنون نتيجة الاعتماد؟', 'لا. نساعد في ترتيب النظام والإجراءات والأدلة، أما النتيجة فتقرّرها الجهة المختصة.'],
        ['من ينبغي أن يشارك من المؤسسة؟', 'مسؤول يفهم حاجات المؤسسة ويستطيع التنسيق مع الإدارة والعاملين. ويشارك المعلّمون وغيرهم بحسب نطاق العمل المتفق عليه.'],
      ],
    },
    deenup: {
      format: 'دروس قصيرة ومجموعة بإشراف مرشدين', focus: 'الإيمان والأدب والصداقة والعادات الرقمية',
      topics: [
        ['اعرف دورك', 'التوحيد والأدب والعبادة الأساسية وهوية المسلم وقراءة النفس بصدق.'],
        ['حياتك وتحدياتك', 'المشاعر والأسرة والصداقة ونمط الحياة والتقنية وضغط المجتمع.'],
        ['وجّه مستقبلك', 'الدراسة والعطاء والقيادة واختيار الصحبة والتخطيط بمسؤولية.'],
        ['مجموعة موجَّهة', 'يدير المرشدون النقاش، وتُحفظ الحدود بين الفتيان والفتيات، ولا يُحرَج أحد ولا يُقارَن بغيره.'],
      ],
      preparation: ['تحدّث مع والديك أو وليّ أمرك عن رغبتك في المشاركة.', 'اختر تحديًا واحدًا في الدراسة أو الصداقة أو العادات الرقمية تريد تحسينه.', 'جهّز جهازًا ووقتًا لا يتعارض مع المدرسة والعبادة.'],
      questions: [
        ['هل يلزم إشراك الوالدين؟', 'أعمار المشاركين من 13 إلى 18 سنة، فينبغي أن يتحدّثوا مع الوالدين أو وليّ الأمر. واسألوا الفريق عن الموافقة وآداب المجموعة والإشراف.'],
        ['هل أبدأ من المستوى الأول حتمًا؟', 'تنتقل المستويات من النفس إلى تحديات اليوم ثم إلى المستقبل. ويبيّن لك الفريق من أين تبدأ.'],
        ['هل كل الأنشطة حضورية؟', 'لا. الدروس على منصة التعلّم وفي أنشطة المجموعة، واللقاءات الحضورية يُعلَن عنها. تأكّد من المكان والموعد والرسوم والإشراف.'],
      ],
    },
  },
};
