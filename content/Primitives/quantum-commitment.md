---
type: primitive
status: draft
aliases:
  - QCOM
  - Quantum commitment
  - Quantum bit commitment
  - Canonical quantum bit commitment
title: Quantum bit commitment
id: quantum-commitment
variants:
  statistically-binding-quantum-commitment: "#statistically-binding-quantum-commitments"
  statistically-hiding-quantum-commitment: "#statistically-hiding-quantum-commitments"
formal:
  - theorem: CityQCom.sum_binding
    prove2me: 954e8884-8265-5dc6-a1c0-8c6b70eb353c
  - theorem: CityQCom.binding_hiding_tradeoff
    prove2me: ea9e04be-ed4a-558d-a64a-55df5bf599d1
    variant: statistically-binding-quantum-commitment
---

# Quantum bit commitment

A quantum bit commitment in canonical form is a pair of efficient unitaries $(Q_0, Q_1)$: to commit to $b$ the sender prepares $Q_b|0\rangle$ on a commitment register $C$ and a reveal register $R$ and sends $C$, and to open it sends $b$ and $R$. Hiding requires that no efficient quantum receiver distinguishes the commitment registers for $b = 0$ and $b = 1$ with non-negligible advantage; honest binding requires that no efficient unitary on the reveal register and an auxiliary register, applied to an honest commitment to $0$, makes an opening of $1$ accept with non-negligible probability.

## Syntax

A (canonical, non-interactive) quantum bit commitment is a family $\mathsf{QCOM} = \{(Q_{0,\secpar}, Q_{1,\secpar})\}_{\secpar \in \NN}$ of pairs of unitaries, computed by a uniform family of polynomial-size quantum circuits, on a commitment register $C$ and a reveal register $R$ of $\poly(\secpar)$ qubits each — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]]. Write $|\psi_b\rangle := Q_b|0\rangle_{CR}$ and $\rho_b := \operatorname{tr}_R |\psi_b\rangle\langle\psi_b|$, dropping $\secpar$.

- **Commit** to $b \in \bits$: prepare $|\psi_b\rangle$ and send $C$.
- **Open**: send $b$ and $R$. The receiver applies $Q_b^\dagger$ to $CR$, measures in the computational basis and accepts iff the outcome is $0$, so it accepts a state $\sigma$ on $CR$ with probability $\langle\psi_b|\sigma|\psi_b\rangle$.

## Properties

### Correctness

An honest opening is accepted with probability $1$, since $Q_b^\dagger|\psi_b\rangle = |0\rangle$ — standard.

### Hiding

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{hide}}_{\mathsf{QCOM},\calA}(\secpar)$}
\begin{algorithmic}
\State $b \getsr \bits$
\State prepare $|\psi_b\rangle = Q_b|0\rangle_{CR}$
\State $b' \gets \calA(1^\secpar, C, \tau_\secpar)$
\Comment{$\calA$ receives the register $C$, in state $\rho_b$, and its advice $\tau_\secpar$}
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

$\mathsf{QCOM}$ is **computationally hiding** if for all efficient quantum $\calA$ and every family of advice states $\tau_\secpar$ on $\poly(\secpar)$ qubits, independent of $b$ and not required to be efficiently preparable,

$$
\Adv^{\mathrm{hide}}_{\mathsf{QCOM},\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{hide}}_{\mathsf{QCOM},\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible, and **statistically hiding** if the trace distance $\mathrm{TD}(\rho_0, \rho_1)$, which is the largest advantage of any $\calA$ with any advice, is negligible — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]]. Both games give the adversary quantum advice, as honest binding allows an arbitrary auxiliary state $|\tau\rangle$; [[HMY23 - From the Hardness of Detecting Superpositions to Cryptography Quantum Public Key Encryption and Commitments|HMY23]] (arXiv v2, Section 3) take adversaries to be non-uniform with quantum advice by default. Without advice in the hiding game, a distinguisher built from an honest-binding adversary could not prepare that adversary's auxiliary state.

### Honest binding

An honest-binding adversary $\calA = (U, |\tau\rangle)$ is an auxiliary register $Z$ in a state $|\tau\rangle$ and a unitary $U$ on $RZ$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{hbind}}_{\mathsf{QCOM},\calA}(\secpar)$}
\begin{algorithmic}
\State prepare $|\psi_0\rangle_{CR} \otimes |\tau\rangle_Z$
\Comment{an honest commitment to $0$}
\State apply $U$ to $RZ$
\State open $1$: apply $Q_1^\dagger$ to $CR$ and measure it in the computational basis, with outcome $y$
\Return $[y = 0]$
\end{algorithmic}
\end{algorithm}
```

$\mathsf{QCOM}$ is **computationally honest-binding** if for every unitary $U$ on $RZ$ computed by a uniform family of polynomial-size quantum circuits and every state $|\tau\rangle$ on $\poly(\secpar)$ qubits,

$$
\Adv^{\mathrm{hbind}}_{\mathsf{QCOM},\calA}(\secpar) := \Pr\!\left[\Game^{\mathrm{hbind}}_{\mathsf{QCOM},\calA}(\secpar) = 1\right] = \left\| \left(|\psi_1\rangle\langle\psi_1|_{CR} \otimes I_Z\right)\left(I_C \otimes U_{RZ}\right)\left(|\psi_0\rangle_{CR} \otimes |\tau\rangle_Z\right) \right\|^2
$$

is negligible, and **statistically honest-binding** if this holds for every unitary $U$ and every state $|\tau\rangle$ on a register $Z$ of any finite dimension — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]], who bound the norm rather than its square, an equivalent condition. Opening an honest commitment to $1$ as $0$ gives an equivalent condition: if $(U, |\tau\rangle)$ has advantage $\delta > 0$ and $|\omega\rangle$ is the normalized state left on $Z$ when $(I_C \otimes U)(|\psi_0\rangle|\tau\rangle)$ is projected onto $|\psi_1\rangle$, then $(U^\dagger, |\omega\rangle)$ opens an honest commitment to $1$ as $0$ with probability at least $|\langle\psi_0, \tau|(I_C \otimes U^\dagger)|\psi_1, \omega\rangle|^2 = \delta$, and symmetrically — standard.

As an object, a quantum bit commitment denotes a canonical scheme that is computationally hiding and computationally honest-binding.

### Sum-binding

A sum-binding adversary prepares a state $|\phi\rangle$ on $CRZ$ and sends $C$; to open $b$ it applies a unitary $U_b$ to $RZ$ and sends $b$ and $R$. With

$$
p_b := \left\| \left(|\psi_b\rangle\langle\psi_b|_{CR} \otimes I_Z\right)\left(I_C \otimes U_{b}\right)|\phi\rangle \right\|^2
$$

the probability that its opening of $b$ is accepted, $\mathsf{QCOM}$ is **sum-binding** if $p_0 + p_1 \le 1 + \negl(\secpar)$ for all efficient such adversaries — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]]. For canonical schemes, sum-binding and honest binding are equivalent — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]].

# Variations

## Statistically binding quantum commitments

A **statistically binding quantum commitment** is a canonical scheme that is computationally hiding and statistically honest-binding. Statistical honest binding is equivalent to $\mathrm{TD}(\rho_0, \rho_1) \ge 1 - \negl(\secpar)$. For every honest-binding adversary $\calA$, of any size,

$$
\Adv^{\mathrm{hbind}}_{\mathsf{QCOM},\calA}(\secpar) \le F(\rho_0, \rho_1)^2 \le 1 - \mathrm{TD}(\rho_0, \rho_1)^2,
$$

by Uhlmann's theorem and $1 - F \le \mathrm{TD} \le \sqrt{1 - F^2}$ for the fidelity $F(\rho_0, \rho_1) := \|\sqrt{\rho_0}\sqrt{\rho_1}\|_1$; conversely, Uhlmann's theorem gives an adversary with advantage $F(\rho_0, \rho_1)^2 \ge (1 - \mathrm{TD}(\rho_0, \rho_1))^2$ — standard.

## Statistically hiding quantum commitments

A **statistically hiding quantum commitment** is a canonical scheme that is statistically hiding and computationally honest-binding. No quantum bit commitment is both statistically hiding and statistically binding — [[May97 - Unconditionally Secure Quantum Bit Commitment is Impossible|May97]], [[LC97 - Is Quantum Bit Commitment Really Possible|LC97]]. For a canonical scheme, Uhlmann's theorem gives an adversary of unbounded size that opens a commitment to $0$ as $1$ with probability $F(\rho_0, \rho_1)^2 \ge (1 - \mathrm{TD}(\rho_0, \rho_1))^2$ — standard.

# Other results

- Every quantum bit commitment scheme whose security rests on a computational assumption can be converted into canonical form, preserving its sum-binding property — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]].
- Honest binding implies sum-binding — [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]]. The formalized version: from a sum-binding adversary $(|\phi\rangle, U_0, U_1)$, the honest-binding adversary $(U_1U_0^\dagger, |\tilde\tau\rangle)$, where $|\tilde\tau\rangle$ is the normalized state left on $Z$ when $(I_C \otimes U_0)|\phi\rangle$ is projected onto $|\psi_0\rangle$, has advantage $\delta$ with $p_0 + p_1 \le 1 + 3\sqrt{\delta}$. The state $|\tilde\tau\rangle$ depends on the adversary and is in general not efficiently preparable, so this reduction uses honest binding against adversaries with quantum auxiliary states.
- [[sb-qcom-to-sh-qcom-hmy23|SB-QCOM ⇒ SH-QCOM]] and [[sh-qcom-to-sb-qcom-hmy23|SH-QCOM ⇒ SB-QCOM]]: the flavor conversion $|\psi'_b\rangle := (|0\rangle|\psi_0\rangle + (-1)^b|1\rangle|\psi_1\rangle)/\sqrt{2}$, with commitment register $\mathbb{C}^2 \otimes R$ and reveal register $C$, turns an $X$-hiding and $Y$-binding scheme into a $Y$-hiding and $X$-binding one, for $X, Y \in \{\text{computationally}, \text{statistically}, \text{perfectly}\}$, and calls the base scheme once — [[HMY23 - From the Hardness of Detecting Superpositions to Cryptography Quantum Public Key Encryption and Commitments|HMY23]] (arXiv v2, Theorem 6.1). Earlier conversions called the base scheme polynomially many times — [[CLS01 - How to Convert the Flavor of a Quantum Bit Commitment|CLS01]], [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]].
- Quantum bit commitments exist if and only if EFI pairs exist: efficiently samplable pairs of mixed states that are statistically far and computationally indistinguishable — [[BCQ23 - On the Computational Hardness Needed for Quantum Cryptography|BCQ23]] (arXiv v2, Theorem 4.6).
- If [[pseudorandom-quantum-state#prs-with-output-length-linear-in-the-key|PRS generators with output length linear in the key]] exist, then non-interactive quantum bit commitments for classical messages with computational hiding and statistical binding exist — [[MY22a - Quantum Commitments and Signatures Without One-Way Functions|MY22a]] (arXiv v3, Theorem 1.1).
- [[one-way-state-generator#pure-owsgs|Pure one-way state generators]] imply quantum bit commitments, through [[one-way-puzzle|one-way puzzles]] — [[KT24 - Commitments from Quantum One-Wayness|KT24]].

<!-- BEGIN GENERATED participates-in e813afa64585 -->

## Participates in

**Builds on Quantum bit commitment**

- [[statistically-binding-quantum-commitment-to-quantum-commitment|SB-QCOM ⇒ QCOM]] (via [[quantum-commitment#statistically-binding-quantum-commitments|Statistically binding quantum commitments]])
- [[sb-qcom-to-sh-qcom-hmy23|SB-QCOM ⇒ SH-QCOM]] (via [[quantum-commitment#statistically-binding-quantum-commitments|Statistically binding quantum commitments]])
- [[statistically-hiding-quantum-commitment-to-quantum-commitment|SH-QCOM ⇒ QCOM]] (via [[quantum-commitment#statistically-hiding-quantum-commitments|Statistically hiding quantum commitments]])
- [[sh-qcom-to-sb-qcom-hmy23|SH-QCOM ⇒ SB-QCOM]] (via [[quantum-commitment#statistically-hiding-quantum-commitments|Statistically hiding quantum commitments]])

**Produces Quantum bit commitment**

- [[statistically-binding-quantum-commitment-to-quantum-commitment|SB-QCOM ⇒ QCOM]]
- [[sb-qcom-to-sh-qcom-hmy23|SB-QCOM ⇒ SH-QCOM]] (via [[quantum-commitment#statistically-hiding-quantum-commitments|Statistically hiding quantum commitments]])
- [[statistically-hiding-quantum-commitment-to-quantum-commitment|SH-QCOM ⇒ QCOM]]
- [[sh-qcom-to-sb-qcom-hmy23|SH-QCOM ⇒ SB-QCOM]] (via [[quantum-commitment#statistically-binding-quantum-commitments|Statistically binding quantum commitments]])

<!-- END GENERATED participates-in -->
