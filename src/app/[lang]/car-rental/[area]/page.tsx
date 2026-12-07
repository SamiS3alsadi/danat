import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import fleetData from "@/data/fleet.json";
import { Car } from "@/data/types";
import { AREAS, areaRoute, findArea } from "@/data/areas";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/i18n/meta";
import { formatPrice } from "@/i18n/format";
import { BASE_URL, isLocale, pathFor, urlFor } from "@/i18n/routes";
import { serverT } from "@/i18n/server";
import { Locale } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string; area: string }> };

/** Page-level labels. Kept beside the page so the area copy stays in one place. */
const LABELS = {
    en: {
        eyebrow: `In Dubai since ${siteConfig.foundedYear}`,
        h1: (area: string) => `Car Rental in ${area}`,
        handover: "How delivery works here",
        goodFor: "Who rents here",
        cars: (area: string) => `Cars you can rent in ${area}`,
        carsNote: "Prices are per day and include 5% VAT. Weekly and monthly rates are lower per day.",
        fullFleet: "See the full fleet",
        need: "What you need to rent",
        needItems: [
            "A valid driving license (UAE or international)",
            "Passport copy, plus your visit visa if one applies",
            "UAE residents: Emirates ID and UAE driving license",
            "Minimum age is typically 21, and may be 25 for supercars",
        ],
        faq: "Common questions",
        otherAreas: "Other areas we deliver to",
        allAreas: "All delivery areas",
        book: "Book on WhatsApp",
        call: "Call Now",
        whatsapp: (area: string) =>
            `Hi, I'd like to rent a car in ${area}. Can you share availability and prices?`,
        home: "Home",
        areas: "Delivery Areas",
    },
    ar: {
        eyebrow: `في دبي منذ ${siteConfig.foundedYear}`,
        h1: (area: string) => `تأجير سيارات في ${area}`,
        handover: "كيف يتم التوصيل هنا",
        goodFor: "من يستأجر هنا",
        cars: (area: string) => `سيارات يمكنك استئجارها في ${area}`,
        carsNote: "الأسعار لليوم الواحد وتشمل ضريبة القيمة المضافة 5%. الأسعار الأسبوعية والشهرية أقل لليوم الواحد.",
        fullFleet: "شاهد الأسطول كاملاً",
        need: "ما تحتاجه للاستئجار",
        needItems: [
            "رخصة قيادة سارية (إماراتية أو دولية)",
            "صورة جواز السفر، وتأشيرة الزيارة إن وُجدت",
            "للمقيمين في الإمارات: الهوية الإماراتية ورخصة القيادة الإماراتية",
            "الحد الأدنى للعمر عادةً 21 سنة، وقد يكون 25 سنة للسيارات الخارقة",
        ],
        faq: "أسئلة شائعة",
        otherAreas: "مناطق أخرى نوصّل إليها",
        allAreas: "جميع مناطق التوصيل",
        book: "احجز عبر واتساب",
        call: "اتصل الآن",
        whatsapp: (area: string) =>
            `مرحباً، أرغب في استئجار سيارة في ${area}. هل يمكنكم إخباري بالتوفر والأسعار؟`,
        home: "الرئيسية",
        areas: "مناطق التوصيل",
    },
} as const;

export const dynamicParams = false;

export function generateStaticParams() {
    return AREAS.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang, area: slug } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    const area = findArea(slug);
    if (!area) return {};

    return buildMetadata({
        locale,
        route: areaRoute(area.slug),
        title: area.metaTitle[locale],
        description: area.metaDescription[locale],
    });
}

const section: React.CSSProperties = { marginBottom: "56px" };
const h2: React.CSSProperties = { fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 800, color: "#fff", marginBottom: "16px" };
const body: React.CSSProperties = { color: "var(--text-secondary)", fontSize: "17px", lineHeight: 1.75, maxWidth: "72ch" };
const card: React.CSSProperties = {
    backgroundColor: "var(--surface-primary)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "24px",
};

export default async function AreaPage({ params }: Props) {
    const { lang, area: slug } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    const area = findArea(slug);
    if (!area) notFound();

    const t = serverT(lang);
    const l = LABELS[locale];
    const name = area.name[locale];
    const cars = fleetData as Car[];
    const others = AREAS.filter((a) => a.slug !== area.slug);

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Car rental",
        name: l.h1(name),
        description: area.intro[locale],
        url: urlFor(locale, areaRoute(area.slug)),
        provider: { "@id": `${BASE_URL}/#business` },
        areaServed: { "@type": "Place", name: `${area.name.en}, Dubai, United Arab Emirates` },
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: area.faqs.map((item) => ({
            "@type": "Question",
            name: item.q[locale],
            acceptedAnswer: { "@type": "Answer", text: item.a[locale] },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: l.home, item: urlFor(locale, "/") },
            { "@type": "ListItem", position: 2, name: l.areas, item: urlFor(locale, "/delivery-areas") },
            { "@type": "ListItem", position: 3, name, item: urlFor(locale, areaRoute(area.slug)) },
        ],
    };

    return (
        <>
            {[serviceSchema, faqSchema, breadcrumbSchema].map((schema, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}

            <div className="bg-black min-h-screen py-24">
                <div className="container" style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
                    {/* Breadcrumb */}
                    <nav aria-label="Breadcrumb" style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "32px" }}>
                        <Link href={pathFor(locale, "/")} className="hover:text-gold transition-colors">{l.home}</Link>
                        {" / "}
                        <Link href={pathFor(locale, "/delivery-areas")} className="hover:text-gold transition-colors">{l.areas}</Link>
                        {" / "}
                        <span style={{ color: "var(--text-secondary)" }}>{name}</span>
                    </nav>

                    {/* Direct answer first: the H1 and one clear paragraph. */}
                    <header style={section}>
                        <span style={{ color: "var(--accent-gold)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "12px", display: "block", marginBottom: "16px" }}>
                            {l.eyebrow}
                        </span>
                        <h1 style={{ fontSize: "clamp(2.25rem, 6vw, 3.5rem)", fontWeight: 900, color: "#fff", marginBottom: "24px", lineHeight: 1.1 }}>
                            {l.h1(name)}
                        </h1>
                        <p style={{ ...body, fontSize: "19px", color: "#fff" }}>{area.intro[locale]}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
                            <a href={siteConfig.whatsappMessage(l.whatsapp(name))} className="btn btn-primary" style={{ padding: "14px 32px", fontSize: "14px" }}>
                                {l.book}
                            </a>
                            <a href={siteConfig.tel} className="btn btn-secondary" style={{ padding: "14px 32px", fontSize: "14px" }}>
                                {l.call} · <span dir="ltr">{siteConfig.phoneDisplay}</span>
                            </a>
                        </div>
                    </header>

                    <section style={section}>
                        <h2 style={h2}>{l.handover}</h2>
                        <p style={body}>{area.handover[locale]}</p>
                    </section>

                    <section style={section}>
                        <h2 style={h2}>{l.goodFor}</h2>
                        <p style={body}>{area.goodFor[locale]}</p>
                    </section>

                    <section style={section}>
                        <h2 style={h2}>{l.cars(name)}</h2>
                        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 16px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
                            {cars.map((car) => (
                                <li key={car.slug} style={card}>
                                    <Link href={pathFor(locale, `/fleet/${car.slug}`)} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                        <span style={{ color: "#fff", fontWeight: 700, fontSize: "16px" }}>{car.brand} {car.name}</span>
                                        <span style={{ color: "var(--accent-gold)", fontWeight: 700, fontSize: "15px" }}>
                                            {formatPrice(car.pricePerDay, locale)} {t.fleet.perDay}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p style={{ ...body, fontSize: "14px" }}>{l.carsNote}</p>
                        <p style={{ marginTop: "16px" }}>
                            <Link href={pathFor(locale, "/fleet")} style={{ color: "var(--accent-gold)", fontWeight: 700, fontSize: "15px" }}>
                                {l.fullFleet} →
                            </Link>
                        </p>
                    </section>

                    <section style={section}>
                        <h2 style={h2}>{l.need}</h2>
                        <ul style={{ ...body, paddingInlineStart: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                            {l.needItems.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </section>

                    <section style={section}>
                        <h2 style={h2}>{l.faq}</h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {area.faqs.map((item) => (
                                <div key={item.q.en} style={card}>
                                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "17px", marginBottom: "8px" }}>{item.q[locale]}</h3>
                                    <p style={{ ...body, fontSize: "16px" }}>{item.a[locale]}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 style={h2}>{l.otherAreas}</h2>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: "12px" }}>
                            {others.map((other) => (
                                <li key={other.slug}>
                                    <Link
                                        href={pathFor(locale, areaRoute(other.slug))}
                                        className="hover:text-gold transition-colors"
                                        style={{ display: "inline-block", padding: "10px 18px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", color: "var(--text-secondary)", fontSize: "14px" }}
                                    >
                                        {other.name[locale]}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href={pathFor(locale, "/delivery-areas")} style={{ display: "inline-block", padding: "10px 18px", color: "var(--accent-gold)", fontSize: "14px", fontWeight: 700 }}>
                                    {l.allAreas} →
                                </Link>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </>
    );
}
