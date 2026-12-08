---
type: reduction
status: draft
title: "QR ⇒ Additively homomorphic encryption"
aliases: []
id: red-qr-to-he-gm84
kind: implication
hypotheses: [qr]
conclusion: additively-homomorphic-encryption
class: unstated
model: standard
source:
  - "[[GM84 - Probabilistic encryption|GM84]]"
security-loss: "tight up to a factor 2: one run of the CPA adversary with the QR challenge as the public key, whose advantage is twice the QR advantage"
rationale:
  formal: "Proved for every fixed modulus $N = pq$ with distinct odd primes $p, q$: for a public key drawn uniformly from $\\J_N \\setminus \\QR_N$, the CPA advantage is exactly twice the QR advantage of a fixed reduction, the product of encryptions of $\\beta_1$ and $\\beta_2$ is an encryption of $\\beta_1 \\oplus \\beta_2$ under explicit coins, and decryption of a product is the XOR of the decryptions. That the product is distributed exactly as a fresh encryption is not stated separately."
formal:
  - theorem: CityGM.gm_cpa
    prove2me: f3b14d11-b978-54e4-91a2-d55cb944f14f
    covers: part
  - theorem: CityGM.gm_hom
    prove2me: 2893b368-69a7-5828-8ebd-171cbb23453f
---

# QR ⇒ Additively homomorphic encryption

## Statement

The Goldwasser–Micali scheme, with $\pk = (N, y)$ for $N = pq$ and $y \in \J_N \setminus \QR_N$ and $\Enc(\pk, \beta; r) = y^\beta r^2 \bmod N$ for $\beta \in \bits$ and $r \getsr \ZZ_N^*$, is IND-CPA-secure if [[quadratic-residuosity|QR]] is hard — [[GM84 - Probabilistic encryption|GM84]]. It is [[homomorphic-encryption#additively-homomorphic-encryption|additively homomorphic]] over $\ZZ_2$: the product of encryptions of $\beta_1$ and $\beta_2$ is distributed exactly as a fresh encryption of $\beta_1 \oplus \beta_2$, and its messages are single bits — standard.

## Sketch

$(y^{\beta_1} r_1^2)(y^{\beta_2} r_2^2) = y^{\beta_1 \oplus \beta_2}\,(y^{\beta_1 \beta_2} r_1 r_2)^2$, and $y^{\beta_1 \beta_2} r_1 r_2$ is uniform in $\ZZ_N^*$ when $r_1$ is. CPA security is the reduction on [[qr-to-pke-gm84|QR ⇒ PKE]], which sets $y$ to the QR challenge.
