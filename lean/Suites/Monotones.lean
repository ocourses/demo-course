import Suites.Convergence

/-!
# Suites monotones (chapitre « Suites réelles », section 3)

Le théorème de la limite monotone, deux modèles, et un contre-modèle pour chacune de
ses deux hypothèses.
-/

namespace Suites

/-- La suite `u` est croissante. -/
def Croissante (u : ℕ → ℝ) : Prop :=
  ∀ n, u n ≤ u (n + 1)

/-- La suite `u` est majorée. -/
def Majoree (u : ℕ → ℝ) : Prop :=
  ∃ M, ∀ n, u n ≤ M

/-- « Croissante », au sens du cours, est la notion de Mathlib : croissante au sens large. -/
theorem croissante_iff_monotone {u : ℕ → ℝ} : Croissante u ↔ Monotone u :=
  ⟨monotone_nat_of_le_succ, fun h n => h n.le_succ⟩

/-- « Majorée », au sens du cours, est la notion de Mathlib. -/
theorem majoree_iff_bddAbove {u : ℕ → ℝ} : Majoree u ↔ BddAbove (Set.range u) := by
  simp [Majoree, BddAbove, Set.Nonempty, upperBounds]

/-- Une suite croissante et majorée converge vers la borne supérieure de ses termes. -/
theorem monotone_bornee_converge {u : ℕ → ℝ} (hc : Croissante u) (hm : Majoree u) :
    Converge u (⨆ n, u n) := by
  obtain ⟨M, hM⟩ := hm
  have hbdd : BddAbove (Set.range u) := ⟨M, by rintro _ ⟨n, rfl⟩; exact hM n⟩
  intro ε hε
  obtain ⟨N, hN⟩ := exists_lt_of_lt_ciSup (sub_lt_self (⨆ n, u n) hε)
  refine ⟨N, fun n hn => ?_⟩
  have h1 : u N ≤ u n := monotone_nat_of_le_succ hc hn
  have h2 : u n ≤ ⨆ n, u n := le_ciSup hbdd n
  rw [abs_le]
  constructor <;> linarith

/-- Modèle : la suite `(2n + 1) / (n + 3)`, à valeurs réelles, est croissante et majorée par `2`. -/
theorem homographique_croissante_majoree :
    Croissante (fun n => (2 * (n : ℝ) + 1) / (n + 3)) ∧
      ∀ n : ℕ, (2 * (n : ℝ) + 1) / (n + 3) ≤ 2 := by
  constructor
  · intro n
    have h : (0 : ℝ) ≤ n := n.cast_nonneg
    push_cast
    rw [div_le_div_iff₀ (by linarith) (by linarith)]
    nlinarith
  · intro n
    have h : (0 : ℝ) ≤ n := n.cast_nonneg
    rw [div_le_iff₀ (by linarith)]
    linarith

/-- La limite de ce modèle, par la définition. -/
theorem homographique_limite : Converge (fun n => (2 * (n : ℝ) + 1) / (n + 3)) 2 := by
  intro ε hε
  obtain ⟨N, hN⟩ := exists_nat_ge (5 / ε)
  refine ⟨N, fun n hn => ?_⟩
  have hn' : (N : ℝ) ≤ n := Nat.cast_le.mpr hn
  have h : (0 : ℝ) < n + 3 := by positivity
  have e : (2 * (n : ℝ) + 1) / (n + 3) - 2 = -(5 / (n + 3)) := by
    field_simp
    ring
  have h5 : 5 ≤ ε * (n + 3) := by
    have := (div_le_iff₀ hε).mp (hN.trans hn')
    linarith [mul_comm (n : ℝ) ε]
  rw [e, abs_neg, abs_of_pos (by positivity), div_le_iff₀ h]
  exact h5

/-- Ce modèle converge vers `2`, la borne supérieure de ses termes. -/
theorem homographique_converge :
    Converge (fun n => (2 * (n : ℝ) + 1) / (n + 3)) 2 ∧
      IsLUB (Set.range fun n : ℕ => (2 * (n : ℝ) + 1) / (n + 3)) 2 := by
  have hconv : Converge (fun n => (2 * (n : ℝ) + 1) / (n + 3)) 2 := homographique_limite
  obtain ⟨hc, hm⟩ := homographique_croissante_majoree
  have hsup := limite_unique hconv (monotone_bornee_converge hc ⟨2, hm⟩)
  refine ⟨hconv, ?_⟩
  have hbdd : BddAbove (Set.range fun n : ℕ => (2 * (n : ℝ) + 1) / (n + 3)) :=
    ⟨2, by rintro _ ⟨n, rfl⟩; exact hm n⟩
  have hlub := isLUB_ciSup hbdd
  rwa [← hsup] at hlub

/-- Modèle limite : une suite constante est croissante sans l'être strictement, et converge
vers sa valeur, la borne supérieure (donc un majorant) de ses termes. -/
theorem constante_modele (c : ℝ) :
    Croissante (fun _ => c) ∧ ¬ StrictMono (fun _ : ℕ => c) ∧
      Converge (fun _ => c) c ∧ IsLUB (Set.range fun _ : ℕ => c) c := by
  refine ⟨fun _ => le_rfl, fun h => lt_irrefl c (h Nat.zero_lt_one), ?_, ?_⟩
  · intro ε hε
    exact ⟨0, fun n _ => by simpa using hε.le⟩
  · simp [Set.range_const]

/-- Contre-modèle, sans « majorée » : la suite `n` est croissante, n'est pas majorée et ne
converge pas. -/
theorem id_croissante_diverge :
    Croissante (fun n => (n : ℝ)) ∧ ¬ Majoree (fun n => (n : ℝ)) ∧
      ¬ ∃ l, Converge (fun n => (n : ℝ)) l := by
  refine ⟨fun n => by push_cast; linarith, ?_, ?_⟩
  · rintro ⟨M, hM⟩
    obtain ⟨n, hn⟩ := exists_nat_gt M
    exact absurd (hM n) (not_le.mpr hn)
  rintro ⟨l, hl⟩
  obtain ⟨M, hM⟩ := bornee_of_converge hl
  obtain ⟨n, hn⟩ := exists_nat_gt M
  exact absurd ((le_abs_self _).trans (hM n)) (not_le.mpr hn)

/-- Contre-modèle, sans « croissante » : la suite `(-1)ⁿ` est majorée par `1`, n'est pas
croissante et ne converge pas. -/
theorem alternee_diverge :
    (∀ n : ℕ, (-1 : ℝ) ^ n ≤ 1) ∧ ¬ Croissante (fun n => (-1) ^ n) ∧
      ¬ ∃ l, Converge (fun n => (-1) ^ n) l := by
  refine ⟨fun n => ?_, fun h => ?_, ?_⟩
  · rcases neg_one_pow_eq_or ℝ n with h | h <;> simp [h]
  · have := h 0
    norm_num at this
  · rintro ⟨l, hl⟩
    obtain ⟨N, hN⟩ := hl (1 / 2) (by norm_num)
    have h1 := hN (2 * N) (by omega)
    have h2 := hN (2 * N + 1) (by omega)
    have e1 : (-1 : ℝ) ^ (2 * N) = 1 := by simp
    have e2 : (-1 : ℝ) ^ (2 * N + 1) = -1 := by simp [pow_succ]
    simp only [e1, e2] at h1 h2
    rw [abs_le] at h1 h2
    linarith [h1.1, h1.2, h2.1, h2.2]

end Suites
