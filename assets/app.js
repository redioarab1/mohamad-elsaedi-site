/* Mohamad Elsaedi — språkbyte, mobilmeny och CV-utskrift */

const translations = {
  sv: {
    "nav.role": "Personlig assistent & utvecklare",
    "nav.about": "Om mig",
    "nav.skills": "Kompetens",
    "nav.exp": "Erfarenhet",
    "nav.games": "Spel",
    "nav.cv": "CV",
    "nav.contact": "Kontakt",

    "hero.badge": "Personlig assistent · 10+ års erfarenhet",
    "hero.title": "Personlig assistent med <em>hjärta för människor</em> och sinne för teknik",
    "hero.lead": "Över 10 års erfarenhet av personlig omvårdnad, vardagsstöd och delegerade hälso- och sjukvårdsuppgifter. Jag arbetar alltid med brukarens trygghet, självbestämmande och livskvalitet i fokus — och bygger spel och digitala verktyg vid sidan om.",
    "hero.btnCv": "Ladda ner CV som PDF",
    "hero.btnGame": "Se mitt spel",
    "hero.btnContact": "Kontakta mig",

    "stat1.v": "Malmö",
    "stat1.l": "Bas i Skåne",
    "stat2.v": "10+ år",
    "stat2.l": "Inom omsorg",
    "stat3.v": "Svenska · Arabiska",
    "stat3.l": "Två arbetsspråk",

    "profile.role": "Personlig assistent & utvecklare",
    "profile.loc": "Plats",
    "profile.locV": "Malmö, Sverige",
    "profile.exp": "Erfarenhet",
    "profile.expV": "Sedan 2015",
    "profile.lang": "Språk",
    "profile.langV": "Svenska · Arabiska",
    "profile.avail": "Tillgänglighet",
    "profile.availV": "Öppen för uppdrag",

    "about.kicker": "Om mig",
    "about.title": "Engagerad, ansvarsfull och erfaren",
    "about.p1": "Jag har arbetat som personlig assistent sedan 2015 och har under åren byggt en bred kompetens inom personlig omvårdnad, vardagsstöd och delegerade hälso- och sjukvårdsuppgifter. Mötet med människor med olika funktionsvariationer har lärt mig att läsa behov snabbt och att anpassa mig utan att tappa kvaliteten.",
    "about.p2": "Jag är flexibel och arbetar gärna i Malmö, Lund och övriga Skåne län. Utöver omsorgsarbetet har jag ett stort intresse för webbutveckling, programmering och AI — där jag bland annat har designat och byggt ett eget mobilspel.",
    "about.hlTitle": "Det här får du",
    "about.hl1": "Tio års sammanhängande erfarenhet av personlig assistans enligt LSS.",
    "about.hl2": "Trygghet i delegerade uppgifter och noggrann dokumentation.",
    "about.hl3": "Lugn, lyhördhet och tydlig kommunikation — på svenska och arabiska.",

    "skills.kicker": "Kompetens",
    "skills.title": "Det jag gör varje dag",
    "skills.intro": "Praktisk omsorg, medicinska uppgifter och administration — samlat i en och samma roll, med brukarens behov som riktning.",
    "sk1.t": "Omsorg & vård",
    "sk1.d": "Arbete enligt LSS, personlig omvårdnad och basal vårdhygien i vardagen.",
    "sk2.t": "Medicinska uppgifter",
    "sk2.d": "Erfarenhet av halvmedicinska insatser och delegerade hälso- och sjukvårdsuppgifter.",
    "sk3.t": "Personliga egenskaper",
    "sk3.d": "Lyhörd, empatisk, stresstålig och ansvarsfull — även i oväntade situationer.",
    "sk4.t": "Arbetssätt",
    "sk4.d": "Självständig och trygg i beslutsfattande, med nära samarbete med brukare, anhöriga och kollegor.",
    "sk5.t": "Dokumentation",
    "sk5.d": "God vana vid dokumentation, rapportering och att följa upp insatser strukturerat.",
    "sk6.t": "IT & teknik",
    "sk6.d": "Webbutveckling, programmering och pågående utveckling inom artificiell intelligens.",

    "exp.kicker": "Erfarenhet",
    "exp.title": "Ett uppdrag, tio år av kontinuitet",
    "exp.intro": "Lång erfarenhet hos samma arbetsgivare — det säger något om pålitlighet, relationer och arbetsglädje.",
    "tl.role": "Personlig assistent",
    "tl.org": "Mera Assistans AB · Malmö",
    "tl.period": "Feb 2015 – pågående",
    "tl.l1": "Stödjer personer med funktionsnedsättning i deras dagliga liv med fokus på självständighet och trygghet.",
    "tl.l2": "Utför personlig omvårdnad, hushållssysslor och socialt stöd enligt LSS.",
    "tl.l3": "Ansvarar för halvmedicinska arbetsuppgifter efter delegering samt säkerställer god hygien och omsorg.",
    "tl.l4": "Arbetar flexibelt, lyhört och professionellt i samarbete med brukare, anhöriga och kollegor.",
    "chips.title": "Erfarenhet av funktionsvariationer",
    "chip1": "Cancer",
    "chip2": "CP-skada",
    "chip3": "Demens",
    "chip4": "Diabetes",
    "chip5": "Förlamning",
    "chip6": "Icke-verbal kommunikation",
    "chip7": "Ryggmärgsbråck / ryggmärgsskada",
    "chip8": "Utvecklingsstörning",

    "edu.kicker": "Utbildning",
    "edu.title": "Grund och fortsatt lärande",
    "edu1.t": "SFI — Svenska för invandrare, kurs B",
    "edu1.org": "Komvux Södervärn, Malmö",
    "edu1.period": "Januari 2015 – Juni 2015",
    "edu1.d": "Utbildning i svenska med fokus på vardaglig och yrkesmässig kommunikation.",
    "edu2.t": "Programmering, webb & AI",
    "edu2.org": "Självstudier och egna projekt",
    "edu2.period": "Pågående",
    "edu2.d": "Kunskaper i flera programmeringsspråk, webbutveckling och pågående arbete med AI-drivna verktyg.",

    "game.kicker": "Spel & digitala projekt",
    "game.heading": "Spel jag har designat och byggt",
    "game.intro": "Vid sidan av omsorgsarbetet designar och programmerar jag. Spelet nedan är byggt från grunden för mobil — design, kod och balans är mitt eget arbete.",
    "game.eyebrow": "Egenutvecklat mobilspel",
    "game.sub": "Realtidsstrategi för mobil — bygg din bas, värva din här och ta kommandot.",
    "gf1": "Flera fraktioner med egna enheter och superwapens.",
    "gf2": "Kampanj i fem rundor där överlevande enheter följer med vidare.",
    "gf3": "Survival-läge med oändliga vågor och sparat rekord.",
    "gf4": "2 mot 2 online, plus en katalog över alla kort.",
    "game.play": "Öppna spelet",
    "game.cards": "Se alla kort",
    "gs1.l": "Plattform:",
    "gs1.v": "Mobil, i webbläsaren",
    "gs2.l": "Läge:",
    "gs2.v": "En spelare & 2v2",
    "gs3.l": "Roll:",
    "gs3.v": "Design, kod, balans",

    "mini1.t": "PDF- & kataloggenerator",
    "mini1.d": "Python-verktyg som förvandlar produktdata och tidrapporter till tryckfärdiga kataloger och rapporter.",
    "mini2.t": "ArabiSmart — nyhetsapp på 3rb.se",
    "mini2.d": "AI-driven nyhetsapp för arabisktalande i Sverige: åtta källor, automatisk översättning och sammanfattning. FastAPI, React Native och MongoDB.",
    "mini3.t": "Flappy Bird — på arabiska",
    "mini3.d": "Ett komplett spel med RTL-gränssnitt, arabiska typsnitt och lokal resultatlista. Byggt i TypeScript.",
    "gh.more": "Se all kod på GitHub",

    "cv.kicker": "Meritförteckning",
    "cv.heading": "Mitt CV — redo att skickas",
    "cv.intro": "Allt en arbetsgivare behöver på en sida. Skriv ut eller spara som PDF med ett klick.",
    "cv.print": "Skriv ut / spara som PDF",
    "cv.tip": "Tips: välj ”Spara som PDF” i utskriftsdialogen.",
    "cv.role": "Personlig assistent · Malmö",
    "cv.addr": "Malmö — öppen för Malmö, Lund och övriga Skåne län",
    "cv.profileH": "Sammanfattning",
    "cv.profile": "Engagerad, ansvarsfull och erfaren personlig assistent med över 10 års yrkeserfarenhet inom omsorg och service. Har gedigen kompetens inom personlig omvårdnad, vardagsstöd samt delegerade hälso- och sjukvårdsuppgifter. Arbetar alltid med fokus på brukarens trygghet, självbestämmande och livskvalitet. Flexibel och öppen för arbete i Malmö, Lund samt övriga Skåne län.",
    "cv.expH": "Arbetslivserfarenhet",
    "cv.jobRole": "Personlig assistent",
    "cv.jobPeriod": "Februari 2015 – Pågående",
    "cv.jobOrg": "Mera Assistans AB, Malmö",
    "cv.j1": "Stödjer personer med funktionsnedsättning i deras dagliga liv med fokus på självständighet och trygghet.",
    "cv.j2": "Utför personlig omvårdnad, hushållssysslor samt socialt stöd enligt LSS.",
    "cv.j3": "Ansvarar för halvmedicinska arbetsuppgifter efter delegering samt säkerställer god hygien och omsorg.",
    "cv.j4": "Arbetar flexibelt, lyhört och professionellt i samarbete med brukare, anhöriga och kollegor.",
    "cv.eduH": "Utbildning",
    "cv.edu1": "SFI — Svenska för invandrare, kurs B",
    "cv.edu1Period": "2015",
    "cv.edu1Org": "Komvux Södervärn, Malmö",
    "cv.langH": "Språk",
    "cv.lang1": "Svenska — goda kunskaper (motsvarande SFI B)",
    "cv.lang2": "Arabiska — modersmål",
    "cv.skillH": "Kompetens",
    "tag2": "Personlig omvårdnad",
    "tag3": "Basal vårdhygien",
    "tag4": "Delegerade HSL-uppgifter",
    "tag5": "Dokumentation & rapportering",
    "tag6": "Webbutveckling",
    "tag7": "Programmering",
    "tag8": "AI-verktyg",
    "cv.otherH": "Övriga meriter",
    "cv.other": "Stort intresse för webbutveckling och programmering. Kunskaper i flera programmeringsspråk samt pågående utveckling inom artificiell intelligens (AI). Egenutvecklat mobilspel och automatiserade verktyg för rapporter och kataloger.",
    "cv.note": "Referenser lämnas på begäran.",

    "contact.kicker": "Kontakt",
    "contact.title": "Hör gärna av dig",
    "contact.intro": "Söker du en erfaren personlig assistent i Skåne, eller vill du prata spel och webb? Ring eller mejla — jag svarar.",
    "c.email": "E-post",
    "c.emailN": "Bäst för ansökningar och frågor",
    "c.phone": "Telefon",
    "c.phoneN": "Vardagar dagtid",
    "c.loc": "Plats",
    "c.locV": "Malmö, Sverige",
    "c.locN": "Malmö · Lund · Skåne",
    "c.ghN": "Kod, spel och experiment",

    "footer.rights": "Alla rättigheter förbehållna.",
    "footer.game": "Spel",
    "footer.cv": "CV",
    "footer.top": "Till toppen"
  },

  ar: {
    "nav.role": "مساعد شخصي ومطوّر",
    "nav.about": "نبذة عني",
    "nav.skills": "المهارات",
    "nav.exp": "الخبرة",
    "nav.games": "الألعاب",
    "nav.cv": "السيرة الذاتية",
    "nav.contact": "تواصل",

    "hero.badge": "مساعد شخصي · خبرة تتجاوز ١٠ سنوات",
    "hero.title": "مساعد شخصي <em>بقلبٍ مع الناس</em> وعقلٍ يحب التقنية",
    "hero.lead": "أكثر من عشر سنوات في الرعاية الشخصية والدعم اليومي والمهام الصحية المفوّضة. أعمل دائمًا على أن تكون طمأنينة المستخدم واستقلاليته وجودة حياته في المقدمة — وأطوّر الألعاب والأدوات الرقمية إلى جانب ذلك.",
    "hero.btnCv": "تحميل السيرة الذاتية PDF",
    "hero.btnGame": "شاهد لعبتي",
    "hero.btnContact": "تواصل معي",

    "stat1.v": "مالمو",
    "stat1.l": "في مقاطعة سكونا",
    "stat2.v": "١٠+ سنوات",
    "stat2.l": "في الرعاية",
    "stat3.v": "السويدية · العربية",
    "stat3.l": "لغتا عمل",

    "profile.role": "مساعد شخصي ومطوّر",
    "profile.loc": "الموقع",
    "profile.locV": "مالمو، السويد",
    "profile.exp": "الخبرة",
    "profile.expV": "منذ ٢٠١٥",
    "profile.lang": "اللغات",
    "profile.langV": "السويدية · العربية",
    "profile.avail": "التوفر",
    "profile.availV": "متاح للعمل",

    "about.kicker": "نبذة عني",
    "about.title": "ملتزم ومسؤول وصاحب خبرة",
    "about.p1": "أعمل مساعدًا شخصيًا منذ عام ٢٠١٥، وبنيت خلال هذه السنوات خبرة واسعة في الرعاية الشخصية والدعم اليومي والمهام الصحية المفوّضة. التعامل مع أشخاص ذوي إعاقات مختلفة علّمني قراءة الاحتياج بسرعة والتكيّف دون التضحية بالجودة.",
    "about.p2": "أنا مرن وأعمل بسهولة في مالمو ولوند وبقية مقاطعة سكونا. وإلى جانب عمل الرعاية، لديّ شغف كبير بتطوير الويب والبرمجة والذكاء الاصطناعي — وقد صمّمت وبنيت لعبتي الخاصة للهاتف.",
    "about.hlTitle": "ما أحضره معي",
    "about.hl1": "عشر سنوات متصلة من العمل في المساعدة الشخصية وفق قانون LSS.",
    "about.hl2": "ثقة في المهام المفوّضة وتوثيق دقيق.",
    "about.hl3": "هدوء وإنصات وتواصل واضح — بالسويدية والعربية.",

    "skills.kicker": "المهارات",
    "skills.title": "ما أقوم به كل يوم",
    "skills.intro": "رعاية عملية ومهام صحية وأعمال إدارية — في دور واحد، مع احتياج المستخدم كبوصلة.",
    "sk1.t": "الرعاية والخدمة",
    "sk1.d": "العمل وفق LSS، والرعاية الشخصية، ونظافة الرعاية الأساسية يوميًا.",
    "sk2.t": "المهام الصحية",
    "sk2.d": "خبرة في المهام الشبه طبية والمهام الصحية المفوّضة.",
    "sk3.t": "السمات الشخصية",
    "sk3.d": "منصت، متعاطف، يتحمّل الضغط، ومسؤول — حتى في المواقف غير المتوقعة.",
    "sk4.t": "طريقة العمل",
    "sk4.d": "مستقل وواثق في القرار، مع تعاون وثيق مع المستخدم والأهل والزملاء.",
    "sk5.t": "التوثيق",
    "sk5.d": "خبرة جيدة في التوثيق والتقارير ومتابعة الخطط بشكل منظم.",
    "sk6.t": "التقنية والحاسوب",
    "sk6.d": "تطوير الويب والبرمجة وتطوير مستمر في الذكاء الاصطناعي.",

    "exp.kicker": "الخبرة",
    "exp.title": "وظيفة واحدة، عشر سنوات من الاستمرارية",
    "exp.intro": "خبرة طويلة مع صاحب عمل واحد — وهذا يقول الكثير عن الموثوقية والعلاقات وحب العمل.",
    "tl.role": "مساعد شخصي",
    "tl.org": "Mera Assistans AB · مالمو",
    "tl.period": "فبراير ٢٠١٥ – حتى الآن",
    "tl.l1": "أدعم أشخاصًا ذوي إعاقة في حياتهم اليومية مع التركيز على الاستقلالية والطمأنينة.",
    "tl.l2": "أقوم بالرعاية الشخصية وأعمال المنزل والدعم الاجتماعي وفق LSS.",
    "tl.l3": "أتحمّل المهام الشبه طبية بعد التفويض، وأضمن نظافة ورعاية عالية.",
    "tl.l4": "أعمل بمرونة وإنصات ومهنية بالتعاون مع المستخدم والأهل والزملاء.",
    "chips.title": "خبرة مع حالات وظيفية",
    "chip1": "السرطان",
    "chip2": "إصابة الشلل الدماغي",
    "chip3": "الخرف",
    "chip4": "السكري",
    "chip5": "الشلل",
    "chip6": "التواصل غير اللفظي",
    "chip7": "السنسنة المشقوقة / إصابة النخاع الشوكي",
    "chip8": "الإعاقة الذهنية",

    "edu.kicker": "التعليم",
    "edu.title": "أساس وتعلّم مستمر",
    "edu1.t": "SFI — السويدية للمهاجرين، المستوى B",
    "edu1.org": "Komvux Södervärn، مالمو",
    "edu1.period": "يناير ٢٠١٥ – يونيو ٢٠١٥",
    "edu1.d": "دراسة السويدية مع التركيز على التواصل اليومي والمهني.",
    "edu2.t": "البرمجة وتطوير الويب والذكاء الاصطناعي",
    "edu2.org": "تعلّم ذاتي ومشاريع شخصية",
    "edu2.period": "مستمر",
    "edu2.d": "معرفة بعدة لغات برمجة وتطوير الويب وعمل مستمر على أدوات مدعومة بالذكاء الاصطناعي.",

    "game.kicker": "الألعاب والمشاريع الرقمية",
    "game.heading": "لعبة صمّمتها وبنيتها بنفسي",
    "game.intro": "إلى جانب عملي في الرعاية، أصمّم وأبرمج. اللعبة أدناه مبنية من الصفر للهاتف — التصميم والبرمجة والتوازن كلها من عملي.",
    "game.eyebrow": "لعبة هاتف من تطويري",
    "game.sub": "استراتيجية فورية للهاتف — ابنِ قاعدتك، جهّز جيشك، وتولَّ القيادة.",
    "gf1": "عدة فصائل، لكل منها وحداتها وسلاحها الخارق.",
    "gf2": "حملة من خمس جولات تنتقل فيها وحداتك الناجية معك.",
    "gf3": "نمط صمود بموجات لا تنتهي ونتيجة محفوظة.",
    "gf4": "أونلاين ٢ ضد ٢، مع كتالوج لكل البطاقات.",
    "game.play": "افتح اللعبة",
    "game.cards": "كل البطاقات",
    "gs1.l": "المنصة:",
    "gs1.v": "الهاتف عبر المتصفح",
    "gs2.l": "الأنماط:",
    "gs2.v": "لاعب واحد و٢ ضد ٢",
    "gs3.l": "دوري:",
    "gs3.v": "التصميم والبرمجة والتوازن",

    "mini1.t": "مولّد الكتالوجات وتقارير PDF",
    "mini1.d": "أداة بلغة Python تحوّل بيانات المنتجات وتقارير الساعات إلى كتالوجات وتقارير جاهزة للطباعة.",
    "mini2.t": "ArabiSmart — تطبيق أخبار على 3rb.se",
    "mini2.d": "تطبيق أخبار ذكي للناطقين بالعربية في السويد: ٨ مصادر، ترجمة وتلخيص تلقائي بالذكاء الاصطناعي. FastAPI وReact Native وMongoDB.",
    "mini3.t": "فلابي بيرد — بالعربية",
    "mini3.d": "لعبة كاملة بواجهة من اليمين إلى اليسار وخطوط عربية وقائمة نتائج محلية. مبنية بـ TypeScript.",
    "gh.more": "شاهد كل الكود على GitHub",

    "cv.kicker": "السيرة الذاتية",
    "cv.heading": "سيرتي الذاتية — جاهزة للإرسال",
    "cv.intro": "كل ما يحتاجه صاحب العمل في صفحة واحدة. اطبعها أو احفظها PDF بنقرة واحدة.",
    "cv.print": "اطبع / احفظ PDF",
    "cv.tip": "نصيحة: اختر «حفظ بصيغة PDF» في نافذة الطباعة.",
    "cv.role": "مساعد شخصي · مالمو",
    "cv.addr": "مالمو — متاح في مالمو ولوند وبقية مقاطعة سكونا",
    "cv.profileH": "الملخص",
    "cv.profile": "مساعد شخصي ملتزم ومسؤول وصاحب خبرة تتجاوز عشر سنوات في الرعاية والخدمة. يمتلك كفاءة راسخة في الرعاية الشخصية والدعم اليومي والمهام الصحية المفوّضة. يعمل دائمًا بتركيز على طمأنينة المستخدم واستقلاليته وجودة حياته. مرن ومتاح للعمل في مالمو ولوند وبقية مقاطعة سكونا.",
    "cv.expH": "الخبرة العملية",
    "cv.jobRole": "مساعد شخصي",
    "cv.jobPeriod": "فبراير ٢٠١٥ – حتى الآن",
    "cv.jobOrg": "Mera Assistans AB، مالمو",
    "cv.j1": "أدعم أشخاصًا ذوي إعاقة في حياتهم اليومية مع التركيز على الاستقلالية والطمأنينة.",
    "cv.j2": "أقوم بالرعاية الشخصية وأعمال المنزل والدعم الاجتماعي وفق LSS.",
    "cv.j3": "أتحمّل المهام الشبه طبية بعد التفويض، وأضمن نظافة ورعاية عالية.",
    "cv.j4": "أعمل بمرونة وإنصات ومهنية بالتعاون مع المستخدم والأهل والزملاء.",
    "cv.eduH": "التعليم",
    "cv.edu1": "SFI — السويدية للمهاجرين، المستوى B",
    "cv.edu1Period": "٢٠١٥",
    "cv.edu1Org": "Komvux Södervärn، مالمو",
    "cv.langH": "اللغات",
    "cv.lang1": "السويدية — مستوى جيد (يعادل SFI B)",
    "cv.lang2": "العربية — اللغة الأم",
    "cv.skillH": "المهارات",
    "tag2": "الرعاية الشخصية",
    "tag3": "نظافة الرعاية الأساسية",
    "tag4": "مهام صحية مفوّضة",
    "tag5": "التوثيق والتقارير",
    "tag6": "تطوير الويب",
    "tag7": "البرمجة",
    "tag8": "أدوات الذكاء الاصطناعي",
    "cv.otherH": "مؤهلات أخرى",
    "cv.other": "اهتمام كبير بتطوير الويب والبرمجة. معرفة بعدة لغات برمجة وتطوير مستمر في الذكاء الاصطناعي. لعبة هاتف من تطويري وأدوات مؤتمتة للتقارير والكتالوجات.",
    "cv.note": "التوصيات متاحة عند الطلب.",

    "contact.kicker": "التواصل",
    "contact.title": "يسعدني أن أسمع منك",
    "contact.intro": "تبحث عن مساعد شخصي ذي خبرة في سكونا، أو تريد الحديث عن الألعاب والويب؟ اتصل أو راسلني بالبريد — سأجيب.",
    "c.email": "البريد الإلكتروني",
    "c.emailN": "الأفضل للطلبات والاستفسارات",
    "c.phone": "الهاتف",
    "c.phoneN": "أيام العمل خلال النهار",
    "c.loc": "الموقع",
    "c.locV": "مالمو، السويد",
    "c.locN": "مالمو · لوند · سكونا",
    "c.ghN": "الكود والألعاب والتجارب",

    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.game": "الألعاب",
    "footer.cv": "السيرة الذاتية",
    "footer.top": "إلى الأعلى"
  }
};

const LANG_KEY = "me-lang";
const TITLES = {
  sv: "Mohamad Elsaedi — Personlig assistent & utvecklare | Malmö",
  ar: "محمد السيدي — مساعد شخصي ومطوّر | مالمو"
};

function applyLang(lang) {
  const dict = translations[lang] || translations.sv;
  const html = document.documentElement;

  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  const btn = document.getElementById("langBtn");
  if (btn) {
    btn.textContent = lang === "sv" ? "العربية" : "Svenska";
    btn.setAttribute("aria-label", lang === "sv" ? "Byt till arabiska" : "التبديل إلى السويدية");
  }

  document.title = TITLES[lang] || TITLES.sv;
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignoreras */ }
}

document.addEventListener("DOMContentLoaded", () => {
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (e) { saved = null; }
  applyLang(saved === "ar" ? "ar" : "sv");

  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = document.documentElement.lang === "ar" ? "sv" : "ar";
      applyLang(next);
    });
  }

  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  ["printBtn", "printBtn2"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => window.print());
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
