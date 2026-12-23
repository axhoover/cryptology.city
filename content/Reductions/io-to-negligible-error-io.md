---
type: reduction
status: draft
title: "iO ⇒ negligible-error iO"
aliases: []
id: red-io-to-negligible-error-io
kind: implication
hypotheses: [io]
conclusion: negligible-error-io
class: fully-black-box
model: standard
source: folklore
security-loss: "none"
rationale:
  class: "The construction is the identity on obfuscators, and the reduction forwards any distinguisher unchanged."
---

# iO ⇒ negligible-error iO

## Statement

A perfectly correct [[indistinguishability-obfuscation|indistinguishability obfuscator]] has [[indistinguishability-obfuscation#io-with-negligible-correctness-error|negligible correctness error]], with error $0$ and the same indistinguishability advantage — folklore.
