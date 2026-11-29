---
type: reduction
status: draft
title: "Factoring Blum integers ∈ BQP (Shor)"
aliases: []
id: red-factoring-blum-integers-to-bqp-shor97
kind: inclusion
hypotheses: [factoring-blum-integers]
conclusion: bqp
class: free
model: quantum
source:
  - "[[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]]"
security-loss: ""
rationale:
  formal: "Only the success-probability analysis is formalized: a uniformly random unit modulo $N$ yields a factor with probability at least $1 - 2^{1-k}$ for $k$ distinct prime factors, and order finding recovers the order $r$ with probability at least $\\varphi(r)/(3r)$; the quantum circuit and its gate count are not."
formal:
  - theorem: ShorAlgorithms.Reduction.factor_prob_ge
    prove2me: 10d88a2b-4f48-4e69-b9c6-bbb60b855ba6
    covers: part
  - theorem: ShorAlgorithms.OrderFinding.order_recovered_prob_ge
    prove2me: 699bec31-38a5-45ee-b6c4-31b00a8fc9ad
---

# Factoring Blum integers ∈ BQP (Shor)

## Statement

[[factoring#factoring-blum-integers|Factoring Blum integers]] is in [[bounded-error-quantum-polynomial-time|BQP]]: Shor's quantum algorithm finds, with constant probability and in polynomial time, a nontrivial factor of every odd composite $N$ that is not a prime power, Blum integers in particular — [[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]].

## Sketch

The algorithm is the period finding of [[fac-to-bqp-shor97|FAC ∈ BQP]] — [[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]]. Over the gate set $\{H, \mathrm{CNOT}, T\}$ of BQP, modular exponentiation is a reversible classical circuit and hence exact, while each controlled phase rotation of the Fourier transform is approximated within $1/\poly(n)$ in operator norm by a polynomial-size circuit over the gate set that is computable in polynomial time, which moves the success probability by at most $1/\poly(n)$ — standard.

## Notes

- A factorization of $N$ decides quadratic residuosity modulo $N$ by Euler's criterion modulo $p$ and $q$ ([[fac-to-qr-gm84|QR ⇒ FAC]]), so [[quadratic-residuosity|QR]] is in $\classBQP$ as well — standard.
- The same algorithm places general factoring in BQP: [[fac-to-bqp-shor97|FAC ∈ BQP]] — [[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]].
