'use client';

import { useId, useState } from 'react';
import { displayMoney } from '@flux/invoice-core';

export function RevenueChart({
  months,
  today,
}: {
  months: { month: string; amount: string }[];
  today: string;
}) {
  const [range, setRange] = useState(6);
  const [active, setActive] = useState<number | null>(null);
  const id = useId();
  const now = new Date(`${today.slice(0, 10)}T12:00:00Z`);
  const values = Array.from({ length: range }, (_, i) => {
    const date = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - range + i + 1, 1),
    );
    const key = date.toISOString().slice(0, 7);
    return {
      label: date.toLocaleDateString('de-DE', {
        month: 'short',
        year: '2-digit',
        timeZone: 'UTC',
      }),
      amount: Number(months.find((m) => m.month === key)?.amount ?? 0),
    };
  });
  const max = Math.max(...values.map((v) => v.amount), 1);
  const points = values.map((v, i) => ({
    x: 18 + (i * 604) / (range - 1),
    y: 180 - (v.amount / max) * 146,
  }));
  const line = points.map((p) => `${p.x},${p.y}`).join(' ');
  const selected = active === null ? null : values[active];
  return (
    <section className="panel revenue-card">
      <div className="section-heading">
        <div>
          <h2>Umsatzentwicklung</h2>
          <p className="muted">
            Ausgestellte Rechnungen · brutto nach Rechnungsdatum
          </p>
        </div>
        <select
          aria-label="Zeitraum der Umsatzentwicklung"
          value={range}
          onChange={(e) => {
            setRange(Number(e.target.value));
            setActive(null);
          }}
        >
          <option value={6}>6 Monate</option>
          <option value={12}>12 Monate</option>
        </select>
      </div>
      <div className="chart-readout" aria-live="polite">
        {selected
          ? `${selected.label} · ${displayMoney(selected.amount.toFixed(2))}`
          : 'Monat auswählen, um den Umsatz anzuzeigen'}
        <span>
          <i /> Umsatz
        </span>
      </div>
      <svg
        className="revenue-svg"
        viewBox="0 0 640 205"
        role="img"
        aria-label={`Umsatzentwicklung der letzten ${range} Monate. Monatliche Beträge stehen unter der Grafik.`}
      >
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#54D9AE" stopOpacity=".23" />
            <stop offset="100%" stopColor="#54D9AE" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[34, 83, 132, 180].map((y) => (
          <line
            key={y}
            x1="18"
            x2="622"
            y1={y}
            y2={y}
            stroke="var(--line)"
            strokeDasharray="3 6"
          />
        ))}
        <polygon points={`18,180 ${line} 622,180`} fill={`url(#${id})`} />
        <polyline
          className="revenue-line"
          points={line}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r={active === i ? 5 : 3}
              fill="var(--accent)"
            />
            <rect
              x={p.x - 20}
              y="0"
              width="40"
              height="200"
              fill="transparent"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <title>
                {values[i]!.label}: {displayMoney(values[i]!.amount.toFixed(2))}
              </title>
            </rect>
          </g>
        ))}
      </svg>
      <div className="chart-months">
        {values.map((v, i) => (
          <button
            key={v.label}
            aria-pressed={active === i}
            aria-label={`${v.label}: ${displayMoney(v.amount.toFixed(2))}`}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            {v.label}
          </button>
        ))}
      </div>
      {values.every((m) => m.amount === 0) && (
        <p className="chart-empty muted">
          Ihre Umsatzentwicklung erscheint mit der ersten ausgestellten
          Rechnung.
        </p>
      )}
    </section>
  );
}
