---
type: barrier
status: draft
title: "No fully-black-box reduction from ideal secret-key PRC to KE"
aliases: []
id: bar-ideal-prc-to-ke-ww26b
hypotheses: [ideal-prc]
conclusion: ke
class: fully-black-box
consequences:
  - kind: contradiction
    target: ""
    class: fully-black-box
strength: unconditional
source:
  - "[[WW26b - A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes|WW26b]]"
rationale:
  class: "WW26b state the separation for fully-black-box constructions, by an oracle relative to which the hypothesis holds and the conclusion fails."
---

# No fully-black-box reduction from ideal secret-key PRC to KE

## Statement

No fully-black-box construction of [[key-exchange|key agreement]] from a secret-key [[pseudorandom-error-correcting-code#ideal-prc|ideal pseudorandom code]] exists: relative to an oracle, secret-key PRCs that tolerate a constant fraction of errors and are ideal secure exist, and every polynomial-time key-agreement protocol, non-uniform ones included, has a passive eavesdropper that predicts the output bit almost as reliably as the parties agree — [[WW26b - A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes|WW26b]].

## Notes

- PKE gives two-message key agreement, so the oracle also rules out fully-black-box constructions of [[public-key-encryption|PKE]] from such codes — [[WW26b - A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes|WW26b]].
- To support efficient decoding the oracle answers approximate Hamming-distance searches as well as exact lookups; the eavesdropper extends the [[IR89 - Limits on the provable consequences of one-way permutations|IR89]] and [[BM09 - Merkle Puzzles Are Optimal An O(n2)-Query Attack on Any Key Exchange from a Random Oracle|BM09]] attacks to such searches — [[WW26b - A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes|WW26b]].
- Stronger functionality and security guarantees for the secret-key code, which WW26b also construct relative to the oracle, do not black-box imply key agreement or PKE either — [[WW26b - A Fully Black-Box Separation of Key Agreement from Ideal Secret-Key Pseudorandom Codes|WW26b]].
