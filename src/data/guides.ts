import { Localized } from "./types";

/**
 * Renter guides, served at /guides/<slug> (and /ar/guides/<slug>).
 *
 * Rules for this copy:
 *  - Facts about Dubai law, tolls and deposits come from official or major
 *    UAE sources, listed in `sources` and dated by `reviewed`. Re-check them
 *    when `reviewed` is more than six months old.
 *  - Nothing here states a company-specific amount (deposit size, admin fee)
 *    that the business has not confirmed. Those questions point to WhatsApp.
 *  - Each section opens with a one-sentence direct answer, so a reader or an
 *    AI assistant can lift it on its own.
 *  - Arabic is machine-drafted and wants a native-speaker review.
 */
export interface GuideSection {
    heading: Localized;
    /** Paragraphs. A line starting with "- " is rendered as a list item. */
    body: Localized[];
}

export interface GuideFaq {
    q: Localized;
    a: Localized;
}

export interface Guide {
    slug: string;
    title: Localized;
    metaTitle: Localized;
    metaDescription: Localized;
    /** One-paragraph summary shown under the H1. */
    summary: Localized;
    /** ISO date the facts were last checked. */
    reviewed: string;
    sections: GuideSection[];
    faqs: GuideFaq[];
    sources: { name: string; url: string }[];
    /** Internal routes to recommend at the end, unprefixed. */
    related: string[];
}

export const GUIDES: Guide[] = [
    {
        slug: "rent-a-car-in-dubai-as-a-tourist",
        title: {
            en: "How to Rent a Car in Dubai as a Tourist",
            ar: "كيف تستأجر سيارة في دبي كسائح",
        },
        metaTitle: {
            en: "Rent a Car in Dubai as a Tourist: Licence & Documents",
            ar: "استئجار سيارة في دبي للسياح: الرخصة والمستندات",
        },
        metaDescription: {
            en: "Which driving licence tourists need in Dubai, when you need an International Driving Permit, the documents to bring and the minimum age. Checked December 2026.",
            ar: "ما الرخصة التي يحتاجها السائح في دبي، ومتى تحتاج رخصة قيادة دولية، والمستندات المطلوبة والحد الأدنى للعمر. تمت المراجعة في ديسمبر 2026.",
        },
        summary: {
            en: "Tourists can rent a car in Dubai with a passport, a visit visa and a valid driving licence. Licences from about 30 recognised countries, including the UK, USA, Canada, Germany, France and Japan, are accepted on their own. Everyone else also needs an International Driving Permit.",
            ar: "يمكن للسائح استئجار سيارة في دبي بجواز السفر وتأشيرة الزيارة ورخصة قيادة سارية. تُقبل رخص نحو 30 دولة معترف بها وحدها، ومنها بريطانيا والولايات المتحدة وكندا وألمانيا وفرنسا واليابان. أما الباقون فيحتاجون أيضاً إلى رخصة قيادة دولية.",
        },
        reviewed: "2026-12-15",
        sections: [
            {
                heading: { en: "Which licence do you need?", ar: "ما الرخصة التي تحتاجها؟" },
                body: [
                    {
                        en: "It depends on the country that issued your licence.",
                        ar: "يعتمد ذلك على الدولة التي أصدرت رخصتك.",
                    },
                    {
                        en: "- Recognised countries (the UK, USA, Canada, Germany, France, Japan, South Korea and others): your home licence is enough on a visit or tourist visa.",
                        ar: "- الدول المعترف بها (بريطانيا والولايات المتحدة وكندا وألمانيا وفرنسا واليابان وكوريا الجنوبية وغيرها): تكفي رخصة بلدك مع تأشيرة الزيارة أو السياحة.",
                    },
                    {
                        en: "- GCC nationals: you can drive on your own GCC licence while visiting.",
                        ar: "- مواطنو دول مجلس التعاون: يمكنك القيادة برخصتك الخليجية أثناء الزيارة.",
                    },
                    {
                        en: "- All other countries: bring an International Driving Permit together with your original licence.",
                        ar: "- باقي الدول: أحضر رخصة قيادة دولية مع رخصتك الأصلية.",
                    },
                    {
                        en: "- UAE residents: you must drive on a UAE licence, not a foreign one.",
                        ar: "- المقيمون في الإمارات: يجب القيادة برخصة إماراتية وليس برخصة أجنبية.",
                    },
                    {
                        en: "Not sure about your country? Send us a photo of your licence on WhatsApp before you book and we will tell you if it is accepted.",
                        ar: "لست متأكداً من بلدك؟ أرسل لنا صورة رخصتك على واتساب قبل الحجز وسنخبرك إن كانت مقبولة.",
                    },
                ],
            },
            {
                heading: { en: "Documents to bring", ar: "المستندات المطلوبة" },
                body: [
                    { en: "- Your passport", ar: "- جواز السفر" },
                    { en: "- Your visit or tourist visa (entry stamp)", ar: "- تأشيرة الزيارة أو السياحة (ختم الدخول)" },
                    { en: "- Your original driving licence", ar: "- رخصة القيادة الأصلية" },
                    {
                        en: "- An International Driving Permit, if your country is not on the recognised list",
                        ar: "- رخصة قيادة دولية، إذا لم تكن دولتك ضمن القائمة المعترف بها",
                    },
                    {
                        en: "Have them ready at the handover. Checking documents takes a few minutes.",
                        ar: "جهّزها عند التسليم، فمراجعة المستندات تستغرق دقائق.",
                    },
                ],
            },
            {
                heading: { en: "Minimum age", ar: "الحد الأدنى للعمر" },
                body: [
                    {
                        en: "The minimum age to rent a car with us is 21. For high-performance supercars it may be 25.",
                        ar: "الحد الأدنى لعمر المستأجر لدينا 21 سنة، وقد يكون 25 سنة للسيارات الخارقة عالية الأداء.",
                    },
                ],
            },
            {
                heading: { en: "How booking works", ar: "كيف يتم الحجز" },
                body: [
                    {
                        en: "Choose a car, send us your dates on WhatsApp, and we deliver the car to your hotel, apartment or the airport. You can rent by the day, week or month.",
                        ar: "اختر السيارة، وأرسل لنا التواريخ على واتساب، ونوصّل السيارة إلى فندقك أو شقتك أو المطار. يمكنك الاستئجار باليوم أو الأسبوع أو الشهر.",
                    },
                ],
            },
        ],
        faqs: [
            {
                q: { en: "Can I rent a car in Dubai with a UK or US licence?", ar: "هل يمكنني استئجار سيارة في دبي برخصة بريطانية أو أمريكية؟" },
                a: {
                    en: "Yes. UK and US licences are on the UAE's recognised list, so you can rent with your home licence, your passport and your visit visa.",
                    ar: "نعم. الرخص البريطانية والأمريكية ضمن قائمة الدول المعترف بها في الإمارات، فيمكنك الاستئجار برخصة بلدك وجواز سفرك وتأشيرة الزيارة.",
                },
            },
            {
                q: { en: "Do I need an International Driving Permit in Dubai?", ar: "هل أحتاج رخصة قيادة دولية في دبي؟" },
                a: {
                    en: "Only if your licence was issued by a country that is not on the UAE's recognised list. Carry the permit together with your original licence.",
                    ar: "فقط إذا كانت رخصتك صادرة من دولة غير موجودة في قائمة الدول المعترف بها في الإمارات. احمل الرخصة الدولية مع رخصتك الأصلية.",
                },
            },
        ],
        sources: [
            { name: "Gulf News: How to rent a car in the UAE as a tourist", url: "https://gulfnews.com/living-in-uae/transport/how-to-rent-a-car-in-uae-as-a-tourist-1.500043122" },
            { name: "Roads and Transport Authority (RTA)", url: "https://www.rta.ae" },
        ],
        related: ["/fleet", "/car-rental/dubai-airport-dxb", "/guides/dubai-car-rental-security-deposit"],
    },
    {
        slug: "salik-tolls-for-rental-cars",
        title: {
            en: "Salik Tolls in a Dubai Rental Car: What You Pay",
            ar: "رسوم سالك في السيارة المستأجرة بدبي: ماذا تدفع",
        },
        metaTitle: {
            en: "Salik Tolls for Rental Cars in Dubai (2026 Rates)",
            ar: "رسوم سالك للسيارات المستأجرة في دبي (أسعار 2026)",
        },
        metaDescription: {
            en: "How Salik toll gates work in a Dubai rental car: AED 6.30 at peak, AED 4.20 off-peak, free from 1am to 6am, and how the charges reach you.",
            ar: "كيف تعمل بوابات سالك في السيارة المستأجرة بدبي: 6.30 درهم في الذروة و4.20 خارجها ومجاناً من 1 إلى 6 صباحاً، وكيف تُحتسب عليك. تمت المراجعة في ديسمبر 2026.",
        },
        summary: {
            en: "Salik is Dubai's automatic toll system. Every rental car already has a Salik tag, so you just drive through the gates. Each crossing costs AED 6.30 at peak times and AED 4.20 off-peak (both include 5% VAT), and crossings between 1am and 6am are free.",
            ar: "سالك هو نظام التعرفة المرورية الآلي في دبي. كل سيارة مستأجرة مزودة بملصق سالك، فتعبر البوابات مباشرة. تكلفة العبور 6.30 درهم في أوقات الذروة و4.20 درهم خارجها (شاملة ضريبة 5%)، والعبور بين 1 و6 صباحاً مجاني.",
        },
        reviewed: "2026-12-15",
        sections: [
            {
                heading: { en: "Salik rates", ar: "أسعار سالك" },
                body: [
                    {
                        en: "Rates depend on the time and the day. Since 1 June 2026 they include 5% VAT.",
                        ar: "تعتمد الأسعار على الوقت واليوم، وتشمل ضريبة القيمة المضافة 5% منذ 1 يونيو 2026.",
                    },
                    {
                        en: "- Peak, Monday to Saturday, 6am to 10am and 4pm to 8pm: AED 6.30",
                        ar: "- الذروة، من الاثنين إلى السبت، من 6 إلى 10 صباحاً ومن 4 إلى 8 مساءً: 6.30 درهم",
                    },
                    {
                        en: "- Off-peak, 10am to 4pm and 8pm to 1am: AED 4.20",
                        ar: "- خارج الذروة، من 10 صباحاً إلى 4 مساءً ومن 8 مساءً إلى 1 صباحاً: 4.20 درهم",
                    },
                    { en: "- Sunday, all day: AED 4.20", ar: "- يوم الأحد طوال اليوم: 4.20 درهم" },
                    { en: "- 1am to 6am, every day: free", ar: "- من 1 إلى 6 صباحاً يومياً: مجاناً" },
                    {
                        en: "Times can change during Ramadan and on public holidays.",
                        ar: "قد تتغير الأوقات خلال رمضان والعطل الرسمية.",
                    },
                ],
            },
            {
                heading: { en: "How Salik works in a rental car", ar: "كيف يعمل سالك في السيارة المستأجرة" },
                body: [
                    {
                        en: "You don't need to buy a tag or register anything. The car is already registered, every gate crossing is recorded automatically, and the rental company pays the toll and adds it to your bill when the rental ends.",
                        ar: "لا تحتاج إلى شراء ملصق أو تسجيل أي شيء. السيارة مسجلة مسبقاً، ويُسجَّل كل عبور تلقائياً، وتدفع شركة التأجير الرسوم ثم تضيفها إلى فاتورتك عند انتهاء الإيجار.",
                    },
                    {
                        en: "With us, each Salik gate you pass through is added to your bill at the end of the rental, so the total depends only on how many gates you cross.",
                        ar: "لدينا، تُضاف كل بوابة سالك تعبرها إلى فاتورتك في نهاية الإيجار، فيعتمد المجموع فقط على عدد البوابات التي تعبرها.",
                    },
                ],
            },
            {
                heading: { en: "How to pay less Salik", ar: "كيف تدفع رسوم سالك أقل" },
                body: [
                    {
                        en: "- Drive through gates off-peak or late at night where you can.",
                        ar: "- اعبر البوابات خارج أوقات الذروة أو في وقت متأخر من الليل متى أمكن.",
                    },
                    {
                        en: "- Check your route in a maps app. Sometimes a short detour avoids a gate.",
                        ar: "- راجع مسارك في تطبيق الخرائط، فأحياناً يتجنب طريق قصير بديل إحدى البوابات.",
                    },
                    {
                        en: "- On a monthly rental, plan regular trips around peak hours. The difference adds up.",
                        ar: "- في الإيجار الشهري، خطط لرحلاتك المعتادة بعيداً عن أوقات الذروة، فالفرق يتراكم.",
                    },
                ],
            },
        ],
        faqs: [
            {
                q: { en: "How much is Salik in a Dubai rental car?", ar: "كم تبلغ رسوم سالك في السيارة المستأجرة بدبي؟" },
                a: {
                    en: "AED 6.30 per crossing at peak times, AED 4.20 off-peak and on Sundays, and free between 1am and 6am. These rates include 5% VAT.",
                    ar: "6.30 درهم لكل عبور في أوقات الذروة، و4.20 درهم خارجها وأيام الأحد، ومجاناً بين 1 و6 صباحاً. الأسعار شاملة ضريبة القيمة المضافة 5%.",
                },
            },
            {
                q: { en: "Do I need my own Salik tag for a rental car?", ar: "هل أحتاج ملصق سالك خاص بي للسيارة المستأجرة؟" },
                a: {
                    en: "No. Rental cars are already registered with Salik. Crossings are recorded automatically and added to your rental bill.",
                    ar: "لا. السيارات المستأجرة مسجلة في سالك مسبقاً، ويُسجَّل العبور تلقائياً ويضاف إلى فاتورة الإيجار.",
                },
            },
        ],
        sources: [
            { name: "Salik", url: "https://www.salik.ae" },
            { name: "Khaleej Times: VAT on Salik and parking from June 2026", url: "https://www.khaleejtimes.com/uae/transport/dubai-higher-monthly-driving-bills-5-percent-vat-salik-parking-june-2026" },
        ],
        related: ["/pricing", "/fleet", "/guides/dubai-car-rental-security-deposit"],
    },
    {
        slug: "dubai-car-rental-security-deposit",
        title: {
            en: "Car Rental Security Deposit in Dubai: How It Works",
            ar: "مبلغ التأمين عند استئجار سيارة في دبي: كيف يعمل",
        },
        metaTitle: {
            en: "Dubai Car Rental Deposit: Refund Rules (30 Days)",
            ar: "مبلغ تأمين السيارات المستأجرة في دبي: الاسترداد خلال 30 يوماً",
        },
        metaDescription: {
            en: "How security deposits work for Dubai car rentals, the 30-day refund rule, and which of our cars need no deposit at all. Checked December 2026.",
            ar: "كيف يعمل مبلغ التأمين في استئجار السيارات بدبي، وقاعدة الاسترداد خلال 30 يوماً، وأي سياراتنا لا تحتاج إلى أي مبلغ تأمين. تمت المراجعة في ديسمبر 2026.",
        },
        summary: {
            en: "Many Dubai rental companies hold a refundable security deposit to cover traffic fines, Salik tolls and damage. At Danat Aldonia, economy, sedan, SUV and family cars need no deposit; only luxury cars and supercars do. Under Dubai rules, a deposit must be released within 30 days of the car's return.",
            ar: "تحتجز كثير من شركات التأجير في دبي مبلغ تأمين مسترداً لتغطية المخالفات المرورية ورسوم سالك والأضرار. لدى دانة الدنيا، لا تحتاج السيارات الاقتصادية والسيدان وسيارات الدفع الرباعي والعائلية إلى أي مبلغ تأمين، ويقتصر ذلك على السيارات الفاخرة والخارقة. وبموجب قواعد دبي، يجب إعادة مبلغ التأمين خلال 30 يوماً من إرجاع السيارة.",
        },
        reviewed: "2026-12-15",
        sections: [
            {
                heading: { en: "Why there is a deposit", ar: "لماذا يوجد مبلغ تأمين" },
                body: [
                    {
                        en: "Traffic fines and toll charges often reach the rental company weeks after the car is returned. The deposit covers them, along with any damage to the car.",
                        ar: "غالباً ما تصل المخالفات المرورية ورسوم سالك إلى شركة التأجير بعد أسابيع من إرجاع السيارة، ومبلغ التأمين يغطيها إلى جانب أي ضرر في السيارة.",
                    },
                ],
            },
            {
                heading: { en: "What the rules say", ar: "ماذا تقول القواعد" },
                body: [
                    {
                        en: "- The deposit must be returned within 30 days of the car's return.",
                        ar: "- يجب إعادة مبلغ التأمين خلال 30 يوماً من إرجاع السيارة.",
                    },
                    {
                        en: "- On a card, it should be placed on hold, not charged as a purchase.",
                        ar: "- عند الدفع بالبطاقة، يجب حجز المبلغ وليس خصمه كعملية شراء.",
                    },
                    {
                        en: "- The company may deduct actual traffic fines, Salik tolls and damage, plus administrative fees.",
                        ar: "- يحق للشركة خصم المخالفات الفعلية ورسوم سالك والأضرار، إضافة إلى الرسوم الإدارية.",
                    },
                    {
                        en: "These rules come from Dubai's Department of Economy and Tourism.",
                        ar: "هذه القواعد صادرة عن دائرة الاقتصاد والسياحة في دبي.",
                    },
                ],
            },
            {
                heading: { en: "Our deposit policy", ar: "سياسة التأمين لدينا" },
                body: [
                    {
                        en: "- Economy, sedan, SUV and family cars: no deposit.",
                        ar: "- السيارات الاقتصادية والسيدان وسيارات الدفع الرباعي والعائلية: بدون مبلغ تأمين.",
                    },
                    {
                        en: "- Luxury cars and supercars: a refundable deposit. The amount depends on the car, and we confirm it before you book.",
                        ar: "- السيارات الفاخرة والخارقة: مبلغ تأمين مسترد، يعتمد على السيارة ونؤكده لك قبل الحجز.",
                    },
                    {
                        en: "- Traffic fines: you pay the fine itself. We add no admin fee.",
                        ar: "- المخالفات المرورية: تدفع قيمة المخالفة فقط، دون أي رسوم إدارية منا.",
                    },
                ],
            },
            {
                heading: { en: "How to get your full deposit back", ar: "كيف تسترد مبلغ التأمين كاملاً" },
                body: [
                    { en: "- Return the car on time and in the same condition.", ar: "- أعد السيارة في الموعد وبالحالة نفسها." },
                    { en: "- Keep to speed limits. Dubai has many cameras.", ar: "- التزم بحدود السرعة، ففي دبي كاميرات كثيرة." },
                    {
                        en: "- Take photos of the car at handover and at return.",
                        ar: "- التقط صوراً للسيارة عند الاستلام وعند الإرجاع.",
                    },
                    {
                        en: "- Return it with the same fuel level you received.",
                        ar: "- أعدها بمستوى الوقود نفسه الذي استلمتها به.",
                    },
                ],
            },
        ],
        faqs: [
            {
                q: { en: "How long does a car rental deposit take to come back in Dubai?", ar: "كم يستغرق استرداد مبلغ تأمين السيارة المستأجرة في دبي؟" },
                a: {
                    en: "Up to 30 days after you return the car. Dubai rules require rental companies to release it within that time, minus any fines, tolls or damage. With us, most cars need no deposit at all.",
                    ar: "حتى 30 يوماً بعد إرجاع السيارة. تُلزم قواعد دبي شركات التأجير بإعادته خلال هذه المدة بعد خصم أي مخالفات أو رسوم أو أضرار. ولدينا، معظم السيارات لا تحتاج إلى مبلغ تأمين أصلاً.",
                },
            },
            {
                q: { en: "Why is the deposit held for weeks?", ar: "لماذا يُحتجز مبلغ التأمين لأسابيع؟" },
                a: {
                    en: "Traffic fines often appear in the system weeks after the offence. Holding the deposit lets the company settle them without chasing you later.",
                    ar: "لأن المخالفات المرورية تظهر في النظام غالباً بعد أسابيع من وقوعها، واحتجاز المبلغ يسمح للشركة بتسويتها دون مطالبتك لاحقاً.",
                },
            },
        ],
        sources: [
            { name: "Gulf News: How car rental deposits work in the UAE", url: "https://gulfnews.com/living-in-uae/transport/how-car-rental-deposits-work-in-the-uae-and-when-you-get-them-back-1.500374258" },
            { name: "Dubai Department of Economy and Tourism", url: "https://www.dubaidet.gov.ae" },
        ],
        related: ["/pricing", "/faq", "/guides/salik-tolls-for-rental-cars"],
    },
    {
        slug: "dubai-airport-car-rental",
        title: {
            en: "Dubai Airport Car Rental: Step by Step",
            ar: "استئجار سيارة من مطار دبي: خطوة بخطوة",
        },
        metaTitle: {
            en: "Dubai Airport (DXB) Car Rental: Step-by-Step Guide",
            ar: "استئجار سيارة من مطار دبي (DXB): دليل خطوة بخطوة",
        },
        metaDescription: {
            en: "How to have a rental car waiting at Dubai International Airport: what to send before you fly, documents for the handover, and how returns work.",
            ar: "كيف تجد سيارتك المستأجرة بانتظارك في مطار دبي الدولي: ما ترسله قبل السفر، والمستندات المطلوبة عند التسليم، وكيف يتم الإرجاع.",
        },
        summary: {
            en: "You can have a rental car handed over to you at Dubai International Airport (DXB). Book before you fly, send your flight details on WhatsApp, and we confirm a meeting point at your terminal before you land.",
            ar: "يمكنك استلام سيارتك المستأجرة في مطار دبي الدولي (DXB). احجز قبل سفرك، وأرسل تفاصيل رحلتك على واتساب، ونؤكد لك نقطة اللقاء في مبنى وصولك قبل هبوطك.",
        },
        reviewed: "2026-12-15",
        sections: [
            {
                heading: { en: "1. Book before you fly", ar: "1. احجز قبل السفر" },
                body: [
                    {
                        en: "Choose your car and send us your dates on WhatsApp. If you are not sure your licence is accepted, send a photo of it too.",
                        ar: "اختر سيارتك وأرسل لنا التواريخ على واتساب. وإن لم تكن متأكداً من قبول رخصتك، أرسل صورتها أيضاً.",
                    },
                ],
            },
            {
                heading: { en: "2. Send your flight details", ar: "2. أرسل تفاصيل رحلتك" },
                body: [
                    {
                        en: "Send your flight number, terminal and landing time. If your flight is delayed, send us a message with the new time.",
                        ar: "أرسل رقم الرحلة والمبنى ووقت الهبوط. وإذا تأخرت رحلتك، أرسل لنا رسالة بالموعد الجديد.",
                    },
                ],
            },
            {
                heading: { en: "3. Meet us at your terminal", ar: "3. التقِ بنا في مبنى الوصول" },
                body: [
                    {
                        en: "We confirm the meeting point before you land. Have your passport, visit visa and driving licence ready. The handover takes a few minutes: we check your documents, walk around the car with you and give you the keys.",
                        ar: "نؤكد نقطة اللقاء قبل هبوطك. جهّز جواز السفر وتأشيرة الزيارة ورخصة القيادة. التسليم يستغرق دقائق: نراجع المستندات، ونفحص السيارة معك، ثم نسلّمك المفاتيح.",
                    },
                ],
            },
            {
                heading: { en: "4. Returning the car", ar: "4. إرجاع السيارة" },
                body: [
                    {
                        en: "You can return the car anywhere in the UAE: at the airport before your flight home, at your hotel, or in another emirate. Tell us where when you book.",
                        ar: "يمكنك إرجاع السيارة في أي مكان في الإمارات: في المطار قبل رحلة عودتك، أو في فندقك، أو في إمارة أخرى. أخبرنا بالمكان عند الحجز.",
                    },
                ],
            },
        ],
        faqs: [
            {
                q: { en: "Can I pick up a rental car at Dubai Airport?", ar: "هل يمكنني استلام سيارة مستأجرة في مطار دبي؟" },
                a: {
                    en: "Yes. Send your flight number and terminal on WhatsApp and we confirm a meeting point at the airport before you land.",
                    ar: "نعم. أرسل رقم رحلتك والمبنى على واتساب ونؤكد لك نقطة اللقاء في المطار قبل هبوطك.",
                },
            },
            {
                q: { en: "What if my flight is delayed?", ar: "ماذا لو تأخرت رحلتي؟" },
                a: {
                    en: "Send us a WhatsApp message with the new arrival time and we adjust the handover.",
                    ar: "أرسل لنا رسالة على واتساب بموعد الوصول الجديد ونعدّل موعد التسليم.",
                },
            },
        ],
        sources: [{ name: "Dubai Airports", url: "https://www.dubaiairports.ae" }],
        related: ["/car-rental/dubai-airport-dxb", "/guides/rent-a-car-in-dubai-as-a-tourist", "/fleet"],
    },
    {
        slug: "monthly-car-rental-dubai",
        title: { en: "Monthly Car Rental in Dubai: What to Know", ar: "الإيجار الشهري للسيارات في دبي: ما تحتاج معرفته" },
        metaTitle: { en: "Monthly Car Rental in Dubai: Licence, Costs, Tips", ar: "الإيجار الشهري للسيارات في دبي: الرخصة والتكلفة ونصائح" },
        metaDescription: {
            en: "How monthly car rental works in Dubai for residents and visitors: licence rules, what the monthly price covers, Salik, deposits and returns.",
            ar: "كيف يعمل الإيجار الشهري للسيارات في دبي للمقيمين والزوار: قواعد الرخصة، وما يشمله السعر الشهري، وسالك، ومبلغ التأمين، والإرجاع. تمت المراجعة في ديسمبر 2026.",
        },
        summary: {
            en: "A monthly rental costs less per day than renting daily, and it is the usual choice for new residents and long stays. Residents need a UAE driving licence; visitors can rent monthly on a recognised home licence or an International Driving Permit. With us, most cars need no deposit.",
            ar: "الإيجار الشهري أقل تكلفة لليوم الواحد من الإيجار اليومي، وهو الخيار المعتاد للمقيمين الجدد والإقامات الطويلة. يحتاج المقيمون إلى رخصة قيادة إماراتية، ويمكن للزوار الاستئجار شهرياً برخصة بلدهم المعترف بها أو برخصة قيادة دولية. ولدينا، معظم السيارات لا تحتاج إلى مبلغ تأمين.",
        },
        reviewed: "2026-12-15",
        sections: [
            {
                heading: { en: "Who rents monthly", ar: "من يستأجر شهرياً" },
                body: [
                    { en: "- New residents waiting to buy a car", ar: "- المقيمون الجدد الذين ينتظرون شراء سيارة" },
                    { en: "- Professionals on contracts of a few months", ar: "- المهنيون في عقود عمل لبضعة أشهر" },
                    { en: "- Families visiting for the season", ar: "- العائلات الزائرة خلال الموسم" },
                    { en: "- Companies that need cars for staff", ar: "- الشركات التي تحتاج سيارات لموظفيها" },
                ],
            },
            {
                heading: { en: "Licence rules", ar: "قواعد الرخصة" },
                body: [
                    {
                        en: "- UAE residents must drive on a UAE driving licence. Bring your Emirates ID and a copy of your passport.",
                        ar: "- يجب على المقيمين في الإمارات القيادة برخصة إماراتية. أحضر الهوية الإماراتية وصورة من جواز السفر.",
                    },
                    {
                        en: "- Visitors can rent on a home licence from a recognised country, or with an International Driving Permit, together with a passport and visit visa.",
                        ar: "- يمكن للزوار الاستئجار برخصة بلدهم إذا كانت من دولة معترف بها، أو برخصة قيادة دولية، مع جواز السفر وتأشيرة الزيارة.",
                    },
                    {
                        en: "If you become a resident during the rental, switch to a UAE licence before you keep driving.",
                        ar: "إذا أصبحت مقيماً خلال فترة الإيجار، انتقل إلى رخصة إماراتية قبل متابعة القيادة.",
                    },
                ],
            },
            {
                heading: { en: "What to ask before you book", ar: "ما تسأل عنه قبل الحجز" },
                body: [
                    { en: "- The monthly price and what it includes (insurance, maintenance)", ar: "- السعر الشهري وما يشمله (التأمين والصيانة)" },
                    { en: "- The mileage allowance per day or per month", ar: "- حد المسافة المسموح يومياً أو شهرياً" },
                    { en: "- Whether a deposit is needed for the car you want", ar: "- هل تحتاج السيارة التي تريدها إلى مبلغ تأمين" },
                    { en: "- How Salik tolls and traffic fines are billed", ar: "- كيف تُحتسب رسوم سالك والمخالفات المرورية" },
                ],
            },
            {
                heading: { en: "How it works with us", ar: "كيف يعمل لدينا" },
                body: [
                    { en: "- No deposit on economy, sedan, SUV and family cars. Luxury cars and supercars need a deposit that depends on the car.", ar: "- بدون مبلغ تأمين للسيارات الاقتصادية والسيدان والدفع الرباعي والعائلية. أما السيارات الفاخرة والخارقة فتحتاج مبلغ تأمين يعتمد على السيارة." },
                    { en: "- Each Salik gate you pass through is added to your bill.", ar: "- تُضاف كل بوابة سالك تعبرها إلى فاتورتك." },
                    { en: "- Traffic fines are charged at the fine amount, with no admin fee.", ar: "- تُحتسب المخالفات المرورية بقيمة المخالفة فقط، دون رسوم إدارية." },
                    { en: "- We deliver the car to you, and you can return it anywhere in the UAE.", ar: "- نوصّل السيارة إليك، ويمكنك إرجاعها في أي مكان في الإمارات." },
                    { en: "Send us the car type and start date on WhatsApp for a monthly price.", ar: "أرسل لنا نوع السيارة وتاريخ البدء على واتساب لتحصل على السعر الشهري." },
                ],
            },
        ],
        faqs: [
            {
                q: { en: "Is monthly car rental cheaper in Dubai?", ar: "هل الإيجار الشهري للسيارات أرخص في دبي؟" },
                a: { en: "Yes, per day. A monthly rate costs less per day than renting the same car daily.", ar: "نعم، لليوم الواحد. السعر الشهري أقل لليوم الواحد من استئجار السيارة نفسها يومياً." },
            },
            {
                q: { en: "Can a tourist rent a car monthly in Dubai?", ar: "هل يمكن للسائح استئجار سيارة شهرياً في دبي؟" },
                a: { en: "Yes, with a passport, a visit visa and a valid licence: a home licence from a recognised country, or an International Driving Permit.", ar: "نعم، بجواز السفر وتأشيرة الزيارة ورخصة سارية: رخصة بلده إذا كانت من دولة معترف بها، أو رخصة قيادة دولية." },
            },
        ],
        sources: [
            { name: "Khaleej Times: renting a car in Dubai, residents and tourists", url: "https://khaleejtimes.com/life-and-living/uae-rent-a-car-from-dh65-per-day-in-dubai-heres-how?amp=1" },
            { name: "Roads and Transport Authority (RTA)", url: "https://www.rta.ae" },
        ],
        related: ["/car-rental/business-bay", "/car-rental/dubai-silicon-oasis", "/guides/salik-tolls-for-rental-cars", "/guides/dubai-car-rental-security-deposit"],
    },
    {
        slug: "dubai-to-abu-dhabi-by-rental-car",
        title: { en: "Driving from Dubai to Abu Dhabi in a Rental Car", ar: "القيادة من دبي إلى أبوظبي بسيارة مستأجرة" },
        metaTitle: { en: "Dubai to Abu Dhabi by Rental Car: Route, Tolls, Tips", ar: "من دبي إلى أبوظبي بسيارة مستأجرة: الطريق والرسوم ونصائح" },
        metaDescription: {
            en: "Driving from Dubai to Abu Dhabi: about 140 km on the E11, Darb toll gates, speed limits with no buffer in Abu Dhabi, and returning the car.",
            ar: "القيادة من دبي إلى أبوظبي: نحو 140 كم عبر E11، وبوابات درب، وحدود السرعة بدون هامش في أبوظبي، وإرجاع السيارة. تمت المراجعة في ديسمبر 2026.",
        },
        summary: {
            en: "Dubai to Abu Dhabi is about 140 km on the E11 and usually takes 1 hour 15 minutes to 1 hour 30 minutes. You can drive our rental cars there. Expect Abu Dhabi's Darb tolls on the way in, and note that Abu Dhabi has no speed buffer.",
            ar: "المسافة من دبي إلى أبوظبي نحو 140 كم عبر طريق E11، وتستغرق عادةً من ساعة وربع إلى ساعة ونصف. يمكنك قيادة سياراتنا المستأجرة إلى هناك. توقّع رسوم درب في أبوظبي عند الدخول، وانتبه إلى أن أبوظبي لا تطبّق هامشاً على حدود السرعة.",
        },
        reviewed: "2026-12-15",
        sections: [
            {
                heading: { en: "The route", ar: "الطريق" },
                body: [
                    {
                        en: "Most drivers take the E11. In Dubai it is Sheikh Zayed Road; it continues past Jebel Ali to Abu Dhabi. The inland E311 (Sheikh Mohammed bin Zayed Road) is the alternative when the E11 is busy.",
                        ar: "يسلك معظم السائقين طريق E11، وهو في دبي شارع الشيخ زايد ويمتد بعد جبل علي حتى أبوظبي. والبديل عند ازدحامه هو الطريق الداخلي E311 (شارع الشيخ محمد بن زايد).",
                    },
                    {
                        en: "Leave Dubai before 7am or after 10am on weekdays to avoid the worst traffic.",
                        ar: "غادر دبي قبل 7 صباحاً أو بعد 10 صباحاً في أيام العمل لتتجنب أشد الازدحام.",
                    },
                ],
            },
            {
                heading: { en: "Tolls on the way", ar: "الرسوم على الطريق" },
                body: [
                    {
                        en: "- Salik gates in Dubai: AED 6.30 at peak times, AED 4.20 off-peak.",
                        ar: "- بوابات سالك في دبي: 6.30 درهم في الذروة و4.20 درهم خارجها.",
                    },
                    {
                        en: "- Darb, Abu Dhabi's toll: the Ghantoot gate on the E11 charges AED 4 per crossing at any time of day, since May 2026.",
                        ar: "- درب، نظام الرسوم في أبوظبي: بوابة غنتوت على E11 تحتسب 4 دراهم لكل عبور في أي وقت، منذ مايو 2026.",
                    },
                    {
                        en: "- Darb bridge gates into Abu Dhabi city: AED 4 at peak times, Monday to Saturday, 7am to 9am and 3pm to 7pm. Free on Sundays and public holidays.",
                        ar: "- بوابات درب على الجسور المؤدية إلى مدينة أبوظبي: 4 دراهم في الذروة، من الاثنين إلى السبت، من 7 إلى 9 صباحاً ومن 3 إلى 7 مساءً، ومجانية أيام الأحد والعطل الرسمية.",
                    },
                    {
                        en: "Ask us on WhatsApp how Darb crossings are billed on your rental.",
                        ar: "اسألنا على واتساب عن طريقة احتساب رسوم درب على إيجارك.",
                    },
                ],
            },
            {
                heading: { en: "Speed limits", ar: "حدود السرعة" },
                body: [
                    {
                        en: "Abu Dhabi enforces the number on the sign, with no buffer, so drive at or below the posted limit once you cross into the emirate. Speed cameras are frequent along the whole route.",
                        ar: "تطبّق أبوظبي الرقم المكتوب على اللوحة دون أي هامش، فالتزم بالحد المعلن أو أقل منه بعد دخولك الإمارة. كاميرات السرعة كثيرة على امتداد الطريق.",
                    },
                ],
            },
            {
                heading: { en: "Returning the car", ar: "إرجاع السيارة" },
                body: [
                    {
                        en: "You don't have to drive back. You can return the car anywhere in the UAE, including Abu Dhabi. Tell us where when you book.",
                        ar: "لا يلزمك العودة بالسيارة. يمكنك إرجاعها في أي مكان في الإمارات، ومنها أبوظبي. أخبرنا بالمكان عند الحجز.",
                    },
                ],
            },
        ],
        faqs: [
            {
                q: { en: "How long is the drive from Dubai to Abu Dhabi?", ar: "كم تستغرق القيادة من دبي إلى أبوظبي؟" },
                a: { en: "About 140 km on the E11, usually 1 hour 15 minutes to 1 hour 30 minutes in normal traffic.", ar: "نحو 140 كم عبر E11، وتستغرق عادةً من ساعة وربع إلى ساعة ونصف في حركة مرور عادية." },
            },
            {
                q: { en: "Can I drop off a Dubai rental car in Abu Dhabi?", ar: "هل يمكنني إرجاع سيارة مستأجرة من دبي في أبوظبي؟" },
                a: { en: "With us, yes. You can return the car anywhere in the UAE, including Abu Dhabi.", ar: "لدينا، نعم. يمكنك إرجاع السيارة في أي مكان في الإمارات، ومنها أبوظبي." },
            },
        ],
        sources: [
            { name: "Abu Dhabi Mobility: Darb", url: "https://admobility.gov.ae/en/darb" },
            { name: "Khaleej Times: new Darb gates from May 2026", url: "https://www.khaleejtimes.com/uae/abu-dhabi-darb-toll-gates-ghantoot-al-qurm-may-4-expansion" },
            { name: "Salik", url: "https://www.salik.ae" },
        ],
        related: ["/guides/salik-tolls-for-rental-cars", "/car-rental/dubai-marina", "/fleet"],
    },
];

export function findGuide(slug: string): Guide | undefined {
    return GUIDES.find((guide) => guide.slug === slug);
}

export function guideRoute(slug: string): string {
    return `/guides/${slug}`;
}
