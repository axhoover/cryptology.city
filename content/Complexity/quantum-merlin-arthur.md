---
type: complexity-class
status: draft
aliases:
  - QMA
  - Quantum Merlin-Arthur
title: Quantum Merlin-Arthur
id: qma
variants:
  local-hamiltonian: "#local-hamiltonian"
---

# Quantum Merlin-Arthur

The quantum analogue of [[merlin-arthur|MA]]: Merlin (an unbounded prover) sends a polynomial-size _quantum state_ as a proof to Arthur (a polynomial-time quantum verifier), who then performs a quantum measurement to decide whether to accept. A problem is in QMA if some such verifier satisfies:

1. If the answer is "yes," there exists a quantum state Merlin can send such that Arthur accepts with probability at least 2/3.
2. If the answer is "no," for every quantum state Merlin might send, Arthur rejects with probability at least 2/3.

QMA is the quantum analogue of [[nondeterministic-polynomial-time|NP]] (with a quantum verifier and quantum witness), just as [[merlin-arthur|MA]] is the probabilistic analogue of NP.

See the complexity zoo entry [here](https://complexityzoo.net/Complexity_Zoo:Q#qma).

## Notable problems

### Local Hamiltonian

For a constant $k$ and a polynomial $p$, $k\text{-LH}_p$ is the promise problem: given a Hamiltonian $H = \sum_{j=1}^{r} H_j$ on $n$ qubits with $r \le p(n)$, each $H_j$ acting on at most $k$ qubits with $\|H_j\| \le p(n)$ and entries specified by $p(n)$ bits, and thresholds $a < b$ of $p(n)$ bits with $b - a \ge 1/p(n)$, decide whether the ground-state energy of $H$ is at most $a$ or at least $b$, promised one holds — [[KKR06 - The Complexity of the Local Hamiltonian Problem|KKR06]]. [[KKR06 - The Complexity of the Local Hamiltonian Problem|KKR06]] state it with $\poly(n)$ terms, norms and entry lengths and constant thresholds $a < b$; rescaling $H$ by $p(n)$ and shifting it by a multiple of the identity makes the two forms equivalent — standard. As an object, Local Hamiltonian denotes $k\text{-LH}_p$ for every constant $k$ and every polynomial $p$.

For each $k \ge 2$ there is a polynomial $p$ for which $k\text{-LH}_p$ is QMA-complete ([[notable-problems-to-qma|Local Hamiltonian is QMA-complete]]) — [[KKR06 - The Complexity of the Local Hamiltonian Problem|KKR06]] (for $k \ge 5$ first by Kitaev — [[KSV02 - Classical and Quantum Computation|KSV02]]). Local Hamiltonian is the quantum analogue of SAT — [[KKR06 - The Complexity of the Local Hamiltonian Problem|KKR06]].

### Consistency of local density matrices

Given density matrices $\rho_1, \dots, \rho_m$ on subsets $C_1, \dots, C_m$ of at most $k$ of $n$ qubits, decide whether some $n$-qubit state $\sigma$ has every reduced state $\mathrm{Tr}_{\overline{C_i}}(\sigma)$ within trace distance $\beta$ of $\rho_i$, or every $n$-qubit state $\sigma$ has some reduced state $\mathrm{Tr}_{\overline{C_i}}(\sigma)$ at trace distance at least $\alpha$ from $\rho_i$, where $\alpha - \beta \ge 1/\poly(n)$. With $\beta = 0$ it is in QMA and QMA-hard under randomized Turing reductions, already for $k = 2$ — [[Liu06 - Consistency of Local Density Matrices is QMA-complete|Liu06]]. For $k = 5$, negligible $\beta$ and inverse-polynomial $\alpha$ it is QMA-hard under Karp reductions, and for $k = O(\log n)$ it is in QMA whenever $\alpha / 4^k - \beta \ge 1/\poly(n)$ — [[BG20 - QMA-hardness of Consistency of Local Density Matrices with Applications to Quantum Zero-Knowledge|BG20]].

## Known relationships

- $\classNP \subseteq \classMA \subseteq \classQCMA \subseteq \classQMA$ ([[np-to-ma|NP ⊆ MA]], [[ma-to-qcma|MA ⊆ QCMA]], [[qcma-to-qma|QCMA ⊆ QMA]]). The first inclusion is folklore; the other two are [[AN02 - Quantum NP - A Survey|AN02]], the last because the verifier can measure a quantum witness in the computational basis.
- $\classQMA \subseteq \classPP \subseteq \classPSPACE$ ([[qma-to-pp|QMA ⊆ PP]], [[pp-to-pspace|PP ⊆ PSPACE]]). The first inclusion was first proved as $\classQMA \subseteq \mathrm{A_0PP}$ — [[Vya03 - QMA=PP implies that PP contains PH|Vya03]] (stated earlier without proof in [[KW00 - Parallelization, amplification, and exponential time simulation of quantum interactive proof systems|KW00]]); a short proof via strong error reduction is in [[MW05 - Quantum Arthur-Merlin games|MW05]]. The second is folklore.
- QMA is closed under intersection: run both error-reduced verifiers ([[MW05 - Quantum Arthur-Merlin games|MW05]]), each on its own witness register, and accept iff both accept — folklore. Whether QMA is closed under complement is open, and it is widely believed that $\classQMA \ne \mathbf{coQMA}$ — [[BG20 - QMA-hardness of Consistency of Local Density Matrices with Applications to Quantum Zero-Knowledge|BG20]]; the classical analogue is $\classMA$ versus [[co-merlin-arthur|coMA]].
- $\classQMA$ and $\classAM$ are believed incomparable.
- **QMA(2)**: the class with two unentangled quantum proofs. There is evidence that it is more powerful than QMA, but only the trivial bounds $\classQMA \subseteq \classQMA(2) \subseteq \mathbf{NEXP}$ are known — [[BFL+24 - Quantum Merlin-Arthur with an Internally Separable Proof|BFL+24]]; in particular, whether $\classQMA(2) \subseteq \classEXP$ is open. The upper bound guesses classical descriptions of both proofs and computes the acceptance probability — folklore.

## Variants

- **QMA+** (proofs without relative phase): Merlin's proof must have non-negative amplitudes, up to a global phase, in both the completeness and the soundness condition. For some constants $1 > c > s > 0$, $\classQMA^+_{c,s} = \mathbf{NEXP}$, and for other such constants $c', s'$, $\classQMA^+_{c',s'} = \classQMA$ — [[BFM24 - Quantum Merlin-Arthur and Proofs Without Relative Phase|BFM24]]. One interpretation is that Merlin's ability to cheat comes from relative phase at least as much as from entanglement, since $\classQMA(2) \subseteq \mathbf{NEXP}$ — [[BFM24 - Quantum Merlin-Arthur and Proofs Without Relative Phase|BFM24]].
- **QMA with a non-collapsing measurement**: QMA whose verifier may also make a single non-collapsing measurement, one that does not disturb the measured state, equals NEXP — [[BM25 - Superposition Detection and QMA with Non-Collapsing Measurements|BM25]], resolving an open question of Aaronson.
- **QMA with internally separable proofs**: in $\classQMA_{\mathrm{IS}}$ the proof must have a fixed separable subsystem: after tracing out all qubits outside the subsystem, a predetermined set of $O(1)$ qubits is unentangled with the rest of it. $\classQMA_{\mathrm{IS}} \subseteq \classEXP$ whenever the completeness–soundness gap exceeds $2^{-p(n)}$ for a polynomial $p$, while $\classQMA_{\mathrm{IS}}(2)$, with two unentangled such proofs, equals $\mathbf{NEXP}$ for some constant completeness and soundness; hence $\classQMA_{\mathrm{IS}} \ne \classQMA_{\mathrm{IS}}(2)$ unless $\classEXP = \mathbf{NEXP}$ — [[BFL+24 - Quantum Merlin-Arthur with an Internally Separable Proof|BFL+24]]. Gap amplification for $\classQMA_{\mathrm{IS}}(2)$ would give $\classQMA(2) = \mathbf{NEXP}$ — [[BFL+24 - Quantum Merlin-Arthur with an Internally Separable Proof|BFL+24]].

## Relevance to cryptography

For every $\gamma \ge 1$, the [[shortest-vector-problem|gap shortest vector problem]] $\mathrm{GapSVP}_\gamma$ is in $\classNP \subseteq \classQMA$, since a short vector is a classical witness ([[gapsvp-to-np|GapSVP ∈ NP]]) — folklore. For $\gamma \ge c\sqrt{n}$ with a suitable constant $c$, $\mathrm{GapSVP}_\gamma \in \classNP \cap \classcoNP$ ([[gapsvp-to-conp-ar04|GapSVP ∈ coNP]]) — [[AR04 - Lattice Problems in NP intersect coNP|AR04]], so it is not QMA-hard under Karp reductions unless $\classQMA \subseteq \classNP \cap \classcoNP$.

<!-- BEGIN GENERATED participates-in f231f38cec26 -->

## Participates in

**Builds on Quantum Merlin-Arthur**

- [[notable-problems-to-qma|Local Hamiltonian is QMA-complete]] (via [[quantum-merlin-arthur#local-hamiltonian|Local Hamiltonian]])
- [[qma-to-pp|QMA ⊆ PP]]

**Produces Quantum Merlin-Arthur**

- [[notable-problems-to-qma|Local Hamiltonian is QMA-complete]]
- [[qcma-to-qma|QCMA ⊆ QMA]]

**Barriers**

- [[no-qcma-to-qma-ak07|No relativizing reduction from QMA to QCMA]]

<!-- END GENERATED participates-in -->
