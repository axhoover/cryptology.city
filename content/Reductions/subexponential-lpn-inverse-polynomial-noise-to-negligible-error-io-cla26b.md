---
type: reduction
status: draft
title: "Subexponential LPN at inverse-polynomial noise ⇒ negligible-error iO"
aliases: []
id: red-subexponential-lpn-inverse-polynomial-noise-to-negligible-error-io-cla26b
kind: implication
hypotheses: [subexponential-lpn-inverse-polynomial-noise]
conclusion: negligible-error-io
class: unstated
model: standard
source:
  - "[[Cla26b - Obfuscation from LPN Alone|Cla26b]]"
security-loss: "sub-exponential: the obfuscator on circuits of size λ resists adversaries of size 2^λ"
---

# Subexponential LPN at inverse-polynomial noise ⇒ negligible-error iO

## Statement

For every $\delta \in (0, 1)$ there is a constant $C$ such that, if [[learning-parity-with-noise#subexponential-lpn-at-inverse-polynomial-noise|LPN]] in dimension $D$ with $D^C$ samples at noise rate $D^{-\delta}$ is sub-exponentially hard (for some $\varepsilon > 0$ and all large $D$, circuits of size $2^{D^\varepsilon}$ have advantage at most $2^{-D^\varepsilon}$), then there is a polynomial-time [[indistinguishability-obfuscation#io-with-negligible-correctness-error|indistinguishability obfuscator with negligible correctness error]] for all circuits. On circuits of size $\secpar$ it resists adversaries of size $2^\secpar$, and for all but a $2^{-\secpar}$ fraction of its coins it is correct on every circuit and input. The same holds with quantum circuits as adversaries, in the assumption and in the conclusion — [[Cla26b - Obfuscation from LPN Alone|Cla26b]], Theorem 1.1.

## Notes

- The obfuscator is the construction of [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]], whose proof needs a pseudorandom string that is secretly a short sum of products and a secret-key cipher with shallow decryption that can encrypt its own key; a matrix of LPN samples supplies the first, being the sum of a matrix of low rank and one of low rank in every small block — [[Cla26b - Obfuscation from LPN Alone|Cla26b]].
- At any constant noise rate below $1/2$, sub-exponential hardness of LPN with $2^{(\log D)^A}$ samples gives an obfuscator running in time $2^{O((\log \secpar)^A)}$, for a constant $A$, and hardness against circuits of size $S = 2^{(\log D)^{A+1}}$ with advantage $1/S$ gives a polynomial-time one-bit IND-CCA-secure PKE — [[Cla26b - Obfuscation from LPN Alone|Cla26b]], Theorem 1.2.
- From polynomial hardness of LPN at noise $D^{-\delta}$, for any $\delta \in (0,1)$, the same construction gives IND-CCA-secure PKE — [[Cla26b - Obfuscation from LPN Alone|Cla26b]], Theorem 7.3; a direct IND-CPA scheme is [[lpn-high-noise-to-perfectly-correct-pke-cpa-security-cla26e|High-noise LPN ⇒ perfectly correct PKE]] — [[Cla26e - Public-Key Encryption from LPN beyond Alekhnovich's Barrier|Cla26e]].
- The theorem does not give a uniform perfectly correct [[indistinguishability-obfuscation|iO]]. Under the same assumption the paper obtains perfectly correct obfuscators only as non-uniform families of polynomial-size circuits, or in polynomial time with a common random string, for all but a $2^{-\secpar}$ fraction of the strings — [[Cla26b - Obfuscation from LPN Alone|Cla26b]], Definition 7.1(b)–(c) and Theorem 7.3(b); the obfuscator of Theorem 1.1 is that of Definition 7.1(d).
- Previous constructions from well-studied assumptions ([[ddh-and-lpn-and-lwe-and-nc1-prg-to-io-jls21|JLS21]]) assume the hardness of a problem on bilinear groups — [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]] — which quantum computers solve — standard.
