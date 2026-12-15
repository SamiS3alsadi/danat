import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES, guideRoute } from "@/data/guides";
import { buildMetadata } from "@/i18n/meta";
import { isLocale, pathFor } from "@/i18n/routes";
import { Locale } from "@/i18n/translations";

type Props = { params: Promise<{ lang: string }> };

const COPY = {
    en: {
        title: "Dubai Car Rental Guides | Danat Aldonia",
        description: "Plain answers to what renters ask before they book in Dubai: licences, Salik tolls, security deposits and airport pickup.",
        eyebrow: "Before you rent",
        h1: "Dubai Car Rental Guides",
        intro: "Short, clear answers to the questions renters ask us most. Each guide is checked against official sources and dated.",
        read: "Read guide",
    },
    ar: {
        title: "أدلة استئجار السيارات في دبي | دانة الدنيا",
        description: "إجابات واضحة عمّا يسأله المستأجرون قبل الحجز في دبي: الرخص ورسوم سالك ومبلغ التأمين والاستلام من المطار.",
        eyebrow: "قبل أن تستأجر",
        h1: "أدلة استئجار السيارات في دبي",
        intro: "إجابات قصيرة وواضحة عن أكثر ما يسألنا عنه المستأجرون. كل دليل مُراجَع وفق مصادر رسمية ومؤرَّخ.",
        read: "اقرأ الدليل",
    },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { lang } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    return buildMetadata({ locale, route: "/guides", title: COPY[locale].title, description: COPY[locale].description });
}

export default async function GuidesIndex({ params }: Props) {
    const { lang } = await params;
    const locale: Locale = isLocale(lang) ? lang : "en";
    const c = COPY[locale];

    return (
        <div className="bg-black min-h-screen py-24">
            <div className="container" style={{ maxWidth: "960px", margin: "0 auto", padding: "0 24px" }}>
                <header style={{ marginBottom: "56px" }}>
                    <span style={{ color: "var(--accent-gold)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "12px", display: "block", marginBottom: "16px" }}>
                        {c.eyebrow}
                    </span>
                    <h1 style={{ fontSize: "clamp(2.25rem, 6vw, 3.5rem)", fontWeight: 900, color: "#fff", marginBottom: "20px", lineHeight: 1.1 }}>{c.h1}</h1>
                    <p style={{ color: "var(--text-secondary)", fontSize: "18px", lineHeight: 1.7, maxWidth: "65ch" }}>{c.intro}</p>
                </header>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                    {GUIDES.map((guide) => (
                        <li key={guide.slug}>
                            <Link
                                href={pathFor(locale, guideRoute(guide.slug))}
                                style={{ display: "flex", flexDirection: "column", gap: "12px", height: "100%", padding: "28px", backgroundColor: "var(--surface-primary)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px" }}
                            >
                                <h2 style={{ color: "#fff", fontSize: "20px", fontWeight: 800, lineHeight: 1.3 }}>{guide.title[locale]}</h2>
                                <p style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: 1.6, flex: 1 }}>{guide.metaDescription[locale]}</p>
                                <span style={{ color: "var(--accent-gold)", fontWeight: 700, fontSize: "14px" }}>{c.read} →</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
