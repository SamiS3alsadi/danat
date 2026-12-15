import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, findGuide, guideRoute } from "@/data/guides";
import { AREAS, areaRoute } from "@/data/areas";
import fleetData from "@/data/fleet.json";
import { Car } from "@/data/types";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/i18n/meta";
import { BASE_URL, isLocale, pathFor, urlFor } from "@/i18n/routes";
import { Locale } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string; slug: string }> };

const LABELS = {
    en: {
        home: "Home",
        guides: "Guides",
        reviewed: (date: string) => `Facts checked ${date}`,
        faq: "Quick answers",
        sources: "Sources",
        related: "Related",
        ask: "Still have a question? Ask us on WhatsApp.",
        book: "Ask on WhatsApp",
        whatsapp: (title: string) => `Hi, I read your guide "${title}" and have a question.`,
        allGuides: "All guides",
    },
    ar: {
        home: "الرئيسية",
        guides: "أدلة",
        reviewed: (date: string) => `تمت مراجعة المعلومات في ${date}`,
        faq: "إجابات سريعة",
        sources: "المصادر",
        related: "صفحات ذات صلة",
        ask: "لديك سؤال؟ اسألنا على واتساب.",
        book: "اسألنا على واتساب",
        whatsapp: (title: string) => `مرحباً، قرأت دليلكم "${title}" ولدي سؤال.`,
        allGuides: "جميع الأدلة",
    },
} as const;

function formatDate(iso: string, locale: Locale): string {
    return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}

/** A readable label for an internal route, used in the "Related" list. */
function routeLabel(route: string, locale: Locale): string {
    const guide = GUIDES.find((g) => guideRoute(g.slug) === route);
    if (guide) return guide.title[locale];
    const area = AREAS.find((a) => areaRoute(a.slug) === route);
    if (area) return locale === "ar" ? `تأجير سيارات في ${area.name.ar}` : `Car rental in ${area.name.en}`;
    const car = (fleetData as Car[]).find((c) => `/fleet/${c.slug}` === route);
    if (car) return `${car.brand} ${car.name}`;
    const fixed: Record<string, [string, string]> = {
        "/fleet": ["Our fleet", "أسطولنا"],
        "/pricing": ["Prices", "الأسعار"],
        "/faq": ["FAQ", "الأسئلة الشائعة"],
        "/delivery-areas": ["Delivery areas", "مناطق التوصيل"],
    };
    const label = fixed[route];
    return label ? label[locale === "ar" ? 1 : 0] : route;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang, slug } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    const guide = findGuide(slug);
    if (!guide) return {};
    return buildMetadata({
        locale,
        route: guideRoute(guide.slug),
        title: guide.metaTitle[locale],
        description: guide.metaDescription[locale],
    });
}

const section: React.CSSProperties = { marginBottom: "48px" };
const h2: React.CSSProperties = { fontSize: "clamp(1.4rem, 3vw, 1.85rem)", fontWeight: 800, color: "#fff", marginBottom: "16px" };
const body: React.CSSProperties = { color: "var(--text-secondary)", fontSize: "17px", lineHeight: 1.75, maxWidth: "70ch" };
const card: React.CSSProperties = {
    backgroundColor: "var(--surface-primary)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "24px",
};

/** Renders a section's paragraphs, grouping consecutive "- " lines into one list. */
function SectionBody({ lines }: { lines: string[] }) {
    const blocks: (string | string[])[] = [];
    for (const line of lines) {
        if (line.startsWith("- ")) {
            const last = blocks[blocks.length - 1];
            if (Array.isArray(last)) last.push(line.slice(2));
            else blocks.push([line.slice(2)]);
        } else {
            blocks.push(line);
        }
    }
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {blocks.map((block, i) =>
                Array.isArray(block) ? (
                    <ul key={i} style={{ ...body, paddingInlineStart: "22px", display: "flex", flexDirection: "column", gap: "8px", listStyle: "disc" }}>
                        {block.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                ) : (
                    <p key={i} style={body}>{block}</p>
                ),
            )}
        </div>
    );
}

export default async function GuidePage({ params }: Props) {
    const { lang, slug } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    const guide = findGuide(slug);
    if (!guide) notFound();

    const l = LABELS[locale];
    const url = urlFor(locale, guideRoute(guide.slug));

    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title[locale],
        description: guide.summary[locale],
        inLanguage: locale,
        url,
        dateModified: guide.reviewed,
        author: { "@id": `${BASE_URL}/#business` },
        publisher: { "@id": `${BASE_URL}/#business` },
        citation: guide.sources.map((s) => s.url),
    };
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((item) => ({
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
            { "@type": "ListItem", position: 2, name: l.guides, item: urlFor(locale, "/guides") },
            { "@type": "ListItem", position: 3, name: guide.title[locale], item: url },
        ],
    };

    return (
        <>
            {[articleSchema, faqSchema, breadcrumbSchema].map((schema, i) => (
                <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            ))}

            <article className="bg-black min-h-screen py-24">
                <div className="container" style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px" }}>
                    <nav aria-label="Breadcrumb" style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "32px" }}>
                        <Link href={pathFor(locale, "/")} className="hover:text-gold transition-colors">{l.home}</Link>
                        {" / "}
                        <Link href={pathFor(locale, "/guides")} className="hover:text-gold transition-colors">{l.guides}</Link>
                    </nav>

                    <header style={section}>
                        <h1 style={{ fontSize: "clamp(2rem, 5.5vw, 3.25rem)", fontWeight: 900, color: "#fff", marginBottom: "20px", lineHeight: 1.12 }}>
                            {guide.title[locale]}
                        </h1>
                        <p style={{ color: "var(--accent-gold)", fontSize: "13px", fontWeight: 700, marginBottom: "24px" }}>
                            <time dateTime={guide.reviewed}>{l.reviewed(formatDate(guide.reviewed, locale))}</time>
                        </p>
                        <p style={{ ...body, fontSize: "19px", color: "#fff" }}>{guide.summary[locale]}</p>
                    </header>

                    {guide.sections.map((s) => (
                        <section key={s.heading.en} style={section}>
                            <h2 style={h2}>{s.heading[locale]}</h2>
                            <SectionBody lines={s.body.map((line) => line[locale])} />
                        </section>
                    ))}

                    <section style={section}>
                        <h2 style={h2}>{l.faq}</h2>
                        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {guide.faqs.map((item) => (
                                <div key={item.q.en} style={card}>
                                    <h3 style={{ color: "#fff", fontWeight: 700, fontSize: "17px", marginBottom: "8px" }}>{item.q[locale]}</h3>
                                    <p style={{ ...body, fontSize: "16px" }}>{item.a[locale]}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section style={{ ...card, ...section, borderColor: "rgba(197,160,33,0.25)", textAlign: "center" }}>
                        <p style={{ color: "#fff", fontSize: "18px", fontWeight: 700, marginBottom: "20px" }}>{l.ask}</p>
                        <a href={siteConfig.whatsappMessage(l.whatsapp(guide.title[locale]))} className="btn btn-primary" style={{ padding: "14px 32px", fontSize: "14px" }}>
                            {l.book}
                        </a>
                    </section>

                    <section style={section}>
                        <h2 style={h2}>{l.related}</h2>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: "12px" }}>
                            {[...guide.related, "/guides"].map((route) => (
                                <li key={route}>
                                    <Link
                                        href={pathFor(locale, route)}
                                        className="hover:text-gold transition-colors"
                                        style={{ display: "inline-block", padding: "10px 18px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", color: "var(--text-secondary)", fontSize: "14px" }}
                                    >
                                        {route === "/guides" ? l.allGuides : routeLabel(route, locale)}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 style={{ ...h2, fontSize: "16px", color: "var(--text-muted)" }}>{l.sources}</h2>
                        <ul style={{ ...body, fontSize: "14px", paddingInlineStart: "20px", listStyle: "disc" }}>
                            {guide.sources.map((source) => (
                                <li key={source.url}>
                                    <a href={source.url} rel="noopener" target="_blank" className="hover:text-gold transition-colors" style={{ textDecoration: "underline" }}>
                                        {source.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </article>
        </>
    );
}
