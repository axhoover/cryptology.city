---
type: reduction
status: draft
title: "Lossy trapdoor functions ⇒ IND-CCA PKE"
aliases: []
id: red-lossy-trapdoor-functions-to-pke
kind: implication
hypotheses: [lossy-trapdoor-function]
conclusion: pke-cca2-security
class: fully-black-box
model: standard
source:
  - "[[PW08 - Lossy trapdoor functions and their applications|PW08]]"
  - "[[MY10 - Chosen-Ciphertext Security from Slightly Lossy Trapdoor Functions|MY10]]"
via:
  - "[[leftover-hash-lemma|leftover hash lemma]]"
security-loss: "for PW08's construction, a constant number of hybrids plus a statistical leftover-hash term"
rationale:
  class: "The construction calls the lossy TDF's sampling, evaluation and inversion algorithms only as oracles, the all-but-one TDF and one-time signature are built from it black-box, and each hybrid's reduction runs the adversary only as an oracle."
  formal: "The Lean proves perfect correctness and IND-CPA security of the scheme $(F_s(x), h(x) + m)$ with advantage at most two mode-distinguishing advantages plus $\\sqrt{L|M|/|X|}$, all-but-one lossy TDFs from lossy TDFs, and perfect correctness and IND-CCA2 security of the PW08 scheme from a lossy TDF, an all-but-one lossy TDF and a strongly unforgeable one-time signature, each bounded by advantages of fixed reductions plus a leftover-hash term; MY10's construction from slightly lossy TDFs is not formalized."
formal:
  - theorem: CityLTDF.pw_cca2
    prove2me: 40ebc014-ab2f-5fa7-81f6-91083f9e4fdf
    covers: part
  - theorem: CityLTDF.ltdf_cpa
    prove2me: 16fc1fdd-0dbe-5574-acd5-d8f6acb158cd
  - theorem: CityLTDF.abo_of_ltdf
    prove2me: cdc45e12-4c0f-57a2-8f31-ae4eb78943da
---

# Lossy trapdoor functions ⇒ IND-CCA PKE

## Statement

[[lossy-trapdoor-function|Lossy trapdoor functions]] imply [[public-key-encryption#cca-security|IND-CCA-secure PKE]]: PW08 construct it from lossy TDFs of sufficient lossiness — [[PW08 - Lossy trapdoor functions and their applications|PW08]] — and MY10 from every lossy TDF, and even from slightly lossy ones that lose only a noticeable fraction of one bit — [[MY10 - Chosen-Ciphertext Security from Slightly Lossy Trapdoor Functions|MY10]]. The first step is an IND-CPA scheme: the public key is an injective-mode index $s$ and a pairwise-independent hash $h$, and $m$ is encrypted as $(F_s(x), h(x) \oplus m)$ for uniform $x$. The IND-CCA scheme adds an all-but-one lossy TDF, which PW08 build from lossy TDFs of sufficient lossiness, and a [[digital-signature#strong-one-time-signatures|strongly unforgeable one-time signature]].

## Sketch

Switching $s$ to a lossy index is indistinguishable by lossy-TDF security; in lossy mode $F_s(x)$ leaves $x$ with min-entropy at least the lossiness $k$, so by the leftover hash lemma $h(x)$ is statistically close to uniform and the IND-CPA ciphertext statistically hides $m$.

## Notes

- The loss is one injective-to-lossy hop plus the leftover-hash term for the IND-CPA scheme; the IND-CCA proof adds a constant number of hops, for one-time-signature unforgeability and all-but-one branch hiding — [[PW08 - Lossy trapdoor functions and their applications|PW08]].
