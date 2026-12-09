---
type: reduction
status: draft
title: "Length-preserving PRF ⇒ MAC (CBC-MAC)"
aliases: []
id: red-prf-to-mac-bkr94
kind: implication
hypotheses: [length-preserving-prf]
conclusion: mac
class: fully-black-box
model: standard
source:
  - "[[BKR94 - The Security of Cipher Block Chaining|BKR94]]"
  - "[[BKR00 - The Security of the Cipher Block Chaining Message Authentication Code|BKR00]]"
security-loss: "for a forger making $q$ tag queries, the PRF distinguisher makes $(q+1)\\ell$ queries, plus additive $O((q+1)^2\\ell^2/2^n)$"
rationale:
  class: "CBC-MAC calls the PRF only as an oracle, the reduction runs the distinguisher once as an oracle, and the random-function core is bounded information-theoretically."
  formal: "Only the PRF bound is formalized, for blocks in a finite abelian group $G$ ($G = \\bits^n$ under XOR gives the Statement) and messages of at most $\\ell$ blocks: for every distinguisher making $q$ nonempty queries none of which is a prefix of another, as $q$ distinct messages of exactly $\\ell \\ge 1$ blocks are, a reduction fixed before the keyed function and making $q\\ell$ queries gives advantage at most its PRF advantage plus $q\\ell(q\\ell-1)/(2|G|)$; the step to a UF-CMA MAC is not formalized."
formal:
  - theorem: CityCBC.main
    prove2me: 49240ee1-f6e2-5b59-b355-de43decd7a20
    covers: part
  - theorem: CityCBC.rf_prefixFree
    prove2me: 0d6bb055-de4b-59c6-9583-4ec0d5c75994
  - theorem: CityCBC.collision
    prove2me: fce69ff7-3001-5601-83ea-0e2cf680c3c7
---

# Length-preserving PRF ⇒ MAC (CBC-MAC)

## Statement

Let $\PRF = (\KeyGen, \Eval)$ be a [[pseudorandom-function#length-preserving-prfs|length-preserving PRF]], with domain and range $\bits^n$ for a polynomially bounded $n = n(\secpar) = \omega(\log \secpar)$ computable from $1^\secpar$ in polynomial time, write $F_k := \Eval(k, \cdot)$, and fix $\ell = \poly(\secpar)$. CBC-MAC on $\calM = \bits^{\ell n}$ is

$$
\mathrm{CBC}_k(x_1 \cdots x_\ell) := y_\ell, \qquad y_0 := 0^n, \quad y_i := F_k(y_{i-1} \oplus x_i).
$$

For every efficient $\calA$ making $q$ queries there is an efficient $\calB$ making $q\ell$ queries with

$$
\Adv^{\mathrm{prf}}_{\mathrm{CBC},\calA}(\secpar) \le \Adv^{\mathrm{prf}}_{\PRF,\calB}(\secpar) + O\!\left(q^2\ell^2/2^n\right),
$$

so CBC-MAC is a PRF on $\bits^{\ell n}$, and $\Tag(k, m) := \mathrm{CBC}_k(m)$ with canonical verification is a UF-CMA-secure [[message-authentication-code|MAC]] on $\calM$ — [[BKR94 - The Security of Cipher Block Chaining|BKR94]] (Sections 4 and 6) and [[BKR00 - The Security of the Cipher Block Chaining Message Authentication Code|BKR00]] (Theorems 3.2 and 4.1).

## Sketch

$\calB$ runs $\calA$ and computes each CBC value with $\ell$ calls to its own oracle. The remaining term is the advantage of a computationally unbounded $q$-query distinguisher between CBC-MAC over a uniformly random function on $\bits^n$ and a uniformly random function $\bits^{\ell n} \to \bits^n$, which [[BKR94 - The Security of Cipher Block Chaining|BKR94]] (Section 3) bound by $O(q^2\ell^2/2^n)$.

## Notes

- The fixed length cannot be dropped: on messages of one and two blocks, CBC-MAC is forged after one tagging query ([[no-prf-to-arbitrary-length-suf-cma-mac|No fixed-construction reduction from length-preserving PRF to arbitrary-length SUF-CMA MAC (plain CBC-MAC)]]) — folklore. Applying $F$ to the CBC-MAC output under one of two further keys, chosen by whether the message was padded, gives a MAC on $\bits^*$ ([[prf-to-arbitrary-length-suf-cma-mac-br05|Length-preserving PRF ⇒ arbitrary-length SUF-CMA MAC (ECBC)]]), and so does XORing one of two further keys into the last block under a [[pseudorandom-permutation#prps-on-bit-strings|PRP on bit strings]] with domain $\bits^n$ ([[prp-to-arbitrary-length-suf-cma-mac-br05|PRP on bit strings ⇒ arbitrary-length SUF-CMA MAC (XCBC)]]) — [[BR05 - CBC MACs for Arbitrary-Length Messages The Three-Key Constructions|BR05]].
- For $q\ell \le 2^{(n+1)/2}$, the proceedings version bounds the additive term by $3q^2\ell^2/2^n$, with $\calB$ making $q\ell$ queries in time $t + O(q\ell n)$ for an $\calA$ running in time $t$; its advantage is half the difference of acceptance probabilities, so it writes the term as $3q^2\ell^2/2^{n+1}$ — [[BKR94 - The Security of Cipher Block Chaining|BKR94]] (Section 4). The full version lowers the term to $1.5\,q^2\ell^2/2^n$, with the same query count and running time and no condition on $q\ell$ — [[BKR00 - The Security of the Cipher Block Chaining Message Authentication Code|BKR00]] (Theorem 3.2).
- With a block cipher, a [[pseudorandom-permutation#prps-on-bit-strings|PRP]] $E_k$ on $\bits^n$ in place of $F_k$, the bound holds with the PRP advantage of $\calB$ in place of its PRF advantage and the additive term $q^2\ell^2/2^{n-1}$ — [[BKR00 - The Security of the Cipher Block Chaining Message Authentication Code|BKR00]] (Theorem 3.2); the [[switching-lemma|switching lemma]] applied to $\calB$'s $q\ell$ queries accounts for the difference $(q\ell)^2/2^{n+1}$ — standard.
