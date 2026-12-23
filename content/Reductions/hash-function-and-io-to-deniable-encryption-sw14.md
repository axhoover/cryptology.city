---
type: reduction
status: draft
title: "OWF + iO ⇒ Deniable encryption"
aliases: []
id: red-hash-function-and-io-to-deniable-encryption-sw14
kind: implication
hypotheses: [owf, io]
conclusion: deniable-encryption
class: free
model: standard
source:
  - "[[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]]"
security-loss: ""
rationale:
  class: "The punctured-programs construction obfuscates circuits containing the code of puncturable PRFs built from the one-way function, so it uses the hypotheses non-black-box."
  formal: "The Lean proves IND-CPA and indistinguishability of explanation for the Sahai–Waters scheme built from iO, set-puncturable PRFs, a PRG and an underlying IND-CPA PKE, each advantage bounded by advantages of explicit reductions plus a statistical term $|V|/|U|$ with the iO samplers admissible except with bounded probability, and sender deniability with $\\mathsf{Fake}$ given by $\\mathsf{Explain}$; the puncturable PRFs and the PKE are hypotheses rather than built from a one-way function, and decryption, hence correctness, is not modelled."
formal:
  - theorem: CityIO.den_deny
    prove2me: 5cfb268b-c36c-512b-b08e-509f1f8bdf53
    covers: part
  - theorem: CityIO.den_cpa
    prove2me: fe22ea8a-37c3-51bc-a164-ec12c087059e
  - theorem: CityIO.den_explain
    prove2me: 23c9cef9-5c5b-5c75-ace7-09b4a4983caa
  - theorem: CityIO.den_adm
    prove2me: 6c4cdbd9-1be4-55af-83c5-815fc04d8e39
---

# OWF + iO ⇒ Deniable encryption

## Statement

[[indistinguishability-obfuscation|iO]] for circuits and [[hash-function#preimage-resistance-one-wayness|one-way functions]] yield CPA-secure, publicly deniable — in particular sender-deniable — [[deniable-encryption|encryption]]: for any ciphertext and any message, the sender can produce randomness explaining the ciphertext as an encryption of that message, indistinguishably from the honest randomness — [[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]].
