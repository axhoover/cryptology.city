---
type: reduction
status: draft
title: "RSA ⇒ CPA-secure PKE"
aliases: []
id: red-rsa-to-pke-rsa78
kind: implication
hypotheses: [rsa]
conclusion: pke-cpa-security
class: unstated
model: standard
source:
  - "[[ACGS88 - RSA and Rabin Functions Certain Parts are as Hard as the Whole|ACGS88]]"
security-loss: "polynomial: a CPA adversary with advantage $\\varepsilon$ predicts the least-significant bit of $x$ from $(n, e, x^e \\bmod n)$ with the same advantage, and ACGS88 turn such a predictor into an RSA inverter running in time $\\poly(\\log n, 1/\\varepsilon)$"
rationale:
  formal: "Only the step from a hard-core predicate to the scheme is formalized, for every fixed key and every predicate $h$ on $\\ZZ_n$: decryption inverts encryption, and the CPA advantage of every adversary is exactly twice the advantage of a fixed reduction in predicting $h(x)$ from $x^e$ for a uniform unit $x$. That the least-significant bit is hard-core under the RSA assumption is not formalized."
formal:
  - theorem: CityRSA.bit_pke
    prove2me: b4941c9d-e576-5647-84eb-497be5b341e3
    covers: part
---

# RSA ⇒ CPA-secure PKE

## Statement

The [[rsa-assumption|RSA assumption]] implies [[public-key-encryption#cpa-security|CPA-secure PKE]]. The scheme of [[RSA78 - A method for obtaining digital signatures and public-key cryptosystems|RSA78]], $\Enc(\pk, m) = m^e \bmod n$ and $\Dec(\sk, c) = c^d \bmod n$, is one-way under the RSA assumption but deterministic, hence not CPA-secure. Encrypting a bit $b$ as $(c_1, c_2) = (x^e \bmod n,\; b \oplus h(x))$ for $x \getsr \ZZ_n^*$ is CPA-secure under the RSA assumption when $h$ is a hard-core predicate of the RSA function; the least-significant bit is one, since predicting it from $(n, e, x^e \bmod n)$ with non-negligible advantage yields an RSA inverter — [[ACGS88 - RSA and Rabin Functions Certain Parts are as Hard as the Whole|ACGS88]]. With $h = \mathrm{lsb}$, decryption recovers $b = c_2 \oplus \mathrm{lsb}(c_1^d \bmod n)$, so the scheme is perfectly correct, and its message space $\{0, 1\}$ holds two distinct equal-length messages — standard.

## Sketch

Decryption recovers $x = y^d \bmod n$ from $y = x^e \bmod n$ with the trapdoor $d$. A CPA adversary distinguishing encryptions of $0$ and $1$ is a predictor for $h(x)$ given $(n, e, y)$, which the hard-core reduction turns into an RSA inverter.

## Notes

- Against the deterministic scheme $m \mapsto m^e \bmod n$ on $\ZZ_n$, the CPA adversary that submits two distinct messages $m_0, m_1$ and compares the challenge with $m_0^e \bmod n$ has advantage $1$ for every RSA generator, since $m \mapsto m^e \bmod n$ is a permutation of $\ZZ_n$ ([[no-rsa-to-pke-cpa-security-textbook-rsa|No fixed-construction reduction from RSA to CPA-secure PKE (textbook RSA)]]) — folklore.
- The Goldreich–Levin bit $\langle x, r \rangle \bmod 2$ is hard-core for $(x, r) \mapsto (x^e \bmod n, r)$, which gives the same bit encryption, with $r$ sent in the clear, without an RSA-specific argument — [[GL89 - A Hard-Core Predicate for All One-Way Functions|GL89]]; for an arbitrary trapdoor permutation this is [[tdp-to-pke|TDP ⇒ PKE]].
- Efficiency: the CPA-secure scheme spends, per plaintext bit, one exponentiation by the public exponent, which may be small, such as $e = 2^{16} + 1$, and a ciphertext of $\log n + 1$ bits; decryption is one exponentiation by $d$ per bit, which the Chinese remainder theorem splits into two exponentiations modulo $p$ and $q$ with half-length exponents. Deterministic RSA encrypts a whole $\log n$-bit block at that cost — standard.
