---
type: reduction
status: draft
title: "Sub-exponential SXDH + LWE + LPN + NC0-PRG ⇒ Sub-exponentially secure iO"
aliases: []
id: red-ddh-and-lpn-and-lwe-and-nc1-prg-to-io-jls21
kind: implication
hypotheses: [jls21-common-prime-assumptions, subexponential-prg-in-nc0]
conclusion: subexponential-io
class: free
model: standard
source:
  - "[[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]]"
security-loss: "requires sub-exponential hardness of SXDH, LWE and LPN over the common prime and sub-exponential security of the NC0 PRG"
rationale:
  class: "The construction builds functional encryption from the hypotheses and applies the FE-to-iO transformation, which runs the FE encryption algorithm inside function keys, so it is not black-box in the hypotheses."
---

# Sub-exponential SXDH + LWE + LPN + NC0-PRG ⇒ Sub-exponentially secure iO

## Statement

Let $\tau > 0$ be a constant. If [[decisional-diffie-hellman#sxdh-lwe-and-lpn-over-a-common-prime|SXDH, LWE and LPN are sub-exponentially hard over a common prime]] for a generator of asymmetric bilinear groups of $\secpar$-bit prime order $p$, and a Boolean [[low-complexity-prg#sub-exponential-security|PRG]] in $\mathrm{NC}^0$ with stretch $n^{1+\tau}$ on $n$-bit seeds is sub-exponentially secure, then a [[indistinguishability-obfuscation#sub-exponentially-secure-io|sub-exponentially secure]] [[indistinguishability-obfuscation|indistinguishability obfuscator]] for all polynomial-size circuits exists: for a constant $c > 0$ and all sufficiently large $\secpar$, every adversary of size $2^{\secpar^{c}}$ has advantage at most $2^{-\secpar^{c}}$ — [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]] (arXiv v1, Theorem 5.5, with sub-exponential security as in Definition 2.1). The three problems share the prime $p$, the order of the bilinear group: SXDH in its source groups; [[learning-with-errors|LWE]] over $\ZZ_p$ with secret dimension $k$ and modulus-to-noise ratio at most $2^{k^\varepsilon}$; and [[learning-parity-with-noise|LPN]] over $\ZZ_p$ (the field generalization, not binary LPN) with secret dimension $\ell$, polynomially many samples and error rate $\ell^{-\delta}$, for constants $\varepsilon, \delta \in (0,1)$ and large enough polynomials $k, \ell$ in $\secpar$ — [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]].

## Notes

- JLS21 state the hardness of every hypothesis and the security of the obfuscator with one notion, indistinguishability against adversaries running in time $T \cdot \poly(\secpar)$ (Definition 2.1). In the proof of their Proposition 4.1 these adversaries are circuits: the leakage-simulation lemma imported as Theorem 2.1, stated for distinguisher circuits of bounded size and asserting only that a simulator circuit exists, is applied to them, and the hardness of LPN and the security of the PRG are then applied to an adversary run together with that simulator — [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]]. Theorem 5.5 therefore bounds non-uniform adversaries, so the obfuscator is [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|secure for sampled circuit pairs]] — standard.
- A Boolean polynomial-stretch PRG in $\mathrm{NC}^0$ is a stronger hypothesis than a [[pseudorandom-generator-in-nc1|pseudorandom generator]] in $\mathrm{NC}^1$, since it is in particular one — folklore.
