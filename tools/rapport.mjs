// The public report on the anonymous shares (DECISIONS 036 and 056): figures any reader can recompute from partages.csv.
// Usage: node tools/rapport.mjs <partages.csv> <out.html>   (run each day and after each share by the data repository's workflow)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { lirePartages } from '../mockup/anonyme.js';

const mediane = (l) => { if (!l.length) return null; const t = [...l].sort((a, b) => a - b), m = t.length >> 1; return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2; };
/** Below this many shares a group is not shown on its own, so no one can be picked out of a small group. */
export const SEUIL = 5;
const TRAVAUX = { bureau: 'Bureau et administration', sante: 'Santé et services sociaux', education: 'Éducation et garde d’enfants', construction: 'Construction', usine: 'Usine, transport et entrepôt', commerce: 'Commerce, restauration et services', autonome: 'Travail autonome', autre: 'Autre travail' };
const SOURCES = { pdf: 'Lus dans un PDF', corrige: 'Lus, puis corrigés', main: 'Entrés à la main', ancien: 'Première version du site' };

/** Totals and medians: overall, by decade the contributions started, by kind of work. Pensions received and expected are never mixed. */
export function resumer(lignes) {
  const groupe = (l) => {
    const rentes = (s) => l.filter((x) => x.rente !== null && x.situation === s).map((x) => x.rente), recues = rentes('rente'), prevues = rentes('travail');
    return { n: l.length, cotise: l.reduce((a, x) => a + x.cotise, 0), valeur: l.reduce((a, x) => a + x.valeur, 0),
      medCotise: mediane(l.map((x) => x.cotise)), medValeur: mediane(l.map((x) => x.valeur)), nRente: recues.length, medRente: mediane(recues), nPrevue: prevues.length, medPrevue: mediane(prevues) };
  };
  const decennies = [...new Set(lignes.map((x) => x.decennie))].sort((a, b) => a - b)
    .map((d) => ({ decennie: d, ...groupe(lignes.filter((x) => x.decennie === d)) })).filter((g) => g.n >= SEUIL);
  const travaux = Object.keys(TRAVAUX).map((k) => ({ travail: k, ...groupe(lignes.filter((x) => x.travail === k)) })).filter((g) => g.n >= SEUIL);
  const sources = Object.keys(SOURCES).map((k) => ({ source: k, n: lignes.filter((x) => x.source === k).length })).filter((g) => g.n);
  return { tous: groupe(lignes), decennies, travaux, sources };
}

const fr = (n) => (n === null ? '' : `${Math.round(n).toLocaleString('fr-CA')} $`);
export function page(r, date) {
  const t = r.tous, rente = (n, m) => (n >= SEUIL ? fr(m) : 'trop peu'), tableau = (titre, l, nom) => (l.length ? `<h2>${titre}</h2><table><thead><tr><th></th><th>Personnes</th><th>Cotisé</th><th>Valeur</th><th>Rente reçue, par mois</th></tr></thead><tbody>${l.map((g) => `<tr><td>${nom(g)}</td><td>${g.n}</td><td>${fr(g.medCotise)}</td><td>${fr(g.medValeur)}</td><td>${rente(g.nRente, g.medRente)}</td></tr>`).join('')}</tbody></table>` : '');
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mon bas de laine : ce que valent nos cotisations</title>
<style>body{margin:0 auto;max-width:760px;padding:1.2rem;background:#FBF3E7;color:#33231E;font:18px/1.55 "Segoe UI",system-ui,sans-serif}h1,h2{font-family:Georgia,serif;line-height:1.2}.gros{font:700 2.4rem Georgia,serif;color:#B3202E;margin:.2rem 0}table{border-collapse:collapse;width:100%;font-size:.9rem}th,td{padding:.35rem .4rem;border-bottom:1px solid #E7D8C3;text-align:right}th:first-child,td:first-child{text-align:left}.doux{color:#6B574E}a{color:#B3202E}</style></head><body>
<h1>Ce que valent nos cotisations</h1>
${t.n === 0 ? `<p>Aucun partage pour l’instant. Chaque personne peut ajouter son résultat, arrondi et sans nom, à l’étape « Contribuer » de Mon bas de laine.</p>` : `<p>${t.n === 1 ? '1 résultat ajouté' : `${t.n} résultats ajoutés`} par des personnes qui utilisent Mon bas de laine. En tout, elles et leurs employeurs ont cotisé</p><p class="gros">${fr(t.cotise)}</p>
<p>au régime de base du RRQ. Avec les rendements publiés du fonds appliqués à chaque année, ces cotisations valent aujourd’hui</p><p class="gros">${fr(t.valeur)}</p>
<p>Pour une personne, au milieu du groupe : ${fr(t.medCotise)} cotisés, ${fr(t.medValeur)} aujourd’hui.${t.nRente >= SEUIL ? ` Rente reçue par mois, au milieu des ${t.nRente} personnes qui l’ont indiquée : ${fr(t.medRente)}.` : ''}${t.nPrevue >= SEUIL ? ` Rente prévue à 65 ans, au milieu de ${t.nPrevue} personnes : ${fr(t.medPrevue)}.` : ''}</p>`}
${tableau('Selon le début des cotisations', r.decennies, (g) => `années ${g.decennie}`) || (t.n ? '<p class="doux">Pas encore assez de résultats pour un tableau.</p>' : '')}
${tableau('Selon le travail fait le plus longtemps', r.travaux, (g) => TRAVAUX[g.travail])}
${r.sources.length ? `<h2>D’où viennent les chiffres</h2><table><tbody>${r.sources.map((g) => `<tr><td>${SOURCES[g.source]}</td><td>${g.n}</td></tr>`).join('')}</tbody></table>` : ''}
<p class="doux">Une estimation, pas un solde : le RRQ n’a pas de compte individuel. Les cotisations comprennent la part de l’employeur ; les valeurs sont avant les rentes reçues. Dans les tableaux, chaque montant est celui du milieu du groupe. Ces personnes ont choisi de participer : elles ne représentent pas tout le Québec. Chiffres arrondis par chaque personne avant l’envoi ; aucun nom, aucune date de naissance (la décennie seulement, si la personne la donne). Un groupe de moins de ${SEUIL} personnes n’est pas montré seul. Les données : <a href="partages.csv">partages.csv</a>. Mis à jour le ${date}. Une initiative de <a href="https://0xhorizon.xyz">0xhorizon</a>.</p>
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
