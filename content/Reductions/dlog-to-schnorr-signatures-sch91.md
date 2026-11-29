---
type: reduction
status: draft
title: "DLOG ⇒ Schnorr identification protocol"
aliases: []
id: red-dlog-to-schnorr-signatures-sch91
kind: implication
hypotheses: [prime-order-dlog]
conclusion: schnorr-identification-protocol
class: fully-black-box
model: standard
source:
  - "[[Sch91 - Efficient signature generation by smart cards|Sch91]]"
security-loss: "DLOG success $\\ge (\\varepsilon - 1/|C|)^2$ for impersonation success $\\varepsilon \\ge 1/|C|$"
rationale:
  class: "One fixed protocol uses only the group operation, and the reduction runs the impersonator only as an oracle, rewinding it to two accepting transcripts with a common commitment."
  formal: "Proved for a fixed group of prime order p and any nonempty challenge space C: a passive impersonator that sees n honest transcripts and succeeds with probability ε ≥ 1/|C| yields DLOG advantage at least (ε − 1/|C|)²."
formal:
  - theorem: CryptologyCity.schnorr_passive_security
    prove2me: 73015a2a-8613-5846-b2c2-e7d878869842
    covers: statement
  - theorem: CryptologyCity.schnorr_reset
    prove2me: 8d7d854d-8d83-48c2-8d7e-eed7697179ee
  - theorem: CryptologyCity.schnorr_special_soundness
    prove2me: 4b754b36-5e00-5b17-b992-58666f85b759
  - theorem: CryptologyCity.schnorr_hvzk
    prove2me: 933b8658-1272-56a0-b125-eaca7517b02d
---

# DLOG ⇒ Schnorr identification protocol

## Statement

The [[identification-scheme#schnorr-identification-protocol|Schnorr identification protocol]] is a three-move sigma protocol for knowledge of $x = \log_g h$ in a group of prime order $p$: the prover sends $a = g^r$ for $r \getsr \ZZ_p$, receives a uniform challenge $e$ from a challenge space $C \subseteq \ZZ_p$ with $1/|C|$ negligible, and replies $z = r + ex \bmod p$; the verifier accepts iff $g^z = a h^e$. It is special sound and perfectly honest-verifier zero-knowledge unconditionally, and secure against impersonation under passive attack if [[discrete-logarithm#dlog-in-prime-order-groups|DLOG]] is hard in the group — [[Sch91 - Efficient signature generation by smart cards|Sch91]].

## Sketch

Rewinding an impersonator to two accepting transcripts $(a, e, z)$, $(a, e', z')$ with $e \neq e'$ yields $x = (z - z')/(e - e') \bmod p$; eavesdropped transcripts are simulated by sampling $z, e$ uniformly and setting $a = g^z h^{-e}$, which reproduces the honest distribution exactly.

## Notes

- By the Reset Lemma, a passive impersonator with success probability $\varepsilon \ge 1/|C|$ yields a DLOG solver with success probability at least $(\varepsilon - 1/|C|)^2$ — [[BP02 - GQ and Schnorr Identification Schemes Proofs of Security against Impersonation under Active and Concurrent Attacks|BP02]].
- Security against active and concurrent impersonation holds under the [[discrete-logarithm#one-more-discrete-logarithm|one-more discrete logarithm]] assumption ([[omdl-to-concurrent-schnorr-identification-bp02|OMDL ⇒ Schnorr identification under concurrent attack]]) — [[BP02 - GQ and Schnorr Identification Schemes Proofs of Security against Impersonation under Active and Concurrent Attacks|BP02]].
- If DLOG is 2-moment hard, meaning that every algorithm's success probability is bounded in terms of the second moment of its running time, as in the generic group model, then every $t$-time passive impersonator succeeds with probability at most $(t^2/p)^{2/3}$, against $(t^2/p)^{1/2}$ from earlier proofs — [[RS21 - Tighter Security for Schnorr Identification and Signatures A High-Moment Forking Lemma for Sigma-Protocols|RS21]].
