---
type: barrier
status: draft
title: "No fixed-construction reduction from length-preserving PRF to Strong PRP on bit strings (three-round Feistel)"
aliases: []
id: bar-prf-to-strong-pseudorandom-permutation-three-round-feistel
hypotheses: [length-preserving-prf]
conclusion: strong-bit-string-prp
class: fixed-construction
consequences:
  - kind: contradiction
    target: ""
    class: fixed-construction
strength: conditional
conditional-on: [length-preserving-prf]
circumvented-by: [red-prf-to-strong-pseudorandom-permutation-lr88]
source: folklore
rationale:
  strength: "The distinguisher refutes the construction instantiated with a length-preserving PRF, so the barrier assumes one exists; without one the implication holds vacuously."
  class: "The attack refutes the three-round Feistel network on keyed round functions and does not rule out building a strong PRP on bit strings from a length-preserving PRF otherwise, as four rounds do."
  formal: "Proved only for independent uniformly random round functions on a finite abelian group $G$ with $|G| \\ge 2$: some distinguisher making three forward or inverse queries has advantage at least $1 - 2/|G|$, the Statement's bound for $G = \\bits^n$; the bound for every choice of round functions is not formalized."
formal:
  - theorem: LubyRackoff.three_round_not_strong
    prove2me: 928d2b1c-d98f-5cbd-bdea-7f3141057bcf
    covers: part
---

# No fixed-construction reduction from length-preserving PRF to Strong PRP on bit strings (three-round Feistel)

## Statement

If a [[pseudorandom-function#length-preserving-prfs|length-preserving PRF]] $\PRF$ with domain and range $\bits^n$ exists, the three-round Feistel network $\Psi[\Eval(k_1, \cdot), \Eval(k_2, \cdot), \Eval(k_3, \cdot)]$ with independent keys, a [[pseudorandom-permutation#prps-on-bit-strings|PRP on bit strings]] by [[prf-to-prp-lr88|Length-preserving PRF ⇒ PRP on bit strings]], is not a [[pseudorandom-permutation#strong-prps-on-bit-strings|strong PRP on bit strings]] with domain $\bits^{2n}$. The adversary that queries the forward oracle at $(L, R)$ and $(L', R)$ with $L \ne L'$, receiving $(S, T)$ and $(S', T')$, queries the inverse oracle at $(S',\ T' \oplus L \oplus L')$, and outputs $b' = 0$ iff the right half of the answer is $R \oplus S \oplus S'$ has advantage $\Adv^{\mathrm{sprp}} \ge 1 - 2^{1-n}$ for $n \ge 2$, whatever the round functions — folklore.

## Sketch

With $f_i := \Eval(k_i, \cdot)$, write $a := L \oplus f_1(R)$ and $a' := L' \oplus f_1(R)$ for the round-2 inputs, so $a \oplus a' = L \oplus L'$, $S = R \oplus f_2(a)$, $T = a \oplus f_3(S)$, and likewise $S' = R \oplus f_2(a')$, $T' = a' \oplus f_3(S')$. Undoing round 3 on $(S', T' \oplus L \oplus L')$ gives $(a, S')$, and undoing round 2 gives left half $S' \oplus f_2(a) = R \oplus S \oplus S'$, which undoing round 1 moves to the right half of the answer, for all $f_1, f_2, f_3$. For a uniform permutation the inverse query is the first answer $(S, T)$ with probability $1/(2^{2n} - 1)$, and otherwise a fresh point whose preimage is uniform over $2^{2n} - 2$ values, at most $2^n$ of them with right half $R \oplus S \oplus S'$; the test passes with probability at most $(2^n + 1)/(2^{2n} - 2) \le 2^{1-n}$ for $n \ge 2$.

## Notes

- Four rounds give a strong PRP ([[prf-to-strong-pseudorandom-permutation-lr88|Length-preserving PRF ⇒ Strong PRP on bit strings]]) — [[LR88 - How to Construct Pseudorandom Permutations from Pseudorandom Functions|LR88]].
- One and two rounds are not even PRPs ([[no-prf-to-prp-two-round-feistel|No fixed-construction reduction from length-preserving PRF to PRP on bit strings (two-round Feistel)]]) — folklore.
