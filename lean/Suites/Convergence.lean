import Mathlib.Analysis.SpecificLimits.Basic

/-!
# Convergence (chapitre « Suites réelles », section 1)

Les définitions sont celles du cours, écrites avec des quantificateurs. Les théorèmes
`converge_iff_tendsto` et `bornee_iff_isBounded` les relient à celles de Mathlib.
-/

namespace Suites

open Filter Topology

/-- La suite `u` converge vers `l`. -/
def Converge (u : ℕ → ℝ) (l : ℝ) : Prop :=
  ∀ ε > 0, ∃ N, ∀ n ≥ N, |u n - l| ≤ ε

/-- La suite `u` est bornée. -/
def Bornee (u : ℕ → ℝ) : Prop :=
  ∃ M, ∀ n, |u n| ≤ M

/-- La convergence du cours est celle de Mathlib. -/
theorem converge_iff_tendsto {u : ℕ → ℝ} {l : ℝ} :
    Converge u l ↔ Tendsto u atTop (𝓝 l) := by
  rw [Metric.tendsto_atTop']
  constructor
  · intro h ε hε
    obtain ⟨N, hN⟩ := h (ε / 2) (half_pos hε)
    refine ⟨N, fun n hn => ?_⟩
    rw [Real.dist_eq]
    exact lt_of_le_of_lt (hN n hn.le) (half_lt_self hε)
  · intro h ε hε
    obtain ⟨N, hN⟩ := h ε hε
    refine ⟨N + 1, fun n hn => ?_⟩
    have := hN n (Nat.lt_of_succ_le hn)
    rw [Real.dist_eq] at this
    exact this.le

/-- « Bornée », au sens du cours, est la notion de Mathlib. -/
theorem bornee_iff_isBounded {u : ℕ → ℝ} :
    Bornee u ↔ Bornology.IsBounded (Set.range u) := by
  rw [Metric.isBounded_iff_subset_closedBall 0]
  refine exists_congr fun M => ⟨?_, fun h n => ?_⟩
  · rintro h _ ⟨n, rfl⟩
    simpa [Real.dist_eq] using h n
  · simpa [Real.dist_eq] using h ⟨n, rfl⟩

/-- Si une suite converge, sa limite est unique. -/
theorem limite_unique {u : ℕ → ℝ} {l l' : ℝ}
    (h : Converge u l) (h' : Converge u l') : l = l' := by
  by_contra hne
  have hpos : 0 < |l - l'| := abs_pos.mpr (sub_ne_zero.mpr hne)
  obtain ⟨N, hN⟩ := h (|l - l'| / 4) (by linarith)
  obtain ⟨N', hN'⟩ := h' (|l - l'| / 4) (by linarith)
  have h1 := hN (max N N') (le_max_left _ _)
  have h2 := hN' (max N N') (le_max_right _ _)
  have h3 : |l - l'| ≤ |l - u (max N N')| + |u (max N N') - l'| := abs_sub_le _ _ _
  rw [abs_sub_comm l (u _)] at h3
  linarith

/-- Toute suite convergente est bornée. -/
theorem bornee_of_converge {u : ℕ → ℝ} {l : ℝ} (h : Converge u l) : Bornee u :=
  bornee_iff_isBounded.mpr (Metric.isBounded_range_of_tendsto u (converge_iff_tendsto.mp h))

end Suites
