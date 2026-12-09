---
type: reduction
status: draft
title: "OWP ⇒ Weak OWP"
aliases: []
id: red-owp-to-weak-owp
kind: implication
hypotheses: [owp]
conclusion: weak-owp
class: fully-black-box
model: standard
source: folklore
security-loss: "tight — the permutation and every inverter are unchanged"
rationale:
  class: "The construction is the identity on permutations, and the fixed reduction forwards any inverter unchanged."
---

# OWP ⇒ Weak OWP

## Statement

Every [[one-way-permutation|one-way permutation]] $\pi$ is [[one-way-permutation#weak-one-way-permutations|weakly one-way]] with $p(\secpar) := 2$: for every efficient $\calA$, $\Adv^{\mathrm{owp}}_{\pi,\calA}(\secpar)$ is negligible, so it is at most $1/2$ for all sufficiently large $\secpar$ — folklore.

## Notes

- Conversely, a weak one-way permutation yields a one-way permutation: by the direct product of $n \cdot p(n)$ independent copies on $n^2 p(n)$-bit inputs ([[weak-owp-to-owp-yao82a|Weak OWP ⇒ OWP (direct product)]]) — [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]], and on $O(n)$-bit inputs by alternating the permutation with random-walk steps on an expander graph ([[weak-owp-to-owp-gilvz90|Weak OWP ⇒ OWP (expander walks)]]) — [[GILVZ90 - Security Preserving Amplification of Hardness|GILVZ90]]; [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Theorem 2.6.2.
