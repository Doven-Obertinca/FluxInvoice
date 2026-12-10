'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Check,
  FileCheck2,
  ScanLine,
  Sparkles,
  Users,
  ShieldCheck,
  LockKeyhole,
  Download,
  Pause,
  Play,
  Menu,
  X,
  Minus,
} from 'lucide-react';
import { BrandLogo } from './brand-logo';
import s from './homepage.module.css';

const steps = [
  {
    title: 'Alles im Überblick',
    text: 'Umsatz, offene Beträge und Ihre nächsten Schritte. Ihr Dashboard bringt die wichtigen Informationen an einen Ort.',
    image: 'dashboard',
  },
  {
    title: 'Angaben übernehmen',
    text: 'PDFs und Fotos einlesen oder QR-Codes scannen. Übernehmen Sie passende Angaben und prüfen Sie diese vor dem Speichern.',
    image: 'dashboard',
  },
  {
    title: 'Prüfen und ausstellen',
    text: 'Kunde und Leistungen ergänzen, XRechnung prüfen lassen und die Ausstellung bewusst bestätigen.',
    image: 'dashboard',
  },
  {
    title: 'Autopilot einschalten',
    text: 'Offene Aufgaben, bekannte Zahlungsfristen und nächste Schritte im Blick. Sie entscheiden, was passiert.',
    image: 'autopilot',
  },
  {
    title: 'Mit Ihrem Alltag wachsen',
    text: 'Starten Sie kostenlos. Vergleichen Sie die verfügbaren Tarife und behalten Sie Ihre monatliche Nutzung im Blick.',
    image: 'pricing',
  },
];
const features = [
  {
    Icon: FileCheck2,
    title: 'E-Rechnungen erstellen',
    text: 'Vom ersten Entwurf zur geprüften XRechnung. Mit klaren Schritten und verständlichen Hinweisen.',
    href: '/xrechnung',
    image: 'dashboard',
  },
  {
    Icon: Sparkles,
    title: 'Autopilot für Ihren Alltag',
    text: 'Rechnungen, Fristen und offene Aufgaben zusammen sehen. Hinweise öffnen und bewusst entscheiden.',
    href: '/funktionen/autopilot',
    image: 'autopilot',
  },
  {
    Icon: ScanLine,
    title: 'Einlesen statt abtippen',
    text: 'Angaben aus PDFs, Fotos oder QR-Codes übernehmen. Sie behalten die Kontrolle über jedes Detail.',
    href: '/invoices/import',
    image: 'dashboard',
  },
  {
    Icon: Users,
    title: 'Ein Ort für Ihre Kunden',
    text: 'Kunden zentral verwalten und für die nächste Rechnung wiederverwenden. Weniger Suchen, mehr Überblick.',
    href: '/customers',
    image: 'pricing',
  },
];

export function Homepage({
  beta,
  freeLimit,
}: {
  beta: boolean;
  freeLimit: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [invoices, setInvoices] = useState(25);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 160);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (motion.matches) {
        video.current?.pause();
        setPlaying(false);
      } else {
        void video.current
          ?.play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
    };
    sync();
    motion.addEventListener('change', sync);
    return () => {
      window.removeEventListener('scroll', onScroll);
      motion.removeEventListener('change', sync);
    };
  }, []);
  const toggleVideo = () => {
    if (playing) {
      video.current?.pause();
      setPlaying(false);
    } else {
      void video.current
        ?.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };
  return (
    <div className={s.home}>
      <a className="skip-link" href="#home-main">
        Zum Inhalt
      </a>
      <div className={s.announcement} role="region" aria-label="Neuigkeiten">
        <Link href="/funktionen/autopilot">
          ERechno Autopilot · Weniger Aufwand. Mehr Überblick.{' '}
          <span>Entdecken</span>
        </Link>
      </div>
      <header className={`${s.header} ${scrolled ? s.scrolled : ''}`}>
        <Link href="/" className={s.brand}>
          <BrandLogo />
          <span>ERechno</span>
        </Link>
        <nav
          className={`${s.pill} ${mobile ? s.mobileOpen : ''}`}
          aria-label="Hauptnavigation"
        >
          <details className={s.navDropdown}>
            <summary>Plattform</summary>
            <div>
              <Link href="/xrechnung">XRechnung erstellen</Link>
              <Link href="/funktionen/autopilot">Autopilot</Link>
              <Link href="/e-rechnung-empfangen">Rechnungen empfangen</Link>
              <Link href="/kostenlos/xrechnung-anzeigen">XML-Viewer</Link>
            </div>
          </details>
          <details className={s.navDropdown}>
            <summary>Wissen</summary>
            <div>
              <Link href="/hilfe">Hilfe & Anleitung</Link>
              <Link href="/ratgeber/xrechnung-oder-zugferd">
                XRechnung & ZUGFeRD
              </Link>
              <Link href="/sicherheit">Sicherheit</Link>
            </div>
          </details>
          <Link href="#funktionen" onClick={() => setMobile(false)}>
            Funktionen
          </Link>
          <Link href="/preise">Preise</Link>
          <Link className={s.pillCta} href="/sign-up">
            Kostenlos starten
          </Link>
        </nav>
        <div className={s.headerActions}>
          <Link href="/sign-in">Anmelden</Link>
          <Link className={s.whiteButton} href="/sign-up">
            Kostenlos starten
          </Link>
        </div>
        <button
          className={s.mobileToggle}
          aria-label={mobile ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </header>
      <main id="home-main" className={s.main}>
        <section className={s.hero}>
          <video
            ref={video}
            className={s.heroVideo}
            loop
            muted
            playsInline
            preload="metadata"
            poster="/home/hero-poster.jpg"
            aria-hidden="true"
          >
            <source src="/home/hero.mp4" type="video/mp4" />
          </video>
          <div className={s.heroShade} />
          <div className={s.heroContent}>
            <p className={s.heroEyebrow}>IHRE E-RECHNUNG. EINFACH & DIGITAL.</p>
            <h1>
              Weniger Aufwand.
              <br />
              Mehr Zeit fürs Wesentliche.
            </h1>
            <p>
              {beta
                ? 'Kunden verwalten, Rechnungsentwürfe vorbereiten und Dokumente lesen. Entdecken Sie Ihren neuen digitalen Arbeitsplatz.'
                : 'ERechno bringt Ihre Rechnungen, Kunden und Zahlungsfristen zusammen. Erstellen Sie E-Rechnungen mit klaren Schritten – und behalten Sie mit Autopilot den Überblick.'}
            </p>
            <Link className={s.whiteButton} href="/sign-up">
              Kostenlos starten
            </Link>
            <small>Keine Kreditkarte erforderlich</small>
          </div>
          <div className={s.heroBottom}>
            <p>
              Ein klarer Kopf.{' '}
              <strong>Von der ersten Rechnung bis zum nächsten Schritt.</strong>
            </p>
            <div className={s.trustRow}>
              {[
                'XRechnung',
                'Autopilot',
                'Kundenverwaltung',
                'Dokumentleser',
                'XML-Viewer',
              ].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
          <button
            className={s.videoToggle}
            onClick={toggleVideo}
            aria-label={
              playing
                ? 'Hintergrundvideo pausieren'
                : 'Hintergrundvideo abspielen'
            }
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </section>
        <section className={s.walkthrough} id="plattform">
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>DER ARBEITSPLATZ FÜR IHRE RECHNUNGEN</p>
            <h2>
              Sie führen Ihr Unternehmen.
              <br />
              <span>Übernehmen Sie den Überblick.</span>
            </h2>
            <p>
              Von den ersten Angaben bis zur nächsten Zahlungsfrist: ERechno
              verbindet Ihre Arbeitsschritte an einem Ort. Einfach anfangen.
              Klar entscheiden. Entspannt weiterarbeiten.
            </p>
            <div className={s.ctas}>
              <Link className={s.darkButton} href="/sign-up">
                E-Rechnung erstellen
              </Link>
              <Link className={s.softButton} href="/funktionen/autopilot">
                Autopilot entdecken
              </Link>
            </div>
          </div>
          <div className={s.stepLayout}>
            <div
              className={s.stepList}
              role="tablist"
              aria-label="So funktioniert ERechno"
              aria-orientation="vertical"
            >
              {steps.map((item, i) => (
                <button
                  key={item.title}
                  id={`step-${i}`}
                  role="tab"
                  aria-selected={step === i}
                  aria-controls="step-panel"
                  tabIndex={step === i ? 0 : -1}
                  className={step === i ? s.activeStep : ''}
                  onClick={() => setStep(i)}
                  onKeyDown={(e) => {
                    if (
                      ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)
                    ) {
                      e.preventDefault();
                      const next =
                        e.key === 'Home'
                          ? 0
                          : e.key === 'End'
                            ? steps.length - 1
                            : (i +
                                (e.key === 'ArrowDown' ? 1 : -1) +
                                steps.length) %
                              steps.length;
                      setStep(next);
                      document.getElementById(`step-${next}`)?.focus();
                    }
                  }}
                >
                  <span className={s.stepNumber}>▦ &nbsp; 0{i + 1}</span>
                  <strong>{item.title}</strong>
                  {step === i && <p>{item.text}</p>}
                </button>
              ))}
            </div>
            <div
              className={s.stepVisual}
              id="step-panel"
              role="tabpanel"
              aria-labelledby={`step-${step}`}
            >
              <div className={s.visualGlow} />
              <Image
                key={steps[step]!.image}
                src={`/home/${steps[step]!.image}.webp`}
                width={1800}
                height={960}
                sizes="(max-width: 800px) 95vw, 65vw"
                alt={`ERechno Produktansicht: ${steps[step]!.title}`}
                className={s.productImage}
              />
              <span className={s.visualCaption}>
                ERechno · {steps[step]!.title}
              </span>
            </div>
          </div>
        </section>
        <section className={s.results}>
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>WENIGER REIBUNG. MEHR ÜBERBLICK.</p>
            <h2>
              Ihr Alltag.
              <br />
              <span>Einfach besser organisiert.</span>
            </h2>
          </div>
          <div className={s.resultGrid}>
            <div className={s.quoteCard}>
              <BrandLogo />
              <blockquote>
                Ihre Arbeit verdient einen klaren Kopf.
                <br />
                Ihre Rechnungen einen klaren Prozess.
              </blockquote>
              <Link href="/ueber">Das ist ERechno</Link>
            </div>
            <div className={s.statCard}>
              <span>Ihr Einstieg</span>
              <strong>
                {freeLimit}
                <small> / Monat</small>
              </strong>
              <p>
                {beta
                  ? 'Rechnungen im Free-Tarif. In der Beta ist die Ausstellung noch nicht freigeschaltet.'
                  : 'Ausgestellte Rechnungen im Free-Tarif. Entwürfe zählen nicht zum Limit.'}
              </p>
            </div>
            <div className={s.statCard}>
              <span>Ein Arbeitsplatz</span>
              <strong>
                Alles<small> im Blick</small>
              </strong>
              <p>
                Rechnungen, Kunden, bekannte Zahlungsfristen und offene
                Aufgaben.
              </p>
            </div>
          </div>
        </section>
        <section className={s.features} id="funktionen">
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>DIE PLATTFORM</p>
            <h2>
              Vier Wege zu
              <br />
              <span>weniger Rechnungsarbeit.</span>
            </h2>
          </div>
          <div className={s.featureGrid}>
            {features.map(({ Icon, title, text, href, image }, i) => (
              <article key={title}>
                <span className={s.eyebrow}>▦ &nbsp; 0{i + 1}</span>
                <h3>
                  <Icon size={22} />
                  {title}
                </h3>
                <p>{text}</p>
                <Link
                  href={href}
                  className={s.featureImageLink}
                  aria-label={`${title} entdecken`}
                >
                  <div className={s.featureImage}>
                    <Image
                      src={`/home/${image}.webp`}
                      width={900}
                      height={480}
                      sizes="(max-width: 700px) 90vw, 45vw"
                      alt={`ERechno: ${title}`}
                    />
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <div className={s.ctas}>
            <Link className={s.darkButton} href="/sign-up">
              Kostenlos starten
            </Link>
            <Link className={s.softButton} href="/hilfe">
              So funktioniert es
            </Link>
          </div>
        </section>
        <section className={s.useCases}>
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>FÜR IHREN ARBEITSALLTAG</p>
            <h2>
              Für Menschen, die lieber
              <br />
              <span>an ihrem Unternehmen arbeiten.</span>
            </h2>
          </div>
          <div className={s.useCaseGrid}>
            {[
              {
                name: 'Selbstständige',
                text: 'Kunden und Leistungen erfassen. Rechnungen vorbereiten und den nächsten Auftrag im Blick behalten.',
              },
              {
                name: 'Kleine Unternehmen',
                text: 'Ein gemeinsamer Überblick über ausgestellte Rechnungen, offene Beträge und wiederkehrende Aufgaben.',
              },
              {
                name: 'Dienstleister',
                text: 'Weniger zwischen Dokumenten und Kundenlisten wechseln. Alles für den nächsten Rechnungsschritt an einem Ort.',
              },
            ].map((c) => (
              <article key={c.name}>
                <span>ERECHNO FÜR</span>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <Link href="/sign-up">Jetzt kennenlernen</Link>
              </article>
            ))}
          </div>
        </section>
        <section className={s.darkShowcase}>
          <p className={s.eyebrow}>VON DER AUFGABE ZUM ÜBERBLICK</p>
          <h2>
            ERechno bringt Ihre Rechnungen …<br />
            <span>und Ihren Alltag zusammen.</span>
          </h2>
          <div className={s.orbit}>
            <div className={s.orbitLogo}>
              <BrandLogo />
            </div>
            {['Erstellen', 'Prüfen', 'Ausstellen', 'Im Blick behalten'].map(
              (t, i) => (
                <div className={s.orbitCard} key={t}>
                  <span>0{i + 1}</span>
                  <strong>{t}</strong>
                  <Check size={18} />
                </div>
              ),
            )}
          </div>
          <Link className={s.whiteButton} href="/sign-up">
            Ihren Arbeitsplatz öffnen
          </Link>
        </section>
        <section className={s.process}>
          <div className={s.splitIntro}>
            <div>
              <p className={s.eyebrow}>SO GEHT ES EINFACHER</p>
              <h2>
                Einmal klar aufgestellt.
                <br />
                <span>Jeden Tag leichter arbeiten.</span>
              </h2>
            </div>
            <p>
              Ihre Rechnungsarbeit muss nicht über viele Dateien und Listen
              verteilt sein. ERechno verbindet Erfassung, Prüfung und Übersicht
              in einem durchgängigen Ablauf.
            </p>
          </div>
          <div className={s.processGrid}>
            <article>
              <h3>Mit einzelnen Dateien</h3>
              <p>
                Angaben kopieren, Dokumente suchen, Fristen selbst nachhalten.
              </p>
              {[
                'Kundendaten zusammensuchen',
                'Leistungen erneut eintragen',
                'Pflichtangaben selbst kontrollieren',
                'Offene Rechnungen in Listen pflegen',
              ].map((t, i) => (
                <div className={s.processRow} key={t}>
                  <span>0{i + 1}</span>
                  {t}
                  <Minus size={16} />
                </div>
              ))}
            </article>
            <article className={s.betterProcess}>
              <h3>Mit ERechno</h3>
              <p>
                Die wichtigen Schritte verbunden. Sie behalten die Entscheidung.
              </p>
              {[
                'Kunden wiederverwenden',
                'Angaben aus Dokumenten übernehmen',
                'XRechnung prüfen lassen',
                'Aufgaben mit Autopilot im Blick behalten',
              ].map((t, i) => (
                <div className={s.processRow} key={t}>
                  <span>0{i + 1}</span>
                  {t}
                  <Check size={16} />
                </div>
              ))}
            </article>
          </div>
        </section>
        <section className={s.calculator}>
          <div>
            <p className={s.eyebrow}>MEHR ZEIT FÜRS WESENTLICHE</p>
            <h2>
              Was wäre, wenn
              <br />
              <span>weniger liegen bleibt?</span>
            </h2>
            <p>
              Ein kleines Rechenbeispiel für Ihren Alltag. Passen Sie die Anzahl
              Ihrer Rechnungen an.
            </p>
          </div>
          <div className={s.calculatorCard}>
            <label htmlFor="invoice-volume">
              Rechnungen pro Monat <strong>{invoices}</strong>
            </label>
            <input
              id="invoice-volume"
              type="range"
              min="1"
              max="200"
              value={invoices}
              onChange={(e) => setInvoices(Number(e.target.value))}
            />
            <span>Angenommen: 5 Minuten weniger Aufwand pro Rechnung</span>
            <strong className={s.timeResult}>
              {((invoices * 5) / 60).toLocaleString('de-DE', {
                maximumFractionDigits: 1,
              })}
              <small> Stunden / Monat</small>
            </strong>
            <p>
              Unverbindliches Beispiel, keine gemessene Zeitersparnis. Ihr
              tatsächlicher Aufwand hängt von Ihrem Arbeitsablauf ab.
            </p>
            <Link href="/sign-up">Selbst ausprobieren</Link>
          </div>
        </section>
        <section className={s.comparison}>
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>DER UNTERSCHIED</p>
            <h2>
              Mehr als eine Datei.
              <br />
              <span>Ein verbundener Arbeitsablauf.</span>
            </h2>
            <p>
              Vom Entwurf bis zum Überblick: Ihre Schritte bleiben zusammen.
            </p>
          </div>
          <div
            className={s.comparisonScroll}
            tabIndex={0}
            role="region"
            aria-label="Funktionsvergleich – horizontal scrollbar"
          >
            <table>
              <caption className="sr-only">
                Einzeldateien und ERechno im Vergleich
              </caption>
              <thead>
                <tr>
                  <th>Ihr Arbeitsablauf</th>
                  <th>Einzelne Dateien</th>
                  <th>
                    <span className={s.tableBrand}>
                      <BrandLogo />
                      ERechno
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Kunden wiederverwenden', 'Manuell'],
                  [
                    'Angaben aus PDFs und Fotos übernehmen',
                    'Separater Schritt',
                  ],
                  ['XRechnung vor Ausstellung prüfen', 'Separates Werkzeug'],
                  ['Offene Aufgaben im Blick behalten', 'Eigene Liste'],
                  ['Monatliche Nutzung sehen', 'Selbst zählen'],
                ].map(([t, v]) => (
                  <tr key={t}>
                    <th scope="row">{t}</th>
                    <td>{v}</td>
                    <td>
                      <Check size={18} />
                      <span className="sr-only">Verfügbar</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className={s.formats}>
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>MIT IHREN DOKUMENTEN ARBEITEN</p>
            <h2>
              Passt zu dem,
              <br />
              <span>was schon da ist.</span>
            </h2>
            <p>
              Vorhandene Angaben übernehmen, Rechnungsdaten lesen und
              Originaldateien herunterladen.
            </p>
          </div>
          <div className={s.formatChips}>
            {[
              'XRechnung',
              'UBL XML',
              'CII XML',
              'PDF einlesen',
              'Fotos einlesen',
              'QR-Codes',
            ].map((t) => (
              <span key={t}>
                <FileCheck2 size={22} />
                {t}
              </span>
            ))}
          </div>
          <p className={s.formatNote}>
            ZUGFeRD-Erstellung, Rechnungs-PDFs und DATEV sind derzeit noch nicht
            verfügbar.
          </p>
          <Link
            className={s.softButton}
            href="/ratgeber/xrechnung-oder-zugferd"
          >
            Formate verstehen
          </Link>
        </section>
        <section className={s.security}>
          <div className={s.sectionIntro}>
            <p className={s.eyebrow}>
              KLARE SCHRITTE. BEWUSSTE ENTSCHEIDUNGEN.
            </p>
            <h2>
              Ihr Geschäft.
              <br />
              <span>Ihre Kontrolle.</span>
            </h2>
            <p>
              ERechno unterstützt Sie bei der Vorbereitung. Sie prüfen die
              Angaben und bestätigen die wichtigen Schritte.
            </p>
          </div>
          <div className={s.securityGrid}>
            {[
              {
                Icon: ShieldCheck,
                title: 'Prüfung vor Ausstellung',
                text: 'Hinweise sehen, fehlende Angaben ergänzen und den Rechnungsentwurf bewusst freigeben.',
              },
              {
                Icon: LockKeyhole,
                title: 'Geschützter Arbeitsbereich',
                text: 'Ihre Rechnungen und Kunden bleiben in Ihrem angemeldeten Unternehmensbereich.',
              },
              {
                Icon: Download,
                title: 'Originale verfügbar',
                text: 'Vorhandene Rechnungsdateien und Originale herunterladen und weiterverwenden.',
              },
              {
                Icon: Sparkles,
                title: 'Hinweise statt Alleingänge',
                text: 'Autopilot macht auf offene Aufgaben aufmerksam. Sie behalten die Kontrolle über die nächsten Schritte.',
              },
            ].map(({ Icon, title, text }) => (
              <article key={title}>
                <Icon size={25} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <Link className={s.softButton} href="/sicherheit">
            Mehr zur Sicherheit
          </Link>
        </section>
        <section className={s.faq}>
          <div>
            <p className={s.eyebrow}>GUT ZU WISSEN</p>
            <h2>Noch Fragen?</h2>
          </div>
          <div>
            {[
              {
                q: 'Kann ich kostenlos starten?',
                a: `Ja. Der Free-Tarif umfasst bis zu ${freeLimit} ausgestellte Rechnungen pro Kalendermonat. Entwürfe zählen nicht zum Monatslimit. Eine Kreditkarte ist für die Registrierung nicht erforderlich.`,
              },
              {
                q: 'Was übernimmt Autopilot?',
                a: 'Autopilot leitet Hinweise aus Ihren gespeicherten Rechnungen ab, zeigt bekannte Fristen und offene Aufgaben. Er bestätigt keine Zahlungseingänge automatisch.',
              },
              {
                q: 'Kann ich PDFs und Fotos einlesen?',
                a: 'Ja. Der Dokumentleser schlägt Angaben vor. Prüfen Sie diese selbst, bevor Sie sie speichern oder eine Rechnung ausstellen.',
              },
              {
                q: 'Welche Rechnungen werden unterstützt?',
                a: 'Aktuell werden inländische EUR-Rechnungen mit 19 % und 7 % Umsatzsteuer unterstützt. ZUGFeRD-Erstellung und steuerfreie Kleinunternehmer-Rechnungen sind noch nicht verfügbar.',
              },
            ].map(({ q, a }) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className={s.finalCta}>
          <p className={s.eyebrow}>IHR NÄCHSTER SCHRITT</p>
          <h2>
            Ein klarer Kopf beginnt
            <br />
            mit einem klaren Überblick.
          </h2>
          <p>
            Weniger zwischen Rechnungen, Listen und Dokumenten wechseln.
            <br />
            Lernen Sie Ihren neuen Arbeitsplatz kennen.
          </p>
          <Link className={s.whiteButton} href="/sign-up">
            Kostenlos starten
          </Link>
          <small>Keine Kreditkarte erforderlich</small>
          {beta && (
            <p className={s.betaNote}>
              ERechno Beta: Finalisierung, Archivierung und Versand sind noch
              nicht aktiviert.
            </p>
          )}
        </section>
      </main>
      <footer className={s.footer}>
        <div className={s.footerTop}>
          <Link className={s.brand} href="/">
            <BrandLogo />
            ERechno
          </Link>
          <p>
            Ihre E-Rechnung.
            <br />
            Einfach & digital.
          </p>
          <div>
            <span>Plattform</span>
            <Link href="/xrechnung">XRechnung</Link>
            <Link href="/funktionen/autopilot">Autopilot</Link>
            <Link href="/preise">Tarife & Nutzung</Link>
          </div>
          <div>
            <span>Wissen</span>
            <Link href="/hilfe">Hilfe</Link>
            <Link href="/kostenlos/xrechnung-anzeigen">XML-Viewer</Link>
            <Link href="/ratgeber/xrechnung-oder-zugferd">
              XRechnung & ZUGFeRD
            </Link>
          </div>
          <div>
            <span>ERechno</span>
            <Link href="/ueber">Über uns</Link>
            <Link href="/kontakt">Kontakt</Link>
            <Link href="/sicherheit">Sicherheit</Link>
          </div>
        </div>
        <div className={s.footerBottom}>
          <span>© {new Date().getFullYear()} ERechno</span>
          <div>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <Link href="/sign-in">Anmelden</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
