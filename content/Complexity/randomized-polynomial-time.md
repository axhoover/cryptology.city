---
type: complexity-class
status: draft
aliases:
  - RP
  - Randomized polynomial-time
title: Randomized polynomial-time
id: rp
---

# Randomized polynomial-time

The class of decision problems solvable by a probabilistic polynomial-time Turing machine with one-sided error (no false positives):

1. If the answer is "yes," the machine accepts with probability at least 1/2.
2. If the answer is "no," the machine always rejects.

Running the machine $k$ times independently and accepting if any run accepts reduces the error probability to at most $2^{-k}$, since no run accepts a "no" instance — standard.

See the complexity zoo entry [here](https://complexityzoo.net/Complexity_Zoo:R#rp).

## Known relationships

- $\classP \subseteq \classRP \subseteq \classBPP$ ([[p-to-rp|P ⊆ RP]], [[rp-to-bpp|RP ⊆ BPP]]) — folklore.
- $\classRP \subseteq \classNP$: any accepting random string is a certificate ([[rp-to-np|RP ⊆ NP]]) — folklore.
- $\classZPP = \classRP \cap \classcoRP$, where [[zero-error-probabilistic-polynomial-time|ZPP]] is the zero-error class — [[Gil77 - Computational complexity of probabilistic Turing machines|Gil77]].
- It is widely believed that $\classRP = \classP$: if some Boolean function in $\mathbf{E} = \mathbf{DTIME}(2^{O(n)})$ has worst-case circuit complexity $2^{\Omega(n)}$ (every circuit computing it on all inputs of length $n$ has $2^{\Omega(n)}$ gates), then $\classBPP = \classP$ — [[IW97 - P = BPP if E Requires Exponential Circuits Derandomizing the XOR Lemma|IW97]] (Theorem 2.4 of the preliminary version) — and hence $\classRP = \classP$.

## Notable problems

- **Polynomial identity testing**: deciding whether two arithmetic circuits of depth $d$ with fan-in-two gates, over a finite field $\FF$ with more than $2^{d+1}$ elements and polynomial-time arithmetic (e.g. $\FF_p$ with $p$ given in binary), compute the same polynomial is in $\classcoRP$ — [[Gol08 - Computational Complexity A Conceptual Perspective|Gol08]] (Exercise 6.17 of the February 2007 draft). The degree of a multiplication gate is at most the sum of its inputs' degrees, so by induction on depth both circuits compute polynomials of total degree at most $2^d$; the test evaluates both, in polynomial time, at a point uniform in $S^n$ for a set $S \subseteq \FF$ of $2^{d+1}$ elements, and accepts iff the values agree. If the polynomials differ, their difference vanishes at that point with probability at most $2^d/|S| = 1/2$ by the [[schwartz-zippel-lemma|Schwartz–Zippel lemma]] — [[Sch80 - Fast Probabilistic Algorithms for Verification of Polynomial Identities|Sch80]].
- **Miller–Rabin primality test**: the test puts compositeness in $\classRP$, equivalently primality in $\classcoRP$ — [[Rab80 - Probabilistic Algorithm for Testing Primality|Rab80]]. Primality is in $\classP$ — [[AKS04 - PRIMES Is in P|AKS04]].

<!-- BEGIN GENERATED participates-in 2f23b6add747 -->

## Participates in

**Builds on Randomized polynomial-time**

- [[rp-to-bpp|RP ⊆ BPP]]
- [[rp-to-np|RP ⊆ NP]]

**Produces Randomized polynomial-time**

- [[p-to-rp|P ⊆ RP]]
- [[zpp-to-rp|ZPP ⊆ RP]]

<!-- END GENERATED participates-in -->
