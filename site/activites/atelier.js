// L’atelier ε–N : on choisit la suite et ε, on lit le rang N.
import { SUITES, dansBande, ecart, ecris, lisNombre } from './modele.js';
import { $, demarre, figure } from './outils.js';
import { choixRadios } from '../site-kit/js/briques/contenu.js';
import { champ } from '../site-kit/js/ui/controls.js';
import { el } from '../site-kit/js/ui/element.js';
import { rendTexte } from '../site-kit/js/ui/katex.js';
import { dit } from '../site-kit/js/ui/langue.js';
import { initOnglets } from '../site-kit/js/ui/onglets.js';

export const DEPART = { suite: 'cours', eps: 0.5, l: 0 };
const EPS = [0.02, 2];
const L = [-1.5, 1.5];

// Chaque essai fixe tous les réglages dont dépend son texte (WEB17).
const ESSAIS = [
  { etat: { suite: 'cours', eps: 0.25 }, titre: dit('Diviser ε par deux', 'Halve ε'), texte: dit('De $\\varepsilon = 0{,}5$ à $0{,}25$, le rang passe de $N = 7$ à $N = 17$. À chaque $\\varepsilon$ son $N$.', 'From $\\varepsilon = 0.5$ to $0.25$, the index goes from $N = 7$ to $N = 17$. Each $\\varepsilon$ has its own $N$.') },
  { etat: { suite: 'oscillante', eps: 0.5 }, titre: dit('Entrer ne suffit pas', 'Getting in is not enough'), texte: dit('$u_3$, $u_6$ et $u_7$ sont dans la bande, mais $u_8$ en ressort : il faut attendre $N = 9$.', '$u_3$, $u_6$ and $u_7$ are in the band, but $u_8$ leaves it: we must wait until $N = 9$.') },
  { etat: { suite: 'alternee', eps: 0.5, l: 1 }, titre: dit('Un terme sur deux', 'Every other term'), texte: dit('Avec $\\ell = 1$, une infinité de termes sont dans la bande, et une infinité dehors : aucun $N$ ne convient.', 'With $\\ell = 1$, infinitely many terms are in the band, and infinitely many outside: no $N$ works.') },
  { etat: { suite: 'alternee', eps: 2, l: 1 }, titre: dit('Une bande trop large', 'Too wide a band'), texte: dit('Avec $\\varepsilon = 2$, tous les termes sont dans la bande. Mais la définition demande un $N$ pour **tout** $\\varepsilon$, pas pour un seul.', 'With $\\varepsilon = 2$, all the terms are in the band. But the definition asks for an $N$ for **every** $\\varepsilon$, not for just one.') },
];

let etat = { ...DEPART };

const borne = (v, [a, b]) => Math.min(b, Math.max(a, v));

function lisAdresse() {
  const p = new URLSearchParams(location.search);
  const lis = (nom, bornes) => {
    const v = lisNombre(p.get(nom) ?? '');
    return v === null || v !== borne(v, bornes) ? DEPART[nom] : v;
  };
  const suite = p.get('suite');
  return { suite: Object.hasOwn(SUITES, suite ?? '') ? suite : DEPART.suite, eps: lis('eps', EPS), l: lis('l', L) };
}

await demarre();
const suites = choixRadios($('choix'), {
  nom: 'suite',
  options: Object.entries(SUITES).map(([valeur, { tex, lu }]) => ({ valeur, latex: tex, lu })),
  change: (suite) => applique({ suite }),
});
// ε se divise plus qu’il ne se soustrait : son curseur est logarithmique
const champEps = champ($('reglage-eps'), { latex: '\\varepsilon', min: EPS[0], max: EPS[1], pas: 0.01, valeur: DEPART.eps, echelle: 'log' }, (v) => applique({ eps: borne(v, EPS) }));
const champL = champ($('reglage-l'), { latex: '\\ell', min: L[0], max: L[1], pas: 0.05, valeur: DEPART.l }, (v) => applique({ l: borne(v, L) }));
const montreTermes = figure($('vue-termes'), dit('Les termes de la suite et la bande autour de la limite', 'The terms of the sequence and the band around the limit'));
const montreEcarts = figure($('vue-ecarts'), dit('L’écart à la limite, en échelle logarithmique', 'The distance to the limit, on a logarithmic scale'));
const boutons = ESSAIS.map((e) => el('button', { type: 'button', class: 'essai', onclick: () => applique(e.etat) }, e.titre));
$('essais').prepend(...boutons);
initOnglets('atelier', { defaut: 'essais' });
$('defaut').addEventListener('click', () => applique(DEPART));
applique(lisAdresse());
document.body.dataset.ok = '1';

function applique(changement) {
  etat = { ...etat, ...changement };
  const s = SUITES[etat.suite];
  const { eps } = etat;
  const l = s.limite ?? etat.l;
  const N = s.rang(eps, l);

  suites.fixe(etat.suite);
  champEps.fixe(eps);
  champL.fixe(etat.l);
  $('reglage-l').hidden = s.limite !== null;
  history.replaceState(null, '', `?${new URLSearchParams({ suite: etat.suite, eps, ...(s.limite === null ? { l: etat.l } : {}) })}`);

  // Le texte d’un essai n’est montré que tant que les réglages sont les siens.
  const essai = ESSAIS.find((e) => Object.entries(e.etat).every(([k, x]) => etat[k] === x));
  boutons.forEach((b, i) => b.setAttribute('aria-pressed', ESSAIS[i] === essai));
  rendTexte($('essai-texte'), essai ? essai.texte : dit('Choisir un essai, ou régler $\\varepsilon$ soi-même.', 'Choose something to try, or set $\\varepsilon$ yourself.'));

  const nb = (x) => ecris(x).replace(',', '{,}').replace('−', '-');
  $('verdict').className = `verdict ${N === null ? 'alerte' : 'ok'}`;
  rendTexte($('verdict'), N === null
    ? dit(`**Aucun $N$ ne convient.** Aussi loin qu’on aille, un terme sort de la bande : la suite ne converge pas vers $${nb(l)}$.`,
      `**No $N$ works.** However far we go, some term is outside the band: the sequence does not converge to $${nb(l)}$.`)
    : s.limite === null
      ? dit(`Pour $\\varepsilon = ${nb(eps)}$, $N = 0$ convient. Cela ne prouve rien : essayer un $\\varepsilon$ plus petit.`,
        `For $\\varepsilon = ${nb(eps)}$, $N = 0$ works. This proves nothing: try a smaller $\\varepsilon$.`)
      : dit(`Pour $\\varepsilon = ${nb(eps)}$, $N = ${N}$ : tous les termes à partir de $u_{${N}}$ sont dans la bande. Un $N$ plus grand convient aussi.`,
        `For $\\varepsilon = ${nb(eps)}$, $N = ${N}$: all the terms from $u_{${N}}$ on are in the band. A larger $N$ works too.`));

  // La fenêtre change par paliers, pour que la figure ne bouge pas sous le curseur.
  const n1 = [60, 120, 300].find((k) => (N ?? 0) * 1.15 <= k) ?? 600;
  const rangs = Array.from({ length: n1 + 1 }, (_, n) => n);
  const classe = (n) => (!dansBande(s, n, eps, l) ? '' : N !== null && n >= N ? 'reste' : 'passe');
  montreTermes({
    x: [0, n1], y: { cours: [0, 4.2], oscillante: [-1, 5], alternee: [-2.2, 2.2] }[etat.suite], rang: N, bande: [l - eps, l + eps],
    droites: [{ y: l, nom: `ℓ = ${ecris(l)}` }], decris: (n) => `u${indice(n)} ≈ ${ecris(s.terme(n))}`,
    points: rangs.map((n) => ({ n, y: s.terme(n), classe: classe(n) })),
  });
  montreEcarts({
    x: [0, n1], y: [0.001, 10], log: true, rang: N, nomY: '', droites: [{ y: eps, nom: 'ε', seuil: true }],
    decris: (n) => `|u${indice(n)} − ℓ| ≈ ${ecris(ecart(s, n, l), 2)}`,
    points: rangs.map((n) => ({ n, y: ecart(s, n, l), classe: classe(n) })),
  });
}

function indice(n) {
  return String(n).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]);
}
