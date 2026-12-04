// Initial website content, taken from the official tamholdinggroup.com data.
// Run `npm run seed` to load it into MongoDB.
// Image paths point to files in frontend/public/images/.

const companies = [
  {
    slug: "zayam-investment",
    name: { en: "Zayam Investment", ar: "زايام للاستثمار" },
    sector: { en: "Investment & wealth management", ar: "الاستثمار وإدارة الثروات" },
    location: { en: "Lusail, Qatar", ar: "لوسيل، قطر" },
    tagline: {
      en: "Building strategic businesses with sustainable long-term value",
      ar: "بناء أعمال استراتيجية ذات قيمة مستدامة طويلة الأجل",
    },
    summary: {
      en: "An investment company established in 2025 in Lusail, identifying and developing promising opportunities and building strategic businesses with sustainable long-term value.",
      ar: "شركة استثمارية تأسست عام 2025 في لوسيل، تعمل على استكشاف الفرص الواعدة وتطويرها، وبناء أعمال استراتيجية ذات قيمة مستدامة طويلة الأجل.",
    },
    stats: [{ value: "2025", label: { en: "Established", ar: "سنة التأسيس" } }],
    website: { label: "zayaminvestment.com", url: "https://zayaminvestment.com" },
    logo: "images/companies/zayam-investment-logo.webp",
    image: "images/companies/zayam-investment.jpg",
    imagePosition: "0% 50%",
  },
  {
    slug: "tam-real-estate",
    name: { en: "Tam Real Estate", ar: "تم العقارية" },
    sector: { en: "Real estate", ar: "العقارات" },
    location: { en: "Lusail, Qatar", ar: "لوسيل، قطر" },
    tagline: {
      en: "From real estate opportunity management to maximizing asset value",
      ar: "من إدارة الفرصة العقارية إلى تعظيم قيمة الأصل",
    },
    summary: {
      en: "Real estate brokerage and marketing, and the management, operation and leasing of real estate projects and assets, with integrated solutions that raise occupancy and returns.",
      ar: "الوساطة والتسويق العقاري، وإدارة وتشغيل وتأجير المشاريع والأصول العقارية، من خلال حلول متكاملة تسهم في رفع نسب الإشغال وتعزيز العوائد الاستثمارية.",
    },
    stats: [{ value: "30+", label: { en: "Projects", ar: "مشروع" } }],
    website: { label: "tam.com.qa", url: "https://tam.com.qa" },
    logo: "images/companies/tam-real-estate-logo.webp",
    image: "images/companies/tam-real-estate.jpg",
    imagePosition: "12% 50%",
    statement: {
      label: { en: "Our vision", ar: "رؤيتنا" },
      text: {
        en: "To build a Qatari real estate company driven by data, operational efficiency, and superior owner and tenant experiences, transforming real estate from a static asset into a productive economic platform that generates sustainable value.",
        ar: "بناء شركة عقارية قطرية تعتمد على البيانات، وكفاءة التشغيل، وجودة تجربة المالك والمستأجر، وتحويل العقار من أصل ساكن إلى منصة اقتصادية منتجة للقيمة.",
      },
    },
    projects: [
      {
        slug: "wukair-walk",
        name: { en: "Al Wukair Walk", ar: "الوكير ووك" },
        tag: { en: "Commercial · Living · Community", ar: "تجارة · سكن · مجتمع" },
        short: {
          en: "A flagship, large-scale development in Al Wukair. 212 residential units, opening 2027. Tam Real Estate manages, operates and leases its commercial and residential components.",
          ar: "مشروع تطويري رائد وواسع النطاق في الوكير، يضم 212 وحدة سكنية ويُفتتح عام 2027. تتولى تم العقارية إدارة مكوناته التجارية والسكنية وتشغيلها وتأجيرها.",
        },
        image: "images/projects/wukair-walk.jpg",
      },
    ],
  },
  {
    slug: "tam-oil-gas",
    name: { en: "Tam Oil & Gas Services", ar: "تم لخدمات النفط والغاز" },
    sector: { en: "Oil & gas services", ar: "خدمات النفط والغاز" },
    location: { en: "Lusail, Qatar", ar: "لوسيل، قطر" },
    markets: { en: "Qatar · Saudi Arabia · Oman", ar: "قطر · السعودية · عُمان" },
    tagline: {
      en: "Integrated solutions for the integrity and efficiency of oil assets",
      ar: "حلول متكاملة لسلامة الأصول النفطية وكفاءتها",
    },
    summary: {
      en: "Cleaning, treatment, maintenance and rehabilitation of oil and petroleum product storage tanks, with technical solutions that support the safety and integrity of oil assets.",
      ar: "تنظيف خزانات النفط والمنتجات البترولية ومعالجتها وصيانتها وإعادة تأهيلها، مع حلول فنية تعزز أمان الأصول النفطية وسلامتها.",
    },
    stats: [],
    logo: "images/companies/tam-oil-gas-logo.jpg",
    image: "images/companies/tam-oil-gas.jpg",
    statement: {
      label: { en: "Our goal", ar: "هدفنا" },
      text: {
        en: "To establish Tam Oil & Gas Services as a trusted regional platform for integrated solutions in tank cleaning, maintenance and treatment, and oil asset integrity, combining advanced technologies, professional execution, and the highest standards of safety and sustainability.",
        ar: "أن تصبح تم لخدمات النفط والغاز منصة إقليمية موثوقة للحلول المتكاملة في تنظيف وصيانة ومعالجة الخزانات وسلامة الأصول النفطية، تجمع بين التكنولوجيا المتقدمة والتنفيذ الاحترافي ومتطلبات السلامة والاستدامة.",
      },
    },
  },
  {
    slug: "tam-creative",
    name: { en: "Tam Creativity", ar: "تم للإبداع" },
    sector: { en: "Creative & marketing services", ar: "الخدمات الإبداعية والتسويقية" },
    location: { en: "Egypt", ar: "مصر" },
    tagline: { en: "Creative thinking. Powerful execution.", ar: "تفكير إبداعي. تنفيذ مؤثر." },
    summary: {
      en: "Corporate and visual identity, creative production, digital marketing, content and communications for brands, organizations and projects in Egypt and beyond.",
      ar: "الهوية المؤسسية والبصرية، والإنتاج الفني، والتسويق الرقمي، والمحتوى والاتصال للعلامات التجارية والمؤسسات والمشروعات في مصر وخارجها.",
    },
    stats: [{ value: "2", label: { en: "Branches", ar: "فروع" } }],
    logo: "images/companies/tam-creative-logo.webp",
    image: "images/companies/tam-creative.png",
    statement: {
      label: { en: "Our vision", ar: "رؤيتنا" },
      text: {
        en: "To transform ideas and strategies into creative experiences that build brands, engage audiences, and enhance commercial value.",
        ar: "تحويل الأفكار والاستراتيجيات إلى تجارب إبداعية قادرة على بناء العلامات التجارية، وتحريك الجمهور، وتعزيز القيمة التجارية.",
      },
    },
  },
  {
    slug: "saynd-tech",
    name: { en: "Sayndtech", ar: "سايند تك" },
    sector: { en: "Digital technology & solutions", ar: "التكنولوجيا والحلول الرقمية" },
    location: { en: "Lusail, Qatar", ar: "لوسيل، قطر" },
    tagline: {
      en: "Technology as a strategic tool for performance and decision-making",
      ar: "التكنولوجيا أداة استراتيجية للأداء وصناعة القرار",
    },
    summary: {
      en: "Software, applications and integrated digital solutions for the public and private sectors, from enterprise systems and data analytics to automation and artificial intelligence.",
      ar: "برمجيات وتطبيقات وحلول رقمية متكاملة للقطاعين العام والخاص، من أنظمة المؤسسات وتحليل البيانات إلى الأتمتة والذكاء الاصطناعي.",
    },
    stats: [
      { value: "15", label: { en: "Countries", ar: "دولة" } },
      { value: "100+", label: { en: "Completed projects", ar: "مشروع منجز" } },
    ],
    website: { label: "sayndtech.com", url: "https://sayndtech.com" },
    logo: "images/companies/saynd-tech-logo.webp",
    image: "images/companies/saynd-tech.jpg",
    imagePosition: "50% 42%",
    statement: {
      label: { en: "Our vision", ar: "رؤيتنا" },
      text: {
        en: "To be a trusted technology partner capable of transforming business challenges into smart, scalable systems, platforms, and digital solutions.",
        ar: "أن نكون شريكاً تقنياً قادراً على تحويل تحديات الأعمال إلى أنظمة ومنصات وحلول رقمية ذكية وقابلة للتوسع.",
      },
    },
    projects: [
      {
        slug: "tam-elite",
        name: { en: "TAM Elite", ar: "TAM Elite" },
        tag: { en: "Premium lifestyle membership", ar: "عضوية مميزة لأسلوب الحياة" },
        short: {
          en: "A premium membership that gives members smart access to curated privileges and experiences with leading brands, far more than a discount card.",
          ar: "عضوية مميزة تمنح أعضاءها وصولاً ذكياً إلى امتيازات وتجارب منتقاة لدى علامات تجارية رائدة، وهي أبعد بكثير من مجرد بطاقة خصم.",
        },
        image: "images/projects/tam-elite.jpg",
      },
      {
        slug: "kafaat",
        name: { en: "Kafa’at", ar: "كفاءات" },
        tag: { en: "Smart HR and attendance", ar: "إدارة ذكية للموارد البشرية والحضور" },
        short: {
          en: "Employees clock in and out by fingerprint in seconds, while managers follow attendance in real time across every department.",
          ar: "يسجل الموظفون حضورهم وانصرافهم بالبصمة في ثوانٍ، بينما يتابع المديرون الحضور لحظياً في جميع الأقسام.",
        },
        image: "images/projects/kafaat.jpg",
        imageFit: "contain",
        imageBg: "#0f6e56",
      },
      {
        slug: "wezan",
        name: { en: "Wezan", ar: "وزان" },
        tag: { en: "Justice starts here", ar: "العدالة تبدأ من هنا" },
        short: {
          en: "A bilingual app for finding and booking lawyers in Qatar, with clear consultation offers, secure payment and private calls and messages.",
          ar: "تطبيق ثنائي اللغة للبحث عن المحامين وحجزهم في قطر، مع عروض استشارات واضحة، ودفع آمن، ومكالمات ورسائل خاصة.",
        },
        image: "images/projects/wezan.jpg",
      },
    ],
  },
  {
    slug: "cleany",
    name: { en: "Cleany", ar: "كليني" },
    sector: { en: "Facility services", ar: "خدمات المرافق" },
    location: { en: "Lusail, Qatar", ar: "لوسيل، قطر" },
    tagline: {
      en: "The day-to-day services that keep facilities running",
      ar: "الخدمات اليومية التي تحافظ على استمرارية تشغيل المرافق",
    },
    summary: {
      en: "General and specialized cleaning, preventive maintenance and operational support for institutions, facilities and projects, managed through clear performance indicators.",
      ar: "أعمال النظافة العامة والمتخصصة، والصيانة الدورية، والدعم التشغيلي للمؤسسات والمرافق والمشروعات، وفق مؤشرات أداء واضحة.",
    },
    stats: [],
    website: { label: "cleany.qa", url: "https://cleany.qa" },
    logo: "images/companies/cleany-logo.webp",
    image: "images/companies/cleany.jpg",
    imagePosition: "85% 50%",
    statement: {
      label: { en: "Our vision", ar: "رؤيتنا" },
      text: {
        en: "To be a trusted partner in managing the day-to-day services that maintain facility efficiency, enhance the quality of the work environment, and ensure business continuity.",
        ar: "أن نكون شريكاً موثوقاً في إدارة الخدمات اليومية التي تحافظ على كفاءة المنشآت وجودة بيئة العمل واستمرارية العمليات.",
      },
    },
  },
];

const leaders = [
  {
    slug: "chairman",
    name: { en: "Mohammed bin Fahad Al-Hababi", ar: "محمد بن فهد الحبابي" },
    role: { en: "Chairman of the Board", ar: "رئيس مجلس الإدارة" },
    title: { en: "Chairman’s message", ar: "كلمة رئيس مجلس الإدارة" },
    photo: "images/leaders/chairman.jpg",
    excerpt: {
      en: "Building strong businesses from Qatar, and investing in opportunities that create economic value that endures for generations.",
      ar: "بناء أعمال قوية انطلاقًا من دولة قطر، والاستثمار في فرص تصنع قيمة اقتصادية تدوم عبر الأجيال.",
    },
    quote: {
      en: "We do not pursue expansion for the sake of expansion. We seek investments with genuine economic foundations.",
      ar: "لا نسعى إلى التوسع لمجرد التوسع، وإنما نبحث عن استثمارات تقوم على أسس اقتصادية حقيقية.",
    },
    message: {
      en: [
        "From the State of Qatar, a country that has made ambition, hard work, and investment in the future an integral part of its development journey, Tam Holding Group moves forward with a clear vision: to build strong businesses, invest in promising opportunities, and contribute to creating economic value that endures for generations.",
        "The Qatari experience has taught us that true potential is not measured by the size of a market alone, but by the quality of vision, the ambition to pursue opportunities, the strength of execution, and the ability to build meaningful partnerships. This is the foundation of Tam Holding’s philosophy.",
        "We do not pursue expansion for the sake of expansion, nor do we seek to add companies to our portfolio simply to increase its size. We seek investments with genuine economic foundations: opportunities where we can create meaningful value through management, development, technology, partnerships, and governance.",
        "The State of Qatar holds a central position in our vision. It is the home of our Group and our point of departure, as well as an environment that has demonstrated its ability to build a sophisticated and open economy, combining strength in the energy sector with growing ambition toward a more diversified and innovative economy.",
        "At the same time, our ambitions extend beyond geographical boundaries. We aspire to build successful partnerships and businesses across the GCC, the wider Arab region, and selected international markets, while always preserving our Qatari roots and institutional values.",
        "At Tam Holding Group, we will continue to seek opportunities with the mindset of an investor, manage them with institutional discipline, and build our relationships with a spirit of long-term partnership. Our goal is for every company we own, every project we invest in, and every partnership we build to create genuine value for the Group, the economy, and the markets in which we operate.",
      ],
      ar: [
        "من دولة قطر، التي جعلت من الطموح والعمل الجاد والاستثمار في المستقبل جزءًا لا يتجزأ من مسيرتها التنموية، تمضي مجموعة تم القابضة برؤية واضحة: بناء أعمال قوية، والاستثمار في الفرص الواعدة، والإسهام في صناعة قيمة اقتصادية تدوم عبر الأجيال.",
        "لقد علّمتنا التجربة القطرية أن الإمكانات الحقيقية لا تقاس بحجم السوق وحده، بل بجودة الرؤية، والطموح إلى اغتنام الفرص، وقوة التنفيذ، والقدرة على بناء شراكات مثمرة. وعلى هذا الأساس تقوم فلسفة تم القابضة.",
        "لا نسعى إلى التوسع لمجرد التوسع، ولا إلى إضافة شركات إلى محفظتنا لمجرد زيادة حجمها، وإنما نبحث عن استثمارات تقوم على أسس اقتصادية حقيقية: فرص نستطيع أن نصنع فيها قيمة ملموسة من خلال الإدارة، والتطوير، والتكنولوجيا، والشراكات، والحوكمة.",
        "وتحتل دولة قطر مكانة محورية في رؤيتنا؛ فهي موطن مجموعتنا ونقطة انطلاقنا، وهي كذلك بيئة أثبتت قدرتها على بناء اقتصاد متطور ومنفتح، يجمع بين القوة في قطاع الطاقة والطموح المتنامي نحو اقتصاد أكثر تنوعًا وابتكارًا.",
        "وفي الوقت ذاته، تتجاوز طموحاتنا الحدود الجغرافية؛ إذ نتطلع إلى بناء شراكات وأعمال ناجحة في دول مجلس التعاون الخليجي، والمنطقة العربية الأوسع، والأسواق الدولية المختارة، مع الحفاظ الدائم على جذورنا القطرية وقيمنا المؤسسية.",
        "وسنواصل في مجموعة تم القابضة البحث عن الفرص بعقلية المستثمر، وإدارتها بانضباط مؤسسي، وبناء علاقاتنا بروح الشراكة طويلة الأمد. وغايتنا أن تصنع كل شركة نملكها، وكل مشروع نستثمر فيه، وكل شراكة نبنيها، قيمة حقيقية للمجموعة وللاقتصاد وللأسواق التي نعمل فيها.",
      ],
    },
  },
  {
    slug: "managing-director",
    name: { en: "Yahya Abu Najem", ar: "يحيى أبو نجم" },
    role: { en: "Group Managing Director", ar: "العضو المنتدب للمجموعة" },
    title: { en: "Group Managing Director’s message", ar: "كلمة العضو المنتدب للمجموعة" },
    photo: "images/leaders/managing-director.jpg",
    link: "https://www.yahyaabunajem.com/",
    excerpt: {
      en: "Agility, informed decision-making and disciplined execution: how we turn opportunities into results.",
      ar: "الرشاقة، واتخاذ القرار المستنير، والتنفيذ المنضبط: هكذا نحوّل الفرص إلى نتائج.",
    },
    quote: {
      en: "We are not simply looking for the next deal; we are building a platform capable of creating a continuous pipeline of successful investments.",
      ar: "لا نبحث عن الصفقة التالية فحسب، بل نبني منصة قادرة على توليد تدفق مستمر من الاستثمارات الناجحة.",
    },
    message: {
      en: [
        "The value of any investment opportunity begins with our ability to recognize its potential clearly, but it is only realized when we have the capabilities to turn that potential into tangible results.",
        "With this principle in mind, the executive management of Tam Holding Group is focused on building an investment group defined by agility, sound decision-making, and disciplined execution.",
        "We follow an integrated approach that begins with identifying opportunities across sectors and markets, followed by strategic, financial and operational assessment, risk analysis, and due diligence. This process leads to selecting the most suitable structure for an acquisition, partnership, or investment. Then begins the most important stage after the investment is made: value creation. At this stage, we focus on optimizing business models, strengthening management capabilities, improving operational efficiency, building strategic partnerships, identifying synergies among Group companies, and opening new markets and business channels.",
        "We believe that major opportunities don’t always need to be pursued independently. Therefore, partnerships with investment groups, specialized companies, and investors in Qatar and internationally form a core part of our growth model.",
        "Our ambition is for Tam Holding Group to be a flexible and trusted partner that moves swiftly when opportunities are clear, exercises discipline when risks call for caution, and places long-term interests at the heart of every investment relationship it builds.",
        "As the Group continues to expand, our execution priorities will remain focused on three interconnected pillars: growth, integration, and efficiency. This means growing our companies and markets, integrating the Group’s resources and opportunities, and maximizing the value of every riyal invested, every resource deployed, and every investment decision made.",
      ],
      ar: [
        "تبدأ قيمة أي فرصة استثمارية من قدرتنا على رؤيتها بوضوح، لكنها لا تتحقق إلا عندما نمتلك القدرة على تحويلها إلى نتائج.",
        "ومن هذا المنطلق، تركز الإدارة التنفيذية في تم القابضة على بناء مجموعة استثمارية تتميز بسرعة الحركة، ودقة القرار، والانضباط في التنفيذ.",
        "نعمل وفق منهج متكامل يبدأ برصد الفرص والقطاعات والأسواق، ثم التقييم الاستراتيجي والمالي والتشغيلي، ودراسة المخاطر والعناية الواجبة، وصولًا إلى اختيار أفضل هيكل للاستحواذ أو الشراكة أو الاستثمار، ثم تبدأ المرحلة الأهم: مرحلة صناعة القيمة بعد الاستثمار. في هذه المرحلة نركز على تحسين نماذج الأعمال، وتطوير الإدارة، ورفع الكفاءة التشغيلية، وبناء الشراكات، وإيجاد فرص التكامل بين شركات المجموعة، وفتح أسواق وقنوات أعمال جديدة.",
        "ونرى أن الفرص الكبرى لا يجب أن تُبنى بصورة منفردة؛ ولذلك تمثل الشراكات مع المجموعات الاستثمارية والشركات المتخصصة والمستثمرين داخل دولة قطر وخارجها جزءًا رئيسيًا من نموذجنا للنمو.",
        "نسعى إلى أن تكون تم القابضة شريكًا مرنًا وموثوقًا: نتحرك بسرعة عندما تكون الفرصة واضحة، ونمارس الانضباط عندما تستدعي المخاطر التريث، ونضع المصالح طويلة الأمد في قلب كل علاقة استثمارية نبنيها.",
        "ومع توسع المجموعة، سيكون تركيزنا التنفيذي منصبًا على ثلاثة محاور مترابطة: النمو، والتكامل، والكفاءة. نمو شركاتنا وأسواقنا، وتكامل موارد المجموعة وفرصها، ورفع كفاءة كل ريال وكل مورد وكل قرار استثماري.",
      ],
    },
  },
  {
    slug: "advisory-board",
    name: { en: "Prof. Dr. Samir Abdelaziz", ar: "د. سمير عبد العزيز" },
    role: {
      en: "Chairman of the Advisory Board · Chairman of the Board, GovernValu Management Consultancy",
      ar: "رئيس الهيئة الاستشارية · رئيس مجلس إدارة جوفرن فاليو للاستشارات الإدارية",
    },
    title: { en: "Advisory Board Chairman’s message", ar: "كلمة رئيس الهيئة الاستشارية" },
    photo: "images/leaders/advisory-board.jpg",
    excerpt: {
      en: "Governance, risk management and compliance as tools for creating value, not merely regulatory requirements.",
      ar: "الحوكمة وإدارة المخاطر والامتثال أدوات لصناعة القيمة، لا مجرد متطلبات تنظيمية.",
    },
    quote: {
      en: "Ambition without governance can become risk, while governance without ambition can become bureaucracy.",
      ar: "الطموح بلا حوكمة قد يتحول إلى مخاطرة، والحوكمة بلا طموح قد تتحول إلى بيروقراطية.",
    },
    message: {
      en: [
        "As investment groups expand, the question that must come before growth becomes increasingly important: how do we protect that growth and ensure its sustainability?",
        "At Tam Holding Group, we view governance, risk management, and compliance as tools for creating value, rather than merely regulatory requirements. A group expanding across different sectors, markets, and companies requires a clear framework for decision-making, the allocation of authority, performance measurement, risk management, capital protection, management accountability, and ensuring that accurate information reaches decision-makers at the right time.",
        "With this in mind, the Advisory Board, in collaboration with GovernValu Management Consultancy, supports the Group in building and enabling an integrated institutional framework covering governance, compliance, risk management, investor relations, banking relations, institutional performance measurement and monitoring, as well as developing frameworks and policies that support decision-making across the Group and its subsidiaries.",
        "We also place strong emphasis on the relationship between strategy and performance. An ambitious strategy has little value unless it is translated into clear objectives, measurable indicators, defined responsibilities, regular reviews, and tangible results.",
        "Our advisory role is not to slow down decision-making through additional procedures, but to enhance the quality of decisions, surround growth with institutional frameworks that protect and sustain it, and help management and shareholders gain greater clarity on both opportunities and risks.",
        "In a rapidly changing business environment, true success becomes a combination of ambition, agility, and discipline. Institutional excellence emerges when ambition and governance are brought together.",
      ],
      ar: [
        "مع توسع المجموعات الاستثمارية، تتزايد أهمية السؤال الذي ينبغي أن يسبق النمو: كيف نحمي هذا النمو ونضمن استدامته؟",
        "وفي مجموعة تم القابضة، ننظر إلى الحوكمة وإدارة المخاطر والامتثال باعتبارها أدوات لصناعة القيمة، لا مجرد متطلبات تنظيمية. فالمجموعة التي تتوسع عبر قطاعات وأسواق وشركات مختلفة تحتاج إلى إطار واضح لاتخاذ القرار، وتوزيع الصلاحيات، وقياس الأداء، وإدارة المخاطر، وحماية رأس المال، ومساءلة الإدارة، وضمان وصول المعلومات الدقيقة إلى صناع القرار في الوقت المناسب.",
        "ومن هذا المنطلق، تدعم الهيئة الاستشارية، بالتعاون مع جوفرن فاليو للاستشارات الإدارية، المجموعة في بناء وتفعيل إطار مؤسسي متكامل يشمل الحوكمة، والامتثال، وإدارة المخاطر، وعلاقات المستثمرين، والعلاقات المصرفية، وقياس الأداء المؤسسي ومتابعته، إلى جانب تطوير الأطر والسياسات الداعمة لاتخاذ القرار على مستوى المجموعة وشركاتها التابعة.",
        "كما نولي اهتمامًا بالغًا للعلاقة بين الاستراتيجية والأداء؛ فالاستراتيجية الطموحة تبقى محدودة القيمة ما لم تُترجم إلى أهداف واضحة، ومؤشرات قابلة للقياس، ومسؤوليات محددة، ومراجعات دورية، ونتائج ملموسة.",
        "ودورنا الاستشاري ليس إبطاء اتخاذ القرار بمزيد من الإجراءات، بل الارتقاء بجودة القرارات، وإحاطة النمو بأطر مؤسسية تحميه وتكفل استدامته، ومساعدة الإدارة والمساهمين على رؤية الفرص والمخاطر بقدر أكبر من الوضوح.",
        "وفي بيئة أعمال سريعة التغير، يغدو النجاح الحقيقي مزيجًا من الطموح والرشاقة والانضباط. أما التميز المؤسسي فينبثق من الجمع بين الطموح والحوكمة.",
      ],
    },
  },
];

const partners = [
  { name: "Al Sharqi Holding", logo: "al-sharqi-holding.webp", featured: true },
  { name: "Mr. Valet Parking Solution", logo: "mr-valet.webp", featured: true },
  { name: "Trot Almemariya", logo: "trot-almemariya.webp" },
  { name: "AQarForYou", logo: "aqarforyou.webp", darkLogo: true },
  { name: "Infinity Hospitality, a member of Al Sharqi Holding", logo: "infinity-hospitality.webp" },
  { name: "Ayesh Real Estate Brokerage", logo: "ayesh-real-estate.webp", darkLogo: true },
  { name: "Integrated Engagement Communication", logo: "integrated-engagement-communication.webp" },
  { name: "GovernValu Investment & Consulting", logo: "governvalu.webp", darkLogo: true },
  { name: "Alwathna Holding", logo: "alwathna-holding.webp" },
  { name: "Qatar High Speed Group", logo: "qatar-high-speed-group.webp", darkLogo: true },
  { name: "Hi Wash", logo: "hi-wash.webp" },
  { name: "World Gate", logo: "world-gate.webp", darkLogo: true },
].map((p, i) => ({ ...p, logo: `images/partners/${p.logo}`, order: i }));

const sectors = [
  {
    slug: "oil-gas", icon: "flame", company: "tam-oil-gas",
    name: { en: "Oil & Gas Services", ar: "خدمات النفط والغاز" },
    text: {
      en: "Integrated solutions for the integrity and efficiency of oil assets: tank cleaning, treatment, maintenance and rehabilitation, with technical and environmental support.",
      ar: "حلول وخدمات تقنية وتشغيلية مرتبطة بقطاع الطاقة والأصول النفطية.",
    },
  },
  {
    slug: "real-estate", icon: "building", company: "tam-real-estate",
    name: { en: "Real Estate", ar: "الاستثمار والتطوير العقاري" },
    text: {
      en: "Real estate investment and development, brokerage, leasing and asset management that turn property into productive, well-run assets.",
      ar: "الوساطة والتسويق، وإدارة وتشغيل وتطوير الفرص والأصول العقارية.",
    },
  },
  {
    slug: "food-security", icon: "wheat", company: "",
    name: { en: "Food Security", ar: "الأمن الغذائي" },
    text: {
      en: "Investment in opportunities that strengthen the resilience and sustainability of food supply in Qatar and the region.",
      ar: "دراسة وتطوير فرص استثمارية تعزز كفاءة سلاسل الغذاء والإنتاج والتوزيع واستدامتها.",
    },
  },
  {
    slug: "technology-ai", icon: "chip", company: "saynd-tech",
    name: { en: "Technology & Artificial Intelligence", ar: "التكنولوجيا والذكاء الاصطناعي" },
    text: {
      en: "Software, applications, data analytics, automation and AI solutions for the public and private sectors.",
      ar: "البرمجيات والمنصات والتحول الرقمي والذكاء الاصطناعي والتقنيات الناشئة.",
    },
  },
  {
    slug: "public-services", icon: "people", company: "cleany",
    name: { en: "Public Services", ar: "الخدمات العامة وإدارة المرافق" },
    text: {
      en: "Public services and facility management: cleaning, maintenance and operational support for institutions, facilities and projects.",
      ar: "الصيانة والنظافة وإدارة الخدمات والدعم التشغيلي للمؤسسات والمشروعات.",
    },
  },
  {
    slug: "fintech", icon: "card", company: "",
    name: { en: "Financial Technology", ar: "التكنولوجيا المالية" },
    text: {
      en: "Digital financial solutions that make payments, investment and financial services faster, safer and more accessible.",
      ar: "دراسة وتطوير حلول ومشروعات تقنية تخدم القطاع المالي، وفق التراخيص والموافقات التنظيمية الواجبة.",
    },
  },
  {
    slug: "investment", icon: "chart", company: "zayam-investment",
    name: { en: "Investment Development & Management", ar: "تطوير وإدارة الاستثمارات" },
    text: {
      en: "Identifying, developing and managing investment opportunities and portfolios that build sustainable long-term value.",
      ar: "تطوير الفرص والمحافظ والمشروعات الاستثمارية للمجموعة، وإدارة دورة الاستثمار ضمن الأنشطة والأطر القانونية المصرّح بها.",
    },
  },
  {
    slug: "creative", icon: "palette", company: "tam-creative",
    name: { en: "Creative Industries", ar: "الصناعات الإبداعية" },
    text: {
      en: "Visual identity, creative production, digital marketing and communications for brands, organizations and projects.",
      ar: "الهوية والتصميم والإنتاج الفني والتسويق والاتصال والمحتوى.",
    },
  },
  {
    slug: "future", icon: "bulb", company: "",
    name: { en: "Future Opportunities", ar: "فرص مستقبلية" },
    text: {
      en: "Emerging, future-focused sectors where the Group sees real feasibility and room to build scalable businesses.",
      ar: "نظل منفتحين على القطاعات التي تتمتع بجدوى عالية وتكامل استراتيجي مع محفظة المجموعة.",
    },
  },
];

module.exports = {
  companies: companies.map((c, i) => ({ ...c, order: i })),
  leaders: leaders.map((l, i) => ({ ...l, order: i })),
  partners,
  sectors: sectors.map((s, i) => ({ ...s, order: i })),
};
