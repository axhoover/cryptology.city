---
type: barrier
status: draft
title: "No reduction from authenticated channels to fair coin flipping"
aliases: []
id: bar-authenticated-channels-to-fair-coin-flipping-cle86
hypotheses: [authenticated-channels]
conclusion: fair-coin-flipping
class: free
consequences:
  - kind: contradiction
    target: ""
    class: free
strength: unconditional
source:
  - "[[Cle86 - Limits on the security of coin flips when half the processors are faulty|Cle86]]"
rationale:
  class: "Cleve's fail-stop adversary breaks every coin-flipping protocol over authenticated channels whatever its assumptions or proof, so every reduction is ruled out."
  formal: "Proved for two-party protocols of $r \\ge 1$ messages whose honest parties always output the same bit: one of $4r-1$ fail-stop attacks, fixed before the protocol and evaluating only the protocol's own functions, biases the other party's output by at least $1/(8r-2)$; the biases of the $4r-1$ attacks sum to at least $1/2$. Protocols whose honest parties may disagree are not covered."
formal:
  - theorem: CityCoin.cleve
    prove2me: ff3863a9-b01c-51ce-bd49-1bd7bbe41cf3
    covers: part
  - theorem: CityCoin.cleve_sum
    prove2me: a33ca326-0e28-5e40-9c77-879ac8c04527
  - theorem: CityFair.cleve_hyb
    prove2me: 16b62e1c-1162-50d7-af30-24ad3537792e
---

# No reduction from authenticated channels to fair coin flipping

## Statement

No two-party [[coin-flipping|coin-flipping]] protocol over an [[interactive-protocol#authenticated-channels|authenticated channel]] without setup has negligible bias: for every $r$-round protocol an efficient fail-stop adversary, which runs the protocol honestly and only chooses when to abort, biases the honest party's output by $\Omega(1/r)$ — [[Cle86 - Limits on the security of coin flips when half the processors are faulty|Cle86]]. The adversary runs only the protocol's own code, so the bound holds whatever hardness assumption the protocol relies on, and no reduction of any kind builds [[coin-flipping#fair-coin-flipping|fair coin flipping]] from authenticated channels.

## Notes

- The bound is tight: given [[oblivious-transfer|OT]], for every $r$ there is an $r$-round protocol with bias $O(1/r)$ ([[ot-to-optimally-fair-coin-flipping-mns09|OT ⇒ optimally fair coin flipping]]) — [[MNS09 - An Optimally Fair Coin Toss|MNS09]].
- The same attack rules out completely fair two-party computation of Boolean XOR ([[no-authenticated-channels-to-fair-mpc-cle86|no reduction from authenticated channels to fair MPC]]) — [[Cle86 - Limits on the security of coin flips when half the processors are faulty|Cle86]].
