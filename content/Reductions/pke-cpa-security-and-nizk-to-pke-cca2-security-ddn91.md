---
type: reduction
status: draft
title: CPA-secure PKE + NIZK ⇒ CCA2-secure PKE (DDN, Sahai)
aliases: []
id: red-pke-cpa-security-and-nizk-to-pke-cca2-security-ddn91
kind: implication
hypotheses: [perfectly-correct-pke-cpa-security, adaptive-zk-nizk-for-np]
conclusion: pke-cca2-security
class: free
model: standard
source:
  - "[[DDN91 - Non-Malleable Cryptography (Extended Abstract)|DDN91]]"
  - "[[Sah99 - Non-Malleable Non-Interactive Zero Knowledge and Adaptive Chosen-Ciphertext Security|Sah99]]"
security-loss: "polynomial"
rationale:
  class: "The proof system proves an NP statement about the encryption algorithm's circuit, so the construction uses the scheme's code."
  formal: "The Lean proves IND-CCA2 security of the Dolev–Dwork–Naor scheme from IND-CPA, adaptive zero knowledge, adaptive soundness and strong one-time unforgeability, and of Naor–Yung double encryption with a one-time simulation-sound NIZK (Sahai's scheme), each advantage bounded by advantages of fixed reductions, and that Naor–Yung with malleable proofs has IND-CCA2 advantage exactly $1$; it also proves perfect correctness of the DDN scheme, while Sah99's construction of one-time simulation-sound NIZK from any NIZK and a one-way function, and non-malleability, are not formalized."
formal:
  - theorem: CityCCA.ddn_cca2
    prove2me: 866749a3-9147-56dd-bbcc-4fc9a384f48b
    covers: part
  - theorem: CityCCA.sahai_cca2
    prove2me: 6a60e697-f398-57a0-9aa7-9bf0adf45dcf
  - theorem: CityCCA.ny_not_cca2
    prove2me: d2baaf82-4124-534d-81d0-f84b691bbba7
  - theorem: CityCCA.ddn_correct
    prove2me: 161b71f8-6e59-5e9d-baee-0061a363c78c
---

# CPA-secure PKE + NIZK ⇒ CCA2-secure PKE (DDN, Sahai)

## Statement

A [[public-key-encryption#perfectly-correct-cpa-secure-pke|perfectly correct]] [[public-key-encryption#cpa-security|IND-CPA-secure]] [[public-key-encryption|PKE]] scheme and an adaptively sound, [[non-interactive-zero-knowledge#adaptively-zero-knowledge-nizk-for-np|adaptively zero-knowledge]] [[non-interactive-zero-knowledge|NIZK]] proof system for $\classNP$ yield an [[public-key-encryption#cca-security|IND-CCA2-secure]] scheme. [[DDN91 - Non-Malleable Cryptography (Extended Abstract)|DDN91]] construct a scheme that is [[public-key-encryption#nm-cca2|non-malleable under adaptive chosen-ciphertext attack]], a notion [[pke-nm-cca2-security-to-pke-cca2-security-bdpr98|equivalent to IND-CCA2]] — [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]]. [[Sah99 - Non-Malleable Non-Interactive Zero Knowledge and Adaptive Chosen-Ciphertext Security|Sah99]] builds one-time simulation-sound NIZK from any such NIZK and one-way function, and shows that [[pke-cpa-security-and-nizk-to-pke-cca1-security-ny90|Naor–Yung double encryption]] with such a proof is IND-CCA2-secure. Both constructions encrypt one message under several independent public keys, so they run on the PKE's [[public-key-encryption#perfectly-correct-cpa-secure-pke|key-independent message space]] $\bits$ (or $\bits^\ell$). The resulting scheme is correct, since an honest ciphertext passes every check of decryption by completeness of its components and the component it decrypts returns $m$ by perfect correctness — standard. In both constructions the challenge ciphertext carries a proof of a statement about encryptions of $m_b$, which the adversary picks after seeing the reference string $\sigma$ in the public key, so zero knowledge is needed for statements chosen after $\sigma$ — standard.

## Sketch

In Sah99's proof, the single simulated proof in the challenge cannot be mauled: simulation soundness keeps every accepted decryption query, after the challenge as before, an encryption of one message under both keys, so the Naor–Yung hybrid goes through — [[Sah99 - Non-Malleable Non-Interactive Zero Knowledge and Adaptive Chosen-Ciphertext Security|Sah99]].

## Notes

- Both constructions use a one-way function for one-time signatures or simulation soundness; the CPA-secure scheme supplies one — [[IL89 - One-way Functions are Essential for Complexity Based Cryptography|IL89]].
- A simpler construction uses ordinary NIZK and one-time signatures — [[Lin03 - A Simpler Construction of CCA2-Secure Public-Key Encryption under General Assumptions|Lin03]].
- Suitably enhanced trapdoor permutations give both NIZK proofs for $\classNP$ ([[tdp-to-nizk-bfm88|Doubly enhanced certified TDP ⇒ NIZK]]) and [[tdp-to-pke|PKE]], hence IND-CCA2-secure PKE — [[FLS90 - Multiple Non-Interactive Zero Knowledge Proofs Based on a Single Random String|FLS90]], [[GR13 - Enhancements of Trapdoor Permutations|GR13]].
