---
type: reduction
status: draft
title: DDH ⇒ Highly lossy TDF (Peikert–Waters)
aliases: []
id: red-ddh-to-lossy-trapdoor-function-pw08
kind: implication
hypotheses: [ddh]
conclusion: highly-lossy-trapdoor-function
class: fully-black-box
model: standard
source:
  - "[[PW08 - Lossy trapdoor functions and their applications|PW08]]"
  - folklore
security-loss: "a factor polynomial in n, from a hybrid over the entries of the encrypted matrix"
rationale:
  class: "The function uses only the group operations, and the mode-indistinguishability reduction runs any distinguisher only as an oracle on matrices built from its DDH challenges."
  formal: "The Lean proves, for a finite group of prime order and $n$-bit inputs, that the DDH matrix function is perfectly correct, its lossy keys have at most $|\\GG|$ images, and distinguishing injective from lossy keys has advantage at most $2n$ times the DDH advantage of one fixed hybrid reduction; it proves the same for the all-but-one variant and composes both into IND-CCA2 encryption from DDH, while the claim for groups of arbitrary order is not formalized."
formal:
  - theorem: CityLTDF.ddh_ltdf
    prove2me: eb90db11-c820-5293-8e4c-81e30e7240f1
    covers: part
  - theorem: CityLTDF.ddh_abo
    prove2me: 674608b3-8422-57d2-be29-18b3e0be265b
  - theorem: CityLTDF.cca2_ddh
    prove2me: b16d9a0e-003c-53d3-bcc2-0c5d784ea12b
---

# DDH ⇒ Highly lossy TDF (Peikert–Waters)

## Statement

If [[decisional-diffie-hellman|DDH]] holds in a group $\GG = \langle g \rangle$ of prime order $p$, then [[lossy-trapdoor-function|lossy trapdoor functions]] on $\bits^n$ exist whose lossy mode has at most $p$ images, so the residual leakage is at most $\log p$; for $n \ge c \log p$ with a constant $c > 2$ it is at most $n / c$, so the functions are [[lossy-trapdoor-function#highly-lossy-trapdoor-functions|highly lossy]] — [[PW08 - Lossy trapdoor functions and their applications|PW08]]. Prime order is not needed: whenever DDH is hard for a group generator $\GrGen$, the same functions over $(\GG, g, p) \gets \GrGen(1^\secpar)$ are lossy trapdoor functions with these bounds, whatever the order $p$ — standard (argument in the Notes).

## Sketch

The index is an entrywise ElGamal encryption of a matrix $M \in \bits^{n \times n}$ with randomness $r_i$ per row and secret key $s_j$ per column: $(g^{r_i})_i$ and $(g^{r_i s_j + M_{ij}})_{i,j}$. For $x \in \bits^n$, $f(x) := \bigl(g^{\langle r, x \rangle}, (g^{\langle r, x \rangle s_j + (x^{\top} M)_j})_j\bigr)$ is computed from the index by multiplying entries. With $M = I$ the trapdoor $(s_j)_j$ recovers each $g^{x_j}$, hence $x$; with $M = 0$ the output depends on $x$ only through $\langle r, x \rangle \in \ZZ_p$. The two indices are indistinguishable under DDH by a hybrid over the matrix entries — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

## Notes

- The construction works in groups of any order — standard. The lossy-mode bound uses only that the output depends on $x$ through $\langle r, x \rangle \bmod p$, inversion only that $g \ne 1$, which holds as $p \ge 2$, and the [[lossy-trapdoor-function|definition]] asks for inversion only on images, so no membership test for $\GG$ is needed either. For mode indistinguishability, hybrid $j \in \{0, \ldots, n\}$ replaces columns $1, \ldots, j$ of the index by uniform elements of $\GG$, so hybrid $n$ does not depend on $M$. Between hybrids $j - 1$ and $j$, a DDH adversary given $(g^a, g^b, g^c)$ samples $\alpha_i, \beta_i \getsr \ZZ_p$, sets $g^{r_i} := (g^b)^{\alpha_i} g^{\beta_i}$ and the entries of column $j$ to $(g^c)^{\alpha_i} (g^a)^{\beta_i} g^{M_{ij}}$, fills columns $j' > j$ from the $g^{r_i}$ with fresh $s_{j'} \getsr \ZZ_p$ and columns $j' < j$ with uniform elements, and runs the distinguisher. With $\delta := c - ab \bmod p$, column $j$ holds $g^{a r_i + \delta \alpha_i + M_{ij}}$, where $r_i = b \alpha_i + \beta_i$ is uniform and independent of $\alpha_i$: this is hybrid $j - 1$ with $s_j = a$ when $\delta = 0$, and hybrid $j$ when $\delta$ is a unit modulo $p$. For uniform $c$, $\delta$ is a non-unit with probability at most $\sum_{\ell \mid p,\ \ell \text{ prime}} 1/\ell$, which is at most $\log_2 p / B$ unless $p$ has a prime factor at most $B$; as $\log p \le \poly(\secpar)$ and DDH hardness makes a prime factor at most $B$ negligibly likely for every polynomial $B$ ([[decisional-diffie-hellman#attacks|DDH attacks]]), this probability is negligible. A distinguisher between the indices for $M = I$ and $M = 0$ therefore has advantage at most the sum of the advantages of these $2n$ DDH adversaries plus a negligible term.
- Efficiency: the index has $n^2 + n$ group elements, an output has $n + 1$, and an evaluation costs about $n^2$ group multiplications — standard.
- Lossy trapdoor functions give [[lossy-trapdoor-functions-to-pke|IND-CCA2-secure PKE]], [[lossy-trapdoor-function-to-injective-trapdoor-function-pw08|injective trapdoor functions]] and [[lossy-trapdoor-function-to-ot-pw08|OT]], and highly lossy ones give [[lossy-trapdoor-function-to-crhf-pw08|collision-resistant hashing]] — [[PW08 - Lossy trapdoor functions and their applications|PW08]].
