---
type: complexity-class
status: draft
aliases:
  - BPP
  - Bounded-Error Probabilistic Polynomial-Time
title: Bounded-Error Probabilistic Polynomial-Time
id: bpp
formal:
  - theorem: HardRand.main
    prove2me: 7ec34134-3cc3-5ab0-866e-8b3853a7b54f
  - theorem: HardRand.prg_bpp
    prove2me: 6edb8e2e-0e89-597e-9cc5-1f318fb0c2e4
  - theorem: HardRand.nw_prg
    prove2me: 0318c74b-d729-590d-9e33-8a7a52d7efad
  - theorem: HardRand.worst_to_avg
    prove2me: c2b9849c-977c-5152-a11b-fcdd27549f33
---

# Bounded-Error Probabilistic Polynomial-Time

The class of decision problems solvable by a probabilistic polynomial-time Turing machine with two-sided bounded error:

1. If the answer is "yes," the machine accepts with probability at least 2/3.
2. If the answer is "no," the machine accepts with probability at most 1/3.

The constants 2/3 and 1/3 are not special: by running the machine independently $k$ times and taking a majority vote, the error probability can be reduced to $2^{-\Omega(k)}$. BPP is the standard complexity-theoretic model of efficient randomized computation.

See the complexity zoo entry [here](https://complexityzoo.net/Complexity_Zoo:B#bpp).

## Known relationships

- $\classP \subseteq \classZPP \subseteq \classRP \subseteq \classBPP$: deterministic algorithms are a special case of Las Vegas, which are a special case of one-sided error, which are a special case of two-sided error — folklore.
- $\classBPP \subseteq \classAM \cap \classcoAM$: BPP problems have trivial one-message Arthur-Merlin protocols (Arthur decides without Merlin) — [[GS86 - Private Coins versus Public Coins in Interactive Proof Systems|GS86]].
- $\classBPP \subseteq \classPpoly$: for any BPP machine, a majority-vote argument shows that a fixed random string works for all inputs of a given length; that string serves as the advice — [[Adl78 - Two theorems on random polynomial time|Adl78]] for $\classRP$, [[BG81 - Relative to a random oracle A, P^A != NP^A != co-NP^A with probability 1|BG81]] for $\classBPP$; see [[bpp-to-p-poly]].
- $\classBPP \subseteq \classPSPACE$: randomized computation can be simulated deterministically in polynomial space by trying all random strings.
- **Derandomization conjecture:** $\classP = \classBPP$. This is widely believed and would follow from sufficiently strong circuit lower bounds (e.g., if $\mathbf{E} = \mathbf{DTIME}(2^{O(n)})$ requires exponential-size circuits). Under plausible hardness assumptions, $\classBPP$ has subexponential-time simulations — TODO citation.

## Relevance to cryptography

In cryptography, efficient adversaries are modeled as probabilistic polynomial-time ($\PPT$) algorithms — the uniform version of BPP. Security definitions quantify over all $\PPT$ adversaries.

Against non-uniform adversaries randomness never helps: fixing the best random tape yields a deterministic circuit with at least the same advantage — folklore. A [[pseudorandom-generator|PRG]] secure against all $\classPpoly$ adversaries implies $\classBPP \subseteq \bigcap_{\varepsilon > 0} \mathbf{DTIME}(2^{n^\varepsilon})$ — [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]]; $\classBPP = \classP$ follows from a generator with seed length $O(\log n)$, computable in time polynomial in its output length, that fools linear-size circuits — [[NW88 - Hardness vs. Randomness (Extended Abstract)|NW88]].

<!-- BEGIN GENERATED participates-in 04cfdcbff836 -->

## Participates in

**Builds on Bounded-Error Probabilistic Polynomial-Time**

- [[bpp-to-am-gs86|BPP ⊆ AM]]
- [[bpp-to-bqp|BPP ⊆ BQP]]
- [[bpp-to-coam-gs86|BPP ⊆ coAM]]
- [[bpp-to-p-poly|BPP ⊆ P/poly]]
- [[bpp-to-pp|BPP ⊆ PP]]
- [[bpp-to-pspace|BPP ⊆ PSPACE]]

**Produces Bounded-Error Probabilistic Polynomial-Time**

- [[aux-input-zk-two-message-to-bpp-go94|Two-message auxiliary-input ZK ⊆ BPP]]
- [[bb-concurrent-zk-few-rounds-to-bpp-ckpr01|Few-round black-box concurrent ZK ⊆ BPP]]
- [[bb-zk-constant-round-public-coin-to-bpp-gk96|Constant-round public-coin black-box ZK ⊆ BPP]]
- [[bb-zk-public-coin-parallel-repetition-to-bpp-ptw09|Public-coin black-box ZK under parallel repetition ⊆ BPP]]
- [[bb-zk-strict-polynomial-simulation-to-bpp-bl02|Constant-round black-box ZK with strict polynomial-time simulation ⊆ BPP]]
- [[bb-zk-three-message-to-bpp-gk96|Three-message black-box ZK ⊆ BPP]]
- [[p-to-bpp|P ⊆ BPP]]
- [[rp-to-bpp|RP ⊆ BPP]]

<!-- END GENERATED participates-in -->
