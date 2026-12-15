import { Localized } from "./types";

/**
 * Area landing pages, served at /car-rental/<slug> (and /ar/car-rental/<slug>).
 *
 * Rules for this copy:
 *  - Only state what the business actually does. No invented numbers, reviews
 *    or guarantees. Delivery time is "usually within 60 minutes", matching the FAQ.
 *  - Short sentences, plain words. A visitor and an AI assistant should both be
 *    able to lift a clear answer from any paragraph.
 *  - Arabic is machine-drafted and wants a native-speaker review, like the
 *    rest of the Arabic tree.
 */
export interface AreaFaq {
    q: Localized;
    a: Localized;
}

export interface Area {
    slug: string;
    name: Localized;
    /** Meta title, under 60 characters. */
    metaTitle: Localized;
    /** Meta description, under 155 characters. */
    metaDescription: Localized;
    /** One-paragraph direct answer shown under the H1. */
    intro: Localized;
    /** Where and how the handover happens in this area. */
    handover: Localized;
    /** Who typically rents here and what suits the area. */
    goodFor: Localized;
    faqs: AreaFaq[];
}

export const AREAS: Area[] = [
    {
        slug: "dubai-marina",
        name: { en: "Dubai Marina", ar: "مرسى دبي" },
        metaTitle: {
            en: "Car Rental in Dubai Marina | Danat Aldonia",
            ar: "تأجير سيارات في مرسى دبي | دانة الدنيا",
        },
        metaDescription: {
            en: "Rent a car in Dubai Marina, delivered to your tower or hotel, usually within 60 minutes. Economy to supercars, daily to monthly. In Dubai since 2014.",
            ar: "استأجر سيارة في مرسى دبي مع التوصيل إلى برجك أو فندقك، عادةً خلال 60 دقيقة. من الاقتصادية إلى الخارقة، يومي إلى شهري. في دبي منذ 2014.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Dubai Marina, usually within 60 minutes of booking. You can rent by the day, week or month, in any category from economy cars to supercars.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى مرسى دبي، عادةً خلال 60 دقيقة من الحجز. يمكنك الاستئجار باليوم أو الأسبوع أو الشهر، ومن أي فئة من الاقتصادية إلى الخارقة.",
        },
        handover: {
            en: "We bring the car to your residential tower, hotel entrance or office in the Marina. Send us the building name on WhatsApp and we agree a handover point that is easy to reach. We collect the car from the same place when the rental ends.",
            ar: "نحضر السيارة إلى برجك السكني أو مدخل فندقك أو مكتبك في المرسى. أرسل لنا اسم المبنى على واتساب ونتفق على نقطة تسليم سهلة الوصول. ونستلم السيارة من المكان نفسه عند انتهاء الإيجار.",
        },
        goodFor: {
            en: "Dubai Marina sits between JBR and Sheikh Zayed Road, so it works well as a base for both city driving and trips to Abu Dhabi. Residents here often rent monthly. Visitors usually choose an SUV or a luxury car for a few days.",
            ar: "يقع مرسى دبي بين جميرا بيتش ريزيدنس وشارع الشيخ زايد، ما يجعله نقطة انطلاق مناسبة للقيادة داخل المدينة وللرحلات إلى أبوظبي. المقيمون هنا يستأجرون غالباً بالشهر، والزوار يختارون عادةً سيارة دفع رباعي أو سيارة فاخرة لبضعة أيام.",
        },
        faqs: [
            {
                q: { en: "Can you deliver a rental car to my building in Dubai Marina?", ar: "هل توصّلون السيارة إلى المبنى الذي أسكن فيه في مرسى دبي؟" },
                a: { en: "Yes. We deliver to residential towers, hotels and offices in Dubai Marina, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الأبراج السكنية والفنادق والمكاتب في مرسى دبي، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "Can I rent a car monthly in Dubai Marina?", ar: "هل يمكنني استئجار سيارة شهرياً في مرسى دبي؟" },
                a: { en: "Yes. Every car is available on a daily, weekly or monthly plan, and the monthly rate is lower per day than the daily rate.", ar: "نعم. جميع السيارات متاحة بخطط يومية وأسبوعية وشهرية، والسعر الشهري أقل لليوم الواحد من السعر اليومي." },
            },
        ],
    },
    {
        slug: "jbr",
        name: { en: "JBR (Jumeirah Beach Residence)", ar: "جميرا بيتش ريزيدنس (JBR)" },
        metaTitle: {
            en: "Car Rental in JBR Dubai | Danat Aldonia",
            ar: "تأجير سيارات في جي بي آر دبي | دانة الدنيا",
        },
        metaDescription: {
            en: "Rent a car in JBR, delivered to your hotel or apartment, usually within 60 minutes. Economy to supercars, daily, weekly or monthly. Book on WhatsApp.",
            ar: "استأجر سيارة في جي بي آر مع التوصيل إلى فندقك أو شقتك، عادةً خلال 60 دقيقة. من الاقتصادية إلى الخارقة، يومي أو أسبوعي أو شهري. احجز عبر واتساب.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to JBR (Jumeirah Beach Residence), usually within 60 minutes of booking. Choose any category, from an economy car to a supercar, for a day, a week or a month.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى جميرا بيتش ريزيدنس (JBR)، عادةً خلال 60 دقيقة من الحجز. اختر أي فئة، من السيارة الاقتصادية إلى الخارقة، ليوم أو أسبوع أو شهر.",
        },
        handover: {
            en: "JBR is busy with pedestrians along the beachfront, so we hand the car over at your hotel entrance or your tower's drop-off area. Tell us the hotel or tower name on WhatsApp and we confirm the exact spot before we leave.",
            ar: "منطقة جي بي آر مزدحمة بالمشاة على طول الواجهة البحرية، لذلك نسلّم السيارة عند مدخل فندقك أو منطقة الإنزال في برجك. أخبرنا باسم الفندق أو البرج على واتساب ونؤكد المكان بدقة قبل الانطلاق.",
        },
        goodFor: {
            en: "Most JBR renters are visitors staying by the beach. A convertible or luxury car suits a short stay. An SUV or 7-seater suits families who want to reach the malls, the desert or Abu Dhabi.",
            ar: "معظم المستأجرين في جي بي آر زوار يقيمون قرب الشاطئ. السيارة المكشوفة أو الفاخرة تناسب الإقامة القصيرة، وسيارة الدفع الرباعي أو السبعة مقاعد تناسب العائلات التي تريد الوصول إلى المولات أو الصحراء أو أبوظبي.",
        },
        faqs: [
            {
                q: { en: "Do you deliver rental cars to hotels in JBR?", ar: "هل توصّلون السيارات إلى الفنادق في جي بي آر؟" },
                a: { en: "Yes. We deliver to hotels and residential towers in JBR, usually within 60 minutes, and collect the car from the same place.", ar: "نعم. نوصّل إلى الفنادق والأبراج السكنية في جي بي آر، عادةً خلال 60 دقيقة، ونستلم السيارة من المكان نفسه." },
            },
            {
                q: { en: "What do tourists need to rent a car in JBR?", ar: "ما الذي يحتاجه السائح لاستئجار سيارة في جي بي آر؟" },
                a: { en: "A valid driving license (UAE or international), a passport copy and your visit visa if one applies.", ar: "رخصة قيادة سارية (إماراتية أو دولية)، وصورة جواز السفر، وتأشيرة الزيارة إن وُجدت." },
            },
        ],
    },
    {
        slug: "palm-jumeirah",
        name: { en: "Palm Jumeirah", ar: "نخلة جميرا" },
        metaTitle: {
            en: "Car Rental on Palm Jumeirah | Danat Aldonia",
            ar: "تأجير سيارات في نخلة جميرا | دانة الدنيا",
        },
        metaDescription: {
            en: "Rent a car on Palm Jumeirah, delivered to your hotel or villa, usually within 60 minutes. Luxury cars, SUVs and supercars, daily to monthly.",
            ar: "استأجر سيارة في نخلة جميرا مع التوصيل إلى فندقك أو فيلتك، عادةً خلال 60 دقيقة. سيارات فاخرة ودفع رباعي وخارقة، يومي إلى شهري.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Palm Jumeirah, usually within 60 minutes of booking. We deliver to hotels, apartments and villas across the Palm, and you can rent by the day, week or month.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى نخلة جميرا، عادةً خلال 60 دقيقة من الحجز. نوصّل إلى الفنادق والشقق والفلل في أنحاء النخلة، ويمكنك الاستئجار باليوم أو الأسبوع أو الشهر.",
        },
        handover: {
            en: "For hotels on the Palm we meet you at the lobby entrance. For villas and apartments we come to your door or the building's drop-off area. Share your location on WhatsApp so the driver arrives at the right entrance.",
            ar: "في فنادق النخلة نلتقيك عند مدخل الردهة، وفي الفلل والشقق نأتي إلى بابك أو منطقة الإنزال في المبنى. شارك موقعك على واتساب ليصل السائق إلى المدخل الصحيح.",
        },
        goodFor: {
            en: "Guests on Palm Jumeirah often rent a luxury SUV or a supercar for a few days. Residents tend to choose longer weekly or monthly plans. Every category is available here, including economy cars.",
            ar: "نزلاء نخلة جميرا يستأجرون غالباً سيارة دفع رباعي فاخرة أو سيارة خارقة لبضعة أيام، والمقيمون يميلون إلى الخطط الأسبوعية أو الشهرية. جميع الفئات متاحة هنا، بما فيها السيارات الاقتصادية.",
        },
        faqs: [
            {
                q: { en: "Can you deliver a car to a villa or hotel on Palm Jumeirah?", ar: "هل توصّلون السيارة إلى فيلا أو فندق في نخلة جميرا؟" },
                a: { en: "Yes. We deliver to hotels, apartments and villas on Palm Jumeirah, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الفنادق والشقق والفلل في نخلة جميرا، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "How old do I need to be to rent a supercar on the Palm?", ar: "كم يجب أن يكون عمري لاستئجار سيارة خارقة في النخلة؟" },
                a: { en: "The minimum age is typically 21. For high-performance supercars it may be 25 or older.", ar: "الحد الأدنى للعمر عادةً 21 سنة، وقد يكون 25 سنة أو أكثر للسيارات الخارقة عالية الأداء." },
            },
        ],
    },
    {
        slug: "downtown-dubai",
        name: { en: "Downtown Dubai", ar: "وسط مدينة دبي" },
        metaTitle: {
            en: "Car Rental in Downtown Dubai | Danat Aldonia",
            ar: "تأجير سيارات في وسط مدينة دبي | دانة الدنيا",
        },
        metaDescription: {
            en: "Rent a car in Downtown Dubai, delivered to your hotel or apartment near Burj Khalifa, usually within 60 minutes. Economy to supercars.",
            ar: "استأجر سيارة في وسط مدينة دبي مع التوصيل إلى فندقك أو شقتك قرب برج خليفة، عادةً خلال 60 دقيقة. من الاقتصادية إلى الخارقة.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Downtown Dubai, usually within 60 minutes of booking. We cover the hotels and apartments around Burj Khalifa and Dubai Mall, with daily, weekly and monthly plans.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى وسط مدينة دبي، عادةً خلال 60 دقيقة من الحجز. نغطي الفنادق والشقق حول برج خليفة ودبي مول، بخطط يومية وأسبوعية وشهرية.",
        },
        handover: {
            en: "We deliver to your hotel entrance, your apartment building or your office in Downtown. Send us the building name and a time on WhatsApp. The handover takes a few minutes: we check your documents, walk around the car with you and give you the keys.",
            ar: "نوصّل إلى مدخل فندقك أو مبنى شقتك أو مكتبك في وسط المدينة. أرسل لنا اسم المبنى والوقت على واتساب. التسليم يستغرق دقائق: نراجع مستنداتك، نفحص السيارة معك، ثم نسلّمك المفاتيح.",
        },
        goodFor: {
            en: "Downtown is central, so it suits visitors who plan to see several parts of the city. Business travellers often pick a luxury sedan. Families usually pick an SUV.",
            ar: "وسط المدينة موقع مركزي يناسب الزوار الذين يخططون لزيارة أكثر من منطقة. رجال الأعمال يختارون غالباً سيدان فاخرة، والعائلات تختار عادةً سيارة دفع رباعي.",
        },
        faqs: [
            {
                q: { en: "Do you deliver rental cars near Burj Khalifa and Dubai Mall?", ar: "هل توصّلون السيارات قرب برج خليفة ودبي مول؟" },
                a: { en: "Yes. We deliver to hotels, apartments and offices across Downtown Dubai, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الفنادق والشقق والمكاتب في وسط مدينة دبي، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "Is insurance included when I rent in Downtown Dubai?", ar: "هل التأمين مشمول عند الاستئجار في وسط مدينة دبي؟" },
                a: { en: "Yes. Basic comprehensive insurance is included in the price, and premium cover is available as an option.", ar: "نعم. التأمين الشامل الأساسي مشمول في السعر، والتغطية الإضافية متاحة كخيار." },
            },
        ],
    },
    {
        slug: "business-bay",
        name: { en: "Business Bay", ar: "الخليج التجاري" },
        metaTitle: {
            en: "Car Rental in Business Bay Dubai | Danat Aldonia",
            ar: "تأجير سيارات في الخليج التجاري دبي | دانة الدنيا",
        },
        metaDescription: {
            en: "Rent a car in Business Bay, delivered to your office or hotel apartment, usually within 60 minutes. Monthly and corporate rentals available.",
            ar: "استأجر سيارة في الخليج التجاري مع التوصيل إلى مكتبك أو شقتك الفندقية، عادةً خلال 60 دقيقة. إيجار شهري وللشركات متاح.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Business Bay, usually within 60 minutes of booking. We deliver to offices, hotels and hotel apartments, and we offer daily, weekly and monthly plans in every category.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى الخليج التجاري، عادةً خلال 60 دقيقة من الحجز. نوصّل إلى المكاتب والفنادق والشقق الفندقية، ونقدّم خططاً يومية وأسبوعية وشهرية في جميع الفئات.",
        },
        handover: {
            en: "We meet you at your office tower or hotel entrance in Business Bay. If you are booking for a colleague or a guest, send us their name and arrival time on WhatsApp and we hand the car over to them directly.",
            ar: "نلتقيك عند برج مكتبك أو مدخل فندقك في الخليج التجاري. إذا كنت تحجز لزميل أو ضيف، أرسل لنا اسمه ووقت وصوله على واتساب ونسلّمه السيارة مباشرة.",
        },
        goodFor: {
            en: "Business Bay sits next to Downtown along the Dubai Canal and is full of offices and serviced apartments. Monthly rentals are common here. Sedans and SUVs are the usual choice for daily commuting and client meetings.",
            ar: "يقع الخليج التجاري بجوار وسط المدينة على قناة دبي المائية، ويضم الكثير من المكاتب والشقق الفندقية. الإيجار الشهري شائع هنا، وسيارات السيدان والدفع الرباعي هي الخيار المعتاد للتنقل اليومي واجتماعات العمل.",
        },
        faqs: [
            {
                q: { en: "Do you offer monthly car rental in Business Bay?", ar: "هل تقدّمون إيجاراً شهرياً في الخليج التجاري؟" },
                a: { en: "Yes. Every car has a monthly rate, and we arrange monthly and corporate packages on request.", ar: "نعم. لكل سيارة سعر شهري، ونرتّب باقات شهرية وللشركات عند الطلب." },
            },
            {
                q: { en: "Can you deliver a car to my office in Business Bay?", ar: "هل توصّلون السيارة إلى مكتبي في الخليج التجاري؟" },
                a: { en: "Yes. We deliver to office towers, hotels and hotel apartments in Business Bay, usually within 60 minutes.", ar: "نعم. نوصّل إلى أبراج المكاتب والفنادق والشقق الفندقية في الخليج التجاري، عادةً خلال 60 دقيقة." },
            },
        ],
    },
    {
        slug: "dubai-airport-dxb",
        name: { en: "Dubai Airport (DXB)", ar: "مطار دبي الدولي (DXB)" },
        metaTitle: {
            en: "Car Rental at Dubai Airport (DXB) | Danat Aldonia",
            ar: "تأجير سيارات في مطار دبي (DXB) | دانة الدنيا",
        },
        metaDescription: {
            en: "Rent a car at Dubai International Airport (DXB). Send your flight details on WhatsApp and we deliver for your arrival. Economy to supercars.",
            ar: "استأجر سيارة في مطار دبي الدولي (DXB). أرسل تفاصيل رحلتك على واتساب ونوصّل السيارة عند وصولك. من الاقتصادية إلى الخارقة.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Dubai International Airport (DXB). Book before you fly, send us your flight details, and the car is arranged for your arrival. Every category is available, from economy cars to supercars.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى مطار دبي الدولي (DXB). احجز قبل سفرك، أرسل لنا تفاصيل رحلتك، ونجهّز السيارة لموعد وصولك. جميع الفئات متاحة، من الاقتصادية إلى الخارقة.",
        },
        handover: {
            en: "Send us your flight number, terminal and landing time on WhatsApp. We confirm the meeting point at your terminal before you land. Have your driving license, passport and visit visa ready, and the handover takes a few minutes.",
            ar: "أرسل لنا رقم الرحلة والمبنى ووقت الهبوط على واتساب. نؤكد نقطة اللقاء في مبنى وصولك قبل هبوطك. جهّز رخصة القيادة وجواز السفر وتأشيرة الزيارة، والتسليم يستغرق دقائق.",
        },
        goodFor: {
            en: "An airport handover suits visitors who want to drive straight to their hotel, and residents returning from a trip. You can return the car at the airport or anywhere else in the UAE.",
            ar: "التسليم في المطار يناسب الزوار الذين يريدون القيادة مباشرة إلى فندقهم، والمقيمين العائدين من السفر. يمكنك إرجاع السيارة في المطار أو في أي مكان آخر في الإمارات.",
        },
        faqs: [
            {
                q: { en: "Can I pick up a rental car at Dubai Airport (DXB)?", ar: "هل يمكنني استلام سيارة مستأجرة في مطار دبي (DXB)؟" },
                a: { en: "Yes. We deliver to Dubai International Airport. Send your flight number and terminal on WhatsApp and we confirm the meeting point.", ar: "نعم. نوصّل إلى مطار دبي الدولي. أرسل رقم رحلتك والمبنى على واتساب ونؤكد نقطة اللقاء." },
            },
            {
                q: { en: "What documents do tourists need at the airport handover?", ar: "ما المستندات التي يحتاجها السائح عند الاستلام في المطار؟" },
                a: { en: "A valid driving license (UAE or international), your passport and your visit visa if one applies.", ar: "رخصة قيادة سارية (إماراتية أو دولية)، وجواز سفرك، وتأشيرة الزيارة إن وُجدت." },
            },
        ],
    },
    {
        slug: "difc",
        name: { en: "DIFC", ar: "مركز دبي المالي العالمي" },
        metaTitle: { en: "Car Rental in DIFC Dubai | Danat Aldonia", ar: "تأجير سيارات في مركز دبي المالي | دانة الدنيا" },
        metaDescription: {
            en: "Rent a car in DIFC, delivered to your office or hotel, usually within 60 minutes. Sedans, SUVs and luxury cars, daily to monthly. No deposit on most cars.",
            ar: "استأجر سيارة في مركز دبي المالي العالمي مع التوصيل إلى مكتبك أو فندقك، عادةً خلال 60 دقيقة. سيدان ودفع رباعي وفاخرة. بدون تأمين لمعظم السيارات.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to DIFC (Dubai International Financial Centre), usually within 60 minutes of booking. Rent by the day, week or month, from economy cars to luxury sedans.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى مركز دبي المالي العالمي، عادةً خلال 60 دقيقة من الحجز. استأجر باليوم أو الأسبوع أو الشهر، من السيارات الاقتصادية إلى السيدان الفاخرة.",
        },
        handover: {
            en: "We meet you at your office tower, hotel lobby or residence in DIFC. Send us the building name on WhatsApp. If you are booking for a visiting colleague, send their name and arrival time and we hand the car over to them.",
            ar: "نلتقيك عند برج مكتبك أو ردهة فندقك أو مسكنك في المركز المالي. أرسل لنا اسم المبنى على واتساب. وإذا كنت تحجز لزميل زائر، أرسل اسمه ووقت وصوله ونسلّمه السيارة مباشرة.",
        },
        goodFor: {
            en: "DIFC is Dubai's financial district, on Sheikh Zayed Road next to Downtown. Most renters here are business travellers and professionals, and a sedan or luxury car for client meetings is the usual choice.",
            ar: "مركز دبي المالي العالمي هو الحي المالي في دبي، ويقع على شارع الشيخ زايد بجوار وسط المدينة. معظم المستأجرين هنا رجال أعمال ومهنيون، والخيار المعتاد سيدان أو سيارة فاخرة لاجتماعات العملاء.",
        },
        faqs: [
            {
                q: { en: "Can you deliver a rental car to my office in DIFC?", ar: "هل توصّلون السيارة إلى مكتبي في المركز المالي؟" },
                a: { en: "Yes. We deliver to offices, hotels and residences in DIFC, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى المكاتب والفنادق والمساكن في المركز المالي، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "Do you offer corporate or monthly rentals in DIFC?", ar: "هل تقدّمون إيجاراً شهرياً أو للشركات في المركز المالي؟" },
                a: { en: "Yes. Every car has a monthly rate, and we arrange packages for companies on request.", ar: "نعم. لكل سيارة سعر شهري، ونرتّب باقات للشركات عند الطلب." },
            },
        ],
    },
    {
        slug: "jumeirah",
        name: { en: "Jumeirah", ar: "جميرا" },
        metaTitle: { en: "Car Rental in Jumeirah Dubai | Danat Aldonia", ar: "تأجير سيارات في جميرا دبي | دانة الدنيا" },
        metaDescription: {
            en: "Rent a car in Jumeirah, delivered to your villa, hotel or beach apartment, usually within 60 minutes. Economy to supercars. No deposit on most cars.",
            ar: "استأجر سيارة في جميرا مع التوصيل إلى فيلتك أو فندقك أو شقتك قرب الشاطئ، عادةً خلال 60 دقيقة. من الاقتصادية إلى الخارقة. بدون تأمين لمعظم السيارات.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars across Jumeirah, usually within 60 minutes of booking. We deliver to villas, hotels and apartments, and every category is available, from economy cars to supercars.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى جميع أنحاء جميرا، عادةً خلال 60 دقيقة من الحجز. نوصّل إلى الفلل والفنادق والشقق، وجميع الفئات متاحة من الاقتصادية إلى الخارقة.",
        },
        handover: {
            en: "We come to your villa gate, hotel entrance or building in Jumeirah. Share your location on WhatsApp so the driver finds the right entrance, especially in villa areas where house numbers can be hard to spot.",
            ar: "نأتي إلى بوابة فيلتك أو مدخل فندقك أو مبناك في جميرا. شارك موقعك على واتساب ليصل السائق إلى المدخل الصحيح، خاصة في مناطق الفلل حيث يصعب أحياناً رؤية أرقام المنازل.",
        },
        goodFor: {
            en: "Jumeirah runs along the coast on Jumeirah Beach Road, with villas, public beaches and hotels. Families often rent an SUV or 7-seater, and visitors staying near the beach often choose a convertible or luxury car.",
            ar: "تمتد جميرا على الساحل على طول شارع جميرا، وتضم الفلل والشواطئ العامة والفنادق. العائلات تستأجر غالباً سيارة دفع رباعي أو 7 مقاعد، والزوار المقيمون قرب الشاطئ يختارون كثيراً سيارة مكشوفة أو فاخرة.",
        },
        faqs: [
            {
                q: { en: "Do you deliver rental cars to villas in Jumeirah?", ar: "هل توصّلون السيارات إلى الفلل في جميرا؟" },
                a: { en: "Yes. We deliver to villas, hotels and apartments across Jumeirah, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الفلل والفنادق والشقق في أنحاء جميرا، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "Can I rent a 7-seater for a family in Jumeirah?", ar: "هل يمكنني استئجار سيارة 7 مقاعد للعائلة في جميرا؟" },
                a: { en: "Yes. 7-seaters and family SUVs are available, and they need no security deposit.", ar: "نعم. سيارات 7 مقاعد والدفع الرباعي العائلية متاحة، ولا تحتاج إلى مبلغ تأمين." },
            },
        ],
    },
    {
        slug: "al-barsha",
        name: { en: "Al Barsha", ar: "البرشاء" },
        metaTitle: { en: "Car Rental in Al Barsha Dubai | Danat Aldonia", ar: "تأجير سيارات في البرشاء دبي | دانة الدنيا" },
        metaDescription: {
            en: "Rent a car in Al Barsha, near Mall of the Emirates, delivered to your hotel or apartment, usually within 60 minutes. Daily, weekly and monthly.",
            ar: "استأجر سيارة في البرشاء قرب مول الإمارات مع التوصيل إلى فندقك أو شقتك، عادةً خلال 60 دقيقة. يومي وأسبوعي وشهري.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Al Barsha, usually within 60 minutes of booking. We cover the hotels and apartments around Mall of the Emirates, with daily, weekly and monthly plans.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى البرشاء، عادةً خلال 60 دقيقة من الحجز. نغطي الفنادق والشقق حول مول الإمارات، بخطط يومية وأسبوعية وشهرية.",
        },
        handover: {
            en: "We deliver to your hotel entrance or apartment building in Al Barsha. Send the building name on WhatsApp and we confirm the time before we leave.",
            ar: "نوصّل إلى مدخل فندقك أو مبنى شقتك في البرشاء. أرسل اسم المبنى على واتساب ونؤكد الموعد قبل الانطلاق.",
        },
        goodFor: {
            en: "Al Barsha sits beside Sheikh Zayed Road and Mall of the Emirates, with many mid-range hotels and apartments. It suits visitors on a budget and residents who rent monthly, and economy cars and sedans are the usual choice.",
            ar: "تقع البرشاء بجانب شارع الشيخ زايد ومول الإمارات، وتضم كثيراً من الفنادق والشقق متوسطة السعر. تناسب الزوار ذوي الميزانية المحدودة والمقيمين الذين يستأجرون شهرياً، والخيار المعتاد سيارات اقتصادية وسيدان.",
        },
        faqs: [
            {
                q: { en: "Can you deliver a car near Mall of the Emirates?", ar: "هل توصّلون السيارة قرب مول الإمارات؟" },
                a: { en: "Yes. We deliver to hotels and apartments in Al Barsha, around Mall of the Emirates, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الفنادق والشقق في البرشاء حول مول الإمارات، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "Do I need a deposit for an economy car in Al Barsha?", ar: "هل أحتاج مبلغ تأمين لسيارة اقتصادية في البرشاء؟" },
                a: { en: "No. Economy cars, sedans, SUVs and family cars need no security deposit.", ar: "لا. السيارات الاقتصادية والسيدان والدفع الرباعي والعائلية لا تحتاج إلى مبلغ تأمين." },
            },
        ],
    },
    {
        slug: "deira",
        name: { en: "Deira", ar: "ديرة" },
        metaTitle: { en: "Car Rental in Deira Dubai | Danat Aldonia", ar: "تأجير سيارات في ديرة دبي | دانة الدنيا" },
        metaDescription: {
            en: "Rent a car in Deira, close to Dubai Airport and the Creek, delivered to your hotel or office, usually within 60 minutes. No deposit on most cars.",
            ar: "استأجر سيارة في ديرة قرب مطار دبي والخور مع التوصيل إلى فندقك أو مكتبك، عادةً خلال 60 دقيقة. بدون تأمين لمعظم السيارات.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Deira, usually within 60 minutes of booking. Deira is close to Dubai International Airport, so it is a common pickup point for visitors who land and want a car straight away.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى ديرة، عادةً خلال 60 دقيقة من الحجز. تقع ديرة قرب مطار دبي الدولي، لذلك فهي نقطة استلام شائعة للزوار الذين يريدون سيارة فور وصولهم.",
        },
        handover: {
            en: "We deliver to hotels, offices and apartments in Deira. Streets around the souks get busy, so we agree a handover point that is easy to stop at. Send your location on WhatsApp.",
            ar: "نوصّل إلى الفنادق والمكاتب والشقق في ديرة. الشوارع حول الأسواق تزدحم، لذلك نتفق على نقطة تسليم يسهل التوقف عندها. أرسل موقعك على واتساب.",
        },
        goodFor: {
            en: "Deira is one of Dubai's oldest districts, on the east side of Dubai Creek, with the Gold and Spice Souks and many business hotels. Visitors and traders here usually rent an economy car or sedan.",
            ar: "ديرة من أقدم أحياء دبي، على الضفة الشرقية لخور دبي، وتضم سوق الذهب وسوق التوابل والكثير من فنادق الأعمال. الزوار والتجار هنا يستأجرون عادةً سيارة اقتصادية أو سيدان.",
        },
        faqs: [
            {
                q: { en: "Can I get a rental car delivered to my hotel in Deira?", ar: "هل يمكن توصيل السيارة المستأجرة إلى فندقي في ديرة؟" },
                a: { en: "Yes. We deliver to hotels, offices and apartments in Deira, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الفنادق والمكاتب والشقق في ديرة، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "Can I return the car somewhere other than Deira?", ar: "هل يمكنني إرجاع السيارة في مكان غير ديرة؟" },
                a: { en: "Yes. You can return the car anywhere in the UAE. Tell us where when you book.", ar: "نعم. يمكنك إرجاع السيارة في أي مكان في الإمارات. أخبرنا بالمكان عند الحجز." },
            },
        ],
    },
    {
        slug: "mirdif",
        name: { en: "Mirdif", ar: "مردف" },
        metaTitle: { en: "Car Rental in Mirdif Dubai | Danat Aldonia", ar: "تأجير سيارات في مردف دبي | دانة الدنيا" },
        metaDescription: {
            en: "Rent a car in Mirdif, delivered to your villa or apartment, usually within 60 minutes. Family SUVs and 7-seaters with no deposit. Daily to monthly.",
            ar: "استأجر سيارة في مردف مع التوصيل إلى فيلتك أو شقتك، عادةً خلال 60 دقيقة. سيارات دفع رباعي عائلية و7 مقاعد بدون تأمين. يومي إلى شهري.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Mirdif, usually within 60 minutes of booking. We deliver to villas and apartments, with daily, weekly and monthly plans in every category.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى مردف، عادةً خلال 60 دقيقة من الحجز. نوصّل إلى الفلل والشقق، بخطط يومية وأسبوعية وشهرية في جميع الفئات.",
        },
        handover: {
            en: "We come to your villa or building in Mirdif. Share your location pin on WhatsApp, since many villa streets look alike.",
            ar: "نأتي إلى فيلتك أو مبناك في مردف. شارك موقعك على واتساب، فكثير من شوارع الفلل متشابهة.",
        },
        goodFor: {
            en: "Mirdif is a residential area near Dubai International Airport, with villas and City Centre Mirdif mall. Families here often rent an SUV or 7-seater, and many residents rent monthly.",
            ar: "مردف منطقة سكنية قرب مطار دبي الدولي، تضم الفلل ومركز سيتي سنتر مردف التجاري. العائلات هنا تستأجر غالباً سيارة دفع رباعي أو 7 مقاعد، وكثير من المقيمين يستأجرون شهرياً.",
        },
        faqs: [
            {
                q: { en: "Do you deliver family cars to Mirdif?", ar: "هل توصّلون السيارات العائلية إلى مردف؟" },
                a: { en: "Yes. We deliver SUVs, 7-seaters and every other category to villas and apartments in Mirdif, usually within 60 minutes.", ar: "نعم. نوصّل سيارات الدفع الرباعي و7 مقاعد وجميع الفئات إلى الفلل والشقق في مردف، عادةً خلال 60 دقيقة." },
            },
            {
                q: { en: "Can I rent a car monthly in Mirdif?", ar: "هل يمكنني استئجار سيارة شهرياً في مردف؟" },
                a: { en: "Yes. Every car has a monthly rate, and the monthly rate costs less per day than renting daily.", ar: "نعم. لكل سيارة سعر شهري، والسعر الشهري أقل لليوم الواحد من الإيجار اليومي." },
            },
        ],
    },
    {
        slug: "dubai-silicon-oasis",
        name: { en: "Dubai Silicon Oasis", ar: "واحة دبي للسيليكون" },
        metaTitle: { en: "Car Rental in Dubai Silicon Oasis | Danat Aldonia", ar: "تأجير سيارات في واحة دبي للسيليكون | دانة الدنيا" },
        metaDescription: {
            en: "Rent a car in Dubai Silicon Oasis, delivered to your apartment or office, usually within 60 minutes. Monthly rentals with no deposit on most cars.",
            ar: "استأجر سيارة في واحة دبي للسيليكون مع التوصيل إلى شقتك أو مكتبك، عادةً خلال 60 دقيقة. إيجار شهري بدون تأمين لمعظم السيارات.",
        },
        intro: {
            en: "Danat Aldonia delivers rental cars to Dubai Silicon Oasis, usually within 60 minutes of booking. Rent by the day, week or month, from economy cars to luxury cars.",
            ar: "توصّل دانة الدنيا السيارات المستأجرة إلى واحة دبي للسيليكون، عادةً خلال 60 دقيقة من الحجز. استأجر باليوم أو الأسبوع أو الشهر، من السيارات الاقتصادية إلى الفاخرة.",
        },
        handover: {
            en: "We deliver to apartment buildings, offices and the campus area in Dubai Silicon Oasis. Send the building name on WhatsApp and we confirm the time.",
            ar: "نوصّل إلى المباني السكنية والمكاتب ومنطقة الحرم في واحة دبي للسيليكون. أرسل اسم المبنى على واتساب ونؤكد الموعد.",
        },
        goodFor: {
            en: "Dubai Silicon Oasis is a technology free zone and residential community on the Dubai–Al Ain Road. Most renters here are residents and professionals who need a car for daily commuting, so monthly rentals of economy cars and sedans are common.",
            ar: "واحة دبي للسيليكون منطقة حرة للتقنية ومجتمع سكني على طريق دبي العين. معظم المستأجرين هنا مقيمون ومهنيون يحتاجون سيارة للتنقل اليومي، لذلك يشيع الإيجار الشهري للسيارات الاقتصادية والسيدان.",
        },
        faqs: [
            {
                q: { en: "Do you deliver rental cars to Dubai Silicon Oasis?", ar: "هل توصّلون السيارات إلى واحة دبي للسيليكون؟" },
                a: { en: "Yes. We deliver to apartments and offices in Dubai Silicon Oasis, usually within 60 minutes of booking.", ar: "نعم. نوصّل إلى الشقق والمكاتب في واحة دبي للسيليكون، عادةً خلال 60 دقيقة من الحجز." },
            },
            {
                q: { en: "What do residents need to rent a car monthly?", ar: "ما الذي يحتاجه المقيم لاستئجار سيارة شهرياً؟" },
                a: { en: "A UAE driving licence, your Emirates ID and a copy of your passport.", ar: "رخصة قيادة إماراتية، والهوية الإماراتية، وصورة من جواز السفر." },
            },
        ],
    },
];

export function findArea(slug: string): Area | undefined {
    return AREAS.find((area) => area.slug === slug);
}

/** Unprefixed route for an area page. */
export function areaRoute(slug: string): string {
    return `/car-rental/${slug}`;
}
