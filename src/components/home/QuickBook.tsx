"use client";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { siteConfig } from "@/config/site";
import { fill } from "@/i18n/format";

/** Today's date as YYYY-MM-DD in the visitor's own time zone. */
function today(): string {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
}

const field: React.CSSProperties = {
    width: "100%",
    height: "48px",
    padding: "0 14px",
    backgroundColor: "rgba(0,0,0,0.55)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    colorScheme: "dark",
};

const label: React.CSSProperties = {
    display: "block",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    marginBottom: "8px",
};

/**
 * Quick booking box: car type, dates and area become a pre-written WhatsApp
 * message. Nothing is sent to a server; the visitor reviews the message in
 * WhatsApp before sending it.
 */
export default function QuickBook() {
    const { t } = useLanguage();
    const q = t.quickBook;
    const [type, setType] = useState("");
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    const [area, setArea] = useState("");

    const minStart = today();
    const minEnd = start || minStart;
    const endInvalid = Boolean(start && end && end < start);

    function message(): string {
        const lines = [fill(q.msgIntro, { type: type || q.msgAnyCar })];
        if (start) lines.push(fill(q.msgStart, { date: start }));
        if (end) lines.push(fill(q.msgEnd, { date: end }));
        if (area) lines.push(fill(q.msgArea, { area }));
        lines.push(q.msgClose);
        return lines.join("\n");
    }

    function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (endInvalid) return;
        window.open(siteConfig.whatsappMessage(message()), "_blank", "noopener,noreferrer");
    }

    return (
        <form
            onSubmit={onSubmit}
            aria-label={q.title}
            style={{
                marginTop: "40px",
                padding: "24px",
                backgroundColor: "rgba(12,12,12,0.78)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(197,160,33,0.25)",
                borderRadius: "18px",
                maxWidth: "980px",
            }}
        >
            <p style={{ color: "#fff", fontWeight: 700, fontSize: "16px", marginBottom: "18px" }}>{q.title}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-[14px] items-end">
                <div>
                    <label htmlFor="qb-type" style={label}>{q.typeLabel}</label>
                    <select id="qb-type" value={type} onChange={(e) => setType(e.target.value)} style={field}>
                        <option value="">{q.typeAny}</option>
                        {q.types.map((name) => (
                            <option key={name} value={name}>{name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="qb-start" style={label}>{q.startLabel}</label>
                    <input id="qb-start" type="date" min={minStart} value={start} onChange={(e) => setStart(e.target.value)} style={field} />
                </div>
                <div>
                    <label htmlFor="qb-end" style={label}>{q.endLabel}</label>
                    <input
                        id="qb-end"
                        type="date"
                        min={minEnd}
                        value={end}
                        onChange={(e) => setEnd(e.target.value)}
                        aria-invalid={endInvalid}
                        aria-describedby={endInvalid ? "qb-end-error" : undefined}
                        style={{ ...field, borderColor: endInvalid ? "#e5484d" : field.border as string }}
                    />
                </div>
                <div>
                    <label htmlFor="qb-area" style={label}>{q.areaLabel}</label>
                    <select id="qb-area" value={area} onChange={(e) => setArea(e.target.value)} style={field}>
                        <option value="">{q.areaAny}</option>
                        {q.areas.map((name) => (
                            <option key={name} value={name}>{name}</option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="btn btn-primary" style={{ height: "48px", width: "100%", justifyContent: "center", whiteSpace: "nowrap", paddingInline: "22px" }}>
                    {q.submit}
                </button>
            </div>
            {endInvalid && (
                <p id="qb-end-error" role="alert" style={{ color: "#ff8a8a", fontSize: "13px", marginTop: "12px" }}>{q.endError}</p>
            )}
            <p style={{ color: "var(--text-muted)", fontSize: "12px", marginTop: "14px" }}>{q.note}</p>
        </form>
    );
}
