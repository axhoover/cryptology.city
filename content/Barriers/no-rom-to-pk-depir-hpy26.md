---
type: barrier
status: draft
title: "No oracle-free-encoding reduction from ROM to public-key DEPIR with a sublinear key"
aliases: []
id: bar-rom-to-pk-depir-hpy26
hypotheses: [rom]
conclusion: pk-depir-sublinear-key
class: unstated
consequences:
  - kind: contradiction
    target: ""
    class: unstated
strength: unconditional
source:
  - "[[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]]"
rationale:
  class: "HPY26 rule out constructions whose key generation and database encoding make no oracle queries, a restriction on the construction that the vocabulary has no class for."
  formal: "Proved for schemes with a cryptographic oracle whose key generation and database encoding make no oracle queries, with privacy required only against adversaries making as many oracle queries as the honest server. A family that is $\\varepsilon$-correct for $k$ queries with an $s$-bit key, $s = \\omega(\\log(n + \\ell))$, $27s \\le k \\le 0.19n$, $\\varepsilon \\ge 2^{4-s}$ and server views of $o(n)$ bits is not $\\delta$-private for $\\delta \\le \\varepsilon/3$; and for large $n$ no scheme with an empty key that is $9/10$-correct with a server view of fewer than $n/100$ bits is $1/20$-private. Virtual black-box obfuscation is not modelled separately from the oracle."
formal:
  - theorem: PIRLB.main
    prove2me: fc0d1529-2915-52aa-b6cb-afa53b2769a0
    covers: part
  - theorem: PIRLB.no_depir
    prove2me: 92f6bc1a-672e-5cb0-90ab-d8d05481bd50
  - theorem: PIRLB.no_pir
    prove2me: da618454-2264-5768-8308-7618483c5dc8
  - theorem: PIRLB.no_pir_comm
    prove2me: 087822f0-9e1f-5fb7-8312-c19122e5194d
  - theorem: PIRLB.no_pir_perfect
    prove2me: 18f57b38-2f5e-5f2b-acfa-2d89a279a931
  - theorem: PIRLB.compress
    prove2me: a09e8076-1b30-50a0-9c77-e3675d26f0d3
  - theorem: PIRLB.compress_perfect
    prove2me: c4b49f25-050c-5f9e-99e8-1c2ca5d026d7
  - theorem: PIRLB.guess_hint
    prove2me: 3e06f761-251d-5021-ad3d-06b555eab514
  - theorem: PIRLB.subkey_bound
    prove2me: 33a110b2-c992-5a8d-841b-b788c2574882
  - theorem: PIRLB.dual_pir_bound
    prove2me: ac78bc36-9780-5ca2-98bf-c16bc9ad6766
  - theorem: PIRLB.index_bound
    prove2me: 8958cd12-d1dd-5e12-b233-b8fbb7f7b853
---

# No oracle-free-encoding reduction from ROM to public-key DEPIR with a sublinear key

## Statement

Cryptography used only as a black box, [[random-oracle-model|random oracles]] and virtual black-box obfuscation included, gives no [public-key DEPIR with a sublinear key](doubly-efficient-pir#pk-depir-with-a-sublinear-key), whose key and query-time communication and computation are each at most $p(\secpar) \cdot n^c$ for a polynomial $p$ and a constant $c < 1$, in which key generation and the encoding of the database make no queries to the cryptographic oracle; HPY26 state it for public keys of length $o(n)$ and sublinear query computation, and do not rule out public keys of length $\Omega(n)$ — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]]. An [[doubly-efficient-pir#unkeyed-depir|unkeyed DEPIR]] whose query-time communication and computation are at most $p(\secpar) \cdot n^c$ is a public-key DEPIR with a sublinear key, its key being empty, so black-box cryptography gives no such unkeyed DEPIR with oracle-free encoding either.

## Notes

- The bound does not cover [[doubly-efficient-pir#secret-key-depir|secret-key DEPIR]], whose encoding may depend on client-private state — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]]. [[no-owf-to-passive-sk-depir-lmw25|LMW25's bound]] restricts the online protocol (two rounds, passive server) and the key, which is sampled by $\KeyGen(1^\secpar)$ before the database is encoded, and allows any encoding, while this one allows any online protocol and requires an oracle-free encoding, so neither implies the other — [[LMW25 - Black Box Crypto is Useless for Doubly Efficient PIR|LMW25]], [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]].
- HPY26 derive the public-key bound from the unkeyed one: the oracle-free encoding outputs the public key together with the encoded database, which the client reads in an additional round, at a cost of $o(n)$ communication when the public key has length $o(n)$ (§4.5). Theorem 4.15 rules out $\varepsilon$-correct, $\delta$-private schemes, for $\varepsilon \ge 9/10$ and $\delta \le 1/20$, against computationally unbounded adversaries making $\poly(\secpar)$ oracle queries, with query computation $t = o(n)$; the proof takes $t < n/100$ and $n = \poly(\secpar)$ — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]].
- Unkeyed DEPIR exists under [Ring-LWE with quasi-polynomial approximation factors](learning-with-errors#ring-lwe-with-quasi-polynomial-approximation-factors) ([[lwe-to-depir-lmw23|Ring-LWE with quasi-polynomial factors ⇒ Unkeyed DEPIR]]) — [[LMW23 - Doubly Efficient Private Information Retrieval and Fully Homomorphic RAM Computation from Ring LWE|LMW23]].
- Black-box cryptography is modeled as a crypto oracle: a stateless, deterministic polynomial-time machine with oracle access to a secret random function, which can implement public-key fully homomorphic encryption with keys of polynomial size — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]], following [[LMW25 - Black Box Crypto is Useless for Doubly Efficient PIR|LMW25]]. The online protocol is unrestricted.
- For PIR with client preprocessing, a client storing $s$ bits needs $\Omega(n/s)$ amortized online computation over $k = \Omega(s)$ queries in the same black-box setting — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]].
