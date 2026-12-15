import {
  buildRmbDemoPlayersFromOfficial,
  buildRmbDemoStaffFromOfficial,
} from '@/lib/build-rmb-demo-roster';
import { CLUB_TEAM_IDS } from '@/lib/club-team-ids';
import { demoPlayerIdToUuid } from '@/lib/team-constants';
import { resolvePlayerPhotoUrl } from '@/lib/player-photo';
import type { Player } from '@/types';

function normKey(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Plantilla oficial RMB (bajas: Almansa, Sissoko, Yurtseven, Shulga). */
export const RMB_DEPARTED_PLAYER_SLUGS = [
  'izan-almansa',
  'mady-sissoko',
  'omer-yurtseven',
  'maksym-shulga',
  'max-shulga',
] as const;

/** Plantilla oficial RMB como filas Player. */
export function rmbPackAsPlayers(teamId: string = CLUB_TEAM_IDS.rmb): Player[] {
  return buildRmbDemoPlayersFromOfficial().map((p) => ({
    id: demoPlayerIdToUuid(p.id),
    team_id: teamId,
    user_id: p.id === 'p1' ? 'u1' : null,
    dorsal: p.number,
    full_name: `${p.firstName} ${p.lastName}`.trim(),
    position: String(p.position || 'alero').toLowerCase() as Player['position'],
    nationality: p.nationality || 'España',
    birth_date: p.birthDate || null,
    photo_url:
      resolvePlayerPhotoUrl({
        slug: p.slug,
        photo_url: p.imageUrl,
        fullName: `${p.firstName} ${p.lastName}`.trim(),
      }) || p.imageUrl || null,
    is_active: true,
    jersey_name: (p.lastName || '').toUpperCase() || null,
    contract_end: null,
    notes: null,
    metadata: { official_slug: p.slug, legacy_id: p.id },
    shirt_size: p.sizes.jersey,
    shorts_size: p.sizes.shorts,
    shoe_size: Number(p.sizes.shoes) || 45,
    jacket_size: p.sizes.warmupShirt,
    underwear_size: 'L',
    sock_size: p.sizes.socks,
    suit_size: null,
    hat_size: null,
    official_slug: p.slug,
    source: 'realmadrid.com',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }));
}

export function rmbPackAsStaff() {
  return buildRmbDemoStaffFromOfficial().map((s) => ({
    ...s,
    team_id: CLUB_TEAM_IDS.rmb,
    official_slug: s.slug,
    photo_url: resolvePlayerPhotoUrl({
      slug: s.slug,
      photo_url: s.photo_url,
      fullName: s.full_name,
      isStaff: true,
    }),
  }));
}

function canonicalPlayerSlug(slug: string): string {
  const s = slug.trim().toLowerCase();
  if (s === 'max-shulga') return 'maksym-shulga';
  return s;
}

function livePlayerMatchesPack(live: Player, pack: Player): boolean {
  const liveSlug = canonicalPlayerSlug(String(live.official_slug || live.metadata?.official_slug || ''));
  const packSlug = canonicalPlayerSlug(String(pack.official_slug || ''));
  if (liveSlug && packSlug && liveSlug === packSlug) return true;
  const a = normKey(live.full_name || '').replace(/^max /, 'maksym ');
  const b = normKey(pack.full_name || '').replace(/^max /, 'maksym ');
  return Boolean(a && b && a === b);
}

function pickLiveForPack(packP: Player, liveActive: Player[]): Player | undefined {
  const matches = liveActive.filter((l) => livePlayerMatchesPack(l, packP));
  if (!matches.length) return undefined;
  const packSlug = canonicalPlayerSlug(String(packP.official_slug || ''));
  return (
    matches.find((l) => canonicalPlayerSlug(String(l.official_slug || l.metadata?.official_slug || '')) === packSlug &&
      String(l.official_slug || '') !== 'max-shulga') ||
    matches.find((l) => l.dorsal === packP.dorsal) ||
    matches[0]
  );
}

function mergeLivePlayerOntoPack(packP: Player, liveP: Player): Player {
  return {
    ...packP,
    id: liveP.id,
    team_id: liveP.team_id || packP.team_id,
    photo_url: liveP.photo_url || packP.photo_url,
    source: liveP.source || packP.source,
    notes: liveP.notes ?? packP.notes,
    jersey_name: liveP.jersey_name || packP.jersey_name,
    contract_end: liveP.contract_end ?? packP.contract_end,
    shirt_size: liveP.shirt_size ?? packP.shirt_size,
    shorts_size: liveP.shorts_size ?? packP.shorts_size,
    shoe_size: liveP.shoe_size ?? packP.shoe_size,
    jacket_size: liveP.jacket_size ?? packP.jacket_size,
    sock_size: liveP.sock_size ?? packP.sock_size,
    underwear_size: liveP.underwear_size ?? packP.underwear_size,
    suit_size: liveP.suit_size ?? packP.suit_size,
    hat_size: liveP.hat_size ?? packP.hat_size,
    metadata: { ...packP.metadata, ...(liveP.metadata || {}), official_slug: packP.official_slug },
  };
}

function departedSlugSet() {
  return new Set(RMB_DEPARTED_PLAYER_SLUGS.map(canonicalPlayerSlug));
}

function isDepartedRmbPlayer(player: Player, leftoverSlugs: Set<string>): boolean {
  const slug = canonicalPlayerSlug(String(player.official_slug || player.metadata?.official_slug || ''));
  if (slug && leftoverSlugs.has(slug)) return true;
  return normKey(player.full_name || '').includes('shulga');
}

/**
 * Plantilla RMB: el pack rellena huecos si Supabase viene vacío.
 * Si Carlos da de baja a alguien, esa baja manda: el pack no lo resucita al refrescar.
 */
export function preferRmbRosterIfStale(live: Player[], teamId: string): Player[] {
  if (teamId !== CLUB_TEAM_IDS.rmb) return live.filter((p) => p.is_active !== false);
  const leftoverSlugs = departedSlugSet();
  const pack = rmbPackAsPlayers(teamId).filter((p) => !isDepartedRmbPlayer(p, leftoverSlugs));
  if (!live.length) return pack;

  const liveActive = live.filter((p) => p.is_active !== false);
  const usedLiveIds = new Set<string>();
  const fromPack: Player[] = [];

  for (const packP of pack) {
    const matchingLive = live.find((l) => livePlayerMatchesPack(l, packP));
    if (matchingLive && matchingLive.is_active === false) continue;
    const liveP = pickLiveForPack(packP, liveActive);
    if (!liveP) {
      fromPack.push(packP);
      continue;
    }
    usedLiveIds.add(liveP.id);
    fromPack.push(mergeLivePlayerOntoPack(packP, liveP));
  }

  const altasFromSync = liveActive.filter((liveP) => {
    if (usedLiveIds.has(liveP.id)) return false;
    const slug = canonicalPlayerSlug(String(liveP.official_slug || liveP.metadata?.official_slug || ''));
    const fromOfficial = Boolean(slug) || String(liveP.source || '') === 'realmadrid.com';
    if (!fromOfficial) return false;
    if (isDepartedRmbPlayer(liveP, leftoverSlugs)) return false;
    return !fromPack.some((packP) => livePlayerMatchesPack(liveP, packP));
  });

  return [...fromPack, ...altasFromSync];
}

function liveStaffMatchesPack(
  live: Record<string, unknown>,
  pack: Record<string, unknown>
): boolean {
  const liveSlug = String(live.official_slug || live.slug || '').toLowerCase();
  const packSlug = String(pack.official_slug || pack.slug || '').toLowerCase();
  if (liveSlug && packSlug && liveSlug === packSlug) return true;
  const a = normKey(String(live.full_name || ''));
  const b = normKey(String(pack.full_name || ''));
  return Boolean(a && b && a === b);
}

export function preferRmbStaffIfStale(
  live: Record<string, unknown>[],
  teamId: string
): Record<string, unknown>[] {
  if (teamId !== CLUB_TEAM_IDS.rmb) return live.filter((s) => s.is_active !== false);
  const pack = rmbPackAsStaff() as Record<string, unknown>[];
  if (!live.length) return pack;

  const liveActive = live.filter((s) => s.is_active !== false);
  const out: Record<string, unknown>[] = [];
  for (const packS of pack) {
    const matchingLive = live.find((l) => liveStaffMatchesPack(l, packS));
    if (matchingLive && matchingLive.is_active === false) continue;
    const liveS = liveActive.find((l) => liveStaffMatchesPack(l, packS));
    if (!liveS) {
      out.push(packS);
      continue;
    }
    out.push({
      ...packS,
      ...liveS,
      full_name: packS.full_name,
      role: packS.role,
      photo_url: liveS.photo_url || packS.photo_url,
      profile_url: packS.profile_url || liveS.profile_url,
      slug: packS.slug,
      official_slug: packS.official_slug,
      shirt_size: liveS.shirt_size ?? packS.shirt_size,
      shorts_size: liveS.shorts_size ?? packS.shorts_size,
      shoe_size: liveS.shoe_size ?? packS.shoe_size,
    });
  }
  return out;
}
