// Les calculs des deux activités sur les suites (#141), sans DOM : testés sous Node
// (tests/activites/modele.test.mjs).
//
// « Pour tout n ≥ N » ne se vérifie pas terme à terme. Chaque suite porte donc `rang`, qui
// donne le plus petit N par une inégalité exacte, ou null quand aucun N ne convient.

import { dit } from '../site-kit/js/ui/langue.js';

const MICRO = 1e6; // ε est lu à 6 décimales près : 5/ε se calcule alors sans erreur d'arrondi
const micro = (eps) => Math.round(eps * MICRO);

const cinqSurEps = (eps) => Math.ceil((5 * MICRO) / micro(eps)); // ⌈5/ε⌉

export const SUITES = {
  // |u_n - 2| = 5/(n+3) : dans la bande si et seulement si n ≥ 5/ε - 3.
  cours: {
    tex: String.raw`u_n = \frac{2n+1}{n+3}`,
    lu: dit('u n égale 2 n plus 1, sur n plus 3', 'u n equals 2 n plus 1, over n plus 3'),
    terme: (n) => (2 * n + 1) / (n + 3),
    limite: 2,
    rang: (eps) => Math.max(0, cinqSurEps(eps) - 3),
  },
  // |u_n - 2| = 5|sin n|/(n+1) ≤ 5/(n+1) : dès que n + 1 ≥ 5/ε, tous les termes sont dans la
  // bande ; le dernier terme dehors se cherche donc parmi un nombre fini de rangs.
  oscillante: {
    tex: String.raw`u_n = 2 + \frac{5\sin n}{n+1}`,
    lu: dit('u n égale 2 plus 5 sinus n sur n plus 1', 'u n equals 2 plus 5 sine n over n plus 1'),
    terme: (n) => 2 + (5 * Math.sin(n)) / (n + 1),
    limite: 2,
    rang(eps) {
      for (let n = cinqSurEps(eps); n >= 0; n--) {
        if (!dansBande(this, n, eps)) return n + 1;
      }
      return 0;
    },
  },
  // Les valeurs 1 et -1 reviennent toujours : il faut que la bande contienne les deux.
  alternee: {
    tex: String.raw`u_n = (-1)^n`,
    lu: dit('u n égale moins 1 puissance n', 'u n equals minus 1 to the power n'),
    terme: (n) => (n % 2 === 0 ? 1 : -1),
    limite: null,
    rang: (eps, l) => (micro(eps) >= MICRO + Math.abs(micro(l)) ? 0 : null),
  },
};

export function ecart(suite, n, l = suite.limite) {
  return Math.abs(suite.terme(n) - l);
}

// La borne de la bande est dedans (« ≤ ε ») : la tolérance absorbe l'arrondi des flottants.
export function dansBande(suite, n, eps, l = suite.limite) {
  return ecart(suite, n, l) <= eps + 1e-12;
}

// Le plus petit n ≥ N hors de la bande, ou null si N convient.
export function contreExemple(suite, N, eps, l = suite.limite) {
  const rang = suite.rang(eps, l);
  if (rang !== null && N >= rang) return null;
  let n = N;
  while (dansBande(suite, n, eps, l)) n++; // s'arrête : un tel n existe
  return n;
}

// Les formules proposées au joueur. `piege` : un ε pour lequel la formule échoue ; null pour
// une formule qui convient à tout ε > 0 (la raison est dans `raison`).
export const FORMULES = [
  { id: 'inverse', tex: String.raw`N = \lceil 1/\varepsilon \rceil`, N: (e) => Math.ceil(MICRO / micro(e)), piege: 0.5 },
  { id: 'mille', tex: String.raw`N = 1000`, N: () => 1000, piege: 0.001 },
  {
    id: 'cinq', tex: String.raw`N = \lceil 5/\varepsilon \rceil`, N: cinqSurEps, piege: null,
    raison: dit(String.raw`Si $n \ge 5/\varepsilon$, alors $|u_n - 2| = \dfrac{5}{n+3} \le \dfrac{5}{n} \le \varepsilon$.`,
      String.raw`If $n \ge 5/\varepsilon$, then $|u_n - 2| = \dfrac{5}{n+3} \le \dfrac{5}{n} \le \varepsilon$.`),
  },
  { id: 'produit', tex: String.raw`N = \lceil 5\,\varepsilon \rceil`, N: (e) => Math.ceil((5 * micro(e)) / MICRO), piege: 0.1 },
  {
    id: 'carre', tex: String.raw`N = \lceil 5/\varepsilon^2 \rceil`, N: (e) => Math.ceil((5 * MICRO * MICRO) / micro(e) ** 2), piege: null,
    raison: dit(String.raw`Ce $N$ est souvent bien plus grand que nécessaire, mais il convient : $5/\varepsilon^2 \ge 5/\varepsilon - 3$ pour tout $\varepsilon > 0$.`,
      String.raw`This $N$ is often much larger than needed, but it works: $5/\varepsilon^2 \ge 5/\varepsilon - 3$ for every $\varepsilon > 0$.`),
  },
];

// Les rôles inversés : le joueur donne ε contre « (-1)^n converge vers l ». `l` null : le
// joueur choisit ε sans connaître l ; l'adversaire prend le meilleur, l = 0.
export function refute(eps, l) {
  return SUITES.alternee.rang(eps, l ?? 0) === null;
}

export function lisNombre(texte) {
  const s = String(texte).trim().replace(',', '.').replace('−', '-');
  return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : null;
}

// Un entier naturel, ou null.
export function lisRang(texte) {
  const s = String(texte).replace(/\s/g, '');
  return /^\d{1,9}$/.test(s) ? Number(s) : null;
}

export function ecris(x, chiffres = 4) {
  return new Intl.NumberFormat(dit('fr-FR', 'en-GB'), { maximumSignificantDigits: chiffres }).format(x).replace('-', '−');
}
