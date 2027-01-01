// Le duel ε–N : la définition de la convergence comme un jeu. L’adversaire donne ε, le joueur
// répond N ; au dernier acte, les rôles s’inversent contre (-1)^n.
import { FORMULES, SUITES, contreExemple, dansBande, ecris, lisNombre, lisRang, refute } from './modele.js';
import { $, demarre, figure } from './outils.js';
import { el } from '../site-kit/js/ui/element.js';
import { rendTexte } from '../site-kit/js/ui/katex.js';
import { dit } from '../site-kit/js/ui/langue.js';

const tex = (x) => ecris(x, 6).replace(/,/g, '{,}').replace(/\s/g, '\\,').replace('−', '-');
const { cours, oscillante, alternee } = SUITES;

// ---- Les tours : ce que dit l’adversaire, le coup demandé, le verdict
const repondN = (suite, eps, apres) => ({
  coup: 'rang', suite, eps,
  juge(N) {
    const n = contreExemple(suite, N, eps);
    if (n !== null) {
      const dedans = n > N && dansBande(suite, N, eps);
      const distance = `$|u_{${tex(n)}} - 2| \\approx ${tex(Number(Math.abs(suite.terme(n) - 2).toPrecision(3)))} > ${tex(eps)}$`;
      return { gagne: false, N, eps, faute: n, texte: dit(
        `**Perdu.** ${dedans ? `$u_{${tex(N)}}$ est bien dans la bande, mais $u_{${tex(n)}}$ en est sorti` : `$u_{${tex(n)}}$ est hors de la bande`} : ${distance}. Il faut que **tous** les termes à partir de $N$ y soient.`,
        `**Lost.** ${dedans ? `$u_{${tex(N)}}$ is indeed in the band, but $u_{${tex(n)}}$ has left it` : `$u_{${tex(n)}}$ is outside the band`}: ${distance}. **All** the terms from $N$ on must be in it.`) };
    }
    const rang = suite.rang(eps);
    return { gagne: true, N, eps, texte: dit(
      `**Gagné.** ${N === rang ? `$N = ${tex(N)}$ est même le plus petit rang possible.` : `Le plus petit rang est $${tex(rang)}$, mais la définition ne le demande pas : tout $N$ plus grand convient.`} ${apres}`,
      `**Won.** ${N === rang ? `$N = ${tex(N)}$ is even the smallest possible index.` : `The smallest index is $${tex(rang)}$, but the definition does not ask for it: any larger $N$ works.`} ${apres}`) };
  },
});

const contreAlternee = (l, texteGagne) => ({
  coup: 'eps', suite: alternee, l,
  juge(eps) {
    const pris = l ?? 0;
    if (!refute(eps, l)) return { gagne: false, N: 0, eps, l: pris, texte: dit(
      `**Perdu.** ${l === null ? `L’adversaire prend $\\ell = ${tex(pris)}$ et répond` : 'L’adversaire répond'} $N = 0$ : tous les termes sont dans la bande $[${tex(pris - eps)}, ${tex(pris + eps)}]$. Il faut une bande qui ne puisse pas contenir à la fois $1$ et $-1$.`,
      `**Lost.** ${l === null ? `The opponent takes $\\ell = ${tex(pris)}$ and answers` : 'The opponent answers'} $N = 0$: all the terms are in the band $[${tex(pris - eps)}, ${tex(pris + eps)}]$. You need a band that cannot contain both $1$ and $-1$.`) };
    return { gagne: true, N: 10, eps, l: pris, faute: contreExemple(alternee, 10, eps, pris), texte: texteGagne };
  },
});

const TOURS = [
  { nom: dit('Premier duel', 'First duel'), dit: dit(`Je prétends que $${cours.tex}$ ne converge pas vers $2$. Je choisis $\\varepsilon = 0{,}5$. À partir de quel rang $N$ tous les termes sont-ils à une distance d’au plus $\\varepsilon$ de $2$ ?`, `I claim that $${cours.tex}$ does not converge to $2$. I choose $\\varepsilon = 0.5$. From which index $N$ on are all the terms at a distance of at most $\\varepsilon$ from $2$?`), ...repondN(cours, 0.5, dit('Mais un seul $\\varepsilon$ ne suffit pas.', 'But a single $\\varepsilon$ is not enough.')) },
  { nom: dit('Il insiste', 'It insists'), dit: dit(`Trop facile. Même suite, $${cours.tex}$, mais $\\varepsilon = 0{,}01$.`, `Too easy. Same sequence, $${cours.tex}$, but $\\varepsilon = 0.01$.`), ...repondN(cours, 0.01, dit("L’adversaire peut continuer longtemps : il faudra une réponse pour **tous** les $\\varepsilon$.", "The opponent can go on for a long time: an answer is needed for **every** $\\varepsilon$.")) },
  { nom: dit('Elle ressort', 'Out again'), dit: dit(`Changeons de suite : $${oscillante.tex}$, avec $\\varepsilon = 0{,}5$. Méfiez-vous, elle oscille.`, `Another sequence: $${oscillante.tex}$, with $\\varepsilon = 0.5$. Beware, it oscillates.`), ...repondN(oscillante, 0.5, dit("Une suite peut entrer dans la bande et en ressortir plusieurs fois avant d’y rester.", "A sequence can enter the band and leave it several times before staying in it.")) },
  {
    nom: dit('La formule', 'The formula'), coup: 'formule', suite: cours, eps: 0.5,
    dit: dit(`Retour à $${cours.tex}$. Donnez-moi une fois pour toutes votre $N$ en fonction de $\\varepsilon$. Je choisirai $\\varepsilon$ **après**.`, `Back to $${cours.tex}$. Give me once and for all your $N$ as a function of $\\varepsilon$. I will choose $\\varepsilon$ **afterwards**.`),
    juge(f) {
      if (f.piege === null) return { gagne: true, N: f.N(0.1), eps: 0.1, texte: dit(`**Gagné, contre tous les $\\varepsilon$ à la fois.** ${f.raison} C’est une démonstration : la suite converge vers $2$.`, `**Won, against every $\\varepsilon$ at once.** ${f.raison} This is a proof: the sequence converges to $2$.`) };
      const N = f.N(f.piege), n = contreExemple(cours, N, f.piege);
      return { gagne: false, N, eps: f.piege, faute: n, texte: dit(`**Perdu.** Je choisis $\\varepsilon = ${tex(f.piege)}$ : votre formule donne $N = ${tex(N)}$, et $u_{${tex(n)}}$ est hors de la bande.`, `**Lost.** I choose $\\varepsilon = ${tex(f.piege)}$: your formula gives $N = ${tex(N)}$, and $u_{${tex(n)}}$ is outside the band.`) };
    },
  },
  { nom: dit('À vous d’attaquer', 'Your turn to attack'), dit: dit(`Inversons les rôles. Je prétends que $${alternee.tex}$ **converge** vers $\\ell = 1$. Choisissez $\\varepsilon$ ; je répondrai $N$.`, `Let us swap roles. I claim that $${alternee.tex}$ **converges** to $\\ell = 1$. Choose $\\varepsilon$; I will answer $N$.`), ...contreAlternee(1, dit("**Gagné.** L’adversaire tente $N = 10$, mais $u_{11} = -1$ est hors de la bande. Avec $N = 1000$, ce serait $u_{1001}$ : aucun $N$ ne le sauve.", "**Won.** The opponent tries $N = 10$, but $u_{11} = -1$ is outside the band. With $N = 1000$, it would be $u_{1001}$: no $N$ can save it.")) },
  { nom: dit('Le coup final', 'The final blow'), dit: dit('D’accord, pas vers $1$. Mais elle converge vers **un** réel $\\ell$, que je garde secret. Choisissez $\\varepsilon$ d’abord ; je dirai $\\ell$ ensuite.', 'All right, not to $1$. But it does converge to **some** real number $\\ell$, which I keep secret. Choose $\\varepsilon$ first; I will tell $\\ell$ next.'), ...contreAlternee(null, dit("**Gagné.** L’adversaire a pris $\\ell = 0$, son meilleur choix, et il perd quand même : $1$ et $-1$ sont à distance $2$, et votre bande est de largeur $2\\varepsilon < 2$. La suite ne converge vers **aucun** réel.", "**Won.** The opponent took $\\ell = 0$, its best choice, and still loses: $1$ and $-1$ are at distance $2$, and your band has width $2\\varepsilon < 2$. The sequence converges to **no** real number.")) },
];

let tour = 0;
const gagnes = new Set();

// ---- La figure : la bande et les termes autour du rang joué
let montre;
function dessine(t, v) {
  const eps = v?.eps ?? t.eps;
  const l = v?.l ?? t.suite.limite ?? t.l;
  if (eps == null) { // rôles inversés, avant le coup : les termes seuls
    montre({ x: [0, 40], y: [-2.2, 2.2], points: rangs(0, 40).map((n) => ({ n, y: t.suite.terme(n), classe: '' })), droites: l == null ? [] : [{ y: l, nom: `ℓ = ${ecris(l)}` }] });
    return;
  }
  const N = v?.N ?? null;
  const loin = v ? Math.max(v.N, v.faute ?? 0) : 0;
  const n0 = loin > 40 ? v.N - 20 : 0, n1 = n0 + Math.max(50, (v?.faute ?? 0) - n0 + 5);
  const demi = t.suite === alternee ? Math.max(2.2, eps * 1.2 + 0.2) : Math.max(3 * eps, v?.faute != null ? Math.min(6 * eps, 1.3 * Math.abs(t.suite.terme(v.faute) - l)) : 0);
  montre({
    x: [n0, n1], y: [l - demi, l + demi], rang: N, bande: [l - eps, l + eps], droites: [{ y: l, nom: `ℓ = ${ecris(l)}` }],
    // la valeur des termes n’est lisible qu’une fois le coup joué : avant, elle donnerait la réponse
    decris: v ? (n) => `n = ${n}${dit(' : écart', ': distance')} ≈ ${ecris(Math.abs(t.suite.terme(n) - l), 3)}` : null,
    points: rangs(n0, n1).map((n) => ({ n, y: t.suite.terme(n), classe: n === v?.faute ? 'fautif' : N !== null && n >= N && dansBande(t.suite, n, eps, l) ? 'reste' : '' })),
  });
}
const rangs = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

function arbitre(texte, etat = '', bouton = null) {
  $('arbitre').className = `carte arbitre ${etat}`;
  $('arbitre').replaceChildren(el('p', { texte }), ...(bouton ? [bouton] : []));
}

function joue(coup) {
  const t = TOURS[tour];
  const v = t.juge(coup);
  if (v.gagne) gagnes.add(tour);
  barre();
  const dernier = tour === TOURS.length - 1;
  arbitre(v.texte + (v.gagne && dernier && gagnes.size === TOURS.length ? dit(' **Partie gagnée !**', ' **You win the game!**') : ''), v.gagne ? 'gagne' : 'perdu',
    v.gagne && !dernier ? el('button', { type: 'button', class: 'principal', onclick: () => va(tour + 1) }, dit('Tour suivant →', 'Next round →')) : null);
  dessine(t, v);
}

function saisie(t) {
  if (t.coup === 'formule') {
    const boutons = FORMULES.map((f) => el('button', { type: 'button', 'aria-pressed': 'false', texte: `$${f.tex}$`, onclick: (e) => {
      boutons.forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget));
      joue(f);
    } }));
    return [el('div', { class: 'formules' }, ...boutons)];
  }
  const rang = t.coup === 'rang';
  const champ = el('input', { id: 'champ', type: 'text', inputmode: rang ? 'numeric' : 'decimal', autocomplete: 'off', 'aria-label': rang ? dit('Votre rang N', 'Your index N') : dit('Votre epsilon', 'Your epsilon') });
  return [el('div', { class: 'coup' }, el('label', { for: 'champ', texte: rang ? dit('Je réponds $N =$', 'I answer $N =$') : dit('Je choisis $\\varepsilon =$', 'I choose $\\varepsilon =$') }), champ, el('button', { type: 'submit', class: 'principal' }, dit('Jouer', 'Play')))];
}

$('joueur').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = TOURS[tour];
  if (t.coup === 'formule') return;
  const v = t.coup === 'rang' ? lisRang($('champ').value) : lisNombre($('champ').value);
  if (v === null || (t.coup === 'eps' && v < 1e-4)) {
    arbitre(t.coup === 'rang' ? dit('$N$ est un entier naturel, par exemple $12$.', '$N$ is a natural number, for example $12$.') : dit('$\\varepsilon$ est un réel strictement positif (ici, au moins $0{,}0001$), par exemple $0{,}3$.', '$\\varepsilon$ is a positive real number (here, at least $0.0001$), for example $0.3$.'));
    return;
  }
  joue(v);
  $('champ').select();
});

function barre() {
  $('tours').replaceChildren(...TOURS.map((t, i) => el('li', { class: gagnes.has(i) ? 'gagne' : '' },
    el('button', { type: 'button', 'aria-current': i === tour ? 'step' : false, title: t.nom, onclick: () => va(i) }, `${gagnes.has(i) ? '✓' : `${i + 1}.`} ${t.nom}`))));
}

function va(i) {
  tour = i;
  const t = TOURS[i];
  barre();
  rendTexte($('adversaire'), t.dit);
  $('coup').replaceChildren(...saisie(t));
  arbitre(t.coup === 'rang' ? dit('À vous. On peut se tromper autant de fois qu’on veut.', 'Your turn. You can be wrong as many times as you like.') : t.coup === 'formule' ? dit('À vous. Plusieurs formules conviennent.', 'Your turn. Several formulas work.') : dit('À vous. Cette fois, c’est vous qui donnez $\\varepsilon$.', 'Your turn. This time, you give $\\varepsilon$.'));
  dessine(t, null);
  $('coup').querySelector('input, button').focus({ preventScroll: true });
}

await demarre();
montre = figure($('vue-termes'), dit('Les termes de la suite et la bande autour de la limite', 'The terms of the sequence and the band around the limit'), '3 / 1');
$('recommencer').addEventListener('click', () => { gagnes.clear(); va(0); });
va(0);
document.body.dataset.ok = '1';
