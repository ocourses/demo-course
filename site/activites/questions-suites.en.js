// The questions of the quiz "Real sequences": the translation of questions-suites.js, with the
// same questions, choices and anchors, in the same order (tests/activites/quiz.test.mjs).
const t = String.raw;

export const QUESTIONS = [
  {
    nom: 'Changing ε',
    texte: t`The sequence $(u_n)$ converges to $\ell$. We have found an index $N$ that works for $\varepsilon = 0.1$. For which other value of $\varepsilon$ does it **certainly** work?`,
    choix: [
      { texte: t`$\varepsilon = 0.01$`, lu: 'epsilon equals 0.01', pourquoi: t`The band is narrower: a term at distance $0.05$ from $\ell$, for example, is in the first one and not in this one. In general a larger index is needed.` },
      { texte: t`$\varepsilon = 0.5$`, lu: 'epsilon equals 0.5', juste: true, pourquoi: t`The band is wider: if $|u_n - \ell| \le 0.1$ for every $n \ge N$, then $|u_n - \ell| \le 0.5$ for the same $n$.` },
      { texte: t`None: each $\varepsilon$ needs a new index.`, lu: 'None: each epsilon needs a new index.', pourquoi: t`The index **may** depend on $\varepsilon$, but nothing forces us to change it: the definition asks for an index that works, not for the smallest one.` },
    ],
    relire: { ancre: 'def:convergence', nom: 'the definition of a convergent sequence' },
  },
  {
    nom: 'Saying the opposite',
    texte: t`Which sentence means that the sequence $(u_n)$ **does not converge** to $\ell$?`,
    choix: [
      { texte: t`$\exists \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ {|u_n - \ell| > \varepsilon}$`, lu: 'There is a positive epsilon, there is a natural number N, for every n greater than or equal to N, the distance from u n to l is strictly greater than epsilon.', pourquoi: t`This asks too much: all the terms would have to stay far from $\ell$ from some index on. The sequence $((-1)^n)$ does not converge to $1$, and yet every other term is equal to $1$.` },
      { texte: t`$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ {|u_n - \ell| > \varepsilon}$`, lu: 'There is a positive epsilon, for every natural number N, there is an n greater than or equal to N, such that the distance from u n to l is strictly greater than epsilon.', juste: true, pourquoi: t`Each $\forall$ becomes $\exists$, each $\exists$ becomes $\forall$, and the inequality is negated: for a certain $\varepsilon$, no index works, since some later term is always outside the band.` },
      { texte: t`$\forall \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ {|u_n - \ell| > \varepsilon}$`, lu: 'For every positive epsilon, for every natural number N, there is an n greater than or equal to N, such that the distance from u n to l is strictly greater than epsilon.', pourquoi: t`A single $\varepsilon$ is enough. The sequence $((-1)^n)$ does not converge to $1$, but none of its terms is at a distance from $1$ greater than $3$: the sentence is false for $\varepsilon = 3$.` },
    ],
    relire: { ancre: 'def:convergence', nom: 'the definition of a convergent sequence' },
  },
  {
    nom: 'Convergent and bounded',
    texte: t`Every convergent sequence is bounded. Which of these sentences follows from this?`,
    choix: [
      { texte: t`A sequence that does not converge is not bounded.`, pourquoi: t`This sentence is equivalent to the converse, which is false: the sequence $((-1)^n)$ does not converge, and it is bounded.` },
      { texte: t`A bounded sequence converges.`, pourquoi: t`This is the converse, and it is false: the sequence $((-1)^n)$ is bounded and does not converge.` },
      { texte: t`A sequence that is not bounded does not converge.`, juste: true, pourquoi: t`This is the contrapositive: if it converged, it would be bounded. This is how one shows that the sequence of integers does not converge.` },
    ],
    relire: { ancre: 'prop:bornee', nom: 'the proposition on convergent and bounded sequences' },
  },
  {
    nom: 'A sum',
    texte: t`The sequence $(u_n)$ converges and the sequence $(v_n)$ diverges. What can be said of the sequence $(u_n + v_n)$?`,
    choix: [
      { texte: t`It diverges.`, juste: true, pourquoi: t`If it converged, then $v_n = (u_n + v_n) - u_n$ would be the difference of two convergent sequences, and $(v_n)$ would converge.` },
      { texte: t`It converges.`, pourquoi: t`With $u_n = 0$, the sum is $(v_n)$, which diverges.` },
      { texte: t`Nothing can be concluded.`, pourquoi: t`This would be true if **both** sequences diverged. Here, $(u_n)$ converges, and subtracting it from the sum gives $(v_n)$ back.` },
    ],
    relire: { ancre: 'thm:operations', nom: 'the theorem on operations' },
  },
  {
    nom: 'Increasing and bounded above',
    texte: t`The sequence $(u_n)$ is increasing and bounded above by $5$. What can be claimed?`,
    choix: [
      { texte: t`It converges.`, juste: true, pourquoi: t`This is the monotone convergence theorem.` },
      { texte: t`Its limit is $5$.`, lu: 'Its limit is 5.', pourquoi: t`The number $5$ is **an** upper bound, not necessarily the least one. The sequence $u_n = 2 - \frac{5}{n + 3}$ is increasing and bounded above by $5$, and it converges to $2$.` },
      { texte: t`Its limit is less than or equal to $5$.`, lu: 'Its limit is less than or equal to 5.', juste: true, pourquoi: t`The limit is the least upper bound of the terms: it is at most $5$.` },
      { texte: t`It is constant from some index on.`, pourquoi: t`The sequence $u_n = 2 - \frac{5}{n + 3}$ is increasing and bounded above by $5$, and each term is strictly greater than the previous one.` },
    ],
    relire: { ancre: 'thm:monotone', nom: 'the monotone convergence theorem' },
  },
];
