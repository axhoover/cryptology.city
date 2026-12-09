---
type: reduction
status: draft
title: "DDH ⇒ Key-hiding PKE (ElGamal)"
aliases: []
id: red-ddh-to-anonymous-public-key-encryption-bbdp01
kind: implication
hypotheses: [ddh]
conclusion: anonymous-public-key-encryption
class: fully-black-box
model: standard
source:
  - "[[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]]"
  - "[[TY98 - On the Security of ElGamal Based Encryption|TY98]]"
rationale:
  class: "ElGamal uses only the operations of the common group, and the CPA reduction (TY98) and the IK-CPA reduction (BBDP01) each embed a DDH challenge in a public key and the challenge ciphertext and run the adversary once as an oracle."
---

# DDH ⇒ Key-hiding PKE (ElGamal)

## Statement

Let all users share common parameters $(\GG, g, p) \gets \GrGen(1^\secpar)$, and let the ElGamal scheme of [[ElGamal85 - A Public Key Cryptosystem and a Signature Scheme Based on Discrete Logarithms|ElGamal85]] over $\GG$ have $\sk = x \getsr \ZZ_p$, $\pk = g^x$, and $\Enc(\pk, m) = (g^r, m \cdot \pk^r)$ for $m$ in the message space $\GG$, which the common parameters fix for every key, and $r \getsr \ZZ_p$. If [[decisional-diffie-hellman|DDH]] is hard for $\GrGen$, ElGamal is [[public-key-encryption#key-hiding|IK-CPA-secure]] — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]] — and [[public-key-encryption#cpa-security|CPA-secure]] — [[TY98 - On the Security of ElGamal Based Encryption|TY98]] — so it is a [[public-key-encryption#key-hiding|key-hiding]] [[public-key-encryption|PKE]].

## Sketch

On a DDH challenge $(X, Y, Z)$, the reduction sets $\pk_b := X$, samples the other key pair itself, and answers the challenge query with $(Y, m \cdot Z)$. For $Z = g^{xy}$ this is the IK-CPA game with that $b$; for uniform $Z$ the challenge is a uniform pair independent of both keys. Two such hybrids, one for each $b$, bound the IK-CPA advantage by twice the DDH advantage — standard.

## Notes

- BBDP01 also prove that the [[ddh-and-uowhf-to-pke-cca2-security-cs98|Cramer–Shoup scheme]] over common parameters is [[public-key-encryption#ik-cca|IK-CCA-secure]] if DDH is hard and its hash function, whose key is one of the common parameters, is collision resistant ([[ddh-and-crhf-to-anonymous-pke-cca2-security-bbdp01|DDH + CRHF ⇒ CCA key-hiding PKE (Cramer–Shoup)]]) — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]].
