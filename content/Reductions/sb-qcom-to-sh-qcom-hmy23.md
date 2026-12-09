---
type: reduction
status: draft
title: "SB-QCOM ⇒ SH-QCOM"
aliases: []
id: red-statistically-binding-quantum-commitment-to-statistically-hiding-quantum-commitment-hmy23
kind: implication
hypotheses: [statistically-binding-quantum-commitment]
conclusion: statistically-hiding-quantum-commitment
class: unstated
model: quantum
source:
  - "[[HMY23 - From the Hardness of Detecting Superpositions to Cryptography Quantum Public Key Encryption and Commitments|HMY23]]"
security-loss: ""
rationale:
  model: "The schemes and the adversaries are quantum."
  formal: "Proved in finite dimension, for fixed reductions and without efficiency: every distinguisher for the converted scheme, given as a unitary circuit followed by a projective measurement, yields an honest-binding adversary against the base scheme whose advantage is at least the square of the distinguisher's advantage; and for every honest-binding adversary $(U, |\\tau\\rangle)$ against the converted scheme, two Hadamard tests of $U$ are distinguishers for the base scheme whose advantages sum to at least $|\\langle \\psi'_1, \\tau | (I \\otimes U) | \\psi'_0, \\tau \\rangle|$. Only this amplitude, in which the auxiliary register returns to $|\\tau\\rangle$, is bounded, not the full honest-binding advantage."
formal:
  - theorem: CityQCom.flavor_hiding
    prove2me: 628dfad2-e2f5-5fd4-95d0-3c4fddaa2a74
    covers: part
  - theorem: CityQCom.flavor_binding
    prove2me: cce7d68c-3f42-56d7-a814-ad48899c434b
---

# SB-QCOM ⇒ SH-QCOM

## Statement

If $\mathsf{QCOM} = (Q_0, Q_1)$ is a [[quantum-commitment#statistically-binding-quantum-commitments|statistically binding quantum bit commitment]], with $|\psi_b\rangle = Q_b|0\rangle_{CR}$, then the canonical scheme $\mathsf{QCOM}'$ with commitment register $\mathbb{C}^2 \otimes R$, reveal register $C$ and states

$$
|\psi'_b\rangle := \frac{1}{\sqrt{2}}\left(|0\rangle|\psi_0\rangle + (-1)^b|1\rangle|\psi_1\rangle\right)
$$

is a [[quantum-commitment#statistically-hiding-quantum-commitments|statistically hiding quantum bit commitment]]: statistical honest binding of $\mathsf{QCOM}$ gives statistical hiding of $\mathsf{QCOM}'$, and computational hiding of $\mathsf{QCOM}$ gives computational honest binding of $\mathsf{QCOM}'$ — [[HMY23 - From the Hardness of Detecting Superpositions to Cryptography Quantum Public Key Encryption and Commitments|HMY23]]. $\mathsf{QCOM}'$ runs $Q_0$ and $Q_1$ once each, controlled on the first qubit.

## Notes

- [[sh-qcom-to-sb-qcom-hmy23|SH-QCOM ⇒ SB-QCOM]] is the converse, by the same conversion — [[HMY23 - From the Hardness of Detecting Superpositions to Cryptography Quantum Public Key Encryption and Commitments|HMY23]]. Earlier conversions between the two flavors called the base scheme polynomially many times — [[CLS01 - How to Convert the Flavor of a Quantum Bit Commitment|CLS01]], [[Yan22 - General Properties of Quantum Bit Commitments|Yan22]].
