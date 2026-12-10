---
type: reduction
status: draft
title: "SPR hash + PRF ⇒ Forward-secure signature, one per period (XMSS)"
aliases: []
id: red-same-width-spr-and-prf-to-one-per-period-forward-secure-signature-bh12
kind: implication
hypotheses: [same-width-spr-and-prf]
conclusion: one-per-period-forward-secure-signature
class: fully-black-box
model: standard
source:
  - "[[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]]"
security-loss: "Adv^fs1 ≤ 2^(2h+1)·Adv^prf(F_n; t′ + 2, 2 queries) + 2·max{(2^(h+log ℓ) − 1)·Adv^spr(H_n; t′), 2^h·(Adv^prf(F_n; t′ + ℓ, ℓ queries) + ℓ²w²κ^(w−1)/(1/κ − 2^(−n))·Adv^prf(F_n; t′, 2 queries))}, for forgers running in time t with one signature per period, tree height h = ⌈log₂(T + 1)⌉, ℓ W-OTS chains of Winternitz parameter w, κ the largest number of keys of F_n that collide on one input, and t′ = t + 2^h·t_Sign + t_Vf + t_Kg (BH12, end of the proof of Theorem 4); restricting the 2^h periods to the first T loses nothing"
rationale:
  class: "Forward-secure XMSS calls the hash family and the PRF only as oracles, and the reductions of BH12 and the restriction to the first T periods run any forger only as an oracle while embedding a second-preimage or PRF challenge."
---

# SPR hash + PRF ⇒ Forward-secure signature, one per period (XMSS)

## Statement

Forward-secure XMSS generates the seeds of its Winternitz one-time signing keys with the forward-secure PRG $\mathrm{FsGen}(\mathit{State}_{i-1}) = (f_{\mathit{State}_{i-1}}(0) \,\|\, f_{\mathit{State}_{i-1}}(1)) = (\mathit{State}_i \,\|\, \mathit{Out}_i)$, started from a uniform $\mathit{State}_0 \in \bits^n$, and its signing key holds the current state in place of the seed of the original XMSS — [[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]] (Section 4.2). With the function family $F_n = \{f_K : \bits^n \to \bits^n \mid K \in \bits^n\}$, the hash function family $\calH_n = \{h_K : \bits^{2n} \to \bits^n \mid K \in \bits^n\}$ and tree height $h$, it is forward secure over $2^h$ periods with at most one signing query per period if $\calH_n$ is second-preimage resistant and $F_n$ is pseudorandom — [[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]] (Section 2; Section 4.1, Definition 6; Section 4.2, Theorem 4, proved for $q = 1$ query per period in Claim 5). In that game an adversary that never breaks in receives the signing key of the last period, and only forgeries for earlier periods count, so it says nothing about forgeries for the last period — [[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]] (Section 4.1). A [[hash-function#same-width-spr-hash-and-prf|same-width SPR hash and PRF]] of width $n$ provides both families, $F_n$ being the restriction of its PRF to the $0$-padded copy of $\bits^n$ ([[compression-function-prf-to-length-preserving-prf|Compression-function PRF ⇒ Length-preserving PRF]]) — standard.

For every polynomially bounded $T = T(\secpar)$, forward-secure XMSS with $h = \lceil \log_2(T + 1) \rceil$, restricted to its first $T$ periods, is therefore [[forward-secure-signature#one-signature-per-period|forward-secure for one signature per period]], and its key generation, which computes a tree over $2^h \le 2T + 1$ leaves, is efficient — standard.

## Sketch

The game for one signature per period accepts a forgery for period $T$ from an adversary that never breaks in, and the extra period of the tree covers it: an adversary against the first $T$ periods is run inside BH12's game over all $2^h \ge T + 1$ periods, with the same signing queries and the same break-in, and if it ends period $T$ without breaking in, the simulation breaks in during period $T + 1$ and hands it $\bot$, so each forgery that wins the game for the first $T$ periods, being for a period at most $T$, also wins BH12's game.

## Notes

- The loss is polynomial in $2^h$: the term $2^{2h+1} \cdot \Adv^{\mathrm{prf}}$ comes from replacing the outputs of FsGen by uniform seeds, and the rest is the unforgeability bound of XMSS with uniform seeds — [[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]] (Section 4.2, Claim 5). As for the unforgeability theorem of [[hash-function-to-hash-based-signatures|SPR hash + PRF ⇒ Stateful DS (XMSS)]], the bound is negligible only when $\kappa^{w-1}/(1/\kappa - 2^{-n})$ is polynomially bounded, $\kappa$ being the largest number of keys of $F_n$ that collide on one input, and Theorem 4 states no bound on $\kappa$ — [[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]] (Section 4.2).
- The original XMSS keeps its seed in the signing key and is not forward secure, even for one signature per period ([[hash-function-to-hash-based-signatures|SPR hash + PRF ⇒ Stateful DS (XMSS)]]) — standard.
