// Articles and gallery albums, from the official tamholdinggroup.com data.

const articles = [
  {
    slug: "strategic-direction",
    kind: { en: "Strategy", ar: "الاستراتيجية" },
    title: { en: "Strategic direction", ar: "التوجه الاستراتيجي" },
    excerpt: {
      en: "Our philosophy is value before scale: we invest where there is a real opportunity, and where we can turn it into sustainable value.",
      ar: "فلسفتنا هي القيمة قبل الحجم: نستثمر حيث توجد فرصة حقيقية، وحيث نمتلك القدرة على تحويلها إلى قيمة مستدامة.",
    },
    lead: {
      en: "The philosophy, vision and values that guide how Tam Holding Group invests and builds.",
      ar: "الفلسفة والرؤية والقيم التي توجّه نهج مجموعة تم القابضة في الاستثمار وبناء الأعمال.",
    },
    image: "images/site/about-room.jpg",
    blocks: {
      en: [
        { h: "Our philosophy: value before scale" },
        { p: "At Tam Holding Group, we do not measure success by the number of companies we own or the projects we enter, but by the value we are able to create and add to every investment. We therefore seek opportunities where we can make a meaningful difference through capital, management, technology, governance, strategic partnerships, and access to markets." },
        { p: "Our investment philosophy is simple in principle yet deep in execution:" },
        { quote: "We invest where there is a real opportunity, and where we have the ability to transform that opportunity into sustainable value." },
        { p: "We believe that capital alone does not build great companies. Great companies are built through the integration of the right vision, effective management, financial discipline, sound governance, innovation, and the ability to execute." },
        { h: "Our vision" },
        { p: "To be a leading Qatari investment platform focused on building, acquiring, and developing high-potential companies and ventures, while creating sustainable economic value that extends from the State of Qatar to selected regional and international markets." },
        { h: "Our values" },
        {
          cards: [
            ["Integrity", "We base our decisions and relationships on honesty, transparency, and professional responsibility."],
            ["Governance", "We believe that clear authority, accountability, effective oversight, and institutional decision-making are essential to protecting investments and sustaining growth."],
            ["Value creation", "We continuously seek the economic, operational, and strategic value that can be added to every company or venture."],
            ["Excellence", "We set high standards for performance and strive to deliver results that go beyond conventional business expectations."],
            ["Partnership", "We believe sustainable growth is best achieved through long-term relationships that create balanced value for all parties."],
            ["Innovation", "We embrace solutions, technologies, and business models that enable our companies to compete in the markets of the future."],
          ],
        },
      ],
      ar: [
        { h: "فلسفتنا: القيمة قبل الحجم" },
        { p: "لا نقيس النجاح في مجموعة تم القابضة بعدد الشركات التي نملكها أو المشروعات التي ندخلها، بل بالقيمة التي نستطيع صناعتها وإضافتها إلى كل استثمار. ولذلك نبحث عن الفرص التي يمكننا أن نحدث فيها فرقًا ملموسًا من خلال رأس المال، والإدارة، والتكنولوجيا، والحوكمة، والشراكات الاستراتيجية، والنفاذ إلى الأسواق." },
        { p: "وفلسفتنا الاستثمارية بسيطة في مبدئها، عميقة في تطبيقها:" },
        { quote: "نستثمر حيث توجد فرصة حقيقية، وحيث نمتلك القدرة على تحويل هذه الفرصة إلى قيمة مستدامة." },
        { p: "ونؤمن بأن رأس المال وحده لا يبني شركات عظيمة؛ فالشركات العظيمة تُبنى بتكامل الرؤية الصائبة، والإدارة الفاعلة، والانضباط المالي، والحوكمة الرشيدة، والابتكار، والقدرة على التنفيذ." },
        { h: "رؤيتنا" },
        { p: "أن نكون منصة استثمارية قطرية رائدة في بناء واستحواذ وتطوير الشركات والمشروعات عالية الإمكانات، وصناعة قيمة اقتصادية مستدامة تمتد من دولة قطر إلى الأسواق الإقليمية والدولية المختارة." },
        { h: "قيمنا" },
        {
          cards: [
            ["النزاهة", "نبني قراراتنا وعلاقاتنا على الصدق والشفافية والمسؤولية المهنية."],
            ["الحوكمة", "نؤمن بأن وضوح الصلاحيات، والمساءلة، والرقابة الفاعلة، واتخاذ القرار على أسس مؤسسية، عناصر جوهرية لحماية الاستثمارات واستدامة النمو."],
            ["صناعة القيمة", "نبحث باستمرار عن القيمة الاقتصادية والتشغيلية والاستراتيجية التي يمكن إضافتها إلى كل شركة أو مشروع."],
            ["التميز", "نضع معايير عالية للأداء، ونسعى إلى تحقيق نتائج تتجاوز التوقعات المألوفة في عالم الأعمال."],
            ["الشراكة", "نؤمن بأن النمو المستدام يتحقق على أفضل وجه عبر علاقات طويلة الأمد تصنع قيمة متوازنة لجميع الأطراف."],
            ["الابتكار", "نتبنى الحلول والتقنيات ونماذج الأعمال التي تمكّن شركاتنا من المنافسة في أسواق المستقبل."],
          ],
        },
      ],
    },
  },
  {
    slug: "strategic-objectives",
    kind: { en: "Strategy", ar: "الاستراتيجية" },
    title: { en: "Our strategic objectives", ar: "أهدافنا الاستراتيجية" },
    excerpt: {
      en: "Twelve objectives that guide how the Group builds its portfolio, partnerships, people and performance.",
      ar: "اثنا عشر هدفًا توجّه المجموعة في بناء محفظتها وشراكاتها وكوادرها وأدائها.",
    },
    lead: {
      en: "Twelve objectives that connect the Group’s strategy with execution across every company.",
      ar: "اثنا عشر هدفًا تربط استراتيجية المجموعة بالتنفيذ في كل شركة من شركاتها.",
    },
    image: "images/site/hero-poster.jpg",
    blocks: {
      en: [
        {
          ol: [
            "Build a diversified portfolio of companies and investments capable of achieving sustainable growth and creating long-term value.",
            "Develop the Group’s position as a trusted Qatari platform for acquisitions, business building, and investment partnerships.",
            "Pursue disciplined expansion across strategic priority sectors, particularly energy, real estate, food security, technology and artificial intelligence, and services.",
            "Strengthen the competitiveness of portfolio companies through governance, institutional transformation, digitalization, and improved operational efficiency.",
            "Build genuine integration across the Group’s companies, enabling the exchange of clients, expertise, resources, technology, and opportunities.",
            "Establish strategic alliances with leading companies, investment groups, and technology firms within Qatar and internationally.",
            "Build strong financing channels and banking and investment relationships to support the Group’s expansion and projects on disciplined financial foundations.",
            "Develop human capital and attract leaders and talent capable of managing the Group’s companies to high performance standards.",
            "Expand into GCC markets and selected regional and international markets based on clear assessments of risk and return.",
            "Integrate risk management, compliance, and sustainability into investment and operational decision-making.",
            "Establish a unified performance measurement framework that connects strategy with execution and results across the Group and its subsidiaries.",
            "Achieve growth while preserving the Group’s Qatari identity, while maintaining the ability to compete and operate according to international standards.",
          ],
        },
      ],
      ar: [
        {
          ol: [
            "بناء محفظة متنوعة من الشركات والاستثمارات القادرة على تحقيق نمو مستدام وصناعة قيمة طويلة الأمد.",
            "ترسيخ مكانة المجموعة بوصفها منصة قطرية موثوقة للاستحواذ وبناء الأعمال والشراكات الاستثمارية.",
            "التوسع المنضبط في القطاعات الاستراتيجية ذات الأولوية، ولا سيما الطاقة، والعقارات، والأمن الغذائي، والتكنولوجيا والذكاء الاصطناعي، والخدمات.",
            "تعزيز القدرة التنافسية لشركات المحفظة من خلال الحوكمة، والتحول المؤسسي، والتحول الرقمي، ورفع الكفاءة التشغيلية.",
            "بناء تكامل حقيقي بين شركات المجموعة، بما يتيح تبادل العملاء والخبرات والموارد والتقنيات والفرص.",
            "إقامة تحالفات استراتيجية مع شركات رائدة ومجموعات استثمارية وشركات تكنولوجية في دولة قطر وعلى الصعيد الدولي.",
            "بناء قنوات تمويل قوية وعلاقات مصرفية واستثمارية راسخة تدعم توسع المجموعة ومشروعاتها على أسس مالية منضبطة.",
            "تنمية رأس المال البشري، واستقطاب القيادات والكفاءات القادرة على إدارة شركات المجموعة وفق معايير أداء عالية.",
            "التوسع في أسواق دول مجلس التعاون الخليجي والأسواق الإقليمية والدولية المختارة، استنادًا إلى تقييمات واضحة للمخاطر والعوائد.",
            "دمج إدارة المخاطر والامتثال والاستدامة في عملية اتخاذ القرارات الاستثمارية والتشغيلية.",
            "اعتماد إطار موحد لقياس الأداء يربط الاستراتيجية بالتنفيذ والنتائج على مستوى المجموعة وشركاتها التابعة.",
            "تحقيق النمو مع الحفاظ على الهوية القطرية للمجموعة، وامتلاك القدرة على المنافسة والعمل وفق المعايير الدولية.",
          ],
        },
      ],
    },
  },
  {
    slug: "investment-orientation",
    kind: { en: "Investment", ar: "الاستثمار" },
    title: { en: "Investment orientation", ar: "التوجه الاستثماري" },
    excerpt: {
      en: "Business building, acquisition and value development, and strategic partnerships: the three ways the Group invests.",
      ar: "بناء الأعمال، والاستحواذ وتطوير القيمة، والشراكات الاستراتيجية: المسارات الثلاثة التي تستثمر من خلالها المجموعة.",
    },
    lead: {
      en: "How the Group builds, acquires and partners, and where it intends to grow.",
      ar: "كيف تبني المجموعة الأعمال وتستحوذ على الشركات وتعقد الشراكات، وأين تتطلع إلى النمو.",
    },
    image: "images/projects/wukair-walk.jpg",
    blocks: {
      en: [
        { h: "Three ways we invest" },
        {
          cards: [
            ["Business building", "Establishing new companies and ventures in sectors with promising opportunities, while developing scalable and sustainable business models."],
            ["Acquisition & value development", "Identifying established companies and ventures with genuine growth potential, acquiring them or entering into strategic investments, and subsequently enhancing their performance and maximizing their value."],
            ["Strategic partnerships & alliances", "Building strategic cooperation, investment, and technology relationships with local, regional, and international business groups, companies, and institutions, enabling the integration of resources and expertise while providing access to new markets, technologies, and opportunities."],
          ],
        },
        { h: "A multi-sector portfolio" },
        { p: "The Group operates through a diversified multi-sector investment portfolio covering oil and gas services, real estate, food security, technology and artificial intelligence, public services, fintech, investment development, the creative economy, and other fields that align with the Group’s approved investment criteria." },
        { h: "From Qatar to the region" },
        { p: "From Qatar, Tam Holding aims to build a gradual presence across the GCC and MENA markets, alongside selected international markets, following an approach based on thorough evaluation, local partnerships, prudent risk management, and long-term economic viability." },
        { quote: "Our ambition is not simply to build a larger group, but to build a better one: more efficient, more integrated, and more capable of creating sustainable value." },
      ],
      ar: [
        { h: "ثلاثة مسارات نستثمر من خلالها" },
        {
          cards: [
            ["بناء الأعمال", "تأسيس شركات ومشروعات جديدة في القطاعات ذات الفرص الواعدة، مع تطوير نماذج أعمال قابلة للتوسع والاستدامة."],
            ["الاستحواذ وتطوير القيمة", "تحديد الشركات والمشروعات القائمة التي تمتلك إمكانات نمو حقيقية، والاستحواذ عليها أو الدخول فيها باستثمارات استراتيجية، ثم الارتقاء بأدائها وتعظيم قيمتها."],
            ["الشراكات والتحالفات الاستراتيجية", "بناء علاقات تعاون استراتيجي واستثماري وتقني مع مجموعات الأعمال والشركات والمؤسسات المحلية والإقليمية والدولية، بما يتيح تكامل الموارد والخبرات، ويوفر النفاذ إلى أسواق وتقنيات وفرص جديدة."],
          ],
        },
        { h: "محفظة متعددة القطاعات" },
        { p: "تعمل المجموعة من خلال محفظة استثمارية متنوعة ومتعددة القطاعات، تشمل خدمات النفط والغاز، والعقارات، والأمن الغذائي، والتكنولوجيا والذكاء الاصطناعي، والخدمات العامة، والتكنولوجيا المالية، والتطوير الاستثماري، والاقتصاد الإبداعي، وغيرها من المجالات التي تتوافق مع معايير الاستثمار المعتمدة لدى المجموعة." },
        { h: "من قطر إلى المنطقة" },
        { p: "تسعى تم القابضة، انطلاقًا من دولة قطر، إلى بناء حضور تدريجي في أسواق دول مجلس التعاون الخليجي ومنطقة الشرق الأوسط وشمال أفريقيا، إلى جانب أسواق دولية مختارة، وفق نهج يقوم على التقييم المعمق، والشراكات المحلية، والإدارة الحصيفة للمخاطر، والجدوى الاقتصادية طويلة الأمد." },
        { quote: "لا يقتصر طموحنا على بناء مجموعة أكبر، بل يتجاوزه إلى بناء مجموعة أفضل: أكثر كفاءة، وأكثر تكاملًا، وأقدر على صناعة القيمة المستدامة." },
      ],
    },
  },
];

const albums = [
  {
    slug: "brand-film",
    title: { en: "Brand film", ar: "الفيلم التعريفي" },
    text: { en: "The TAM Holding Group film.", ar: "الفيلم التعريفي لمجموعة تم القابضة." },
    cover: "images/site/hero-poster.jpg",
    items: [
      {
        type: "video",
        src: "media/tam-film-1080.mp4",
        poster: "images/site/hero-poster.jpg",
        caption: { en: "TAM Holding Group", ar: "مجموعة تم القابضة" },
      },
    ],
  },
  {
    slug: "wukair-walk",
    title: { en: "Al Wukair Walk", ar: "الوكير ووك" },
    text: { en: "The flagship development managed and leased by Tam Real Estate.", ar: "المشروع الرائد الذي تديره وتؤجره تم العقارية." },
    cover: "images/projects/wukair-walk.jpg",
    items: [
      { src: "images/projects/wukair-walk.jpg", caption: { en: "Al Wukair Walk, Al Wukair", ar: "الوكير ووك، الوكير" } },
      { src: "images/companies/tam-real-estate.jpg", caption: { en: "Tam Real Estate", ar: "تم العقارية" } },
      { src: "images/gallery/residential-living.jpg", caption: { en: "Residential living", ar: "الحياة السكنية" } },
    ],
  },
  {
    slug: "group-offices",
    title: { en: "Our offices", ar: "مكاتبنا" },
    text: { en: "Marina Twin Towers, Lusail Marina.", ar: "مارينا توين تاورز، لوسيل مارينا." },
    cover: "images/site/about-room.jpg",
    items: [
      { src: "images/site/about-room.jpg", caption: { en: "The Group's boardroom", ar: "قاعة اجتماعات المجموعة" } },
      { src: "images/site/hero-poster.jpg", caption: { en: "Lusail skyline", ar: "أفق لوسيل" } },
    ],
  },
  {
    slug: "group-companies",
    title: { en: "Group companies", ar: "شركات المجموعة" },
    text: { en: "The six subsidiaries at work.", ar: "الشركات التابعة الست في الميدان." },
    cover: "images/companies/saynd-tech.jpg",
    items: [
      { src: "images/companies/tam-oil-gas.jpg", caption: { en: "Tam Oil & Gas Services", ar: "تم لخدمات النفط والغاز" } },
      { src: "images/companies/saynd-tech.jpg", caption: { en: "Sayndtech", ar: "سايند تك" } },
      { src: "images/companies/cleany.jpg", caption: { en: "Cleany", ar: "كليني" } },
      { src: "images/companies/zayam-investment.jpg", caption: { en: "Zayam Investment", ar: "زايام للاستثمار" } },
      { src: "images/companies/tam-creative.png", caption: { en: "Tam Creativity", ar: "تم للإبداع" } },
    ],
  },
];

module.exports = {
  articles: articles.map((a, i) => ({ ...a, order: i })),
  albums: albums.map((a, i) => ({ ...a, order: i })),
};
