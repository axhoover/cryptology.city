---
type: reduction
status: draft
title: "Verifiable Type 1 pairing + DLIN ⇒ Zaps (non-interactive)"
aliases: []
id: red-bilinear-pairing-and-dlin-to-zap-gos06
kind: implication
hypotheses: [verifiable-type-1-pairing, decisional-linear]
conclusion: non-interactive-zap
class: unstated
model: standard
source:
  - "[[GOS06 - Non-interactive Zaps and New Techniques for NIZK|GOS06b]]"
security-loss: ""
rationale:
  formal: "Only the perfect properties of the DLIN commitment and its 0/1 proofs (Theorem 4 of the journal version of GOS06a and GOS06b) are formalized; the decisional linear step and the zap built on verifiable keys are not."
formal:
  - theorem: GOSNIZK.DLINCommit.theorem_4
    prove2me: a8f7269d-5787-4c80-94ab-a5418224f705
    covers: part
---

# Verifiable Type 1 pairing + DLIN ⇒ Zaps (non-interactive)

## Statement

If the [[decisional-diffie-hellman#dlin|decisional linear assumption]] holds in prime-order [[pairings#verifiable-type-1-pairing|symmetric bilinear groups]] whose description the verifier can check, every $\classNP$ language has a [[zero-knowledge-proof#non-interactive-zaps|non-interactive zap]]: a single-message, perfectly sound witness-indistinguishable proof with no setup. For Circuit-SAT a proof for a circuit $C$ has $O(\secpar |C|)$ bits — [[GOS06 - Non-interactive Zaps and New Techniques for NIZK|GOS06b]].

## Notes

- Non-interactive zaps were known before only under a derandomization assumption, the existence of hitting-set generators against co-nondeterministic circuits, which derandomizes two-message zaps ([[zap-and-co-nondeterministic-hsg-to-non-interactive-zap-bov03|Zap + HSG ⇒ Non-interactive zaps (BOV)]]) — [[GOS06 - Non-interactive Zaps and New Techniques for NIZK|GOS06b]], [[BOV03 - Derandomization in Cryptography|BOV03]].
- A non-interactive zap is a [[zero-knowledge-proof#zaps|zap]] whose prover ignores the verifier's first message ([[non-interactive-zap-to-zap|Non-interactive zap ⇒ Zap]]) — folklore.
- Two-message zaps follow from NIZK proofs in the common random string model: [[nizk-to-zap-dn00|NIZK ⇒ Zaps (Dwork–Naor)]] — [[DN00 - Zaps and Their Applications|DN00]].
- The same paper gives NIZK proofs for $\classNP$ in the common reference string model under DLIN: [[bdh-to-nizk-gro16|DLIN ⇒ NIZK]] — [[GOS06 - Non-interactive Zaps and New Techniques for NIZK|GOS06b]].
