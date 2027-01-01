// Ce que partagent l'atelier et le duel. Les formules, les éléments, les réglages, les onglets, le
// quiz et le repère viennent de site-kit ; le thème et le lien avec le cours, d'ocots-style.
// Reste ici la figure d'une suite.
import { toile } from '../site-kit/js/briques/toile.js';
import { cacheInfobulle, infobulleSurPoint } from '../site-kit/js/ui/infobulle.js';
import { chargeKatex, rendStatique } from '../site-kit/js/ui/katex.js';
import { dit } from '../site-kit/js/ui/langue.js';
import { Repere } from '../site-kit/js/ui/repere.js';
import { surChangementTheme } from '../site-kit/js/ui/theme.js';

export const $ = (id) => document.getElementById(id);

// Sans le CDN de KaTeX, les formules restent en LaTeX : la page marche quand même.
export async function demarre() {
  await chargeKatex().catch(() => {});
  rendStatique(document.body);
}

// La figure des termes d'une suite. montre({ x: [n0, n1], y: [min, max], log, nomY, rang,
//   bande: [a, b], droites: [{ y, nom, couleur, tirets }], points: [{ n, y, classe }], decris(n) }) :
// une classe de point est 'reste' (dans la bande pour de bon), 'passe' (dedans, puis un terme
// ressort), 'fautif' (le contre-exemple) ou '' (hors de la bande, ou les autres termes du duel : une croix).
export function figure(parent, nom, proportions = '16 / 9') {
  let d = null;
  const canevas = toile(parent, proportions, () => dessine());
  canevas.setAttribute('role', 'img');
  canevas.setAttribute('aria-label', nom);
  const rep = new Repere(canevas, { x: [0, 1], y: [0, 1], marges: { gauche: 46, bas: 22, haut: 22, droite: 12 } });

  function dessine() {
    if (!d) return;
    const h = d.log ? Math.log10 : (v) => v;
    const [y0, y1] = d.y.map(h);
    rep.fixeCadre([d.x[0] - 0.5, d.x[1] + 0.5], [y0, y1]);
    if (!rep.prepare()) return;
    const { ctx, col, cadre } = rep;
    const [orange, bleu] = col.series;
    rep.axes({ noms: ['n', d.nomY ?? 'uₙ'], enL: true, log: { y: d.log } });
    if (d.bande) {
      const [a, b] = d.bande.map((v) => rep.Y(Math.min(y1, Math.max(y0, h(v)))));
      ctx.save();
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = bleu;
      ctx.fillRect(rep.X(cadre.x[0]), b, rep.L, Math.max(1, a - b));
      ctx.restore();
    }
    for (const { y, nom: etiquette, seuil } of d.droites ?? []) {
      if (h(y) < y0 || h(y) > y1) continue;
      const couleur = seuil ? bleu : col.trait;
      rep.trace([[cadre.x[0], h(y)], [cadre.x[1], h(y)]], { couleur, largeur: 1.5, tirets: seuil ? [] : [6, 4] });
      rep.texte(cadre.x[1], h(y), etiquette, { couleur: col.trait, align: 'right', dx: -4, dy: -6, fond: true });
    }
    if (d.rang != null && d.rang >= d.x[0] && d.rang <= d.x[1]) {
      const x = d.rang - 0.5;
      const droite = rep.X(x) > rep.rect.width - 110;
      rep.trace([[x, y0], [x, y1]], { couleur: bleu, largeur: 1.5, tirets: [2, 3] });
      rep.texte(x, y1, `N = ${d.rang.toLocaleString(dit('fr-FR', 'en-GB'))}`, { couleur: col.trait, align: droite ? 'right' : 'left', dy: -7 });
    }
    const rayon = Math.max(2, Math.min(4, rep.sx / 2.6));
    const styles = { reste: { couleur: orange }, passe: { couleur: orange, plein: false }, fautif: { couleur: col.alerte, plein: false, rayon: rayon + 4 }, '': { couleur: col.discret, forme: 'croix' } };
    for (const { n, y, classe } of d.points) {
      const v = h(y);
      if (v >= y0 && v <= y1) {
        rep.point(n, v, { rayon, ...styles[classe] });
        if (classe === 'fautif') rep.point(n, v, { rayon, couleur: col.alerte });
      } else if (v > y1) rep.pointe(n, y1, 0, 1, { couleur: styles[classe].couleur }); // hors du cadre : une flèche au bord
      else if (!d.log) rep.pointe(n, y0, 0, -1, { couleur: styles[classe].couleur }); // un écart nul n'a pas de logarithme
    }
  }

  canevas.addEventListener('pointermove', (ev) => {
    const n = d?.decris && rep.cadre ? Math.round(rep.versMonde(ev)[0]) : NaN;
    if (n >= d?.x[0] && n <= d?.x[1]) infobulleSurPoint(ev.clientX, ev.clientY, d.decris(n));
    else cacheInfobulle();
  });
  canevas.addEventListener('pointerleave', cacheInfobulle);
  surChangementTheme(dessine);
  return (donnees) => {
    d = donnees;
    dessine();
  };
}
