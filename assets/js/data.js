/* مصورة — content and copy. Arabic first, English alongside. */
(function (root) {
  'use strict';

  var D = {
    brand: {
      ar: 'مصورة',
      en: 'Masoura',
      latin: 'MASOURA',
      tagline: { ar: 'منصة الدورات للمصورات المبدعات', en: 'A photography school for women who create' }
    },

    contact: {
      email: 'hello@masoura.studio',
      whatsapp: '+20 100 000 0000',
      city: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' }
    },

    ui: {
      ar: {
        skip: 'تخطَّ إلى المحتوى',
        home: 'الرئيسية',
        courses: 'الدورات',
        blog: 'المدونة',
        about: 'من أنا',
        gift: 'الهدية',
        signup: 'تسجيل',
        login: 'دخول',
        lang: 'English',
        langLabel: 'تغيير اللغة',
        menu: 'القائمة',
        close: 'إغلاق',
        lensKicker: 'من داخل الدورات',
        lensTitle: 'صفّ من الصور ينحني بعيدًا عنك',
        lensLead: 'صور من دورات مصورة نفسها، واقفة في صفّ ينحني مع تمريرك. كل صورة من درس حقيقي.',
        lensCredits: 'الصور من دورات مصورة — تصوير:',
        kickerCourses: 'الدورات',
        kickerHow: 'الطريقة',
        kickerQuotes: 'آراء المتدربات',
        kickerGift: 'هدية',
        kickerBlog: 'المدونة',
        kickerAbout: 'من أنا',
        kickerStats: 'بالأرقام',
        filterAll: 'عرض الكل',
        seatsNote: 'الدفع بعد تأكيد المقعد',
        heroKicker: 'دورات تصوير بالعربية',
        heroTitle: 'لأنك مبدعة.',
        heroLead: 'أساعدك على أن تحوّلي شغفك بالتصوير إلى صور احترافية، وصورك إلى مصدر دخل إضافي أو أساسي.',
        heroCta: 'اشتركي الآن',
        heroCtaAlt: 'الدورات',
        heroNote: 'دروس مسجّلة · وصول مدى الحياة · مراجعة أعمالك',
        quote: 'حوّلي شغفك بالتصوير إلى عمل احترافي، ومصدر دخل إضافي أو أساسي.',
        quoteBy: 'مصورة',
        coursesTitle: 'اكتشفي الدورات التي تناسبك',
        coursesLead: 'ست دورات عملية، كل واحدة تخرج منها بمشروع حقيقي في يدك.',
        allCourses: 'عرض كل الدورات',
        viewCourse: 'تفاصيل الدورة',
        enrol: 'اشتركي في الدورة',
        enrolShort: 'اشتراك',
        lessons: 'درسًا',
        lesson: 'درس',
        hours: 'ساعة',
        minutes: 'دقيقة',
        level: 'المستوى',
        instructor: 'المدرّبة',
        price: 'السعر',
        from: 'يبدأ من',
        includes: 'ماذا تشمل الدورة',
        include1: 'دروس فيديو مسجّلة بجودة عالية',
        include2: 'ملفات تمارين وصور خام للتطبيق',
        include3: 'مراجعة أعمالك من المدرّبة',
        include4: 'شهادة إتمام باسمك',
        include5: 'مجموعة خاصة للمتدربات',
        howTitle: 'كيف تعمل المنصة؟',
        howLead: 'التسجيل والاشتراك لا يستغرق أكثر من ٥ دقائق، وتبدأين التعلّم في الحال.',
        step1: 'التسجيل',
        step1Body: 'اختاري الدورة وسجّلي اسمك وبريدك في دقيقة.',
        step2: 'الدفع',
        step2Body: 'فودافون كاش أو تحويل بنكي أو بطاقة. تصلك رسالة تأكيد ووصول فوري.',
        step3: 'التعلّم',
        step3Body: 'دروس مسجّلة تشاهدينها وقت ما تحبين، وترسلين أعمالك للمراجعة.',
        statsTitle: 'أكثر من ١٢٠٠ متدربة اشتركت في مصورة',
        statsLead: 'من القاهرة والإسكندرية والمنصورة والخليج، يعملن الآن بصور أفضل وعملاء أكثر.',
        testimonialsTitle: 'ماذا تقول المتدربات المبدعات؟',
        testimonialsLead: 'رضا المتدربات من دوراتنا هو ما يثبت أن كل ما نُقدّمه يستحق.',
        giftTitle: 'هدية تُفتح مرة واحدة وتُتذكر كثيرًا',
        giftLead: 'اهدِ من تحبين دورة كاملة، مع رسالة منك وكود يُستخدم مرة واحدة في التاريخ الذي تختارينه.',
        giftCta: 'اهدِ دورة',
        giftHow: 'اختاري الدورة · اكتبي رسالتك · يصلك كود الهدية',
        newsletterTitle: 'درس مجاني كل أسبوع',
        newsletterLead: 'درس قصير في التصوير يصل بريدك صباح الخميس. بلا إعلانات، وبإمكانك إلغاء الاشتراك في أي وقت.',
        newsletterCta: 'أرسلي الدرس',
        newsletterPlaceholder: 'بريدك الإلكتروني',
        newsletterOk: 'تم. أول درس سيصلك الخميس.',
        newsletterErr: 'اكتبي بريدًا صحيحًا.',
        footerAbout: 'منصة دورات تصوير بالعربية، للمصورات اللواتي يبدأن أو يكملن طريقهن.',
        footerExplore: 'استكشفي',
        footerHelp: 'المساعدة',
        footerContact: 'تواصلي',
        faq: 'الأسئلة الشائعة',
        terms: 'الشروط',
        privacy: 'الخصوصية',
        credit: 'تصميم وتنفيذ: عمر عبد العزيز',
        rights: 'جميع الحقوق محفوظة',
        backToCourses: 'كل الدورات',
        curriculum: 'محتوى الدورة',
        outcomes: 'ماذا ستتعلمين',
        requirements: 'ما تحتاجينه',
        req1: 'كاميرا أو هاتف بكاميرا جيدة',
        req2: 'جهاز كمبيوتر بسيط للتعديل (اختياري)',
        req3: 'ساعة إلى ساعتين أسبوعيًا للتطبيق',
        faqTitle: 'أسئلة قبل الاشتراك',
        enrolTitle: 'سجّلي في الدورة',
        enrolLead: 'املئي البيانات وسنتواصل معك لتأكيد المقعد وطريقة الدفع.',
        name: 'الاسم',
        namePlaceholder: 'اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.com',
        phone: 'رقم الهاتف (واتساب)',
        phonePlaceholder: '01xxxxxxxxx',
        note: 'ملاحظة (اختياري)',
        notePlaceholder: 'أي شيء تودين أن نعرفه',
        payment: 'طريقة الدفع المفضلة',
        payVodafone: 'فودافون كاش',
        payBank: 'تحويل بنكي',
        payCard: 'بطاقة',
        submitEnrol: 'إرسال الطلب',
        sending: 'جارٍ الإرسال…',
        enrolOk: 'وصل طلبك. سنتواصل معك على واتساب لتأكيد المقعد.',
        enrolOkLocal: 'تم حفظ طلبك على هذا الجهاز. الاتصال بقاعدة البيانات غير متاح الآن، وسيُرسل تلقائيًا عند عودته.',
        enrolErr: 'لم يُرسل الطلب. تحقّقي من البيانات وحاولي مرة أخرى.',
        required: 'هذا الحقل مطلوب',
        badEmail: 'بريد إلكتروني غير صحيح',
        badPhone: 'رقم غير صحيح، اكتبي ١١ رقمًا',
        giftPageTitle: 'اهدِ دورة كاملة',
        giftPageLead: 'دورة كاملة لمن تحبين، مع رسالة منك وكود يُستخدم مرة واحدة.',
        giftTo: 'اسم من تُهدينها',
        giftToEmail: 'بريدها الإلكتروني',
        giftFrom: 'اسمك',
        giftFromEmail: 'بريدك الإلكتروني',
        giftMessage: 'رسالتك',
        giftMessagePlaceholder: 'كل عام وأنتِ مبدعة…',
        giftDate: 'تاريخ الإرسال',
        giftCourse: 'الدورة',
        giftSubmit: 'إنشاء الهدية',
        giftOk: 'الهدية جاهزة',
        giftCode: 'كود الهدية',
        giftCodeNote: 'أرسلي الكود بنفسك، أو دعينا نرسله بالبريد في التاريخ الذي اخترتِه.',
        giftCopy: 'نسخ الكود',
        giftCopied: 'تم النسخ',
        giftAnother: 'هدية أخرى',
        giftErr: 'لم تُنشأ الهدية. تحقّقي من البيانات.',
        giftLocal: 'تم إنشاء الهدية على هذا الجهاز. الاتصال بقاعدة البيانات غير متاح الآن.',
        blogTitle: 'المدونة',
        blogLead: 'مقالات قصيرة في التصوير، بلا حشو.',
        readMore: 'اقرئي المقال',
        minRead: 'دقائق قراءة',
        aboutTitle: 'من أنا',
        aboutLead: 'نور عبد الرحمن، مصورة ومدرّبة. أعلّم التصوير كما تعلّمته: بالتجربة والمراجعة.',
        notFound: 'الصفحة غير موجودة',
        notFoundLead: 'الرابط الذي فتحتِه غير صحيح أو أن الصفحة نُقلت.',
        goHome: 'العودة للرئيسية',
        seats: 'مقعدًا متاحًا',
        giftBadge: 'هدية',
        termsBody: 'الدفع يُستحق قبل فتح الدروس. الاسترجاع متاح خلال سبعة أيام من الاشتراك إن لم تكوني شاهدت أكثر من درس واحد. الأسعار بالجنيه المصري وتشمل ضريبة القيمة المضافة.',
        privacyBody: 'نجمع الاسم والبريد ورقم الهاتف لفتح الدورة والتواصل معك فقط. لا نبيع بياناتك ولا نشاركها مع طرف ثالث، ويمكنك طلب حذفها في أي وقت على بريد المنصة.'
      },
      en: {
        skip: 'Skip to content',
        home: 'Home',
        courses: 'Courses',
        blog: 'Journal',
        about: 'About',
        gift: 'Gift',
        signup: 'Sign up',
        login: 'Log in',
        lang: 'العربية',
        langLabel: 'Switch language',
        menu: 'Menu',
        close: 'Close',
        lensKicker: 'From inside the courses',
        lensTitle: 'A row of prints, curving away from you',
        lensLead: 'Photographs from Masoura courses themselves, standing in a row that bends as you scroll. Every frame is from a real lesson.',
        lensCredits: 'Photographs from the Masoura courses — shot by:',
        kickerCourses: 'Courses',
        kickerHow: 'The method',
        kickerQuotes: 'Student voices',
        kickerGift: 'Gift',
        kickerBlog: 'Journal',
        kickerAbout: 'About',
        kickerStats: 'By the numbers',
        filterAll: 'All',
        seatsNote: 'Payment after your seat is confirmed',
        heroKicker: 'Photography courses, in Arabic',
        heroTitle: 'Because you create.',
        heroLead: 'I help you turn a love of photography into photographs that work, and those photographs into income of your own.',
        heroCta: 'Enrol now',
        heroCtaAlt: 'See courses',
        heroNote: 'Recorded lessons · lifetime access · your work reviewed',
        quote: 'Turn what you love about photography into real work, and into income of your own.',
        quoteBy: 'Masoura',
        coursesTitle: 'Find the course that fits you',
        coursesLead: 'Six practical courses. Each one ends with a real project in your hands.',
        allCourses: 'All courses',
        viewCourse: 'Course details',
        enrol: 'Enrol in this course',
        enrolShort: 'Enrol',
        lessons: 'lessons',
        lesson: 'lesson',
        hours: 'hours',
        minutes: 'min',
        level: 'Level',
        instructor: 'Instructor',
        price: 'Price',
        from: 'From',
        includes: "What's included",
        include1: 'Recorded video lessons, in full quality',
        include2: 'Exercise files and RAW images to work on',
        include3: 'Your assignments reviewed by the instructor',
        include4: 'A certificate in your name',
        include5: 'A private group with the other students',
        howTitle: 'How it works',
        howLead: 'Signing up takes five minutes. The first lesson is right there when you finish.',
        step1: 'Sign up',
        step1Body: 'Pick your course and leave your name and email. One minute.',
        step2: 'Pay',
        step2Body: 'Vodafone Cash, bank transfer or card. You get a confirmation and instant access.',
        step3: 'Learn',
        step3Body: 'Watch whenever you like, and send your work in for review.',
        statsTitle: 'More than 1,200 students have taken a Masoura course',
        statsLead: 'From Cairo, Alexandria, Mansoura and the Gulf. They are making better photographs, and working with more clients.',
        testimonialsTitle: 'What our students say',
        testimonialsLead: 'Their work is the only proof that matters.',
        giftTitle: 'A gift opened once, remembered for years',
        giftLead: 'Give someone a whole course, with a message from you and a code that works once, on the date you choose.',
        giftCta: 'Gift a course',
        giftHow: 'Pick the course · write your message · we make the code',
        newsletterTitle: 'One free lesson every week',
        newsletterLead: 'A short photography lesson in your inbox on Thursday morning. No ads, unsubscribe any time.',
        newsletterCta: 'Send it',
        newsletterPlaceholder: 'Your email',
        newsletterOk: 'Done. The first lesson arrives on Thursday.',
        newsletterErr: 'That email does not look right.',
        footerAbout: 'An Arabic photography school for women starting out or going further.',
        footerExplore: 'Explore',
        footerHelp: 'Help',
        footerContact: 'Contact',
        faq: 'FAQ',
        terms: 'Terms',
        privacy: 'Privacy',
        credit: 'Design and build: Omar Abdelaziz',
        rights: 'All rights reserved',
        backToCourses: 'All courses',
        curriculum: 'Curriculum',
        outcomes: 'What you will learn',
        requirements: 'What you need',
        req1: 'A camera, or a phone with a good camera',
        req2: 'A computer for editing (optional)',
        req3: 'An hour or two a week to practise',
        faqTitle: 'Before you enrol',
        enrolTitle: 'Enrol in this course',
        enrolLead: 'Leave your details and we will confirm your seat and how to pay.',
        name: 'Name',
        namePlaceholder: 'Your full name',
        email: 'Email',
        emailPlaceholder: 'name@example.com',
        phone: 'Phone (WhatsApp)',
        phonePlaceholder: '01xxxxxxxxx',
        note: 'Note (optional)',
        notePlaceholder: 'Anything we should know',
        payment: 'Preferred payment',
        payVodafone: 'Vodafone Cash',
        payBank: 'Bank transfer',
        payCard: 'Card',
        submitEnrol: 'Send request',
        sending: 'Sending…',
        enrolOk: 'Your request is in. We will message you on WhatsApp to confirm your seat.',
        enrolOkLocal: 'Saved on this device. The database is not reachable right now, so it will be sent automatically when it is.',
        enrolErr: 'That did not send. Check the fields and try again.',
        required: 'This field is required',
        badEmail: 'That email is not valid',
        badPhone: 'That number is not valid, use 11 digits',
        giftPageTitle: 'Gift a whole course',
        giftPageLead: 'A full course for someone you love, with a message from you and a single-use code.',
        giftTo: 'Their name',
        giftToEmail: 'Their email',
        giftFrom: 'Your name',
        giftFromEmail: 'Your email',
        giftMessage: 'Your message',
        giftMessagePlaceholder: 'Happy creating…',
        giftDate: 'Send on',
        giftCourse: 'Course',
        giftSubmit: 'Create the gift',
        giftOk: 'The gift is ready',
        giftCode: 'Gift code',
        giftCodeNote: 'Send the code yourself, or let us email it on the date you chose.',
        giftCopy: 'Copy the code',
        giftCopied: 'Copied',
        giftAnother: 'Gift another',
        giftErr: 'That did not work. Check the fields.',
        giftLocal: 'Created on this device. The database is not reachable right now.',
        blogTitle: 'Journal',
        blogLead: 'Short pieces on photography. No padding.',
        readMore: 'Read it',
        minRead: 'min read',
        aboutTitle: 'About',
        aboutLead: 'Nour Abdelrahman, photographer and teacher. I teach photography the way I learned it: by doing it, then looking again.',
        notFound: 'Page not found',
        notFoundLead: 'That link is wrong, or the page has moved.',
        goHome: 'Back home',
        seats: 'seats left',
        giftBadge: 'Gift',
        termsBody: 'Payment is due before the lessons open. Refunds are available within seven days of enrolling if you have watched no more than one lesson. Prices are in Egyptian pounds and include VAT.',
        privacyBody: 'We collect your name, email and phone number to open the course and talk to you. We do not sell your data or share it with a third party, and you can ask us to delete it at any time.'
      }
    },

    instructors: {
      nour: {
        name: { ar: 'نور عبد الرحمن', en: 'Nour Abdelrahman' },
        role: { ar: 'مصورة بورتريه ومدرّبة', en: 'Portrait photographer and teacher' },
        initials: 'ن ع',
        bio: {
          ar: 'مصورة بورتريه من القاهرة، تسع سنوات في التصوير التجاري، ودرّبت أكثر من ٦٠٠ متدربة على الإضاءة والتوجيه.',
          en: 'A portrait photographer in Cairo with nine years of commercial work, who has taught more than 600 students lighting and direction.'
        }
      },
      salma: {
        name: { ar: 'سلمى فتحي', en: 'Salma Fathy' },
        role: { ar: 'مصورة منتجات وأطعمة', en: 'Product and food photographer' },
        initials: 'س ف',
        bio: {
          ar: 'تعمل مع متاجر ومطاعم في مصر والخليج. تؤمن أن الصورة الجيدة تبيع دون أن تصرخ.',
          en: 'Works with shops and restaurants across Egypt and the Gulf. She believes a good photograph sells without shouting.'
        }
      },
      meriam: {
        name: { ar: 'مريم الشاذلي', en: 'Meriam El-Shazly' },
        role: { ar: 'مصورة محتوى بالهاتف', en: 'Mobile content photographer' },
        initials: 'م ش',
        bio: {
          ar: 'تبني المحتوى البصري لعلامات صغيرة، وتبدأ دائمًا من الهاتف قبل أي كاميرا.',
          en: 'Builds visual content for small brands, and always starts from the phone before any camera.'
        }
      },
      heba: {
        name: { ar: 'هبة منصور', en: 'Heba Mansour' },
        role: { ar: 'مصورة استوديو', en: 'Studio photographer' },
        initials: 'ه م',
        bio: {
          ar: 'اثنا عشر عامًا في استوديو القاهرة، بين إضاءة المنتجات والبورتريه التجاري.',
          en: 'Twelve years in a Cairo studio, between product lighting and commercial portraiture.'
        }
      }
    },

    courses: [
      {
        slug: 'basics',
        title: { ar: 'أساسيات التصوير', en: 'Photography Foundations' },
        summary: {
          ar: 'من أول مرة تمسكين فيها الكاميرا إلى صورة تعرفين بالضبط لماذا نجحت. التعريض، العدسات، التكوين، والضوء الطبيعي، في أربع وحدات عملية.',
          en: 'From the first time you hold a camera to a photograph you can explain. Exposure, lenses, composition and natural light, in four practical modules.'
        },
        level: { ar: 'مبتدئة', en: 'Beginner' },
        instructor: 'nour',
        price: 1200,
        oldPrice: 1500,
        photo: 'basics',
        alt: { ar: 'مصوّرة تحمل كاميرا بين يديها في ضوء النهار', en: 'A woman holding a camera in daylight' },
        tag: { ar: 'الأكثر اشتراكًا', en: 'Most popular' },
        featured: true,
        outcomes: {
          ar: ['تتحكمين في الفتحة وسرعة الغالق والحساسية بثقة', 'تختارين العدسة المناسبة لكل نوع تصوير', 'تبنين الصورة على قرار واضح لا على الحظ', 'تعالجين صورك الأساسية في Lightroom'],
          en: ['Control aperture, shutter and ISO with confidence', 'Choose the right lens for each kind of photograph', 'Build an image on decisions, not luck', 'Do your own basic edits in Lightroom']
        },
        modules: [
          {
            title: { ar: 'الكاميرا والتعريض', en: 'Camera and exposure' },
            lessons: [
              { title: { ar: 'أجزاء الكاميرا التي تهمّك فعلًا', en: 'The parts of a camera that actually matter' }, mins: 14, free: true },
              { title: { ar: 'الفتحة وعمق الميدان', en: 'Aperture and depth of field' }, mins: 21 },
              { title: { ar: 'سرعة الغالق والحركة', en: 'Shutter speed and movement' }, mins: 18 },
              { title: { ar: 'الحساسية والضجيج', en: 'ISO and noise' }, mins: 15 },
              { title: { ar: 'مثلث التعريض بالتطبيق', en: 'The exposure triangle, in practice' }, mins: 26 }
            ]
          },
          {
            title: { ar: 'العدسات والتكوين', en: 'Lenses and composition' },
            lessons: [
              { title: { ar: 'أنواع العدسات ومتى تستخدمينها', en: 'Lens types and when to use each' }, mins: 19 },
              { title: { ar: 'قاعدة الأثلاث وخطوط التوجيه', en: 'Thirds and leading lines' }, mins: 16 },
              { title: { ar: 'الإطار والمساحة السلبية', en: 'Framing and negative space' }, mins: 14 },
              { title: { ar: 'سبعة أخطاء تكوين شائعة', en: 'Seven composition mistakes' }, mins: 15 }
            ]
          },
          {
            title: { ar: 'الضوء والمشروع', en: 'Light and the final project' },
            lessons: [
              { title: { ar: 'الضوء الطبيعي داخل البيت', en: 'Natural light indoors' }, mins: 22 },
              { title: { ar: 'الساعة الذهبية والضوء الصلب', en: 'Golden hour and hard light' }, mins: 18 },
              { title: { ar: 'تعديل سريع في Lightroom', en: 'A fast edit in Lightroom' }, mins: 24 },
              { title: { ar: 'مشروع: خمس صور بفكرة واحدة', en: 'Project: five photographs, one idea' }, mins: 30 }
            ]
          }
        ]
      },
      {
        slug: 'products',
        title: { ar: 'تصوير المنتجات', en: 'Product Photography' },
        summary: {
          ar: 'صورة المنتج هي بائعك الصامت. تجهيز الخلفية، الإضاءة الناعمة، والتعديل الذي يجعل المنتج يبدو كما هو في الحقيقة، لا أفضل ولا أسوأ.',
          en: 'The product photograph is the salesperson that never sleeps. Backgrounds, soft light, and the edit that keeps a product looking like itself.'
        },
        level: { ar: 'متوسطة', en: 'Intermediate' },
        instructor: 'salma',
        price: 1800,
        oldPrice: 2200,
        photo: 'products',
        alt: { ar: 'زجاجات مستحضرات تجميل داكنة على خلفية فاتحة', en: 'Dark glass cosmetic bottles on a pale backdrop' },
        tag: { ar: 'لأصحاب المتاجر', en: 'For shop owners' },
        featured: true,
        outcomes: {
          ar: ['تجهيز ركن تصوير صغير في متر مربع', 'إضاءة ناعمة بقطعتين فقط', 'تصوير الزجاج والسطوح اللامعة بلا انعكاسات مزعجة', 'تسليم صور بمقاسات المتاجر'],
          en: ['Build a small shooting corner in one square metre', 'Soft light with two lights only', 'Photograph glass and shiny surfaces without ugly reflections', 'Deliver files in shop-ready sizes']
        },
        modules: [
          {
            title: { ar: 'قبل التصوير', en: 'Before the shoot' },
            lessons: [
              { title: { ar: 'اختيار الخلفية واللون', en: 'Choosing the background and its colour' }, mins: 15, free: true },
              { title: { ar: 'تجهيز المنتج وتنظيفه', en: 'Preparing and cleaning the product' }, mins: 12 },
              { title: { ar: 'ركن تصوير في متر مربع', en: 'A shooting corner in one square metre' }, mins: 20 }
            ]
          },
          {
            title: { ar: 'الإضاءة', en: 'Lighting' },
            lessons: [
              { title: { ar: 'إضاءة ناعمة بقطعتين', en: 'Soft light with two lights' }, mins: 24 },
              { title: { ar: 'عزل الخلفية الأبيض', en: 'Clean white background' }, mins: 18 },
              { title: { ar: 'الزجاج والسطوح اللامعة', en: 'Glass and glossy surfaces' }, mins: 22 },
              { title: { ar: 'الظل الذي يبيع', en: 'The shadow that sells' }, mins: 16 }
            ]
          },
          {
            title: { ar: 'التعديل والتسليم', en: 'Editing and delivery' },
            lessons: [
              { title: { ar: 'تصحيح اللون في Lightroom', en: 'Colour correction in Lightroom' }, mins: 21 },
              { title: { ar: 'القص والمقاسات للمتاجر', en: 'Cropping and sizes for shops' }, mins: 14 },
              { title: { ar: 'مشروع: ثلاثة منتجات بثلاث حالات', en: 'Project: three products, three states' }, mins: 28 }
            ]
          }
        ]
      },
      {
        slug: 'phone',
        title: { ar: 'التصوير بالهاتف', en: 'Phone Photography' },
        summary: {
          ar: 'الهاتف في يدك أداة كاملة إن عرفت كيف تستخدمينها: إعدادات، ضوء متاح، تكوين سريع، وتعديل يمنح صورك شخصية.',
          en: 'The phone in your hand is a complete tool once you know how to use it: settings, available light, fast composition, and an edit with a point of view.'
        },
        level: { ar: 'كل المستويات', en: 'All levels' },
        instructor: 'meriam',
        price: 750,
        oldPrice: 0,
        photo: 'phone',
        alt: { ar: 'امرأة تصوّر بهاتفها في الشارع', en: 'A woman photographing with her phone on the street' },
        tag: { ar: 'ابدئي من هنا', en: 'Start here' },
        featured: true,
        outcomes: {
          ar: ['تستخدمين الإعدادات اليدوية في هاتفك', 'تقرأين الضوء المتاح قبل أن ترفعي الهاتف', 'تركّبين صورة في ثانيتين داخل زحمة', 'تعدّلين على الهاتف بألوان متناسقة'],
          en: ['Use the manual settings on your phone', 'Read the light before you raise the phone', 'Compose in two seconds in a crowd', 'Edit on the phone with colours that hold together']
        },
        modules: [
          {
            title: { ar: 'قبل أن تضغطي', en: 'Before you press' },
            lessons: [
              { title: { ar: 'ما تخفيه كاميرا هاتفك', en: 'What your phone camera hides' }, mins: 12, free: true },
              { title: { ar: 'الإعدادات اليدوية في الهاتف', en: 'Manual settings on a phone' }, mins: 18 },
              { title: { ar: 'تنظيف العدسة والثبات', en: 'A clean lens, a steady hand' }, mins: 8 }
            ]
          },
          {
            title: { ar: 'الضوء والتكوين', en: 'Light and composition' },
            lessons: [
              { title: { ar: 'الضوء من النافذة', en: 'Window light' }, mins: 16 },
              { title: { ar: 'الظل والصورة الواحدة', en: 'Shadow, and the single frame' }, mins: 14 },
              { title: { ar: 'التكوين السريع في الشارع', en: 'Fast composition on the street' }, mins: 15 }
            ]
          },
          {
            title: { ar: 'التعديل والنشر', en: 'Editing and publishing' },
            lessons: [
              { title: { ar: 'تطبيقات التعديل المجانية', en: 'Free editing apps' }, mins: 17 },
              { title: { ar: 'ألوان متناسقة لكل حساب', en: 'One palette across an account' }, mins: 13 },
              { title: { ar: 'مشروع: أسبوع بصور الهاتف', en: 'Project: one week, phone only' }, mins: 25 }
            ]
          }
        ]
      },
      {
        slug: 'portrait',
        title: { ar: 'تصوير البورتريه', en: 'Portrait Photography' },
        summary: {
          ar: 'الوجه ليس صورة فقط، بل حوار. قراءة الضوء على الوجه، توجيه من أمامك بهدوء، واختيار العدسة التي تُنصف ملامحها.',
          en: 'A face is not only a picture, it is a conversation. Reading light on a face, directing the person in front of you calmly, and choosing the lens that is fair to them.'
        },
        level: { ar: 'متوسطة', en: 'Intermediate' },
        instructor: 'nour',
        price: 2100,
        oldPrice: 0,
        photo: 'portrait',
        alt: { ar: 'بورتريه لامرأة بضوء النافذة الناعم', en: 'A portrait of a woman in soft window light' },
        tag: { ar: 'الأكثر طلبًا', en: 'Most requested' },
        featured: false,
        outcomes: {
          ar: ['إضاءة وجه بأربعة أنماط مختلفة', 'توجيه الجالسة بثقة وبلا إحراج', 'اختيار العدسة والبعد الذي يناسب الوجه', 'معالجة البشرة دون أن تفقد طبيعتها'],
          en: ['Light a face in four different patterns', 'Direct someone with confidence and without embarrassment', 'Choose the lens and distance that suit a face', 'Retouch skin without losing it']
        },
        modules: [
          {
            title: { ar: 'الضوء على الوجه', en: 'Light on a face' },
            lessons: [
              { title: { ar: 'أنماط الإضاءة الأربعة', en: 'The four lighting patterns' }, mins: 22, free: true },
              { title: { ar: 'الضوء الناعم والصلب', en: 'Soft light and hard light' }, mins: 18 },
              { title: { ar: 'العاكس في البورتريه', en: 'The reflector in portraiture' }, mins: 15 }
            ]
          },
          {
            title: { ar: 'الإدارة والتوجيه', en: 'Directing people' },
            lessons: [
              { title: { ar: 'كيف تهدّئين من أمامك', en: 'Calming the person in front of you' }, mins: 20 },
              { title: { ar: 'الوضعيات التي تعمل دائمًا', en: 'Poses that always work' }, mins: 17 },
              { title: { ar: 'العدسة والبعد المناسب', en: 'The right lens and distance' }, mins: 16 }
            ]
          },
          {
            title: { ar: 'المعالجة', en: 'Retouching' },
            lessons: [
              { title: { ar: 'لون البشرة الطبيعي', en: 'Natural skin colour' }, mins: 24 },
              { title: { ar: 'التعديل الذي لا يُلاحظ', en: 'Retouching nobody notices' }, mins: 19 },
              { title: { ar: 'مشروع: ثلاث جلسات قصيرة', en: 'Project: three short sessions' }, mins: 32 }
            ]
          }
        ]
      },
      {
        slug: 'food',
        title: { ar: 'تصوير الأطعمة', en: 'Food Photography' },
        summary: {
          ar: 'الطعام يُصوَّر بالضوء والتفاصيل. من الطبق الساخن إلى الكيكة، كيف تجعلين الصورة تُشعر بالطعم قبل أن تُرى.',
          en: 'Food is photographed with light and detail. From a hot plate to a cake, how to make a photograph taste of something.'
        },
        level: { ar: 'متوسطة', en: 'Intermediate' },
        instructor: 'salma',
        price: 1600,
        oldPrice: 1900,
        photo: 'food',
        alt: { ar: 'مائدة فطور مصوّرة من أعلى بأطباق وأكواب', en: 'A brunch table photographed from above' },
        tag: { ar: 'للمطاعم والحلويات', en: 'For cafés and bakers' },
        featured: false,
        outcomes: {
          ar: ['إضاءة جانبية تُظهر ملمس الطعام', 'تنسيق الطبق والخلفية بلا تكلف', 'تصوير الحركة والبخار', 'تعديل دافئ يبدو طبيعيًا'],
          en: ['Side light that shows texture', 'Styling a plate and background without fuss', 'Capture movement and steam', 'A warm edit that still looks real']
        },
        modules: [
          {
            title: { ar: 'التنسيق', en: 'Styling' },
            lessons: [
              { title: { ar: 'اختيار الطبق والخلفية', en: 'Choosing the plate and background' }, mins: 16, free: true },
              { title: { ar: 'الأقمشة والأدوات', en: 'Cloth and props' }, mins: 14 },
              { title: { ar: 'التنسيق الذي لا يبدو مرتّبًا زيادة', en: 'Styling that does not look arranged' }, mins: 18 }
            ]
          },
          {
            title: { ar: 'الضوء', en: 'Light' },
            lessons: [
              { title: { ar: 'الضوء الجانبي من النافذة', en: 'Side light from a window' }, mins: 20 },
              { title: { ar: 'العاكس الأسود والظل', en: 'The black card and shadow' }, mins: 15 },
              { title: { ar: 'تصوير الحركة والبخار', en: 'Movement and steam' }, mins: 17 }
            ]
          },
          {
            title: { ar: 'التعديل', en: 'Editing' },
            lessons: [
              { title: { ar: 'توازن الأبيض في الطعام', en: 'White balance for food' }, mins: 18 },
              { title: { ar: 'لون دافئ بلا مبالغة', en: 'Warm colour without exaggeration' }, mins: 14 },
              { title: { ar: 'مشروع: قائمة مصغّرة', en: 'Project: a small menu' }, mins: 26 }
            ]
          }
        ]
      },
      {
        slug: 'studio',
        title: { ar: 'الإضاءة في الاستوديو', en: 'Studio Lighting' },
        summary: {
          ar: 'من فلاش واحد إلى ثلاثة: كيف تبني إضاءة استوديو كاملة، تتحكم في الظل بدقة، وتُخرج الصورة جاهزة للعميل.',
          en: 'From one flash to three: build a full studio lighting setup, control shadow precisely, and hand a client a finished file.'
        },
        level: { ar: 'متقدمة', en: 'Advanced' },
        instructor: 'heba',
        price: 2400,
        oldPrice: 0,
        photo: 'studio',
        alt: { ar: 'ركن استوديو بإضاءة صوفت بوكس', en: 'A studio corner with softbox lighting' },
        tag: { ar: 'متقدم', en: 'Advanced' },
        featured: false,
        outcomes: {
          ar: ['تشغيل الفلاش والتحكم في قوته', 'بناء إضاءة بقطعتين وثلاث قطع', 'قياس الضوء وقراءة النتائج', 'خلفيات وألوان استوديو متسقة'],
          en: ['Fire a flash and control its power', 'Build two-light and three-light setups', 'Meter light and read the result', 'Consistent studio backgrounds and colour']
        },
        modules: [
          {
            title: { ar: 'الأساسيات', en: 'Fundamentals' },
            lessons: [
              { title: { ar: 'الفلاش ووحدات القياس', en: 'Flash and units of light' }, mins: 24, free: true },
              { title: { ar: 'المشغّل والسرعة المتزامنة', en: 'Triggers and sync speed' }, mins: 18 },
              { title: { ar: 'الفلاش في الهواء الطلق', en: 'Flash outdoors' }, mins: 22 }
            ]
          },
          {
            title: { ar: 'الإضاءة المتعددة', en: 'Multiple lights' },
            lessons: [
              { title: { ar: 'إضاءة بقطعتين', en: 'Two-light setups' }, mins: 26 },
              { title: { ar: 'إضاءة بثلاث قطع', en: 'Three-light setups' }, mins: 28 },
              { title: { ar: 'الخلفية واللون', en: 'Background and colour' }, mins: 20 }
            ]
          },
          {
            title: { ar: 'الإنتاج', en: 'Production' },
            lessons: [
              { title: { ar: 'تخطيط الجلسة', en: 'Planning a session' }, mins: 16 },
              { title: { ar: 'التعامل مع العميل', en: 'Working with the client' }, mins: 18 },
              { title: { ar: 'مشروع: سلسلة منتجات كاملة', en: 'Project: a full product series' }, mins: 34 }
            ]
          }
        ]
      }
    ],

    steps: [
      { key: 'step1', body: 'step1Body', art: 'step-1' },
      { key: 'step2', body: 'step2Body', art: 'step-2' },
      { key: 'step3', body: 'step3Body', art: 'step-3' }
    ],

    stats: [
      { value: '+1200', label: { ar: 'متدربة اشتركت في مصورة', en: 'students have enrolled' } },
      { value: '6', label: { ar: 'دورات مسجّلة', en: 'recorded courses' } },
      { value: '4.9', label: { ar: 'متوسط التقييم من ٥', en: 'average rating out of 5' } },
      { value: '38', label: { ar: 'ساعة تدريب', en: 'hours of teaching' } }
    ],

    testimonials: [
      {
        name: { ar: 'كوثر محمد', en: 'Kawthar Mohamed' },
        course: 'basics',
        city: { ar: 'القاهرة', en: 'Cairo' },
        rating: 5,
        quote: {
          ar: 'كنت أصوّر بالموبايل وأحس إن الصور ناقصة حاجة. بعد أول وحدة بقيت أعرف أتحكم في الإضاءة، ودلوقتي بصور منتجات لمتجر صاحبتي.',
          en: 'I was shooting on my phone and knew something was missing. After the first module I could control the light, and now I shoot products for a friend’s shop.'
        }
      },
      {
        name: { ar: 'رنا سامي', en: 'Rana Sami' },
        course: 'products',
        city: { ar: 'الإسكندرية', en: 'Alexandria' },
        rating: 5,
        quote: {
          ar: 'الجزء اللي عن الزجاج والسطوح اللامعة وفّر عليّ جلسات كتير. بقيت أخلّص طلب المتجر في ساعة بدل يوم كامل.',
          en: 'The part on glass and glossy surfaces saved me whole sessions. A shop order now takes me an hour instead of a day.'
        }
      },
      {
        name: { ar: 'مي عبد الله', en: 'Mai Abdallah' },
        course: 'phone',
        city: { ar: 'المنصورة', en: 'Mansoura' },
        rating: 5,
        quote: {
          ar: 'أول مرة أفهم إن المشكلة في الضوء مش في الكاميرا. صوّرت أسبوع كامل بالهاتف وحسّيت بالفرق في كل صورة.',
          en: 'The first time I understood that the problem was the light, not the camera. I shot a whole week on the phone and felt it in every frame.'
        }
      },
      {
        name: { ar: 'هدى شريف', en: 'Hoda Sherif' },
        course: 'portrait',
        city: { ar: 'الجيزة', en: 'Giza' },
        rating: 5,
        quote: {
          ar: 'التوجيه كان أهم من الإضاءة. اتعلمت أتكلم مع اللي بصوّرها من غير ما أحرجها، والصور بقت أهدى بكتير.',
          en: 'Directing mattered more than lighting. I learned to talk to the person I am photographing without making her uncomfortable, and the pictures got much calmer.'
        }
      }
    ],

    faq: [
      {
        q: { ar: 'هل الدورة مسجّلة أم مباشرة؟', en: 'Are the lessons recorded or live?' },
        a: {
          ar: 'كل الدروس مسجّلة وتُفتح لك مدى الحياة، ومعها جلسة مباشرة كل شهر للأسئلة ومراجعة الأعمال.',
          en: 'Every lesson is recorded and yours for life, with a live session each month for questions and work review.'
        }
      },
      {
        q: { ar: 'هل أحتاج كاميرا احترافية؟', en: 'Do I need a professional camera?' },
        a: {
          ar: 'لا. دورة الهاتف تكفيك للبداية، وباقي الدورات تعمل بكاميرا بسيطة أو مستعارة. المهم أن تكون الكاميرا في يدك.',
          en: 'No. The phone course is enough to start, and the others work with a simple or borrowed camera. What matters is having one in your hand.'
        }
      },
      {
        q: { ar: 'هل هناك شهادة؟', en: 'Is there a certificate?' },
        a: {
          ar: 'نعم، شهادة إتمام باسمك بعد تسليم المشروع الأخير ومراجعته.',
          en: 'Yes, a certificate in your name once the final project is handed in and reviewed.'
        }
      },
      {
        q: { ar: 'هل يمكن استرجاع المبلغ؟', en: 'Can I get a refund?' },
        a: {
          ar: 'خلال سبعة أيام من الاشتراك، إن لم تكوني شاهدت أكثر من درس واحد.',
          en: 'Within seven days of enrolling, if you have watched no more than one lesson.'
        }
      }
    ],

    articles: [
      {
        slug: 'first-camera',
        title: { ar: 'كيف تختارين أول كاميرا لك؟', en: 'How to choose your first camera' },
        minutes: 6,
        excerpt: {
          ar: 'السؤال ليس أي كاميرا، بل أي كاميرا لك أنتِ. ثلاثة أسئلة تجيبين عليها قبل أن تدفعي جنيهًا واحدًا.',
          en: 'The question is not which camera. It is which camera for you. Three questions to answer before you spend anything.'
        },
        body: {
          ar: [
            'أكثر خطأ تدفع ثمنه المبتدئات هو شراء كاميرا لأنها الأشهر. الكاميرا التي تنجح معك هي التي تخرج معك من البيت: وزنها معقول، وإعداداتها تصل إليها أصابعك دون أن تنظر.',
            'اسألي نفسك ثلاثة أسئلة. ما الذي ستصوّرينه أكثر؟ إن كان منتجات أو طعامًا فعدسة واحدة قريبة تكفيك. إن كان بورتريه فتحتاجين مسافة أطول قليلًا. والثاني: هل ستحملينها كل يوم؟ إن كانت الإجابة لا، فالهاتف أو كاميرا مدمجة أفضل من كاميرا كبيرة تبقى في الدولاب. والثالث: ما ميزانيتك للعدسة؟ الكاميرا الرخيصة بعدسة جيدة تتفوق على كاميرا غالية بعدسة ضعيفة.',
            'لا تشتري بأكثر من احتياجك سنة كاملة. اشتري مستعملًا بحالة جيدة من مكان يمكنك تجربته فيه، وافحصي العدسة على أوسع فتحة: صوّري ورقة بيضاء وسادة سوداء، ثم انظري إلى الحواف.',
            'وأخيرًا: أول ألف صورة لن تكون جيدة، ولا يجب أن تكون. الكاميرا أداة تعلّم، والتمرين هو الذي يصنع الفرق.'
          ],
          en: [
            'The most expensive mistake a beginner makes is buying a camera because it is famous. The camera that works is the one that leaves the house with you: reasonable weight, and settings your fingers reach without looking.',
            'Ask yourself three questions. What will you photograph most? Products or food need one close lens. Portraits need a little more distance. Second: will you carry it every day? If not, a phone or a compact will beat a large camera that stays in a cupboard. Third: what is your lens budget? A cheap camera with a good lens beats an expensive camera with a poor one.',
            'Do not buy more than a year of your needs. Buy used in good condition from somewhere you can try it, and test the lens wide open: photograph a white sheet and a black cushion, then look at the corners.',
            'And finally: your first thousand photographs will not be good, and they are not supposed to be. The camera is a learning tool. The practice is what changes.'
          ]
        }
      },
      {
        slug: 'natural-light',
        title: { ar: 'خمس قواعد للضوء الطبيعي داخل البيت', en: 'Five rules for natural light at home' },
        minutes: 4,
        excerpt: {
          ar: 'لا تحتاجين استوديو. نافذة واحدة وحيطة بيضاء تكفيان لصورة نظيفة، إن عرفتِ من أين يقف الضوء.',
          en: 'You do not need a studio. One window and a white wall are enough for a clean photograph, if you know where the light stands.'
        },
        body: {
          ar: [
            'النافذة هي أكبر مصدر ضوء في بيتك، وأفضل نافذة هي التي لا تدخلها شمس مباشرة. الضوء غير المباشر ناعم، ويُظهر تفاصيل دون ظلال قاسية.',
            'قفي بحيث تكون النافذة على جانب الشخص أو الشيء، لا خلفه ولا أمامه مباشرة. الضوء الجانبي يعطي شكلًا وعمقًا، والضوء الأمامي يمحو الملامح.',
            'أبعدي الشيء عن الحائط بمتر إن أمكن. المسافة تفصل بين الموضوع والخلفية، وتمنع الظل من الالتصاق بالحائط.',
            'استخدمي ورقة بيضاء كبيرة كعاكس في الجهة المعتمة. لا تحتاجين عاكسًا احترافيًا: كرتون أبيض أو ملاءة تعمل.',
            'وأخيرًا، اطفئي النور الصناعي في الغرفة إن كان لونه مختلفًا. خلط ضوء دافئ بضوء النافذة البارد يجعل توازن الأبيض معركة لا تنتهي.'
          ],
          en: [
            'The window is the biggest light source in your home, and the best window is one without direct sun. Indirect light is soft and shows detail without hard shadows.',
            'Stand so the window is to the side of the person or object, not behind and not straight in front. Side light gives shape and depth. Front light flattens a face.',
            'Move the subject a metre away from the wall if you can. Distance separates subject from background and keeps the shadow off the wall.',
            'Use a large white sheet of paper as a reflector on the dark side. You do not need a proper reflector: white card or a bedsheet works.',
            'And turn off the room lights if they are a different colour. Mixing warm bulbs with cool window light makes white balance a fight you cannot win.'
          ]
        }
      },
      {
        slug: 'thirty-day-plan',
        title: { ar: 'من الهاتف إلى الاحتراف: خطة ٣٠ يومًا', en: 'From phone to professional: a 30-day plan' },
        minutes: 5,
        excerpt: {
          ar: 'شهر واحد، مهمة واحدة كل يوم، وثلاثون صورة تصلح أن تعرضيها. الخطة كاملة هنا.',
          en: 'One month, one task a day, thirty photographs worth showing. The whole plan is here.'
        },
        body: {
          ar: [
            'الأسبوع الأول: الضوء. مهمتك الوحيدة أن تصوّري نفس الشيء كل يوم في وقت مختلف. كوب على النافذة يكفي. ستتعلمين أن الضوء يتغير أكثر مما يتغير الموضوع.',
            'الأسبوع الثاني: التكوين. كل يوم، صورة واحدة فقط. لا تصوّري عشرًا وتختاري الأفضل. القرار الواحد يعلّمك أكثر من مئة محاولة.',
            'الأسبوع الثالث: الموضوع. اختاري شيئًا واحدًا يتكرر: يد، ظل، باب، فنجان. السلسلة تُعلّمك أن الفكرة أهم من المشهد.',
            'الأسبوع الرابع: النشر. كل يوم صورة واحدة على حسابك، مع سطر واحد عن سبب اختيارك لها. النشر يُجبرك على الحكم على عملك، والحكم هو نصف المهارة.',
            'في اليوم الثلاثين، افتحي أول صورة وآخر صورة جنبًا إلى جنب. الفرق الذي سترينه هو سبب الاستمرار.'
          ],
          en: [
            'Week one: light. Your only task is to photograph the same thing every day at a different time. A cup by the window is enough. You will learn that light changes more than the subject does.',
            'Week two: composition. One photograph a day. Not ten, then pick the best. One decision teaches you more than a hundred attempts.',
            'Week three: subject. Pick one thing that repeats: a hand, a shadow, a door, a cup. A series teaches you that the idea matters more than the scene.',
            'Week four: publishing. One photograph a day on your account, with one line on why you chose it. Publishing forces you to judge your own work, and judging is half the skill.',
            'On day thirty, open the first photograph and the last side by side. The difference you see is the reason to keep going.'
          ]
        }
      }
    ],

    about: {
      title: { ar: 'أعلّم التصوير كما تعلّمته', en: 'I teach photography the way I learned it' },
      paragraphs: {
        ar: [
          'بدأت بكاميرا مستعملة اشتريتها بمال صيف كامل، وصوّرت بها كل شيء في البيت حتى ملّ مني الجميع. لم أكن موهوبة، كنت مصمّمة.',
          'بعد تسع سنوات من التصوير التجاري، صرت أرى أن الفرق بين صورة وأخرى ليس الكاميرا، بل القرارات: أين يقف الضوء، ما الذي يخرج من الإطار، ومتى تسكتين وتنظرين قبل أن تضغطي.',
          'أسّست مصورة لأن الدورات العربية في التصوير إما تقنية جدًا أو عامة جدًا. أردت مسارًا واضحًا: مشروع في نهاية كل دورة، ومراجعة حقيقية لعملك، ومجتمع من النساء يبدأن معًا.',
          'أكثر من ١٢٠٠ متدربة اشتركت حتى الآن، وأكثرهن بدأن بهاتف. هذا ليس عيبًا، بل نقطة البداية الصحيحة.'
        ],
        en: [
          'I started with a used camera bought with a whole summer of savings, and photographed everything in the house until everyone was tired of me. I was not talented. I was determined.',
          'Nine years of commercial work later, I think the difference between one photograph and another is not the camera. It is the decisions: where the light stands, what leaves the frame, and when to be quiet and look before pressing.',
          'I built Masoura because Arabic photography courses are either too technical or too general. I wanted a clear path: a project at the end of every course, real review of your work, and a group of women starting together.',
          'More than 1,200 students have enrolled so far, and most of them started on a phone. That is not a weakness. It is the right place to start.'
        ]
      },
      signature: { ar: 'نور عبد الرحمن', en: 'Nour Abdelrahman' },
      role: { ar: 'المؤسِّسة والمدرّبة', en: 'Founder and instructor' }
    }
  };

  root.MASOURA_DATA = D;
  if (typeof module !== 'undefined' && module.exports) module.exports = D;
})(typeof window !== 'undefined' ? window : globalThis);
