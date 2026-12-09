---
type: reduction
status: draft
title: Linear-only encryption ⇒ Designated-verifier SNARG
aliases: []
id: red-linear-only-encryption-to-designated-verifier-snarg-bciop13
kind: implication
hypotheses: [linear-only-encryption]
conclusion: designated-verifier-snarg
class: unstated
model: crs
source:
  - "[[BCIOP13 - Succinct Non-interactive Arguments via Linear Interactive Proofs|BCIOP13]]"
security-loss: ""
rationale:
  model: "The verifier generates the reference string, encrypted LIP queries, in a preprocessing phase and keeps the decryption key."
---

# Linear-only encryption ⇒ Designated-verifier SNARG

## Statement

$\classNP$ has two-message linear interactive proofs (LIPs), in which the honest prover's answer is an affine function of the verifier's message, obtained by general transformations from linear PCPs and from traditional PCPs — [[BCIOP13 - Succinct Non-interactive Arguments via Linear Interactive Proofs|BCIOP13]]. If a [[linear-only-encryption|linear-only encryption]] scheme over a field of super-polynomial size exists, encrypting the LIP verifier's message in the reference string, letting the prover answer homomorphically, and letting the verifier decrypt and run the LIP decision gives a [[succinct-argument#designated-verifier-snargs|designated-verifier preprocessing SNARG]] for $\classNP$ whose proof is a constant number of ciphertexts — [[BCIOP13 - Succinct Non-interactive Arguments via Linear Interactive Proofs|BCIOP13]]. By the correctness of the encryption scheme, decrypting the homomorphically evaluated answer gives the honest LIP answer, so completeness follows from that of the LIP — standard. BCIOP13 base security more generally on forms of linear targeted malleability, implied by earlier knowledge assumptions, obtain SNARGs of knowledge, and obtain publicly verifiable SNARGs from LIPs with degree-bounded verifiers — [[BCIOP13 - Succinct Non-interactive Arguments via Linear Interactive Proofs|BCIOP13]].

## Sketch

$\Setup(1^\secpar, C)$ samples the query $\vec q \in \FF_p^m$ and decision state $u$ of a LIP for $C$ over $\FF_p$ whose prover sends $k$ field elements, and outputs $\crs = (\pk, \Enc(\pk, q_1), \ldots, \Enc(\pk, q_m))$ and $\tau = (\sk, u)$; the prover evaluates its affine answer homomorphically, and the verifier decrypts the $k$ answer ciphertexts and runs the LIP decision — [[BCIOP13 - Succinct Non-interactive Arguments via Linear Interactive Proofs|BCIOP13]]. Let $\Vrfy$ reject if an answer decrypts to $\bot$, fix a false $x$ before $\Setup$ runs and an efficient prover $\tilde P$ with coins $\rho$, let $\calA$ draw $i \getsr [k]$ from its own coins, run $\tilde P(\crs; \rho)$ and output the $i$-th ciphertext, and let $(\vec\pi_i, b_i) \gets \calE_\calA(\crs, (\rho, i))$: since $\vec q$ is sampled independently of $\pk$ and of $\rho$, the probability that $\Vrfy$ accepts while some answer decrypts to a value other than $\langle \vec\pi_i, \vec q \rangle + b_i$ is at most $k$ times the linear-only advantage of $\calA$ at a maximizing fixed $\vec a \in \FF_p^m$, which is negligible because the definition covers that $\vec a$ at every $\secpar$. A distinguisher that samples $(\vec q, u)$, receives $\pk$ and encryptions of $\vec q$ or of $\vec 0$, runs $\tilde P$ on coins $\rho$ and $\calE_\calA$ on $(\rho, i)$ for each $i \in [k]$, and outputs the LIP decision on $x$ for the answers $(\langle \vec\pi_i, \vec q \rangle + b_i)_{i \in [k]}$ outputs $1$ with probability at least $\Pr[\Vrfy(\tau, x, \tilde P(\crs)) = 1] - \negl(\secpar)$ in the first case and at most the LIP's soundness error $\varepsilon$ against affine provers in the second, where the extracted strategy is independent of $(\vec q, u)$, so by CPA security and a hybrid over the $m$ ciphertexts $\Pr[\Vrfy(\tau, x, \tilde P(\crs)) = 1] \le \varepsilon + \negl(\secpar)$ — standard.

## Notes

- Soundness uses linear-only extraction only on plaintexts sampled independently of $\pk$, by an extractor that sees the prover's input and coins. The CPA distinguisher hard-wires $x$, so soundness for every false $x$ uses CPA security against [[uniform-and-non-uniform-adversaries#non-uniform-adversaries|non-uniform adversaries]]; from non-uniform linear-only and CPA security the argument gives soundness against non-uniform provers — standard.
- The reference string consists of encryptions of the LIP queries, and for some LIPs the proof is a single ciphertext — [[BCIOP13 - Succinct Non-interactive Arguments via Linear Interactive Proofs|BCIOP13]].
- The approach goes back to arguments compiled from linear PCPs, exponentially long PCPs described by a linear function $\pi : \FF^n \to \FF$: with any homomorphic encryption scheme, the verifier sends $O(n)$ encrypted field elements and receives $O(1)$ ciphertexts — [[IKO07 - Efficient Arguments without Short PCPs|IKO07]].
- The vector variant, with a lattice-based candidate, is [[linear-only-vector-encryption-to-designated-verifier-snarg-bisw17|Linear-only vector encryption ⇒ Designated-verifier SNARG]] — [[BISW17 - Lattice-Based SNARGs and Their Application to More Efficient Obfuscation|BISW17]].
- Two-move LIPs cannot have a linear decision procedure, so generic bilinear-group SNARGs cannot have single-element proofs, answering a question of BCIOP13 — [[Gro16 - On the Size of Pairing-based Non-interactive Arguments|Gro16]].
