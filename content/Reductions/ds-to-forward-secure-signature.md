---
type: reduction
status: draft
title: "DS ⇔ Forward-secure signature"
aliases: []
id: red-ds-to-forward-secure-signature
kind: equivalence
hypotheses: [ds]
conclusion: forward-secure-signature
class: fully-black-box
model: standard
source: folklore
security-loss: "a factor T from guessing the forgery period, from DS to forward-secure signature; none in the other direction"
rationale:
  class: "Both constructions call the given scheme's algorithms only as oracles, and both reductions run the adversary only as an oracle."
---

# DS ⇔ Forward-secure signature

## Statement

[[digital-signature#existential-unforgeability|EUF-CMA-secure]] [[digital-signature|signature schemes]] exist if and only if, for every polynomially bounded $T = T(\secpar) \ge 2$, [[forward-secure-signature|forward-secure signature]] schemes with $T$ periods exist — folklore. From a signature scheme $\DS = (\KeyGen, \Sign, \Vrfy)$: the key-evolving $\KeyGen(1^\secpar, T)$ samples independent key pairs $(\sk^{(t)}, \vk^{(t)}) \gets \KeyGen(1^\secpar)$ for $t \in [T]$ and outputs $\vk = (\vk^{(1)}, \ldots, \vk^{(T)})$ and $\sk_1 = (\sk^{(1)}, \ldots, \sk^{(T)})$; $\mathsf{Update}$ deletes the first remaining key, so that $\sk_i = (\sk^{(i)}, \ldots, \sk^{(T)})$; period $i$ signs with $\sk^{(i)}$ and verifies with $\vk^{(i)}$. If $\DS$ is EUF-CMA-secure, the resulting scheme $\mathsf{FSS}$ is forward-secure: for all efficient $\calA$ there is an efficient $\calB$ with $\Adv^{\mathrm{fs}}_{\mathsf{FSS},\calA}(\secpar, T) \le T \cdot \Adv^{\eufcma}_{\DS,\calB}(\secpar)$. Conversely, the period-$1$ algorithms $\KeyGen(1^\secpar, T)$, $\Sign(\sk_1, 1, \cdot)$ and $\Vrfy(\vk, 1, \cdot, \cdot)$ of a forward-secure scheme with $T \ge 2$ periods form an EUF-CMA-secure signature scheme. The converse keeps the message space and the correctness of period $1$. The construction from $\DS$ keeps the message space of $\DS$ and carries its $(1-\negl(\secpar))$-correctness over to every period when that message space depends on $\secpar$ only. When it depends on the verification key, the periods would have different message spaces, so $\KeyGen(1^\secpar, T)$ also runs, on each $\vk^{(t)}$, the efficient algorithm that outputs two distinct messages $m^{(t)}_0 \ne m^{(t)}_1$, adds them to $\vk$ and to every signing key, and period $i$ signs one bit $b$ as $m^{(i)}_b$. That scheme is $(1-\negl(\secpar))$-correct in every period because $\DS$ is correct for the messages so computed, and a forgery on an unqueried bit $b$ for period $i$ is a forgery for $\DS$ on $m^{(i)}_b$, never queried in period $i$ because $m^{(i)}_{1-b} \ne m^{(i)}_b$; the reduction computes $m^{(j^*)}_0, m^{(j^*)}_1$ from the challenge key itself — standard.

## Sketch

A forward-security adversary that forges for period $j^*$ gives an EUF-CMA forger: guess $j^* \in [T]$, embed the challenge verification key as $\vk^{(j^*)}$, answer period-$j^*$ signing queries with the signing oracle, and at the break-in in period $i > j^*$ hand over $\sk_i$, which contains no key of index $j^*$; the guess is right with probability $1/T$. Conversely, an EUF-CMA forger is run in period $1$, after which the reduction updates once, breaks in during period $2$, and outputs the forger's message and signature for period $1$.

## Notes

- [[BM99 - A Forward-Secure Digital Signature Scheme|BM99]] describe this construction and say that it provides forward security, with keys that grow linearly in $T$ (Section 3.1). They also describe, informally and without proofs, generic constructions from any signature scheme with smaller keys (Sections 3.2–3.4), among them a binary certification tree with $T = 2^\tau$ leaves at depth $\tau$, whose secret keys and signatures grow linearly in $\log T$ and whose verification key has fixed size (Section 3.4); [[Kra00 - Simple Forward-Secure Signatures From Any Signature Scheme|Kra00]] gives another generic construction; [[MMM02 - Efficient Generic Forward-Secure Signatures with an Unbounded Number Of Time Periods|MMM02]] give efficient generic constructions in which $T$ need not be fixed at key generation.
