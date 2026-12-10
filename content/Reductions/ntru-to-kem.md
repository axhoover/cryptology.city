---
type: reduction
status: draft
title: "NTRU ⇒ IND-CCA KEM"
aliases: []
id: red-ntru-to-kem
kind: implication
hypotheses: [ntru-hrss-ow-cpa]
conclusion: ind-cca-kem
class: unstated
model: rom
source:
  - "[[HRSS17 - High-Speed Key Encapsulation from NTRU|HRSS17]]"
security-loss: ""
rationale:
  model: "HRSS17 prove IND-CCA security in the quantum random-oracle model."
---

# NTRU ⇒ IND-CCA KEM

## Statement

If [[ntru#one-wayness-of-ntru-hrss|NTRU-HRSS is one-way]], there is an [[key-encapsulation-mechanism#ind-cca-security|IND-CCA-secure]] [[key-encapsulation-mechanism|KEM]] in the quantum random-oracle model: NTRU-HRSS lifted to a KEM by a generic transform — [[HRSS17 - High-Speed Key Encapsulation from NTRU|HRSS17]]. The transform hashes the message to the encryption randomness, the shared key and an additional hash appended to the ciphertext, which allows a proof in the quantum random-oracle model — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Sections 1.1 and 1.10.4).

## Notes

- The proposed parameters take $p = 3$, $q$ the smallest power of two for which decryption is perfectly correct, and $n = 701$, the largest prime $n$ with $\Phi_n$ irreducible modulo $2$ and $3$ for which that $q$ is $8192$; they target 128-bit post-quantum security — [[HRSS17 - High-Speed Key Encapsulation from NTRU|HRSS17]].
