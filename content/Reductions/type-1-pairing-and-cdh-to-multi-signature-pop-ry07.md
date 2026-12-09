---
type: reduction
status: draft
title: "co-CDH ⇒ Multi-signatures with proofs of possession"
aliases: []
id: red-type-1-pairing-and-cdh-to-multi-signature-pop-ry07
kind: implication
hypotheses: [co-cdh]
conclusion: multi-signature-pop
class: fully-black-box
model: rom
source:
  - "[[RY07 - The Power of Proofs-of-Possession Securing Multiparty Signatures against Rogue-Key Attacks|RY07]]"
security-loss: "factor $\\mathrm{e}(q_S+1)$ in advantage for $q_S$ signing queries"
rationale:
  class: "The construction is a fixed scheme using only group, hash and pairing operations, and the reduction runs the forger once as an oracle, programs both random oracles, and extracts a co-CDH solution from the forgery and the registered proofs of possession."
  model: "The reduction programs the signing hash to embed the challenge and answer signing queries, and the proof-of-possession hash so that each registered proof cancels its key's share of the forgery."
---

# co-CDH ⇒ Multi-signatures with proofs of possession

## Statement

Let $(\GG_1, \GG_2)$ be a bilinear group pair with $\GG_1 \ne \GG_2$, of prime order $p$, with pairing $e : \GG_1 \times \GG_2 \to \GG_T$, a generator $g_2$ of $\GG_2$ and an efficiently computable isomorphism $\psi : \GG_2 \to \GG_1$, in which [[co-computational-diffie-hellman|co-CDH]] is hard, and let $H_s, H_p : \bits^* \to \GG_1$ be random oracles. In Boldyreva's [[multi-signature|multisignature]], signer $i$ holds $x_i \getsr \ZZ_p$ with $\pk_i = g_2^{x_i}$ and sends the BLS signature $H_s(m)^{x_i}$, the multisignature is $\sigma = \prod_i H_s(m)^{x_i}$, and $\Vrfy$ accepts iff $e(H_s(m), \prod_i \pk_i) = e(\sigma, g_2)$. A key $\pk = g_2^x$ is registered with the proof of possession (POP) $\pi = H_p(\langle \pk \rangle)^x$, a BLS signature on the encoding $\langle \pk \rangle$ of the key under the separate hash $H_p$, which the certifying authority accepts iff $e(H_p(\langle \pk \rangle), \pk) = e(\pi, g_2)$. With this POP the scheme is unforgeable in the [[multi-signature#proof-of-possession-model|proof-of-possession model]]: a forger making $q_S$ signing queries has advantage at most $\mathrm{e}(q_S + 1)$ times, for Euler's number $\mathrm{e}$, the co-CDH advantage of a reduction running in time $t + O((q_H + q_P + v) t_E + t_e)$, where $t$ is the forger's running time, $q_H$ and $q_P$ count its queries to $H_s$ and $H_p$, its forgery is for at most $v$ keys, and $t_E$ and $t_e$ bound an exponentiation in $\GG_1$ and a pairing — [[RY07 - The Power of Proofs-of-Possession Securing Multiparty Signatures against Rogue-Key Attacks|RY07]], Theorem 4.1. The scheme is perfectly correct, since $e(\prod_i H_s(m)^{x_i}, g_2) = e(H_s(m), g_2)^{\sum_i x_i} = e(H_s(m), \prod_i \pk_i)$ — standard.

## Notes

- The POP needs its own hash. With the POP of the PKCS#10 and RFC 4210/4211 registration protocols, a signature on $\langle \pk \rangle$ under the signing hash $H$, a forger given the honest key $\pk^* = g_2^{x^*}$ sets $\pk = g_2^s / \pk^*$, opens a signing session on $\{\pk^*\}$ for the message $\langle \pk \rangle$ to get $H(\langle \pk \rangle)^{x^*}$, registers $\pk$ with $\pi = H(\langle \pk \rangle)^s / H(\langle \pk \rangle)^{x^*}$, and outputs the forgery $H(m)^s$ on any $m \ne \langle \pk \rangle$ for $\{\pk^*, \pk\}$ — [[RY07 - The Power of Proofs-of-Possession Securing Multiparty Signatures against Rogue-Key Attacks|RY07]].
- The theorem also holds when the certifying authority sends a random challenge and the POP is a signature on it under $H_p$; signing the challenge under the signing hash falls to the analogous attack — [[RY07 - The Power of Proofs-of-Possession Securing Multiparty Signatures against Rogue-Key Attacks|RY07]].
- RY07 state the theorem for $\GG_1 \ne \GG_2$ and note that co-CDH in the symmetric setting is CDH — [[RY07 - The Power of Proofs-of-Possession Securing Multiparty Signatures against Rogue-Key Attacks|RY07]]. Their proof uses $\psi$ only to map $g_2$ and public keys into $\GG_1$, which the identity does when $\GG_1 = \GG_2$, so the theorem covers Boldyreva's scheme over a [[pairings#type-1|symmetric pairing]] with CDH hard — standard.
- Simple POPs also give security for the multisignature of Lu, Ostrovsky, Sahai, Shacham and Waters and for a two-user [[ring-signature|ring signature]] of Bender, Katz and Morselli — [[RY07 - The Power of Proofs-of-Possession Securing Multiparty Signatures against Rogue-Key Attacks|RY07]].
- Boldyreva's scheme was first proved secure under the stronger requirement that each key be registered with its secret key ([[type-1-pairing-and-cdh-to-multi-signature-kosk-bol03|Type 1 pairing + CDH ⇒ Multi-signatures in the KOSK model (Boldyreva)]]) — [[Bol03 - Threshold Signatures, Multisignatures and Blind Signatures Based on the Gap-Diffie-Hellman-Group Signature Scheme|Bol03]].
