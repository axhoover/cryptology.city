---
type: primitive
status: draft
aliases:
  - OWPuzz
  - One-way puzzle
  - EV-OWPuzz
title: One-way puzzle
id: one-way-puzzle
variants:
  efficiently-verifiable-one-way-puzzle: "#efficiently-verifiable-one-way-puzzles"
formal:
  - theorem: CityPuzzle.ots_puzzle
    prove2me: 9ea53bdd-a39d-5306-9336-8d3d3913e049
  - theorem: CityPuzzle.penc_puzzle
    prove2me: bca003a9-db44-5df6-8422-0eeed248e29a
  - theorem: CityPuzzle.puzzle_ots
    prove2me: 2ec593f2-27a5-58da-89bc-dff8209b18b9
    variant: efficiently-verifiable-one-way-puzzle
  - theorem: CityPuzzle.qprg_puzzle
    prove2me: 4fcfff52-ac68-58f6-834f-c22ea4cb0915
    variant: efficiently-verifiable-one-way-puzzle
---

# One-way puzzle

A one-way puzzle is an efficient quantum sampler of classical pairs $(k, s)$, a key and a puzzle, together with a verification predicate that need not be efficient, such that the key verifies against its puzzle while no efficient quantum adversary given the puzzle finds a key that verifies, except with negligible probability. It is a classical-output analogue of a [[one-way-state-generator|one-way state generator]] — [[KT24 - Commitments from Quantum One-Wayness|KT24]].

## Syntax

A one-way puzzle is a pair $\mathsf{OWPuzz} = (\Samp, \Vrfy)$ — [[KT24 - Commitments from Quantum One-Wayness|KT24]]:

- $\Samp(1^\secpar) \to (k, s)$, a quantum polynomial-time algorithm outputting a classical key $k$ and a classical puzzle $s$;
- $\Vrfy(k', s) \to \top/\bot$, a deterministic function of a classical string $k'$ and a puzzle $s$, not required to be efficiently computable.

## Properties

### Correctness

$\mathsf{OWPuzz}$ is **correct** if for all $\secpar \in \NN$,

$$
\Pr\!\left[\Vrfy(k, s) = \top : (k, s) \gets \Samp(1^\secpar)\right] \ge 1 - \negl(\secpar)
$$

— [[KT24 - Commitments from Quantum One-Wayness|KT24]].

### Security

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{owpuzz}}_{\mathsf{OWPuzz},\calA}(\secpar)$}
\begin{algorithmic}
\State $(k, s) \gets \Samp(1^\secpar)$
\State $k' \gets \calA(1^\secpar, s)$
\Return $[\Vrfy(k', s) = \top]$
\end{algorithmic}
\end{algorithm}
```

$\mathsf{OWPuzz}$ is **secure** if for all efficient quantum $\calA$,

$$
\Adv^{\mathrm{owpuzz}}_{\mathsf{OWPuzz},\calA}(\secpar) := \Pr\!\left[\Game^{\mathrm{owpuzz}}_{\mathsf{OWPuzz},\calA}(\secpar) = 1\right]
$$

is negligible — [[KT24 - Commitments from Quantum One-Wayness|KT24]]. As with one-way state generators, $\calA$ need not output $k$ itself; any $k'$ that $\Vrfy$ accepts against $s$ counts.

As an object, a one-way puzzle denotes a [[#Correctness|correct]] and [[#Security|secure]] pair.

# Variations

## Efficiently verifiable one-way puzzles

An **efficiently verifiable** one-way puzzle (EV-OWPuzz) replaces the deterministic predicate $\Vrfy$ by a quantum polynomial-time algorithm $\Vrfy(k', s) \to \top/\bot$, which may use fresh randomness and measurements on each run — [[CGG24 - On Central Primitives for Quantum Cryptography with Classical Communication|CGG24]]. Correctness and security are defined as above, with the probabilities taken also over the coins and measurements of $\Vrfy$, so a fixed pair $(k', s)$ may be accepted with any probability between $0$ and $1$. There is a quantum oracle relative to which one-way puzzles exist but efficiently verifiable ones do not — [[CGG24 - On Central Primitives for Quantum Cryptography with Classical Communication|CGG24]].

# Other results

- Pure OWSG ⇒ OWPuzz: [[one-way-state-generator#pure-owsgs|pure one-way state generators]] yield one-way puzzles — [[KT24 - Commitments from Quantum One-Wayness|KT24]] (Theorem 4.2).
- OWPuzz ⇒ QCOM: one-way puzzles yield [[quantum-commitment|quantum bit commitments]] — [[KT24 - Commitments from Quantum One-Wayness|KT24]].
- EV-OWPuzz ⇔ OTS: efficiently verifiable one-way puzzles exist if and only if [[digital-signature#one-time-signatures|one-time-secure digital signatures]] computed by quantum algorithms with classical keys, messages and signatures do, and the direction from puzzles to signatures is Lamport's construction — [[CGG24 - On Central Primitives for Quantum Cryptography with Classical Communication|CGG24]]. The formalized versions:
  - From a puzzle, the Lamport scheme for one-bit messages, whose signing key is two sampled pairs $(k_0, s_0), (k_1, s_1)$, whose verification key is $(s_0, s_1)$ and whose signature on $b$ is $k_b$, has forging advantage at most $2\varepsilon$, where $\varepsilon$ is the puzzle advantage of a fixed inverter built from the forger.
  - From a signature scheme for at least two messages, the puzzle $s = (\vk, m)$ with $m$ uniform, whose key is a signature on $m$ and whose $\Vrfy$ runs signature verification, has the correctness of the scheme, and the puzzle advantage of any inverter equals the forging advantage of a fixed forger built from the inverter.
- QPRG ⇒ EV-OWPuzz: pseudodeterministic quantum pseudorandom generators with output length at least $3n$ on $n$-bit seeds yield efficiently verifiable one-way puzzles — [[CGG24 - On Central Primitives for Quantum Cryptography with Classical Communication|CGG24]]. The formalized version is a single instance: from a generator $G : \calK \to \calY$ that outputs a fixed value $G(k)$ except with probability $\varepsilon$, the puzzle $s = G(k)$ for uniform $k$, whose $\Vrfy(k', s)$ runs $G$ afresh on $k'$ and accepts if the output equals $s$, is correct with probability at least $(1-\varepsilon)^2$, since sampling and verification are independent runs of $G$, and its puzzle advantage is at most the distinguishing advantage of a fixed distinguisher plus $|\calK|/|\calY|$.
- Pseudo-encryption ⇒ OWPuzz: pseudo-encryption, [[symmetric-key-encryption|secret-key encryption]] computed by quantum algorithms with classical keys and ciphertexts, whose key generation has support a negligible fraction of the message space, yields one-way puzzles — [[KT24 - Commitments from Quantum One-Wayness|KT24]] (Theorem A.6). The hypothesis on the key space is needed: for the [[symmetric-key-encryption#one-time-pad|one-time pad]], the puzzle $(m, m \oplus k)$ reveals the key $m \oplus (m \oplus k) = k$, although the ciphertext alone hides the message perfectly — standard. The formalized version: for a scheme with key space $\calK$ and message space $\calM$, the puzzle $s = (m, \Enc(k, m))$ for uniform $m$ and $k$, with key $k$, has puzzle advantage at most the expected distinguishing advantage of a fixed adversary on a uniform pair of messages $(m_0, m_1)$, plus $|\calK|/|\calM|$, which is negligible under the same hypothesis.
- Commitments ⇒ EV-OWPuzz: non-interactive [[commitment-scheme|commitments]] computed by quantum algorithms with classical communication yield efficiently verifiable one-way puzzles — [[CGG24 - On Central Primitives for Quantum Cryptography with Classical Communication|CGG24]].

The formalized results model each algorithm as a randomized map between finite sets, which covers quantum algorithms with classical inputs and outputs, and bound the advantage of every adversary, efficient or not; efficiency is not formalized.
