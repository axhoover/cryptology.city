---
type: reduction
status: draft
title: "Bootstrappable SHE ⇒ Leveled FHE"
aliases: []
id: red-somewhat-homomorphic-encryption-she-to-he-gen09
kind: implication
hypotheses: [bootstrappable-somewhat-homomorphic-encryption]
conclusion: leveled-fully-homomorphic-encryption
class: free
model: standard
source:
  - "[[Gen09 - Fully homomorphic encryption using ideal lattices|Gen09]]"
security-loss: "factor $O(\\ell d)$ for depth $d$ and $\\ell$-bit secret keys, from the hybrid over the bitwise encryptions of the secret keys along the chain"
rationale:
  class: "Bootstrapping homomorphically evaluates the SHE scheme's own augmented decryption circuit, so the construction depends on the scheme's code and no black-box class applies."
  formal: "Proved for an abstract bit-encryption scheme whose secret keys are $\\ell$-bit strings and a chain of $L$ independent key pairs: if the keys are bootstrappable, every layered NAND circuit of depth $d \\le L$ is evaluated correctly, and the CPA advantage of every adversary on $k$-bit messages is at most the sum of $2L$ advantages on $\\ell$-bit messages and one on $k$-bit messages of fixed reductions against the base scheme, each of which a hybrid bounds by single-bit advantages. Circuits that are not layered need padding, which is not formalized."
formal:
  - theorem: CityFHE.lev_cpa
    prove2me: 37b76201-108b-5d59-a8e6-2271c0e68e36
    covers: statement
  - theorem: CityFHE.lev_correct
    prove2me: 7125b695-5232-5492-bf2c-4f445aec8f4c
  - theorem: CityFHE.vec_hybrid
    prove2me: 6583f24f-d8bd-5775-aa27-c110e0619e46
---

# Bootstrappable SHE ⇒ Leveled FHE

## Statement

A [[homomorphic-encryption#bootstrappable-she|bootstrappable]] [[homomorphic-encryption#somewhat-homomorphic-encryption-she|somewhat homomorphic encryption]] scheme — one that homomorphically evaluates its own decryption circuit augmented by one gate — yields [[homomorphic-encryption#leveled-fully-homomorphic-encryption|leveled fully homomorphic encryption]] for circuits of any a-priori bounded depth, via a chain of independent key pairs, one per level, with each secret key encrypted under the next public key in the chain — [[Gen09 - Fully homomorphic encryption using ideal lattices|Gen09]]. The leveled scheme encrypts bits, as the bootstrappable scheme does — standard.

## Sketch

Given ciphertexts $c_1, c_2$ under $\pk_i$, homomorphically evaluate the augmented decryption circuit $\sk \mapsto \lnot\left(\Dec(\sk, c_1) \land \Dec(\sk, c_2)\right)$ on the encryption of $\sk_i$ under $\pk_{i+1}$: the result encrypts the NAND of the two plaintexts under $\pk_{i+1}$, with noise set by the depth of that circuit, not by the computation so far. Each level of NAND gates moves one key pair along the chain, so the chain's length bounds the depth.

## Notes

- Unbounded-depth FHE by bootstrapping additionally needs [[homomorphic-encryption#circular-secure-bootstrappable-she|circular security of the scheme itself]]: a single key pair publishes an encryption of its own secret key — [[circular-security-and-somewhat-homomorphic-encryption-she-to-he-gen09|Circular-secure bootstrappable SHE ⇒ Compact FHE]], [[Gen09 - Fully homomorphic encryption using ideal lattices|Gen09]].
