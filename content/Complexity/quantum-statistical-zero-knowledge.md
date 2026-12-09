---
type: complexity-class
status: draft
aliases:
  - QSZK
  - Quantum Statistical Zero-Knowledge
title: Quantum Statistical Zero-Knowledge
id: qszk
---

# Quantum Statistical Zero-Knowledge

The quantum analogue of [[statistical-zero-knowledge|SZK]]: the class of decision problems that have a quantum statistical zero-knowledge proof. In such a protocol, the verifier is a polynomial-time quantum algorithm, messages are quantum states, and the zero-knowledge condition requires that for every polynomial-time quantum verifier a quantum polynomial-time simulator produce an output statistically indistinguishable from that verifier's output after the interaction — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]].

See the complexity zoo entry [here](https://complexityzoo.net/Complexity_Zoo:Q#qszk).

## Notable problems

- **Quantum state distinguishability** (QSD): given quantum circuits $Q_0$ and $Q_1$, each acting on $m$ qubits and having $k$ specified output qubits, let $\rho_b$ be the state of the output qubits of $Q_b$ run on $|0^m\rangle$; decide whether $\rho_0$ and $\rho_1$ are (a) at least $\beta$ apart in trace distance or (b) at most $\alpha$ apart. For constants $0 < \alpha < \beta^2 < 1$, such as $\alpha = 1/3$ and $\beta = 2/3$, QSD is QSZK-complete: [[Wat02 - Limits on the Power of Quantum Statistical Zero-Knowledge|Wat02]] proves it complete for the honest-verifier class, which equals QSZK — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]]. This is the quantum analogue of the Statistical Difference problem, which is SZK-complete ([[statistical-difference-to-szk-sv03|Statistical Difference is SZK-complete]]).

## Known relationships

- $\classSZK \subseteq \classQSZK$ ([[szk-to-qszk|SZK ⊆ QSZK]]): a classical SZK proof system is in particular an honest-verifier quantum one, and the honest-verifier class equals QSZK — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]].
- QSZK is closed under complement: $\mathbf{coQSZK} = \classQSZK$ — [[Wat02 - Limits on the Power of Quantum Statistical Zero-Knowledge|Wat02]] for the honest-verifier class, which equals QSZK — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]]. This mirrors the classical fact that $\classSZK$ is closed under complement ([[coszk-to-szk-oka96|SZK = coSZK]]).
- $\classQSZK \subseteq \classQIP = \classPSPACE$ ([[qszk-to-qip|QSZK ⊆ QIP]], [[qip-to-pspace|QIP = PSPACE]]). [[Wat02 - Limits on the Power of Quantum Statistical Zero-Knowledge|Wat02]] proves $\classQSZK \subseteq \classPSPACE$ directly, for the honest-verifier class.
- Whether $\classSZK = \classQSZK$ is open — standard.

## Relevance to cryptography

Zero knowledge in QSZK is required against every polynomial-time quantum verifier, which may keep quantum state between rounds and take quantum auxiliary input entangled with qubits held by the distinguisher — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]]. The Goldreich–Micali–Wigderson graph-isomorphism proof, a classical protocol, is zero-knowledge against polynomial-time quantum verifiers — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]]. The proof systems that [[szk-to-qszk|SZK ⊆ QSZK]] gives are quantum: their honest prover and verifier perform quantum computations and the prover sends quantum messages — [[Wat06 - Zero-knowledge against quantum attacks|Wat06]].

<!-- BEGIN GENERATED participates-in 850c0822579d -->

## Participates in

**Builds on Quantum Statistical Zero-Knowledge**

- [[qszk-to-qip|QSZK ⊆ QIP]]

**Produces Quantum Statistical Zero-Knowledge**

- [[szk-to-qszk|SZK ⊆ QSZK]]

<!-- END GENERATED participates-in -->
