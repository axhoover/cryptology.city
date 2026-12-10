---
type: reduction
status: draft
title: iO ⇒ Witness encryption
aliases: []
id: red-io-to-witness-encryption
kind: implication
hypotheses: [sampler-io]
conclusion: witness-encryption
class: fully-black-box
model: standard
source:
  - "[[GGHRSW13 - Candidate indistinguishability obfuscation and functional encryption for all circuits|GGHRSW13]]"
security-loss: "none: the reduction forwards the adversary's guess"
rationale:
  class: "Encryption obfuscates a fixed circuit through the obfuscator, used as an oracle, and the reduction runs any adversary against the witness encryption once as an oracle, as the distinguisher for the sampler that outputs the pair of circuits with the statement."
---

# iO ⇒ Witness encryption

## Statement

[[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]] yields [[witness-encryption|witness encryption]] for every $\classNP$ relation $\calR$: $\Enc(1^\secpar, x, m)$ outputs an obfuscation of the circuit $C_{x,m}(w) := m$ if $(x, w) \in \calR$ and $\bot$ otherwise, and $\Dec(c, w)$ runs the obfuscated circuit on $w$ — [[GGHRSW13 - Candidate indistinguishability obfuscation and functional encryption for all circuits|GGHRSW13]]. [[witness-encryption#soundness-security|Soundness security]] fixes a sequence of false statements $x$ and hands $x$ to the adversary, so the iO distinguisher needs $x$, which the sampler of the pair $(C_{x,0}, C_{x,1})$ passes on as auxiliary input; the game for a fixed pair of circuit families cannot supply it to a uniform distinguisher — standard.

## Sketch

For $x \notin L$, both $C_{x,0}$ and $C_{x,1}$ output $\bot$ on every input, so they are functionally equivalent circuits of the same size, and iO makes their obfuscations indistinguishable.

## Notes

- The first witness encryption scheme is built directly from multilinear maps: [[multilinear-maps-to-witness-encryption-ggsw13|MMap ⇒ WE]] — [[GGSW13 - Witness encryption and its applications|GGSW13]].
