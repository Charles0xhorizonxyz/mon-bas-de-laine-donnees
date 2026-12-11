// The public report on the anonymous shares (DECISIONS 036): figures any reader can recompute from partages.csv.
// Usage: node tools/rapport.mjs <partages.csv> <out.html>   (run each day and after each share by the data repository's workflow)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { lirePartages } from '../mockup/anonyme.js';

const mediane = (l) => { if (!l.length) return null; const t = [...l].sort((a, b) => a - b), m = t.length >> 1; return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2; };
/** Below this many shares a group is not shown on its own, so no one can be picked out of a small group. */
export const SEUIL = 5;

/** Totals and medians, overall and by decade the contributions started. */
export function resumer(lignes) {
  const groupe = (l) => {
    const avecRente = l.filter((x) => x.rente !== null);
    return { n: l.length, cotise: l.reduce((a, x) => a + x.cotise, 0), valeur: l.reduce((a, x) => a + x.valeur, 0),
      medCotise: mediane(l.map((x) => x.cotise)), medValeur: mediane(l.map((x) => x.valeur)), nRente: avecRente.length, medRente: mediane(avecRente.map((x) => x.rente)) };
  };
  const decennies = [...new Set(lignes.map((x) => x.decennie))].sort((a, b) => a - b)
    .map((d) => ({ decennie: d, ...groupe(lignes.filter((x) => x.decennie === d)) })).filter((g) => g.n >= SEUIL);
  return { tous: groupe(lignes), decennies };
}

const fr = (n) => (n === null ? '—' : `${Math.round(n).toLocaleString('fr-CA')} $`);
export function page(r, date) {
  const t = r.tous, ligneD = (g) => `<tr><td>années ${g.decennie}</td><td>${g.n}</td><td>${fr(g.medCotise)}</td><td>${fr(g.medValeur)}</td><td>${g.nRente >= SEUIL ? fr(g.medRente) : '—'}</td></tr>`;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mon bas de laine : ce que valent nos cotisations</title>
<style>body{margin:0 auto;max-width:760px;padding:1.2rem;background:#FBF3E7;color:#33231E;font:18px/1.55 "Segoe UI",system-ui,sans-serif}h1,h2{font-family:Georgia,serif;line-height:1.2}.gros{font:700 2.4rem Georgia,serif;color:#B3202E;margin:.2rem 0}table{border-collapse:collapse;width:100%;font-size:.9rem}th,td{padding:.35rem .4rem;border-bottom:1px solid #E7D8C3;text-align:right}th:first-child,td:first-child{text-align:left}.doux{color:#6B574E}a{color:#B3202E}</style></head><body>
<h1>Ce que valent nos cotisations</h1>
${t.n === 0 ? `<p>Aucun partage pour l’instant. Chaque personne peut ajouter son résultat, arrondi et sans nom, à l’étape « Partager » de Mon bas de laine.</p>` : `<p>${t.n} personnes ont partagé anonymement le résultat de Mon bas de laine. Ensemble, elles ont cotisé</p><p class="gros">${fr(t.cotise)}</p>
<p>au régime de base du RRQ. Avec les rendements publiés du fonds appliqués à chaque année, ces cotisations valent aujourd’hui</p><p class="gros">${fr(t.valeur)}</p>
<p>Pour une personne, au milieu du groupe : ${fr(t.medCotise)} cotisés, ${fr(t.medValeur)} aujourd’hui.${t.nRente >= SEUIL ? ` Rente reçue par mois, au milieu des ${t.nRente} personnes qui l’ont indiquée : ${fr(t.medRente)}.` : ''}</p>`}
<h2>Selon le début des cotisations</h2>
${r.decennies.length ? `<table><thead><tr><th>Début</th><th>Personnes</th><th>Cotisé (médiane)</th><th>Valeur aujourd’hui (médiane)</th><th>Rente par mois (médiane)</th></tr></thead><tbody>${r.decennies.map(ligneD).join('')}</tbody></table>` : `<p class="doux">Pas encore assez de partages pour un tableau.</p>`}
<p class="doux">Une estimation, pas un solde : le RRQ n’a pas de compte individuel. Chiffres arrondis par chaque personne avant l’envoi ; aucun nom, aucune date de naissance. Un groupe de moins de ${SEUIL} personnes n’est pas montré seul. Les données : <a href="partages.csv">partages.csv</a>. Mis à jour le ${date}. Une initiative de <a href="https://0xhorizon.xyz">0xhorizon</a>.</p>
</body></html>
`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [csv, sortie] = process.argv.slice(2);
  if (!csv || !sortie) { console.error('usage: node tools/rapport.mjs <partages.csv> <out.html>'); process.exit(2); }
  const lignes = lirePartages(readFileSync(csv, 'utf8'));
  writeFileSync(sortie, page(resumer(lignes), new Date().toISOString().slice(0, 10)));
  console.log(`${sortie}: ${lignes.length} partages`);
}
