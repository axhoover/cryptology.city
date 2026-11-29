---
type: reduction
status: draft
title: FAC ∈ BQP (Shor)
aliases: []
id: red-fac-to-bqp-shor97
kind: inclusion
hypotheses: [fac]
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

# FAC ∈ BQP (Shor)

## Statement

[[factoring|Factoring]] is in [[bounded-error-quantum-polynomial-time|BQP]]: a quantum algorithm finds a nontrivial factor of an $n$-bit composite $N$ with constant success probability using $\tilde{O}(n^2)$ quantum gates with fast integer multiplication, or $\tilde{O}(n^3)$ with schoolbook arithmetic — [[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]].

## Sketch

Factoring $N$ reduces classically to finding the multiplicative order $r$ of a random $a \in \ZZ_N^*$: for odd $N$ that is not a prime power, the other cases being handled classically, with probability at least $1/2$ the order $r$ is even, $a^{r/2} \not\equiv -1 \pmod N$, and $\gcd(a^{r/2} - 1, N)$ is a nontrivial factor. The order is the period of $x \mapsto a^x \bmod N$, which the quantum Fourier transform over $\ZZ_{2^m}$ with $2^m \approx N^2$ recovers through continued fractions — [[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]]. Over the gate set $\{H, \mathrm{CNOT}, T\}$ of BQP, modular exponentiation is a reversible classical circuit and hence exact, while each controlled phase rotation of the Fourier transform is approximated within $1/\poly(n)$ in operator norm by a polynomial-size circuit over the gate set that is computable in polynomial time, which moves the success probability by at most $1/\poly(n)$ — standard.

## Notes

- The same period finding solves [[bqp-to-dlog-shor97|discrete logarithms]], so factoring- and discrete-logarithm-based cryptography fall to a large quantum computer — [[Shor97 - Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer|Shor97]].
