// Les questions du quiz « Suites réelles », dans l'ordre du chapitre. Des données, sans effet à
// l'import. `texte` a des formules $…$ et du gras **…**. Chaque choix a son explication, juste ou
// non, et, s'il a une formule, `lu` : ce que dit un lecteur d'écran, car un navigateur ne tire pas
// de nom d'une formule. `relire` donne l'ancre de l'énoncé dans la page du chapitre.
const t = String.raw;

export const QUESTIONS = [
  {
    nom: 'Changer ε',
    texte: t`La suite $(u_n)$ converge vers $\ell$. On a trouvé un rang $N$ qui convient pour $\varepsilon = 0{,}1$. Pour quelle autre valeur de $\varepsilon$ convient-il **à coup sûr** ?`,
    choix: [
      { texte: t`$\varepsilon = 0{,}01$`, lu: 'epsilon égale 0,01', pourquoi: t`La bande est plus étroite : un terme à distance $0{,}05$ de $\ell$, par exemple, est dans la première et n’est pas dans celle-ci. Il faut en général un rang plus grand.` },
      { texte: t`$\varepsilon = 0{,}5$`, lu: 'epsilon égale 0,5', juste: true, pourquoi: t`La bande est plus large : si $|u_n - \ell| \le 0{,}1$ pour tout $n \ge N$, alors $|u_n - \ell| \le 0{,}5$ pour les mêmes $n$.` },
      { texte: t`Aucune : il faut un nouveau rang pour chaque $\varepsilon$.`, lu: 'Aucune : il faut un nouveau rang pour chaque epsilon.', pourquoi: t`Le rang **peut** dépendre de $\varepsilon$, mais rien n’oblige à en changer : la définition demande un rang qui convient, pas le plus petit.` },
    ],
    relire: { ancre: 'def:convergence', nom: 'la définition d’une suite convergente' },
  },
  {
    nom: 'Dire le contraire',
    texte: t`Quelle phrase signifie que la suite $(u_n)$ **ne converge pas** vers $\ell$ ?`,
    choix: [
      { texte: t`$\exists \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ {|u_n - \ell| > \varepsilon}$`, lu: 'Il existe epsilon strictement positif, il existe N entier naturel, pour tout n supérieur ou égal à N, la distance de u n à l est strictement supérieure à epsilon.', pourquoi: t`C’est trop demander : tous les termes devraient rester loin de $\ell$ à partir d’un certain rang. La suite $((-1)^n)$ ne converge pas vers $1$, et pourtant un terme sur deux vaut $1$.` },
      { texte: t`$\exists \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ {|u_n - \ell| > \varepsilon}$`, lu: 'Il existe epsilon strictement positif, pour tout N entier naturel, il existe n supérieur ou égal à N, tel que la distance de u n à l est strictement supérieure à epsilon.', juste: true, pourquoi: t`On change chaque $\forall$ en $\exists$, chaque $\exists$ en $\forall$, et on nie l’inégalité : pour un certain $\varepsilon$, aucun rang ne convient, car un terme plus lointain sort toujours de la bande.` },
      { texte: t`$\forall \varepsilon > 0,\ \forall N \in \mathbb{N},\ \exists n \ge N,\ {|u_n - \ell| > \varepsilon}$`, lu: 'Pour tout epsilon strictement positif, pour tout N entier naturel, il existe n supérieur ou égal à N, tel que la distance de u n à l est strictement supérieure à epsilon.', pourquoi: t`Un seul $\varepsilon$ suffit. La suite $((-1)^n)$ ne converge pas vers $1$, mais aucun de ses termes n’est à une distance de $1$ supérieure à $3$ : la phrase est fausse pour $\varepsilon = 3$.` },
    ],
    relire: { ancre: 'def:convergence', nom: 'la définition d’une suite convergente' },
  },
  {
    nom: 'Convergente et bornée',
    texte: t`Toute suite convergente est bornée. Laquelle de ces phrases en est une conséquence ?`,
    choix: [
      { texte: t`Une suite qui ne converge pas n’est pas bornée.`, pourquoi: t`Cette phrase équivaut à la réciproque, qui est fausse : la suite $((-1)^n)$ ne converge pas, et elle est bornée.` },
      { texte: t`Une suite bornée converge.`, pourquoi: t`C’est la réciproque, et elle est fausse : la suite $((-1)^n)$ est bornée et ne converge pas.` },
      { texte: t`Une suite qui n’est pas bornée ne converge pas.`, juste: true, pourquoi: t`C’est la contraposée : si elle convergeait, elle serait bornée. C’est ainsi qu’on montre que la suite des entiers ne converge pas.` },
    ],
    relire: { ancre: 'prop:bornee', nom: 'la proposition sur les suites convergentes et bornées' },
  },
  {
    nom: 'Une somme',
    texte: t`La suite $(u_n)$ converge et la suite $(v_n)$ diverge. Que peut-on dire de la suite $(u_n + v_n)$ ?`,
    choix: [
      { texte: t`Elle diverge.`, juste: true, pourquoi: t`Si elle convergeait, alors $v_n = (u_n + v_n) - u_n$ serait la différence de deux suites convergentes, et $(v_n)$ convergerait.` },
      { texte: t`Elle converge.`, pourquoi: t`Avec $u_n = 0$, la somme est $(v_n)$, qui diverge.` },
      { texte: t`On ne peut pas conclure.`, pourquoi: t`Ce serait vrai si les **deux** suites divergeaient. Ici, $(u_n)$ converge, et on retrouve $(v_n)$ en la retranchant de la somme.` },
    ],
    relire: { ancre: 'thm:operations', nom: 'le théorème sur les opérations' },
  },
  {
    nom: 'Croissante et majorée',
    texte: t`La suite $(u_n)$ est croissante et majorée par $5$. Que peut-on affirmer ?`,
    choix: [
      { texte: t`Elle converge.`, juste: true, pourquoi: t`C’est le théorème de la limite monotone.` },
      { texte: t`Sa limite est $5$.`, lu: 'Sa limite est 5.', pourquoi: t`Le réel $5$ est **un** majorant, pas forcément le plus petit. La suite $u_n = 2 - \frac{5}{n + 3}$ est croissante et majorée par $5$, et elle converge vers $2$.` },
      { texte: t`Sa limite est inférieure ou égale à $5$.`, lu: 'Sa limite est inférieure ou égale à 5.', juste: true, pourquoi: t`La limite est la borne supérieure des termes, c’est-à-dire le plus petit majorant : elle ne dépasse pas $5$.` },
      { texte: t`Elle est constante à partir d’un certain rang.`, pourquoi: t`La suite $u_n = 2 - \frac{5}{n + 3}$ est croissante et majorée par $5$, et chaque terme est strictement plus grand que le précédent.` },
    ],
    relire: { ancre: 'thm:monotone', nom: 'le théorème de la limite monotone' },
  },
];
