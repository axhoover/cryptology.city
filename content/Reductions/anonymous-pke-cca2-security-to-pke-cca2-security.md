---
type: reduction
status: draft
title: CCA key-hiding PKE ⇒ CCA-secure PKE
aliases: []
id: red-anonymous-pke-cca2-security-to-pke-cca2-security
kind: implication
hypotheses: [anonymous-pke-cca2-security]
conclusion: pke-cca2-security
class: fully-black-box
model: standard
source: folklore
security-loss: "none"
rationale:
  class: "The construction is the identity on the scheme, and the reduction forwards any CCA adversary unchanged."
---

# CCA key-hiding PKE ⇒ CCA-secure PKE

## Statement

A [[public-key-encryption#ik-cca|CCA key-hiding]] PKE scheme, which is CCA-secure and IK-CCA-secure, is [[public-key-encryption#cca-security|IND-CCA2-secure]] — folklore.
