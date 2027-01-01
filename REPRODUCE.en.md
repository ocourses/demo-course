# Reproduce

How to redo on your machine what this work claims: its proofs in Lean, its computations. `./reproduce` only runs the commands below: you can do the same by hand. Every block of commands starts from the root of this repository.

**Version 0.1.1**

## Everything at once

```bash
./reproduce
```

On macOS or Linux (on Windows, in WSL). The script says what it will download and asks before starting, installs nothing on the machine, and ends with a summary: what was reproduced, what differs, what was skipped and why.

One part: `./reproduce lean`, `./reproduce code`.

## The proofs in Lean

**Where.** The library is in [`lean/`](lean). Each statement linked to Lean:

| Statement | Declaration | File |
| --- | --- | --- |
| Theorem 1.1.2 — Uniqueness of the limit | `Suites.limite_unique` | [`lean/Suites/Convergence.lean`](lean/Suites/Convergence.lean#L48-L59) |
| Theorem 1.3.2 — Monotone convergence | `Suites.monotone_bornee_converge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L28-L39) |
| Example 1.3.1 — counter-model (Theorem 1.3.2) — A sequence bounded above that does not converge | `Suites.alternee_diverge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L109-L126) |
| counter-model (Theorem 1.3.2) — The sequence of integers | `Suites.id_croissante_diverge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L95-L107) |
| model (Theorem 1.3.2) — A quotient of affine sequences | `Suites.homographique_croissante_majoree` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L41-L54) |
| model (Theorem 1.3.2) — A quotient of affine sequences | `Suites.homographique_converge` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L72-L83) |
| model (Theorem 1.3.2) — A constant sequence (borderline case) | `Suites.constante_modele` | [`lean/Suites/Monotones.lean`](lean/Suites/Monotones.lean#L85-L93) |

**To install.** [elan](https://github.com/leanprover/elan), the version manager of Lean. It downloads by itself the version of [`lean/lean-toolchain`](lean/lean-toolchain) (v4.35.0); the version of Mathlib (v4.35.0) is in [`lean/lake-manifest.json`](lean/lake-manifest.json).

**Commands.**

```bash
cd lean
lake exe cache get
lake build
lake env lean ../reproduction/check.lean
```

**What you should get.** `lake build` ends without an error, and [`reproduction/check.lean`](reproduction/check.lean) prints a line for each declaration of the table, with the axioms it uses. It stops if one is missing, unfinished (`sorry`) or uses an axiom other than those of Lean: `propext`, `Classical.choice`, `Quot.sound`.

**Time and size.** Measured on 2026-12-22 (macOS, Apple Silicon): 4 min in all, 500 MB to download, 7.7 GB on the disk. Lean itself was already installed: elan downloads it the first time, in addition.

## The computations

**Where.** Each practical work has its folder, with its notebook and its versions; `reproduction/` has the code of the notebook alone:

| Notebook | Code | Versions |
| --- | --- | --- |
| [tp-1-julia](tp/tp-1-julia/tp-1-julia.ipynb) | [`reproduction/tp-1-julia.jl`](reproduction/tp-1-julia.jl) | [`Manifest.toml`](tp/tp-1-julia/Manifest.toml) |
| [tp-1-python](tp/tp-1-python/tp-1-python.ipynb) | [`reproduction/tp-1-python.py`](reproduction/tp-1-python.py) | [`requirements.txt`](tp/tp-1-python/requirements.txt) |

**To install.** [Julia](https://julialang.org/install) 1.12.7 (`juliaup add 1.12.7`), Python 3.11 or later.

**Commands.**

```bash
julia +1.12.7 --project=tp/tp-1-julia -e 'using Pkg; Pkg.instantiate()'
julia +1.12.7 --project=tp/tp-1-julia -e 'ex = Meta.parseall(read(ARGS[1], String)); bad = filter(a -> a isa Expr && a.head in (:error, :incomplete), ex.args); isempty(bad) || (foreach(println, bad); exit(1))' reproduction/tp-1-julia.jl
python3 -m venv reproduction/.venv/tp-1-python
reproduction/.venv/tp-1-python/bin/python -m pip install -r tp/tp-1-python/requirements.txt
reproduction/.venv/tp-1-python/bin/python -c 'import ast, sys; ast.parse(open(sys.argv[1]).read(), sys.argv[1])' reproduction/tp-1-python.py
```

**What you should get.** Each script runs to its end without an error. No value is compared. The notebooks are published with what the student has to write left out, unless their solutions are published: the script of such a practical work is not run, but its packages are installed and its code loads, that is, it is read without a syntax error.

**Time and size.** Measured on 2026-12-22 (macOS, Apple Silicon): 4 s in all.

## What cannot be reproduced

The PDF and the site themselves: the sources of the text are not published. Both contain the full text.

## Something else?

This work is open and evolves. You can read it, redo its proofs and run its computations again. **Found an error, a gap, a result you cannot reproduce? [Open an issue](https://github.com/ocourses/demo-course/issues/new/choose)**: even a doubt or a question helps.
