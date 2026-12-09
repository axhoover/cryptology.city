---
type: reduction
status: draft
title: "Weak OWP ⇒ OWP (direct product)"
aliases: []
id: red-weak-owp-to-owp-yao82a
kind: implication
hypotheses: [weak-owp]
conclusion: owp
class: fully-black-box
model: standard
source:
  - "[[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]]"
security-loss: "polynomial: the input grows from n to n²p(n) bits, and the inverter for π makes polynomially many calls to the inverter for Π"
rationale:
  class: "Π evaluates π only as an oracle on independent blocks, and the reduction inverts π by planting its challenge in a random block of the input of any inverter for Π, which it runs only as an oracle."
---

# Weak OWP ⇒ OWP (direct product)

## Statement

Let $\pi$ be a [[one-way-permutation#weak-one-way-permutations|weak one-way permutation]] with polynomial $p$, and let $t(n) := n \cdot p(n)$. The direct product

$$
\Pi(x_1, \ldots, x_{t(n)}) := (\pi_n(x_1), \ldots, \pi_n(x_{t(n)})), \qquad x_i \in \bits^n,
$$

is a permutation of $\bits^{n \cdot t(n)}$. Since $\pi$ is [[hash-function#weak-one-wayness|weakly one-way]] as a function, $\Pi$ is the direct product of [[weak-owf-to-owf-yao82a|Weak OWF ⇒ OWF]], so every efficient $\calA$ recovers $(x_1, \ldots, x_{t(n)})$ from $\Pi(x_1, \ldots, x_{t(n)})$ on uniform blocks with negligible probability — [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]]. Taking $p$ nondecreasing, which a larger polynomial ensures, and applying $\Pi$ to the longest prefix of an $N$-bit input whose length has the form $n \cdot t(n)$ and the identity to the remaining bits gives a [[one-way-permutation|one-way permutation]] of every $\bits^N$, since $N < (n+1) \cdot t(n+1)$ is polynomial in $n$ — standard.

## Sketch

Since $\pi$ is injective, an inverter for $\Pi$ succeeds exactly when it finds a preimage of $\Pi(x_1, \ldots, x_{t(n)})$, so the reduction of [[weak-owf-to-owf-yao82a|Weak OWF ⇒ OWF]] applies unchanged. On an $N$-bit input, the prefix is uniform and independent of the suffix, so an inverter for the padded permutation inverts $\Pi$ with the same probability.

## Notes

- The input grows from $n$ to $n^2 p(n)$ bits. Alternating $\pi$ with random-walk steps on an expander graph keeps it $O(n)$ and loses only a factor $\varepsilon(n)^2/\poly(n)$ in running time against success probability $\varepsilon(n)$ ([[weak-owp-to-owp-gilvz90|Weak OWP ⇒ OWP (expander walks)]]) — [[GILVZ90 - Security Preserving Amplification of Hardness|GILVZ90]]; [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Theorem 2.6.2.
- The converse is immediate: every one-way permutation is weakly one-way ([[owp-to-weak-owp|OWP ⇒ Weak OWP]]) — folklore.
