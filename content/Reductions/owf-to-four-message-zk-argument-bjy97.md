---
type: reduction
status: draft
title: "OWF ⇒ Four-message ZK arguments for NP"
aliases: []
id: red-owf-to-four-message-zk-argument-bjy97
kind: implication
hypotheses: [owf]
conclusion: four-message-zk-argument
class: free
model: standard
source:
  - "[[BJY97 - Round-Optimal Zero-Knowledge Arguments Based on any One-Way Function|BJY97]]"
security-loss: ""
rationale:
  class: "The protocol runs zero-knowledge arguments on Cook–Levin formulas stating that the verifier's images have preimages under the one-way function, NP statements about the function's circuit, so the construction uses the function's code."
---

# OWF ⇒ Four-message ZK arguments for NP

## Statement

If [[hash-function#preimage-resistance-one-wayness|one-way functions]] exist, every language in $\classNP$ has a four-message computational [[zero-knowledge-proof#four-message-zero-knowledge-arguments|zero-knowledge argument]] with negligible soundness error that is also a computational proof of knowledge with negligible knowledge error; its zero knowledge is black-box, with one expected-polynomial-time simulator that uses every polynomial-time cheating verifier only as an oracle — [[BJY97 - Round-Optimal Zero-Knowledge Arguments Based on any One-Way Function|BJY97]] (Theorem 1.1, Definition 2.6). Four-message zero-knowledge arguments for $\classNP$ were known before only from stronger assumptions — [[FS89 - Zero Knowledge Proofs of Knowledge in Two Rounds|FS89]].

## Notes

- Four rounds and one-way functions are each necessary for negligible-error zero-knowledge arguments for $\classNP$ — [[BJY97 - Round-Optimal Zero-Knowledge Arguments Based on any One-Way Function|BJY97]]; the round bound holds for black-box simulation, since three-message black-box zero knowledge exists only for languages in $\classBPP$ ([[bb-zk-three-message-to-bpp-gk96|Three-message black-box ZK ⊆ BPP]]) — [[GK96 - On the Composition of Zero-Knowledge Proof Systems|GK96a]].
- The protocol is for SAT, on an input formula $\varphi$ of size $n$ and with $f$ the one-way function: the verifier sends images $y_{i,j} = f(x_{i,j})$ of uniform $x_{i,j} \in \bits^n$ for $1 \le i \le n$ and $j \in \bits$, the prover picks bits $b_1, \ldots, b_n$, and the verifier reveals the preimages $x_{i,b_i}$; interleaved with these messages, $n$ parallel runs of a commitment-based atomic zero-knowledge argument with error $1/2$ prove $\varphi \vee \bigvee_i \Phi_{i,1-b_i}$, where $\Phi_{i,j}$ is a Cook–Levin formula satisfiable iff $y_{i,j}$ has a preimage under $f$. The construction thus uses the code of $f$ — [[BJY97 - Round-Optimal Zero-Knowledge Arguments Based on any One-Way Function|BJY97]] (Sections 3.2, 3.4 and 4.1). A fully black-box construction from every one-way function would give $\classcoNP \subseteq \classMA$ ([[no-owf-to-four-message-zk-argument-hpv20|No fully-black-box reduction from OWF to four-message ZK arguments]]) — [[HPV20 - Which Languages Have 4-Round Fully Black-Box Zero-Knowledge Arguments from One-Way Functions|HPV20]].
- Fully black-box four-message arguments follow from injective one-way functions ([[injective-one-way-function-to-four-message-zk-argument-hv18|Injective OWF ⇒ Four-message ZK arguments for NP (fully black-box)]]) — [[HV18 - Round-Optimal Fully Black-Box Zero-Knowledge Arguments from One-Way Permutations|HV18]], [[KOS18 - Round Optimal Black-Box Commit-and-Prove|KOS18]].
