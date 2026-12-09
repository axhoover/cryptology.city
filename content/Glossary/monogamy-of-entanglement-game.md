---
type: glossary
status: draft
aliases:
  - MoE game
  - Monogamy-of-entanglement game
  - Monogamy of entanglement game
  - BB84 monogamy game
title: Monogamy-of-entanglement game
id: monogamy-of-entanglement-game
formal:
  - theorem: CityMoE.moe_bound
    prove2me: 18f3c23f-dc2f-5460-9d36-2feaca85aaeb
  - theorem: CityMoE.moe_tight
    prove2me: c0d9c3a9-fc16-5750-b870-77b118615046
  - theorem: CityMoE.bb84_overlap
    prove2me: a5f319b7-811f-5623-9d45-33723a774719
  - theorem: CityMoE.overlap_lemma
    prove2me: 6e467ca9-f63e-5db4-9ca6-3af32a13c231
---

# Monogamy-of-entanglement game

A **monogamy-of-entanglement game** is a game in which two cooperating players, Bob and Charlie, prepare a state shared with a referee, Alice, who measures her part with a measurement drawn uniformly from a fixed list and then announces which, and Bob and Charlie must each guess her outcome without communicating. For the game based on the BB84 bases the winning probability is at most $(\tfrac{1}{2} + \tfrac{1}{2\sqrt{2}})^n$ for $n$ qubits, and this is tight — [[TFKW13 - A Monogamy-of-Entanglement Game With Applications to Device-Independent Quantum Cryptography|TFKW13]]. The bound holds against unbounded players and is a tool in security proofs for [[unclonable-encryption|unclonable encryption]] — [[BL20 - Uncloneable Quantum Encryption via Oracles|BL20]].

## The BB84 game

For $\theta, x \in \bits^n$, write $|x^\theta\rangle := H^{\theta_1}|x_1\rangle \otimes \cdots \otimes H^{\theta_n}|x_n\rangle$, where $H$ is the Hadamard gate. The game on $n$ qubits runs as follows — [[TFKW13 - A Monogamy-of-Entanglement Game With Applications to Device-Independent Quantum Cryptography|TFKW13]]:

1. Bob and Charlie prepare a state $\rho_{ABC}$, where $A$ is $n$ qubits, and send $A$ to Alice.
2. Alice samples $\theta \getsr \bits^n$ and measures $A$ in the basis $\{|x^\theta\rangle\}_x$, obtaining $x$.
3. Alice announces $\theta$. Bob measures $B$ with a POVM $\{B^\theta_x\}_x$ and Charlie measures $C$ with a POVM $\{C^\theta_x\}_x$, without communicating.
4. They win if both outcomes equal $x$.

A strategy $(\rho, \{B^\theta_x\}, \{C^\theta_x\})$ wins with probability

$$
p_{\mathrm{win}} = 2^{-n} \sum_{\theta \in \bits^n} \operatorname{tr}\!\left(\Pi^\theta \rho\right), \qquad \Pi^\theta := \sum_{x \in \bits^n} |x^\theta\rangle\langle x^\theta| \otimes B^\theta_x \otimes C^\theta_x .
$$

## The bound

For every $n$ and every strategy, with registers $B$ and $C$ of any finite dimension,

$$
p_{\mathrm{win}} \le \left(\frac{1}{2} + \frac{1}{2\sqrt{2}}\right)^n = \cos^{2n}(\pi/8) \approx 0.854^n
$$

— [[TFKW13 - A Monogamy-of-Entanglement Game With Applications to Device-Independent Quantum Cryptography|TFKW13]]. The bound is tight: for $n = 1$, Bob and Charlie win with probability $\cos^2(\pi/8)$ by sending Alice $\cos(\pi/8)|0\rangle + \sin(\pi/8)|1\rangle$, with no state of their own, and both answering $0$; playing this strategy on each qubit wins the $n$-qubit game with probability $\cos^{2n}(\pi/8)$ — [[TFKW13 - A Monogamy-of-Entanglement Game With Applications to Device-Independent Quantum Cryptography|TFKW13]].

The proof bounds the operator norm of $\sum_\theta \Pi^\theta$, after dilating $B$ and $C$ to projective measurements, with two lemmas — [[TFKW13 - A Monogamy-of-Entanglement Game With Applications to Device-Independent Quantum Cryptography|TFKW13]]:

- Overlap lemma: for projectors $P_1, \dots, P_N$ and permutations $\pi_1, \dots, \pi_N$ of $\{1, \dots, N\}$ such that for each $i$ the values $\pi_1(i), \dots, \pi_N(i)$ are distinct, $\left\| \sum_i P_i \right\| \le \sum_k \max_i \left\| P_i P_{\pi_k(i)} \right\|$.
- Overlap of the BB84 projectors: when every $B^\theta_x$ and $C^\theta_x$ is a projector, $\left\| \Pi^\theta \Pi^{\theta'} \right\| \le 2^{-d_H(\theta, \theta')/2}$, where $d_H$ is Hamming distance.

Taking $\pi_k(\theta) := \theta \oplus k$ gives $\left\| \sum_\theta \Pi^\theta \right\| \le \sum_k 2^{-|k|/2} = (1 + 2^{-1/2})^n$, and dividing by $2^n$ gives the bound — [[TFKW13 - A Monogamy-of-Entanglement Game With Applications to Device-Independent Quantum Cryptography|TFKW13]].
