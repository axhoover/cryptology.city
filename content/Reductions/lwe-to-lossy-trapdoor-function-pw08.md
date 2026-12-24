---
type: reduction
status: draft
title: LWE ⇒ Lossy TDF (Peikert–Waters)
aliases: []
id: red-lwe-to-lossy-trapdoor-function-pw08
kind: implication
hypotheses: [polynomial-ratio-lwe]
conclusion: lossy-trapdoor-function
class: fully-black-box
model: standard
source:
  - "[[PW08 - Lossy trapdoor functions and their applications|PW08]]"
security-loss: "a factor polynomial in $n$, from a hybrid over the independent LWE secrets of the encrypted matrix"
rationale:
  class: "The function uses only LWE samples and linear algebra modulo q, and the mode-indistinguishability reduction runs any distinguisher only as an oracle on indices built from its LWE challenges."
  security-loss: "The index encrypts the matrix under several LWE secrets sharing one public matrix, so mode indistinguishability passes through a uniform index by one LWE hybrid per secret."
  formal: "The Lean proves, for a variant of PW08's LWE construction with composite modulus $q = \\Delta p$, $p$ prime, $2^\\ell \\le p$ and errors bounded by $\\beta$ with $2w\\ell\\beta < \\Delta$, that the function on $w\\ell$-bit inputs is perfectly correct, its lossy keys have at most $q^n(2w\\ell\\beta+1)^w$ images, and distinguishing the modes has advantage at most $2w$ times the decision-LWE advantage of one fixed reduction; it proves the same for a scalar-branch all-but-one variant (not PW08's) and composes both into IND-CCA2 encryption, while the parameter regime in which these bounds give lossiness and the worst-case connection are not formalized."
formal:
  - theorem: CityLTDF.lwe_ltdf
    prove2me: 7df19552-0025-57bb-bfda-8274cc3cc3e6
    covers: part
  - theorem: CityLTDF.lwe_abo
    prove2me: 0f05ea90-d2e5-5894-91a8-f44b5c55ba92
  - theorem: CityLTDF.cca2_lwe
    prove2me: c64c1ce4-7227-5475-adcb-213ce6646f05
---

# LWE ⇒ Lossy TDF (Peikert–Waters)

## Statement

If [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE is hard with polynomial modulus-to-noise ratio]], which for prime $q \le \poly(n)$ follows from the worst-case quantum hardness of standard lattice problems to within polynomial factors — [[Reg05 - On Lattices, Learning with Errors, Random Linear Codes, and Cryptography|Reg05]] — then [[lossy-trapdoor-function|lossy trapdoor functions]] exist, and they give the first IND-CCA2-secure encryption from worst-case lattice assumptions — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

## Sketch

The function index is a matrix of LWE-based encryptions of either the identity matrix (injective mode) or the zero matrix (lossy mode), and evaluation multiplies the input vector into it homomorphically. In the injective mode the trapdoor decrypts the output and recovers the input; in the lossy mode the output depends on the input only through a short linear image and small accumulated noise, so the image is small. LWE makes the two kinds of index indistinguishable — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

## Notes

- The construction parallels the [[ddh-to-lossy-trapdoor-function-pw08|DDH-based one]]: the index is an encryption of the identity or the zero matrix under an LWE-based additively homomorphic scheme — [[PW08 - Lossy trapdoor functions and their applications|PW08]].
