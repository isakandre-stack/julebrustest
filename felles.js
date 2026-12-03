// Felles oppsett for julebrustesten
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://lvhlslkiaazuytezajsw.supabase.co';
// Publiserbar nøkkel: trygg å ha i nettleseren. Sikkerheten ligger i RLS i databasen.
export const SUPABASE_KEY = 'sb_publishable_FsGNBrVWfEYf4O0a6A3dTw_DiW7YITe';

export const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, storageKey: 'julebrus-auth' }
});

export const STATUS_TEKST = {
  ikke_startet: 'Ikke startet',
  apen: 'Åpen for stemmer',
  stengt: 'Stengt',
  avslort: 'Avslørt'
};

export async function hentTest() {
  const { data, error } = await sb.from('julebrus_test')
    .select('*').order('opprettet', { ascending: false }).limit(1).maybeSingle();
  if (error) throw error;
  return data;
}

export async function hentBrus(testId) {
  const { data, error } = await sb.from('julebrus_brus')
    .select('id, kode, sortering').eq('test_id', testId)
    .order('sortering').order('kode');
  if (error) throw error;
  return data || [];
}

export async function hentAntall() {
  const { data, error } = await sb.rpc('julebrus_antall');
  if (error) throw error;
  return data || 0;
}

export async function hentResultat() {
  const { data, error } = await sb.rpc('julebrus_resultat');
  if (error) throw error;
  return data;
}

// Lytt på statusendringer, med polling som reserve om realtime faller ut
export function lyttPaTest(callback, intervallMs = 8000) {
  const kanal = sb.channel('julebrus-test-' + Math.random().toString(36).slice(2))
    .on('postgres_changes', { event: '*', schema: 'public', table: 'julebrus_test' }, () => callback())
    .subscribe();
  const timer = setInterval(callback, intervallMs);
  return () => { clearInterval(timer); sb.removeChannel(kanal); };
}

// Terningøyne: posisjoner i et 3x3 rutenett (0 til 8)
const OYNE = {
  1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]
};
export function terningHTML(verdi) {
  const prikker = Array.from({ length: 9 }, (_, i) =>
    `<span class="oye${OYNE[verdi].includes(i) ? ' pa' : ''}"></span>`).join('');
  return `<span class="terning-flate" aria-hidden="true">${prikker}</span>`;
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const FEILMELDINGER = {
  testen_er_ikke_apen: 'Testen er ikke åpen akkurat nå.',
  navn_opptatt: 'Det navnet er allerede brukt. Legg til etternavn eller initial.',
  ugyldig_navn: 'Skriv inn et navn på mellom 2 og 40 tegn.',
  mangler_vurderinger: 'Du må gi terningkast til alle brusene.',
  ingen_test: 'Fant ingen test.',
  ikke_avslort: 'Resultatet er ikke avslørt ennå.'
};
export function feiltekst(err) {
  const m = err?.message || String(err);
  for (const [k, v] of Object.entries(FEILMELDINGER)) if (m.includes(k)) return v;
  return 'Noe gikk galt: ' + m;
}

export function snittTekst(n) {
  return n == null ? '-' : Number(n).toFixed(2).replace('.', ',');
}
