---
type: reduction
status: draft
title: "SXDH ⇒ prime-order DDH"
aliases: []
id: red-sxdh-to-ddh
kind: implication
hypotheses: [sxdh]
conclusion: prime-order-ddh
class: fully-black-box
model: standard
source: folklore
security-loss: "none"
rationale:
  class: "The construction keeps only the first source group of the pairing generator's output, and the reduction forwards any DDH adversary unchanged."
---

# SXDH ⇒ prime-order DDH

## Statement

If [[decisional-diffie-hellman#sxdh-symmetric-external-diffie-hellman|SXDH is hard]] for a bilinear group generator, then [[decisional-diffie-hellman#ddh-in-prime-order-groups|DDH is hard in prime-order groups]] for the group generator that runs it and outputs $(\GG_1, g_1, p)$, with the same advantage: $\GG_1$ has prime order $p$, and a DDH adversary given $(\GG_1, g_1, p)$ is an SXDH adversary in $\GG_1$ that ignores the rest of the bilinear group description — folklore.
