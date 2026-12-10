import { runtimeCapabilities } from '@flux/shared';
import Decimal from 'decimal.js';
import {
  ArrowUpRight,
  Wallet,
  Clock3,
  CircleAlert,
  Files,
  Plus,
} from 'lucide-react';
import { RevenueChart } from '../../../components/revenue-chart';
import { db } from '../../../lib/server';
import { invoices as invoiceSchema } from '@flux/db';
import { eq, and, sql } from 'drizzle-orm';
import { MorningBrief } from '../../../components/morning-brief';
import { Usage } from '../../../components/usage';
import Link from 'next/link';
import { principal, service, autopilot } from '../../../lib/server';
import { Heading, Empty, InvoiceTable } from '../../../components/page';
import { displayMoney } from '@flux/invoice-core';
export default async function Dashboard() {
  const p = await principal();
  const [summary, invoices, brief] = await Promise.all([
    service.summary(p),
    service.listInvoices(p),
    autopilot.brief(p),
  ]);
  const monthly = await db
    .select({
      month: sql<string>`to_char(${invoiceSchema.issueDate}, 'YYYY-MM')`,
      amount: sql<string>`coalesce(sum(${invoiceSchema.payable}), 0)::text`,
    })
    .from(invoiceSchema)
    .where(
      and(
        eq(invoiceSchema.organizationId, p.organizationId),
        sql`${invoiceSchema.status} IN ('FINALIZED', 'SENT', 'PAID', 'OVERDUE')`,
        sql`${invoiceSchema.issueDate} >= date_trunc('month', CURRENT_TIMESTAMP AT TIME ZONE 'Europe/Berlin') - interval '11 months'`,
        sql`${invoiceSchema.issueDate} <= (CURRENT_TIMESTAMP AT TIME ZONE 'Europe/Berlin')::date`,
      ),
    )
    .groupBy(sql`to_char(${invoiceSchema.issueDate}, 'YYYY-MM')`);
  const revenue = new Decimal(summary.paid).plus(summary.outstanding);
  const completion = revenue.isZero()
    ? 0
    : new Decimal(summary.paid).div(revenue).mul(100).toNumber();
  const kpis = [
    {
      label: 'Gesamtumsatz',
      value: displayMoney(revenue.toFixed(2)),
      note: 'Ausgestelltes Bruttovolumen · gesamt',
      Icon: Wallet,
    },
    {
      label: 'Offene Beträge',
      value: displayMoney(summary.outstanding),
      note: 'Ausgestellt · noch nicht bezahlt',
      Icon: Clock3,
    },
    {
      label: 'Überfällige Rechnungen',
      value: displayMoney(summary.overdue),
      note: 'Offener Betrag nach Fälligkeit',
      Icon: CircleAlert,
    },
    {
      label: 'Anzahl Rechnungen',
      value: summary.count,
      note: 'Alle Rechnungen inklusive Entwürfe',
      Icon: Files,
    },
  ];
  return (
    <>
      <Heading
        eyebrow="IHR FINANZÜBERBLICK"
        title="Übersicht"
        description="Ihre Rechnungen, offenen Beträge und nächsten Schritte."
      >
        <Link className="button button-primary" href="/invoices/new">
          <Plus size={16} /> Neue Rechnung
        </Link>
      </Heading>
      <section className="dashboard-kpis" aria-label="Rechnungskennzahlen">
        {kpis.map(({ label, value, note, Icon }) => (
          <article className="panel kpi-card" key={label}>
            <div className="kpi-label">
              <span>{label}</span>
              <Icon size={17} />
            </div>
            <strong>{value}</strong>
            <small>{note}</small>
          </article>
        ))}
      </section>
      <div className="analytics-grid">
        <RevenueChart months={monthly} today={brief.today} />
        <section className="panel payment-card">
          <div className="section-heading">
            <h2>Zahlungseingänge</h2>
            <span className="badge green">Gesamt</span>
          </div>
          <p className="muted">Anteil des bezahlten Rechnungsvolumens</p>
          <div
            className="payment-gauge"
            style={
              {
                '--completion': `${completion * 3.6}deg`,
              } as React.CSSProperties
            }
          >
            <div>
              <strong>
                {Math.round(completion)}
                <small>%</small>
              </strong>
              <span>bezahlt</span>
            </div>
          </div>
          <div className="payment-legend">
            <span>
              <i />
              Bezahlt
            </span>
            <strong>{displayMoney(summary.paid)}</strong>
          </div>
          <div className="payment-legend">
            <span>
              <i />
              Offen
            </span>
            <strong>{displayMoney(summary.outstanding)}</strong>
          </div>
          {revenue.isZero() && (
            <p className="muted">Noch keine ausgestellten Rechnungen.</p>
          )}
          <Link className="analytics-link" href="/invoices">
            Rechnungen ansehen <ArrowUpRight size={15} />
          </Link>
        </section>
      </div>
      <div className="dashboard-lower">
        <div>
          <section className="panel">
            <div className="section-heading">
              <h2>
                Letzte Rechnungen <span className="count">{summary.count}</span>
              </h2>
              <Link href="/invoices">Alle Rechnungen</Link>
            </div>
            {invoices.length ? (
              <InvoiceTable rows={invoices.slice(0, 6)} />
            ) : (
              <Empty
                title="Noch keine Rechnungen"
                text="Legen Sie einen Kunden an. ERechno prüft Ihre erste E-Rechnung, bevor Sie sie finalisieren."
                href="/customers"
                label="Kunden anlegen"
              />
            )}
          </section>
        </div>
        <aside className="dashboard-insights">
          <MorningBrief brief={brief} />
          <Usage principal={p} />
        </aside>
      </div>
      <div className="bottom-grid">
        <section className="panel">
          <h2>Nächste Schritte</h2>
          <Link className="queue-row" href="/invoices/attention">
            <span>Handlungsbedarf</span>
            <strong>Prüfen →</strong>
          </Link>
          <Link className="queue-row" href="/invoices?status=DRAFT">
            <span>Entwürfe vervollständigen</span>
            <strong>{summary.drafts}</strong>
          </Link>
          <Link className="queue-row" href="/invoices?status=VALIDATED">
            <span>Geprüfte E-Rechnungen finalisieren</span>
            <strong>{summary.ready}</strong>
          </Link>
          <Link className="queue-row" href="/invoices">
            <span>Laufende Finalisierungen prüfen</span>
            <strong>{summary.pending}</strong>
          </Link>
        </section>
        <section className="panel">
          <h2>Vom Entwurf zur E-Rechnung</h2>
          <p className="muted">
            Speichern Sie die Rechnungsdaten und starten Sie die Prüfung. Eine
            bestandene Prüfung bereitet die Rechnung zur Finalisierung vor.
          </p>
          <p className="muted" style={{ marginTop: 12 }}>
            {runtimeCapabilities().beta
              ? 'Die rechtskonforme Finalisierung und Archivierung ist während der Beta noch nicht aktiviert.'
              : 'Bei der Finalisierung erhält sie ihre feste Nummer. Anschließend steht die archivierte XRechnung zum Download bereit.'}
          </p>
          <Link className="text-button" href="/settings/company">
            Kontakt- und Bankdaten prüfen
          </Link>
        </section>
      </div>
    </>
  );
}
