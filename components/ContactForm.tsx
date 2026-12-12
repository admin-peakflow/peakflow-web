"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { WEB3FORMS_ENDPOINT, contact, web3formsKey } from "@/lib/site";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";

const TOPICS = [
  "Raynet CRM a automatizace obchodu",
  "ERP nebo systém na míru",
  "AI asistent nebo chatbot",
  "Data a reporting",
  "Nevím, poradíte",
];

/** Texty formuláře v obou jazycích (PF-1011). Data jdou na stejný Web3Forms klíč. */
const COPY = {
  cs: {
    topics: TOPICS,
    messageLabel: "Jaké systémy používáte a co vás trápí",
    messagePlaceholder: "ERP, e‑shop, CRM… a co byste rádi vyřešili",
    subject: "Nová poptávka z PeakFlow.cz",
    sent: "Děkujeme. Ozveme se do 2 pracovních dnů s návrhem termínu.",
    error: "Odeslání se nepodařilo. Zkuste to prosím znovu, nebo nám napište přímo na",
    name: "Jméno a příjmení",
    namePh: "Jan Novák",
    company: "Firma",
    companyPh: "Firma s.r.o.",
    email: "E‑mail",
    emailPh: "jan@firma.cz",
    phone: "Telefon",
    phonePh: "+420",
    topic: "Co vás zajímá",
    sending: "Odesílám…",
    submit: "Odeslat a domluvit termín\u00a0→",
    legal: "Odesláním souhlasíte se zpracováním údajů za účelem kontaktu. Ceny sdělujeme až po poptání.",
  },
  en: {
    topics: [
      "Second Brain for our company",
      "Custom ERP or internal system",
      "Sales and back-office automation",
      "AI assistant or chatbot",
      "Data and reporting",
      "Not sure yet — advise us",
    ],
    messageLabel: "Which systems you use and what slows you down",
    messagePlaceholder: "ERP, e‑shop, CRM… and what you would like to fix",
    subject: "New enquiry from PeakFlow.cz (EN)",
    sent: "Thank you. We will reply within 2 business days with a proposed time.",
    error: "Sending failed. Please try again, or email us directly at",
    name: "Full name",
    namePh: "Jane Smith",
    company: "Company",
    companyPh: "Company Ltd.",
    email: "Email",
    emailPh: "jane@company.com",
    phone: "Phone",
    phonePh: "+44 …",
    topic: "What are you interested in",
    sending: "Sending…",
    submit: "Send and book a call\u00a0→",
    legal: "By sending this form you agree that we process your details to get back to you. We quote prices after a first call.",
  },
};

type Props = {
  /** Volby v roletce „Co vás zajímá“. */
  topics?: string[];
  messageLabel?: string;
  messagePlaceholder?: string;
  /** Odkud poptávka přišla — jde do předmětu e-mailu. */
  source?: string;
  /**
   * Servisní landingy (slug → název). Když stránka přijde s `?sluzba=<slug>`
   * (tlačítka na /<slug>/), služba se pošle ve skrytém poli a předvyplní se zpráva.
   */
  services?: Record<string, string>;
  lang?: "cs" | "en";
};

export function ContactForm({
  lang = "cs",
  topics,
  messageLabel,
  messagePlaceholder,
  source,
  services,
}: Props = {}) {
  const t = COPY[lang];
  topics = topics ?? t.topics;
  messageLabel = messageLabel ?? t.messageLabel;
  messagePlaceholder = messagePlaceholder ?? t.messagePlaceholder;
  const [status, setStatus] = useState<Status>("idle");
  const [service, setService] = useState<{ slug: string; name: string } | null>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // ?sluzba=<slug> čteme až v prohlížeči (statický export, useSearchParams by chtěl Suspense).
  // Bereme jen známé slugy, ať do zprávy nejde libovolný text z URL.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("sluzba");
    const name = slug && services && Object.prototype.hasOwnProperty.call(services, slug) ? services[slug] : null;
    if (!slug || !name) return;
    setService({ slug, name });
    const message = messageRef.current;
    if (message && !message.value) message.value = `Mám zájem o: ${name}\n\n`;
  }, [services]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot. `botcheck` is Web3Forms' own field name, so a bot that fills it
    // gets rejected server-side too, not just here.
    if (data.get("botcheck")) {
      setStatus("sent");
      form.reset();
      return;
    }

    if (!web3formsKey) {
      console.error(
        "[PeakFlow] Chybí NEXT_PUBLIC_WEB3FORMS_KEY — formulář nemá kam odeslat. " +
          "Nastavte ji v Workers & Pages → peakflow-web → Settings → Variables and Secrets " +
          "a spusťte nový deploy.",
      );
      setStatus("error");
      return;
    }

    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");

    setStatus("sending");
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `${t.subject}${source ? ` (${source})` : ""}${
            service ? ` [${service.name}]` : ""
          } — ${name}`,
          from_name: "PeakFlow.cz",
          // Reply in the mail client goes straight to the lead.
          replyto: email,
          name,
          email,
          company: data.get("company") || "—",
          phone: data.get("phone") || "—",
          topic: data.get("topic"),
          message: data.get("message") || "—",
          source: source ?? "kontakt",
          ...(service ? { sluzba: `${service.name} (/${service.slug}/)` } : {}),
          language: lang,
        }),
      });

      // Web3Forms can answer 200 with success:false (e.g. a rejected key),
      // so the body decides, not the status code alone.
      const result = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(result?.message ?? `HTTP ${response.status}`);
      }

      // Konverze pro GTM (GA4, Sklik Lead, Meta Lead, TikTok SubmitForm).
      // Jen po skutečném přijetí zprávy — honeypot a chyby sem nedojdou.
      // Žádné osobní údaje, jen odkud lead přišel a téma.
      track("generate_lead", {
        form_name: source ?? "kontakt",
        lead_source: source ?? "kontakt",
        lead_topic: String(data.get("topic") ?? ""),
      });

      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("[PeakFlow] Odeslání formuláře selhalo:", error);
      setStatus("error");
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-track-form={source ?? "kontakt"}>
      {status === "sent" && (
        <div className={styles.notice} role="status">
          {t.sent}
        </div>
      )}
      {status === "error" && (
        <div className={styles.error} role="alert">
          {t.error} <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </div>
      )}

      <div className={styles.pair}>
        <label className={styles.field}>
          {t.name}
          <input
            className={styles.input}
            name="name"
            required
            autoComplete="name"
            placeholder={t.namePh}
          />
        </label>
        <label className={styles.field}>
          {t.company}
          <input
            className={styles.input}
            name="company"
            autoComplete="organization"
            placeholder={t.companyPh}
          />
        </label>
      </div>

      <div className={styles.pair}>
        <label className={styles.field}>
          {t.email}
          <input
            className={styles.input}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.emailPh}
          />
        </label>
        <label className={styles.field}>
          {t.phone}
          <input
            className={styles.input}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={t.phonePh}
          />
        </label>
      </div>

      <label className={styles.field}>
        {t.topic}
        <select className={styles.select} name="topic" defaultValue={topics[0]}>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        {messageLabel}
        <textarea
          className={styles.textarea}
          name="message"
          ref={messageRef}
          rows={5}
          placeholder={messagePlaceholder}
        />
      </label>

      {service && <input type="hidden" name="sluzba" value={service.slug} />}

      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="srOnly"
      />

      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.submit}
      </button>
      <p className={styles.legal}>{t.legal}</p>
    </form>
  );
}
