---
type: reduction
status: draft
title: "Factoring ⇒ Forward-secure signature (Bellare–Miner)"
aliases: []
id: red-factoring-blum-integers-to-forward-secure-signature-bm99
kind: implication
hypotheses: [factoring-blum-integers]
conclusion: forward-secure-signature
class: fully-black-box
model: rom
source:
  - "[[BM99 - A Forward-Secure Digital Signature Scheme|BM99]]"
via:
  - "[[fiat-shamir-heuristic|Fiat–Shamir]]"
security-loss: "factor $q_H (T+1)$ and a square root: a forger running in time $t$ with $q_S$ signing queries, in an experiment making $q_H$ random-oracle queries in all, has advantage at most $q_H (T+1) \\left(2^{-\\ell} + \\sqrt{2 \\ell T \\varepsilon}\\right) + 4 q_S q_H / 2^k$, where $\\varepsilon$ is the maximum probability of factoring a random $k$-bit Blum integer in time $2t + O(k^3 + k^2 \\ell \\log T)$"
rationale:
  class: "The scheme uses only arithmetic modulo the sampled Blum integer, and the reduction runs the forger only as an oracle, programming the random oracle and rewinding the forger to two signatures with different challenges for one commitment to factor N."
  model: "The hash function that derives the Fiat-Shamir challenge from the commitment, the period and the message is modelled as a random oracle."
---

# Factoring ⇒ Forward-secure signature (Bellare–Miner)

## Statement

If [[factoring#factoring-blum-integers|factoring Blum integers]] is hard, then for every polynomially bounded $T$ the Bellare–Miner scheme with $\ell = \omega(\log \secpar)$ key components (and $\ell$-bit challenges) is a [[forward-secure-signature|forward-secure signature]] scheme with $T$ periods in the [[random-oracle-model|random-oracle model]] — [[BM99 - A Forward-Secure Digital Signature Scheme|BM99]] (Theorem 4.2). The scheme is a Fiat–Shamir-type scheme modulo a Blum integer $N$: the secret key is a vector of $\ell$ elements of $\ZZ_N^*$, and $\mathsf{Update}$ squares each component, so the key of period $i$ determines the keys of all later periods, while computing an earlier one requires square roots modulo $N$ — [[BM99 - A Forward-Secure Digital Signature Scheme|BM99]]. Honest signatures satisfy its verification equation in every period, so it is perfectly correct, and the random oracle $H : \bits^* \to \bits^\ell$ hashes the message, so it signs bit strings — [[BM99 - A Forward-Secure Digital Signature Scheme|BM99]] (Proposition 4.1, Figure 2).

## Sketch

The scheme is the Fiat–Shamir transform of a forward-secure identification scheme, and a forger yields an impersonator for it that guesses the break-in period and the random-oracle query of the forgery, programs the oracle there with the verifier's challenge, and answers signing queries by honest-verifier zero-knowledge simulation, programming the oracle at each simulated commitment — [[BM99 - A Forward-Secure Digital Signature Scheme|BM99]] (Section 6, Lemma 6.1). The factoring algorithm picks $v = w^2$ for random $w \in \ZZ_N^*$, sets the public key so that a guessed key component at a guessed period is a square root of $v$, runs the impersonator with fixed coins on two challenges for one commitment, and, when they differ in that component, extracts a square root $x$ of $v$; $x \neq \pm w$ with probability $\tfrac12$, and then $\gcd(w - x, N)$ is a nontrivial factor of $N$ — [[BM99 - A Forward-Secure Digital Signature Scheme|BM99]] (Lemma 5.1).

## Notes

- The Fiat–Shamir characterization of signature security by passive impersonation security of the identification scheme ([[id-and-rom-to-ds|ID ⇒ DS]]) carries over to forward security, for key-evolving identification schemes — [[AABN02 - From Identification to Signatures via the Fiat-Shamir Transform Minimizing Assumptions for Security and Forward-Security|AABN02]].
