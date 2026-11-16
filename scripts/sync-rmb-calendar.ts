/**
 * Calendario + viajes + noticias RMB desde realmadrid.com.
 * Uso: npx tsx scripts/sync-rmb-calendar.ts
 */
import { writeFileSync } from 'fs';
import { fetchOfficialBasketballCalendar } from '../src/application/calendar-sync/source';
import { fetchRmbOfficialNews } from '../src/application/news/rmbOfficialNews';
import { madridTodayIso } from '../src/lib/alerts-state';
import type { OfficialFixture } from '../src/application/calendar-sync/types';

function packingFor(homeAway: string) {
  const kit =
    homeAway === 'local'
      ? 'Equipación Local Blanca (Camisetas + Shorts)'
      : 'Equipación Visitante Verde (Camisetas + Shorts)';
  const kitCat = 'camiseta_juego';
  return [
    { id: 'kit', itemName: kit, quantityRequired: 18, quantityPacked: 0, category: kitCat, isPacked: false },
    {
      id: 'wu',
      itemName: 'Camisetas de Calentamiento',
      quantityRequired: 18,
      quantityPacked: 0,
      category: 'camiseta_entrenamiento',
      isPacked: false,
    },
    {
      id: 'med',
      itemName: homeAway === 'local' ? 'Botiquín Médico Principal' : 'Botiquín de Viaje Euroliga',
      quantityRequired: 2,
      quantityPacked: 0,
      category: 'medico',
      isPacked: false,
    },
  ];
}

function tripFromFixture(f: OfficialFixture, i: number) {
  const local = f.home_away === 'local';
  const venue = f.venue || (local ? 'Movistar Arena' : f.city || 'Desplazamiento');
  const time = f.match_time ? f.match_time.slice(0, 5) : '';
  const when = [f.match_date, time].filter(Boolean).join(' ');
  const jornada = f.jornada ? ` ${f.jornada}` : '';
  const where = local ? 'local' : f.home_away === 'visitante' ? 'visitante' : '';
  const dep = local ? f.match_date : shiftIso(f.match_date, -1);
  const ret = f.match_date;
  return {
    id: `t${i + 1}`,
    destination: venue,
    opponent: f.rival,
    departureDate: dep,
    returnDate: ret,
    status: 'planificado',
    packingList: packingFor(f.home_away).map((p, n) => ({ ...p, id: `t${i + 1}${String.fromCharCode(97 + n)}` })),
    notes: `${f.competition}${jornada} · ${when} · ${where} · ${venue} · calendario oficial realmadrid.com`.replace(
      / ·  ·/g,
      ' ·'
    ),
  };
}

function shiftIso(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00+01:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

async function main() {
  console.log('Fetching official basketball calendar…');
  const snap = await fetchOfficialBasketballCalendar();
  console.log(`Fixtures: ${snap.fixtures.length} · ${snap.fetched_at}`);

  const calendarTs = `// Auto-generated from realmadrid.com — ${snap.fetched_at}
// Source: ${snap.source_url}
// Regenerar: npx tsx scripts/sync-rmb-calendar.ts

import type { OfficialCalendarSnapshot } from '@/application/calendar-sync/types';

export const RMB_OFFICIAL_CALENDAR: OfficialCalendarSnapshot = ${JSON.stringify(snap, null, 2)};
`;
  writeFileSync('src/data/rmb-official-calendar.ts', calendarTs, 'utf8');

  const today = madridTodayIso();
  const upcoming = snap.fixtures
    .filter((f) => f.match_date >= today && f.status !== 'finalizado')
    .slice(0, 12);
  const trips = upcoming.map((f, i) => tripFromFixture(f, i));
  const tripsTs = `// Auto-generated from official RMB calendar — ${snap.fetched_at}
// Regenerar: npx tsx scripts/sync-rmb-calendar.ts

export const RMB_OFFICIAL_TRIPS = ${JSON.stringify(trips, null, 2)} as const;
`;
  writeFileSync('src/data/rmb-official-trips.ts', tripsTs, 'utf8');
  console.log(`Upcoming trips: ${trips.length} (from ${today})`);
  for (const t of trips) console.log(`  ${t.departureDate} ${t.opponent} @ ${t.destination}`);

  console.log('Fetching official news…');
  const news = (await fetchRmbOfficialNews()).filter((n) => !(n.url || '').includes('/cantera/'));
  const newsTs = `// Auto-generated from realmadrid.com — ${new Date().toISOString()}
// Regenerar: npx tsx scripts/sync-rmb-calendar.ts

import type { ClubNewsItem } from '@/data/clubs/types';

export const RMB_OFFICIAL_NEWS: ClubNewsItem[] = ${JSON.stringify(news.slice(0, 8), null, 2)};
`;
  writeFileSync('src/data/rmb-official-news.ts', newsTs, 'utf8');
  console.log(`News: ${news.slice(0, 8).length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
