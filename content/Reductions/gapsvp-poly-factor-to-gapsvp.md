---
type: reduction
status: draft
title: GapSVP for polynomial factors ⇒ GapSVP
aliases: []
id: red-gapsvp-poly-factor-to-gapsvp
kind: implication
hypotheses: [gapsvp-poly-factor]
conclusion: gapsvp
class: fully-black-box
model: standard
source: folklore
security-loss: "none"
rationale:
  class: "The construction is the identity on GapSVP instances, and the reduction forwards any algorithm unchanged."
---

# GapSVP for polynomial factors ⇒ GapSVP

## Statement

If [[shortest-vector-problem#polynomial-factors|GapSVP is hard for polynomial factors]], then [[shortest-vector-problem|GapSVP]] is hard: the case $c = 1$ of the hypothesis is the hardness of $\mathrm{GapSVP}_\gamma$ for the polynomial-time computable factor $\gamma(n) = n$ — folklore.
