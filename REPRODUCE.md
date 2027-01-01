# Reproduire

Comment refaire sur votre machine ce que ce travail affirme : ses preuves en Lean, ses calculs. `./reproduce` ne fait que lancer les commandes ci-dessous : on peut faire la même chose à la main. Chaque bloc de commandes part de la racine du dépôt.

**Version 0.1.2**

## Tout d'un coup

```bash
./reproduce
```

Sur macOS ou Linux (sous Windows, dans WSL). Le script dit ce qu'il va télécharger et demande avant de commencer, n'installe rien sur la machine, et finit par un bilan : ce qui est reproduit, ce qui diffère, ce qui n'a pas été fait et pourquoi.

Une seule partie : `./reproduce lean`, `./reproduce code`.

## Les preuves en Lean

**Où.** La bibliothèque est dans [`lean/`](lean). Chaque énoncé lié à Lean :

| Énoncé | Déclaration | Fichier |
| --- | --- | --- |
| Théorème 1.1.2 — Unicité de la limite | `Suites.limite_unique` | [`lean/Suites/Convergence.lean`](lean/Suites/Convergence.lean#L48-L59) |
| Théorème 1.3.2 — Limite monotone | `Suites.monotone_bornee_converge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L28-L39) |
| Exemple 1.3.1 — contre-modèle (Théorème 1.3.2) — Une suite majorée qui ne converge pas | `Suites.alternee_diverge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L109-L126) |
| contre-modèle (Théorème 1.3.2) — La suite des entiers | `Suites.id_croissante_diverge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L95-L107) |
| modèle (Théorème 1.3.2) — Une suite homographique | `Suites.homographique_croissante_majoree` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L41-L54) |
| modèle (Théorème 1.3.2) — Une suite homographique | `Suites.homographique_converge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L72-L83) |
| modèle (Théorème 1.3.2) — Une suite constante (cas limite) | `Suites.constante_modele` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L85-L93) |

**À installer.** [elan](https://github.com/leanprover/elan), le gestionnaire de versions de Lean. Il télécharge lui-même la version de [`lean/lean-toolchain`](lean/lean-toolchain) (v4.35.0) ; la version de Mathlib (v4.35.0) est dans [`lean/lake-manifest.json`](lean/lake-manifest.json).

**Commandes.**

```bash
cd lean
lake exe cache get
lake build
lake env lean ../reproduction/check.lean
```

**Ce qu'on doit obtenir.** `lake build` se termine sans erreur, et [`reproduction/check.lean`](reproduction/check.lean) affiche une ligne par déclaration du tableau, avec les axiomes qu'elle utilise. Il s'arrête si l'une manque, n'est pas finie (`sorry`) ou utilise un autre axiome que ceux de Lean : `propext`, `Classical.choice`, `Quot.sound`.

**Durée et taille.** Mesuré le 2026-12-22 (macOS, Apple Silicon) : 4 min en tout, 500 MB à télécharger, 7.7 GB sur le disque. Lean lui-même était déjà installé : elan le télécharge la première fois, en plus.

## Les calculs

**Où.** Chaque TP a son dossier, avec son notebook et ses versions ; `reproduction/` contient le code du notebook seul :

| Notebook | Code | Versions |
| --- | --- | --- |
| [tp-1-julia](tp/tp-1-julia/tp-1-julia.ipynb) | [`reproduction/tp-1-julia.jl`](reproduction/tp-1-julia.jl) | [`Manifest.toml`](tp/tp-1-julia/Manifest.toml) |
| [tp-1-python](tp/tp-1-python/tp-1-python.ipynb) | [`reproduction/tp-1-python.py`](reproduction/tp-1-python.py) | [`requirements.txt`](tp/tp-1-python/requirements.txt) |

**À installer.** [Julia](https://julialang.org/install) 1.12.7 (`juliaup add 1.12.7`), Python 3.11 ou plus récent.

**Commandes.**

```bash
julia +1.12.7 --project=tp/tp-1-julia -e 'using Pkg; Pkg.instantiate()'
julia +1.12.7 --project=tp/tp-1-julia -e 'ex = Meta.parseall(read(ARGS[1], String)); bad = filter(a -> a isa Expr && a.head in (:error, :incomplete), ex.args); isempty(bad) || (foreach(println, bad); exit(1))' reproduction/tp-1-julia.jl
python3 -m venv reproduction/.venv/tp-1-python
reproduction/.venv/tp-1-python/bin/python -m pip install -r tp/tp-1-python/requirements.txt
reproduction/.venv/tp-1-python/bin/python -c 'import ast, sys; ast.parse(open(sys.argv[1]).read(), sys.argv[1])' reproduction/tp-1-python.py
```

**Ce qu'on doit obtenir.** Chaque script va jusqu'au bout sans erreur. Aucune valeur n'est comparée. Les notebooks sont publiés sans ce que l'étudiant doit écrire, sauf si leurs corrigés sont publiés : le script d'un tel TP n'est pas exécuté, mais ses paquets s'installent et son code se charge, c'est-à-dire qu'il se lit sans erreur de syntaxe.

**Durée et taille.** Mesuré le 2026-12-22 (macOS, Apple Silicon) : 4 s en tout.

## Ce qu'on ne peut pas reproduire

Le PDF et le site eux-mêmes : les sources du texte ne sont pas publiées. Le texte est en entier dans les deux.

## Autre chose ?

Ce travail est ouvert et il évolue. Vous pouvez le relire, refaire ses preuves et relancer ses calculs. **Une erreur, un oubli, un résultat que vous n'arrivez pas à reproduire ? [Ouvrez une issue](https://github.com/ocourses/demo-course/issues/new/choose)** : même un doute ou une question est utile.
