---
type: reduction
status: draft
title: "DCR ⇒ Length-flexible additively homomorphic encryption (Damgård–Jurik)"
aliases: []
id: red-dcr-to-length-flexible-additively-homomorphic-encryption-dj01
kind: implication
hypotheses: [dcr]
conclusion: length-flexible-additively-homomorphic-encryption
class: unstated
model: standard
source:
  - "[[DJ01 - A Generalisation, a Simplification and Some Applications of Paillier's Probabilistic Public-Key System|DJ01]]"
security-loss: ""
rationale:
  formal: "Only the algebra is formalized, for a fixed modulus $N = pq$ with distinct primes $p, q$ and $\\gcd(N, \\varphi(N)) = 1$, which distinct primes of equal bit length satisfy: for every $s \\ge 0$, $(m, r) \\mapsto (1+N)^m r^{N^s}$ is a group isomorphism $\\ZZ_{N^s} \\times \\ZZ_N^* \\to \\ZZ_{N^{s+1}}^*$, and for $s < \\min(p, q)$, the range of DJ01, decryption inverts it. Security at length $s$ is not formalized."
formal:
  - theorem: CityPaillier.dj_bijective
    prove2me: 0eba4698-c718-5d4a-aaef-177d87d5ee90
    covers: part
  - theorem: CityPaillier.dj_correct
    prove2me: d96bbe5f-2a0b-5cd6-8a2b-7e03d758df39
---

# DCR ⇒ Length-flexible additively homomorphic encryption (Damgård–Jurik)

## Statement

Under [[decisional-composite-residuosity|DCR]], the Damgård–Jurik generalisation of Paillier's scheme is a [length-flexible additively homomorphic encryption](homomorphic-encryption#length-flexible-additively-homomorphic-encryption) scheme: one RSA modulus $N = pq$ supports every block length $1 \le s < \min(p, q)$, chosen after key generation, a range that contains every $s$ polynomial in $\secpar$ when $p$ and $q$ have $\Omega(\secpar)$ bits, with plaintexts in $\ZZ_{N^s}$, ciphertexts in $\ZZ_{N^{s+1}}^*$, and the product of two ciphertexts encrypting the sum of their plaintexts; at each length the scheme is as secure as Paillier's — [[DJ01 - A Generalisation, a Simplification and Some Applications of Paillier's Probabilistic Public-Key System|DJ01]]. At length $s$ its plaintexts are encoded as $\lceil \log N^s \rceil$-bit strings, all of one length — standard.

## Notes

- For a fixed $s$ this is the scheme of [$d$-th Composite Residuosity ⇒ Additively homomorphic encryption](d-th-composite-residuosity-to-he), whose assumption is equivalent to DCR for every $d$ ([DCR ⇔ $d$-th Composite Residuosity](dcr-to-d-th-composite-residuosity-dj01)) — [[DJ01 - A Generalisation, a Simplification and Some Applications of Paillier's Probabilistic Public-Key System|DJ01]].
- Nested encryption across lengths gives single-server PIR with polylogarithmic communication ([Length-flexible additively homomorphic encryption ⇒ PIR with polylogarithmic communication](length-flexible-additively-homomorphic-encryption-to-polylog-cpir-lip05)) — [[Lip05 - An Oblivious Transfer Protocol with Log-Squared Communication|Lip05]].
