---
type: primitive
status: draft
aliases:
  - PQC
  - Private quantum channel
  - Quantum one-time pad
  - QOTP
title: Private quantum channel
id: private-quantum-channel
formal:
  - theorem: CityQOTP.qotp_private
    prove2me: 139cce28-8e69-59c0-b4c5-df7e8fa9db44
  - theorem: CityQOTP.pauli_twirl
    prove2me: 57d0cd2b-2cf9-5eb9-b607-e2830e19fd1d
  - theorem: CityQOTP.qotp_side_info
    prove2me: 4266f03f-40ae-5cf3-b05f-b1805b32a89e
  - theorem: CityQOTP.pqc_side_info
    prove2me: 2b16835d-260b-563e-a63c-b8da5693d562
  - theorem: CityQOTP.pqc_output_mixed
    prove2me: 6042972d-d403-55a5-ae2c-d7de01c44766
  - theorem: CityQOTP.pqc_key_lower_bound
    prove2me: 1ed05c78-57d9-545d-83cb-d6bf08a9e0cc
  - theorem: CityQOTP.pqc_entropy_lower_bound
    prove2me: 98e60aee-1db9-525c-8a57-febeb129fd56
  - theorem: CityQOTP.pqc_iff_one_design
    prove2me: 18543728-3711-508e-8072-d37fd5697ea2
---

# Private quantum channel

A private quantum channel encrypts a quantum state with a classical key shared by sender and receiver: the sender applies a unitary chosen by the key, and to anyone without the key the ciphertext is the same state whatever was encrypted. The quantum one-time pad encrypts $n$ qubits with $2n$ uniform key bits, and no private quantum channel for $n$ qubits uses fewer — [[AMTW00 - Private Quantum Channels|AMTW00]], [[BR03 - Optimal Encryption of Quantum Bits|BR03]].

## Syntax

A private quantum channel on a register $A$ of dimension $d$ is a triple $\mathsf{PQC} = (\calK, p, \{U_k\}_{k \in \calK})$ of a finite key set $\calK$, a probability distribution $p$ on $\calK$ and unitaries $U_k$ on $A$ — [[AMTW00 - Private Quantum Channels|AMTW00]]:

- $\KeyGen() \to k$ samples $k$ with probability $p_k$;
- $\Enc(k, \rho) := U_k \rho U_k^\dagger$;
- $\Dec(k, \sigma) := U_k^\dagger \sigma U_k$.

Decryption inverts encryption under the same key. To an adversary without the key, a state $\rho$ on $A$ is sent to

$$
\calE_{\mathsf{PQC}}(\rho) := \sum_{k \in \calK} p_k\, U_k \rho U_k^\dagger .
$$

[[AMTW00 - Private Quantum Channels|AMTW00]] also allow the sender to append an ancilla in a fixed state before encrypting; this page treats channels without an ancilla.

## Properties

### Perfect privacy

$\mathsf{PQC}$ is **perfectly private** if there is a state $\rho_0$ on $A$ such that $\calE_{\mathsf{PQC}}(\rho) = \rho_0$ for every state $\rho$ on $A$ — [[AMTW00 - Private Quantum Channels|AMTW00]]. Every measurement of the ciphertext then has the same outcome distribution for all $\rho$, so no adversary, efficient or not, learns anything about $\rho$ from it — [[BR03 - Optimal Encryption of Quantum Bits|BR03]]. The ensembles $\{(p_k, U_k \rho U_k^\dagger)\}_k$ themselves may differ: for the one-qubit quantum one-time pad below, encrypting $|0\rangle$ gives the two computational-basis states and encrypting $|+\rangle$ gives the two Hadamard-basis states, each with probability $1/2$, and both average to $I/2$ — standard.

As an object, a private quantum channel denotes a perfectly private channel.

# Other results

- Quantum one-time pad: for $A$ of $n$ qubits, $\calK = \bits^n \times \bits^n$ with $p$ uniform and $U_{(a, b)} = X^a Z^b$, where $X^a Z^b |y\rangle = (-1)^{b \cdot y} |y \oplus a\rangle$, is perfectly private with $\rho_0 = 2^{-n} I$ — [[AMTW00 - Private Quantum Channels|AMTW00]], [[BR03 - Optimal Encryption of Quantum Bits|BR03]]. The proof is the Pauli twirl, $4^{-n} \sum_{a, b} X^a Z^b M (X^a Z^b)^\dagger = 2^{-n} \operatorname{tr}(M)\, I$ for every operator $M$ on $A$ — standard.
- Side information: if $\mathsf{PQC}$ is perfectly private with output $\rho_0$, then for every state $\rho_{AR}$ on $A$ and a reference register $R$ held by the adversary, $(\calE_{\mathsf{PQC}} \otimes \mathrm{id}_R)(\rho_{AR}) = \rho_0 \otimes \operatorname{tr}_A \rho_{AR}$, so encryption hides $A$ even from an adversary entangled with it — standard. This follows from privacy on states of $A$ alone, by linearity.
- Output state: a perfectly private channel without an ancilla has $\rho_0 = I/d$, since $\calE_{\mathsf{PQC}}(I/d) = I/d$ — [[AMTW00 - Private Quantum Channels|AMTW00]].
- Key length: a perfectly private channel on $A$ has at least $d^2$ keys of positive probability, each with $p_k \le 1/d^2$, so the key has Shannon entropy at least $2 \log_2 d$ bits; for $n$ qubits this is $4^n$ keys and $2n$ bits, which the quantum one-time pad meets — [[BR03 - Optimal Encryption of Quantum Bits|BR03]], [[AMTW00 - Private Quantum Channels|AMTW00]]. Both prove the $n$-qubit case. For general $d$, let $|\Phi\rangle$ be maximally entangled on $A \otimes A'$ with $\dim A' = d$ and $|\Phi_k\rangle := (U_k \otimes I)|\Phi\rangle$: the side-information identity with $\rho_0 = I/d$ gives $\sum_k p_k |\Phi_k\rangle\langle\Phi_k| = I/d^2$, and applying $\langle\Phi_k| \cdot |\Phi_k\rangle$ to both sides gives $p_k \le \sum_j p_j |\langle\Phi_j|\Phi_k\rangle|^2 = 1/d^2$.
- Unitary 1-designs: a channel without an ancilla is perfectly private if and only if $\calE_{\mathsf{PQC}}(M) = d^{-1} \operatorname{tr}(M)\, I$ for every operator $M$ on $A$, that is, if and only if $\{(p_k, U_k)\}$ is a unitary 1-design — standard.
