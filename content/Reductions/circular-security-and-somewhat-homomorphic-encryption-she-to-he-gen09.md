---
type: reduction
status: draft
title: "Circular-secure bootstrappable SHE ⇒ Compact FHE"
aliases: []
id: red-circular-security-and-somewhat-homomorphic-encryption-she-to-he-gen09
kind: implication
hypotheses: [circular-secure-bootstrappable-she]
conclusion: compact-fhe
class: free
model: standard
source:
  - "[[Gen09 - Fully homomorphic encryption using ideal lattices|Gen09]]"
security-loss: "none: the FHE public key is the SHE public key with encryptions of its own secret-key bits, so the FHE IND-CPA game is the circular-security game"
rationale:
  class: "Bootstrapping homomorphically evaluates the SHE scheme's own augmented decryption circuit, so the construction depends on the scheme's code and no black-box class applies."
  formal: "Proved for an abstract bit-encryption scheme whose secret keys are bit strings: if the key is bootstrappable, the scheme that publishes encryptions of the secret-key bits evaluates every NAND formula correctly, with ciphertexts of the base scheme's type, and the CPA advantage of every adversary is at most two circular-security advantages plus one CPA advantage of fixed reductions against the base scheme. Bootstrappability is a hypothesis on the key; running times are not formalized."
formal:
  - theorem: CityFHE.boot_cpa
    prove2me: 817f0634-6073-5c35-8b2f-52ac96190a13
    covers: statement
  - theorem: CityFHE.boot_correct
    prove2me: 3dd335b4-33ef-539f-a942-ba08d73ea134
---

# Circular-secure bootstrappable SHE ⇒ Compact FHE

## Statement

Any [[homomorphic-encryption#bootstrappable-she|bootstrappable]] [[homomorphic-encryption#somewhat-homomorphic-encryption-she|somewhat homomorphic encryption (SHE)]] scheme — one able to compactly evaluate its own decryption circuit augmented by a NAND gate — that is [[homomorphic-encryption#circular-secure-bootstrappable-she|circular secure]], IND-CPA-secure given encryptions of its own secret-key bits and correct, for every key pair, on those key-dependent inputs, yields [[homomorphic-encryption#compact-fhe|compact FHE]] for circuits of arbitrary depth; without circular security, a chain of independent key pairs gives only [[homomorphic-encryption#leveled-fully-homomorphic-encryption|leveled FHE]] — [[Gen09 - Fully homomorphic encryption using ideal lattices|Gen09]]. The resulting scheme encrypts bits, as the bootstrappable scheme does — standard.

## Sketch

The public key includes an encryption of the secret key under its own public key. A NAND gate on ciphertexts $c_1, c_2$ is evaluated by homomorphically evaluating $\sk \mapsto \lnot\left(\Dec(\sk, c_1) \land \Dec(\sk, c_2)\right)$ on that encryption, so every output ciphertext carries the bounded noise of one augmented decryption and circuits of any depth can be evaluated gate by gate. Encrypting each $\sk_i$ under a fresh $\pk_{i+1}$ instead, one key pair per level, gives leveled FHE without circular security.
