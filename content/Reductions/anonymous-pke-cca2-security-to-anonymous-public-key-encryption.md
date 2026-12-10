---
type: reduction
status: draft
title: CCA key-hiding PKE ⇒ Key-hiding PKE
aliases: []
id: red-anonymous-pke-cca2-security-to-anonymous-public-key-encryption
kind: implication
hypotheses: [anonymous-pke-cca2-security]
conclusion: anonymous-public-key-encryption
class: fully-black-box
model: standard
source: folklore
security-loss: "tight — the adversary and its advantage are unchanged"
rationale:
  class: "The construction is the identity on the scheme, and the reduction runs each CPA or IK-CPA adversary once, unchanged."
---

# CCA key-hiding PKE ⇒ Key-hiding PKE

## Statement

Every [[public-key-encryption#ik-cca|CCA key-hiding]] PKE scheme is [[public-key-encryption#key-hiding|key-hiding]]: an IND-CPA adversary is an admissible [[public-key-encryption#cca-security|IND-CCA2]] adversary that makes no decryption query, and an IK-CPA adversary is an admissible IK-CCA adversary that makes no decryption query, each with the same advantage — folklore.
