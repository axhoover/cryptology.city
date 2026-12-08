---
type: reduction
status: draft
title: "QR ⇒ PKE"
aliases: []
id: red-qr-to-pke-gm84
kind: implication
hypotheses: [qr]
conclusion: pke
class: fully-black-box
model: standard
source:
  - "[[GM84 - Probabilistic encryption|GM84]]"
security-loss: "tight up to a factor 2: one run of the CPA adversary with the QR challenge as the public key, whose advantage is at most twice the QR advantage"
rationale:
  class: "GM84 state no reduction notion; the construction uses only the modulus generator, and one fixed reduction sets the public non-residue to the QR challenge and runs the IND-CPA adversary once as an oracle."
  formal: "Proved for every fixed modulus $N = pq$ with distinct odd primes $p, q$, for $\\ell$-bit messages encrypted bitwise: for every public key $y \\in \\J_N \\setminus \\QR_N$, decryption inverts encryption; for a public key $y$ drawn uniformly from $\\J_N \\setminus \\QR_N$, the CPA advantage of every adversary, averaged over $y$, is exactly twice the QR advantage of a fixed reduction that uses its challenge as the public key. The modulus is fixed, not sampled."
formal:
  - theorem: CityGM.gm_cpa
    prove2me: f3b14d11-b978-54e4-91a2-d55cb944f14f
    covers: statement
  - theorem: CityGM.gm_correct
    prove2me: 72cf0ee2-d50b-58f3-98ed-bfc3f60e8d22
  - theorem: CityGM.card_qr
    prove2me: 49bea2ec-371e-50ac-862d-d46e35d35e6d
  - theorem: CityGM.qr_crt
    prove2me: a331c3a1-366f-524a-acf2-bb9a30e7b038
  - theorem: CityGM.qr_rsr
    prove2me: 7568dd8a-0c3b-5c9a-9bb6-31c8bb7d7798
---

# QR ⇒ PKE

## Statement

If [[quadratic-residuosity|QR]] is hard, the Goldwasser–Micali scheme is an IND-CPA-secure [[public-key-encryption|PKE]] for one-bit messages: $\pk = (N, y)$ with $N = pq$ and $y \in \J_N \setminus \QR_N$, $\sk = (p, q)$; $\Enc(\pk, \beta) = y^\beta r^2 \bmod N$ for $r \getsr \ZZ_N^*$; $\Dec$ outputs $0$ iff the ciphertext lies in $\QR_N$, decided with $(p, q)$. Encryptions of $0$ are uniform in $\QR_N$ and encryptions of $1$ uniform in $\J_N \setminus \QR_N$, so IND-CPA security is equivalent to QR — [[GM84 - Probabilistic encryption|GM84]].

## Sketch

The reduction sets $y$ to the QR challenge $a$: if $a \notin \QR_N$ it simulates the real scheme exactly, and if $a \in \QR_N$ encryptions of $0$ and $1$ are identically distributed, so the IND-CPA advantage decides the residuosity of $a$. Conversely a QR decider decrypts.

## Notes

- GM84 introduce semantic security, and this scheme is the first PKE proved to achieve it — [[GM84 - Probabilistic encryption|GM84]].
- Efficiency: each plaintext bit costs a squaring and a multiplication modulo $N$ and becomes an element of $\ZZ_N^*$, so ciphertexts are $\log N$ times longer than plaintexts; decryption computes one Legendre symbol modulo $p$ per bit — standard.
