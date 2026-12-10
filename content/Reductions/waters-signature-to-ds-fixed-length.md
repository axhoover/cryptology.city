---
type: reduction
status: draft
title: "Waters signatures ⇒ DS for fixed-length messages"
aliases: []
id: red-waters-signature-to-ds-fixed-length
kind: implication
hypotheses: [waters-signature]
conclusion: ds-fixed-length
class: fully-black-box
model: standard
source: folklore
security-loss: "none"
rationale:
  class: "The construction is the identity on the scheme for every message length, and the reduction forwards any forger unchanged."
---

# Waters signatures ⇒ DS for fixed-length messages

## Statement

For every length function $n$ with $1 \le n(\secpar) \le \poly(\secpar)$, computable from $1^\secpar$ in polynomial time, the [[digital-signature#waters-signatures|Waters signature]] scheme for $n$-bit messages is itself a [signature scheme for messages of length $n$](digital-signature#fixed-length-messages): its message space is $\bits^{n(\secpar)}$ for every key, $\KeyGen$ samples $\alpha$ and $n(\secpar) + 2$ group elements, and $\Sign$ and $\Vrfy$ compute $U(m)$ with at most $n(\secpar)$ multiplications, so all three run in time polynomial in $\secpar$, and its correctness and [[digital-signature#existential-unforgeability|EUF-CMA]] advantage are unchanged for every forger — folklore.
