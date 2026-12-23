---
type: primitive
status: stub
aliases:
  - iO
  - Indistinguishability Obfuscation
title: Indistinguishability Obfuscation
id: io
variants:
  virtual-black-box-obfuscation: "#virtual-black-box-obfuscation-vbb"
  differing-inputs-obfuscation: "#differing-inputs-obfuscation-dio"
  subexponential-io: "#sub-exponentially-secure-io"
  statistical-io: "#statistical-io"
  post-quantum-io: "#post-quantum-io"
  sampler-io: "#io-for-sampled-circuit-pairs"
  negligible-error-io: "#io-with-negligible-correctness-error"
---

# Indistinguishability Obfuscation

_Indistinguishability obfuscation (iO)_ is a form of program obfuscation in which the obfuscated programs for any two functionally equivalent circuits are computationally indistinguishable. It is considered a "universal" cryptographic primitive: combined with [[hash-function|one-way functions]], iO implies a vast number of cryptographic primitives. The first candidate construction was given by Garg, Gentry, Halevi, Raykova, Sahai, and Waters ([[mmap-to-io-gghrsw13|MMap + Leveled FHE ⇒ iO]]) — [[GGHRSW13 - Candidate indistinguishability obfuscation and functional encryption for all circuits|GGHRSW13]]; the first construction from well-founded assumptions was given by Jain, Lin, and Sahai ([[ddh-and-lpn-and-lwe-and-nc1-prg-to-io-jls21|Sub-exponential SXDH + LWE + LPN + NC0-PRG ⇒ iO]]) — [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]].

## Syntax

An _indistinguishability obfuscator_ $i\calO$ is an efficient randomized algorithm such that:

- $i\calO(1^\secpar, C) \to \tilde{C}$, takes a circuit $C$ and outputs an obfuscated circuit $\tilde{C}$,
- $\tilde{C}(x) = C(x)$ for all inputs $x$ (functionality preservation).

## Properties

### Correctness

For all $\secpar \in \NN$, circuits $C$, and inputs $x$: $i\calO(1^\secpar, C)(x) = C(x)$ with probability 1.

### Indistinguishability

For every polynomial $s$, every pair of circuit families $\{C_{0,\secpar}\}_{\secpar}, \{C_{1,\secpar}\}_{\secpar}$ with $|C_{0,\secpar}| = |C_{1,\secpar}| \le s(\secpar)$ and $C_{0,\secpar}(x) = C_{1,\secpar}(x)$ for all $x$, and all efficient adversaries $\calA$,

$$
\Adv^{i\calO}_{\calA}(\secpar) := \left|2\Pr\!\left[\calA(i\calO(1^\secpar, C_{b,\secpar})) = b\right] - 1\right|
$$

is negligible, where $b \getsr \bits$ — [[GGHRSW13 - Candidate indistinguishability obfuscation and functional encryption for all circuits|GGHRSW13]]. The circuits grow with $\secpar$: for one fixed pair, the obfuscator that outputs a canonical truth table once $\secpar$ exceeds the pair's truth-table size, and the circuit itself before, has advantage eventually $0$ yet hides nothing — standard.

# Variations

## iO for sampled circuit pairs

A sampler $\calS$ outputs two circuits and auxiliary information $\sigma$, and a distinguisher $\calA$ receives $\sigma$ with an obfuscation of one of the circuits.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{samp}}_{i\calO,\calS,\calA}(\secpar)$}
\begin{algorithmic}
\State $(C_0, C_1, \sigma) \gets \calS(1^\secpar)$; $b \getsr \bits$
\State $b' \gets \calA(\sigma, i\calO(1^\secpar, C_b))$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

An obfuscator $i\calO$ is **secure for sampled pairs** if for every non-uniform PPT $\calS$ with

$$
\Pr\!\left[|C_0| = |C_1| \text{ and } C_0(x) = C_1(x) \text{ for all } x\right] \ge 1 - \negl(\secpar)
$$

over $(C_0, C_1, \sigma) \gets \calS(1^\secpar)$, and for every non-uniform PPT $\calA$,

$$
\Adv^{\mathrm{samp}}_{i\calO,\calS,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{samp}}_{i\calO,\calS,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. As an object, iO for sampled circuit pairs denotes a [[#Correctness|correct]] obfuscator that is secure for sampled pairs.

Security for sampled pairs is equivalent to [[#Indistinguishability|indistinguishability]] against non-uniform adversaries. The sampler that outputs a hard-wired pair of circuit families with empty $\sigma$ gives one direction. For the other, averaging over the coins of $\calS$ gives, for each $\secpar$, coins at which its pair is equivalent and the advantage of $\calA$ on that pair is at least its overall advantage minus the probability of a non-equivalent pair; hard-wiring that pair and its $\sigma$ into $\calA$ gives a fixed pair of circuit families and a non-uniform adversary for it — standard. Proofs by punctured programming need this form, since their hybrids obfuscate circuits that depend on a key and a challenge sampled in the game, and the distinguisher needs information about them, such as a punctured key — standard.

TODO: confirm against [[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]] whether its definition of iO is this sampler form, with non-uniform samplers and distinguishers.

## Virtual black-box obfuscation (VBB)

A stronger notion requiring that anything an efficient adversary can compute from the obfuscated program could be computed by a simulator with only oracle access to the program. VBB obfuscation is **impossible** for general circuits — [[BGI+01 - On the (Im)possibility of Obfuscating Programs|BGI+01]].

## Sub-exponentially secure iO

iO is **sub-exponentially secure** if there is a constant $\varepsilon > 0$ such that every adversary of size $2^{\secpar^{\varepsilon}}$ has advantage at most $2^{-\secpar^{\varepsilon}}$ in the indistinguishability game. Trapdoor permutations from iO — [[BPW16 - Perfect Structure on the Edge of Chaos Trapdoor Permutations from Indistinguishability Obfuscation|BPW16]] — and fully homomorphic encryption without circular security — [[CLTV15 - Obfuscation of Probabilistic Circuits and Applications|CLTV15]] — assume it.

## Statistical iO

An efficient, perfectly correct obfuscator $i\calO$ is **statistically secure** if for all circuit families as in the indistinguishability game, the distributions $i\calO(1^\secpar, C_{0,\secpar})$ and $i\calO(1^\secpar, C_{1,\secpar})$ are within negligible statistical distance — [[GR07 - On Best-Possible Obfuscation|GR07]]. [[statistical-io-to-io|Statistical iO is iO]], but it does not exist even for 3-CNF formulas unless the polynomial hierarchy collapses to its second level ([[no-io-to-statistical-io-gr07|No reduction from iO to statistical iO]]) — [[GR07 - On Best-Possible Obfuscation|GR07]].

## iO with negligible correctness error

An efficient obfuscator $i\calO$ has **negligible correctness error** if there is a negligible $\nu$ such that for all $\secpar \in \NN$ and circuits $C$,

$$
\Pr\!\left[\exists x : i\calO(1^\secpar, C)(x) \ne C(x)\right] \le \nu(\secpar)
$$

over the coins of $i\calO$, and it satisfies the [[#Indistinguishability|indistinguishability]] property. A perfectly correct obfuscator has negligible correctness error ([[io-to-negligible-error-io|iO ⇒ negligible-error iO]]) — folklore. Results that assume perfect correctness, such as [[io-and-owf-to-bit-string-tdp-cla26p|iO + OWF ⇒ TDP over bit strings]] — [[Cla26p - A Block Cipher Whose Key Can Hide Any Swap, Permutable Pseudorandom Permutations from One-Way Functions|Cla26p]] — do not apply to it as stated.

## Post-quantum iO

An indistinguishability obfuscator $i\calO$ is **post-quantum** if it satisfies the [[#Indistinguishability|indistinguishability]] property with "all efficient adversaries $\calA$" replaced by "all efficient quantum adversaries $\calA$"; the obfuscator, its input circuits and its output circuits stay classical. The hidden-subspace quantum money of [[AC12 - Quantum Money from Hidden Subspaces|AC12]], instantiated with "indistinguishability obfuscation that is secure against quantum computers" and a [[injective-one-way-function#post-quantum-one-wayness|post-quantum injective one-way function]], is a secure [[quantum-money#mini-schemes|mini-scheme]] ([[io-and-injective-one-way-function-to-public-key-quantum-money-zha19|Post-quantum iO + Post-quantum injective OWF ⇒ QM mini-scheme]]) — [[Zha19 - Quantum Lightning Never Strikes the Same State Twice|Zha19]].

## Differing-inputs obfuscation (diO)

A differing-inputs obfuscator requires that for every efficient sampler of $(C_0, C_1, \mathit{aux})$ with $|C_0| = |C_1|$ such that no efficient algorithm given $(C_0, C_1, \mathit{aux})$ finds $x$ with $C_0(x) \ne C_1(x)$ except with negligible probability, $(C_0, C_1, \mathit{aux}, i\calO(1^\secpar, C_0))$ and $(C_0, C_1, \mathit{aux}, i\calO(1^\secpar, C_1))$ are computationally indistinguishable — [[BCP14 - On Extractability Obfuscation|BCP14]]. As an object, diO is taken against non-uniform samplers, difference-finders and distinguishers. Functionally equivalent circuits have no differing input, so diO implies iO ([[differing-inputs-obfuscation-dio-to-io|Differing-inputs obfuscation (diO) ⇒ iO]]) — standard. iO implies diO for circuit pairs that differ on polynomially many inputs — [[BCP14 - On Extractability Obfuscation|BCP14]] — and diO for general auxiliary input is implausible — [[GGHW14 - On the Implausibility of Differing-Inputs Obfuscation and Extractable Witness Encryption with Auxiliary Input|GGHW14]].

# Other results

- [[mmap-to-io-gghrsw13|MMap + Leveled FHE ⇒ iO]] (candidate)
- [[ddh-and-lpn-and-lwe-and-nc1-prg-to-io-jls21|Sub-exponential SXDH + LWE + LPN + NC0-PRG ⇒ iO]]
- [[hash-function-and-io-to-pke-sw14|OWF + iO ⇒ PKE]]
- [[hash-function-and-io-to-fe-sw14|iO + PKE + SS-NIZK ⇒ FE]]
- [[owf-and-io-to-fe-wat15|OWF + iO ⇒ FE]]
- [[hash-function-and-io-to-nizk-sw14|OWF + iO ⇒ Non-adaptively sound NIZK argument]]
- [[hash-function-and-io-to-deniable-encryption-sw14|OWF + iO ⇒ Deniable encryption]]
- iO together with one-way functions (or close variants of them) also yields injective trapdoor functions, CCA-secure PKE and oblivious transfer — [[SW14 - How to Use Indistinguishability Obfuscation Deniable Encryption, and More|SW14]]
- [[fe-to-io|Sub-exponential weakly compact FE ⇒ iO]]
- VBB obfuscation is impossible for general circuits — [[BGI+01 - On the (Im)possibility of Obfuscating Programs|BGI+01]]; efficient iO is best-possible obfuscation: it leaks no more than any other circuit of comparable size computing the same function — [[GR07 - On Best-Possible Obfuscation|GR07]]
- If one-way functions exist, there is no approximate VBB obfuscator for general circuits that is correct on a fraction of inputs bounded away from one half by any constant: from any one-way function there is a family of functions whose key prefix is hidden from oracle access but extracted, with probability $1 - 2^{-n}$, from every circuit that agrees with the function on a $1/2 + 1/p(n)$ fraction of inputs, for a polynomial $p$ fixed in advance — [[Cla26s - One-Way Functions Rule Out Approximate Obfuscation|Cla26s]], Theorem 1.1. One-way functions secure against circuits also rule out VBB obfuscation in the random-oracle model — [[Cla26s - One-Way Functions Rule Out Approximate Obfuscation|Cla26s]]. The earlier route used trapdoor permutations to make errors detectable — [[Cla26s - One-Way Functions Rule Out Approximate Obfuscation|Cla26s]].

<!-- BEGIN GENERATED participates-in b28bb217210c -->

## Participates in

**Builds on Indistinguishability Obfuscation**

- [[differing-inputs-obfuscation-dio-to-io|Differing-inputs obfuscation (diO) ⇒ iO]] (via [[indistinguishability-obfuscation#differing-inputs-obfuscation-dio|Differing-inputs obfuscation (diO)]])
- [[differing-inputs-obfuscation-to-sampler-io|Differing-inputs obfuscation (diO) ⇒ iO for sampled circuit pairs]] (via [[indistinguishability-obfuscation#differing-inputs-obfuscation-dio|Differing-inputs obfuscation (diO)]])
- [[hash-function-and-io-to-deniable-encryption-sw14|OWF + iO ⇒ Deniable encryption]]
- [[hash-function-and-io-to-ds-sw14|OWF + iO ⇒ Selectively unforgeable DS]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[hash-function-and-io-to-nizk-sw14|OWF + iO ⇒ Non-adaptively sound NIZK argument]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[hash-function-and-io-to-pke-sw14|OWF + iO ⇒ PKE]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[io-and-np-not-in-io-bpp-to-owf-kmnpry14|iO + NP ⊄ io-BPP ⇒ OWF]]
- [[io-and-owf-to-bit-string-tdp-cla26p|iO + OWF ⇒ TDP over bit strings]]
- [[io-and-owf-to-multi-party-nike-bz14|iO + OWF ⇒ Multiparty NIKE (Boneh–Zhandry)]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[io-and-owp-to-cls-hardness-hy17|iO + OWP ⇒ CLS hardness]]
- [[io-and-owp-to-ppad-hardness-gps16|iO + OWP ⇒ PPAD hardness]]
- [[hash-function-and-io-to-fe-sw14|iO + PKE + SS-NIZK ⇒ FE]]
- [[io-to-negligible-error-io|iO ⇒ negligible-error iO]]
- [[io-to-statistical-zk-argument-kmnpry14|iO ⇒ Statistical ZK arguments for NP]]
- [[io-to-witness-encryption|iO ⇒ Witness encryption]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[owf-and-io-to-fe-wat15|OWF + iO ⇒ FE]]
- [[io-and-injective-one-way-function-to-public-key-quantum-money-zha19|Post-quantum iO + Post-quantum injective OWF ⇒ QM mini-scheme]] (via [[indistinguishability-obfuscation#post-quantum-io|Post-quantum iO]])
- [[post-quantum-io-to-io|Post-quantum iO ⇒ iO]] (via [[indistinguishability-obfuscation#post-quantum-io|Post-quantum iO]])
- [[sampler-io-to-io|iO for sampled circuit pairs ⇒ iO]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[statistical-io-to-io|Statistical iO ⇒ iO]] (via [[indistinguishability-obfuscation#statistical-io|Statistical iO]])
- [[statistical-io-to-sampler-io|Statistical iO ⇒ iO for sampled circuit pairs]] (via [[indistinguishability-obfuscation#statistical-io|Statistical iO]])
- [[subclasses-to-hash-function|Sub-exponential injective OWF + iO ⇒ PPAD hardness]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])
- [[subexponential-io-and-owf-and-szk-worst-case-hardness-to-lossy-trapdoor-function-cla26q|Sub-exponential iO + OWF + worst-case-hard SZK ⇒ Lossy TDF]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])
- [[subexponential-io-and-owf-to-tdp-bpw16|Sub-exponential iO + Sub-exponential OWF ⇒ TDP (Bitansky–Paneth–Wichs)]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])
- [[subexponential-io-and-rerandomizable-encryption-to-he-cltv15|Sub-exponential iO + Rerandomizable encryption ⇒ Compact FHE (CLTV)]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])
- [[subexponential-io-to-io|Sub-exponentially secure iO ⇒ iO]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])
- [[subexponential-io-to-sampler-io|Sub-exponentially secure iO ⇒ iO for sampled circuit pairs]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])

**Produces Indistinguishability Obfuscation**

- [[ddh-and-lpn-and-lwe-and-nc1-prg-to-io-jls21|Sub-exponential SXDH + LWE + LPN + NC0-PRG ⇒ Sub-exponentially secure iO]] (via [[indistinguishability-obfuscation#sub-exponentially-secure-io|Sub-exponentially secure iO]])
- [[differing-inputs-obfuscation-dio-to-io|Differing-inputs obfuscation (diO) ⇒ iO]]
- [[differing-inputs-obfuscation-to-sampler-io|Differing-inputs obfuscation (diO) ⇒ iO for sampled circuit pairs]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[fe-to-io|Sub-exponential weakly compact FE ⇒ iO]]
- [[io-to-negligible-error-io|iO ⇒ negligible-error iO]] (via [[indistinguishability-obfuscation#io-with-negligible-correctness-error|iO with negligible correctness error]])
- [[mmap-to-io-gghrsw13|MMap + Leveled FHE ⇒ iO]]
- [[post-quantum-io-to-io|Post-quantum iO ⇒ iO]]
- [[sampler-io-to-io|iO for sampled circuit pairs ⇒ iO]]
- [[statistical-io-to-io|Statistical iO ⇒ iO]]
- [[statistical-io-to-sampler-io|Statistical iO ⇒ iO for sampled circuit pairs]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[subexponential-io-to-io|Sub-exponentially secure iO ⇒ iO]]
- [[subexponential-io-to-sampler-io|Sub-exponentially secure iO ⇒ iO for sampled circuit pairs]] (via [[indistinguishability-obfuscation#io-for-sampled-circuit-pairs|iO for sampled circuit pairs]])
- [[subexponential-lpn-inverse-polynomial-noise-to-negligible-error-io-cla26b|Subexponential LPN at inverse-polynomial noise ⇒ negligible-error iO]] (via [[indistinguishability-obfuscation#io-with-negligible-correctness-error|iO with negligible correctness error]])

**Barriers**

- [[no-io-and-owf-to-owp-as16|No fully-black-box reduction from iO + OWF to domain-invariant OWP]]
- [[no-io-and-owp-to-crhf-as15|No fully-black-box reduction from iO + OWP to CRHF]]
- [[no-io-and-owp-to-szk-hardness-bdv17|No fully-black-box reduction from iO + OWP to average-case-hard SZK]]
- [[no-io-to-statistical-io-gr07|No reduction from iO to statistical iO]]

<!-- END GENERATED participates-in -->
