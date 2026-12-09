---
type: barrier
status: draft
title: "No relativizing reduction from NP to BQP"
aliases: []
id: bar-np-to-bqp-bbbv97
hypotheses: [np]
conclusion: bqp
class: relativizing
consequences:
  - kind: contradiction
    target: ""
    class: relativizing
strength: unconditional
oracle: "a uniformly random length-preserving function"
source:
  - "[[BBBV97 - Strengths and Weaknesses of Quantum Computing|BBBV97]]"
rationale:
  class: "BBBV97 give an oracle relative to which NP is not contained in BQP, which rules out exactly the relativizing proofs of the inclusion (by the partial order, every fully-black-box one too) and says nothing about non-relativizing ones."
---

# No relativizing reduction from NP to BQP

## Statement

No relativizing proof places [[nondeterministic-polynomial-time|NP]] inside [[bounded-error-quantum-polynomial-time|BQP]]. Let $A$ be a uniformly random length-preserving function, used as an oracle, and let $\mathrm{BQTime}(T(n))^A$ be the class of languages accepted with probability at least $2/3$ by oracle quantum Turing machines $M^A$ running in time at most $T(n)$ on every input. For every $T(n) = o(2^{n/2})$, with probability 1 over $A$, the language $L_A = \{y : \exists x\ A(x) = y\} \in \classNP^A$ lies outside $\mathrm{BQTime}(T(n))^A$ — [[BBBV97 - Strengths and Weaknesses of Quantum Computing|BBBV97]] (Theorem 3.5). Since $\classBQP^A = \bigcup_k \mathrm{BQTime}(n^k)^A$, applying this to $T(n) = n^k$ for every $k$ and intersecting countably many probability-1 events gives $L_A \notin \classBQP^A$, so $\classNP^A \not\subseteq \classBQP^A$ with probability 1 — standard.

## Sketch

Redirecting $A$ at a single input $y$ to $1^n$ moves the final state of a machine running in time $T(n)$ by little for all but $O(T(n)^2)$ inputs $y$ (Corollary 3.4), and so changes its acceptance probability on input $1^n$ by less than $1/3$. Since $1^n$ has no preimage under $A$ with probability at least $1/4$ and a unique preimage with probability at least $1/e$, for $T(n) = o(2^{n/2})$ and all large $n$ the machine errs on input $1^n$ with probability at least $1/8$ over the values of $A$ on strings of length $n$, for every choice of $A$ on other lengths — [[BBBV97 - Strengths and Weaknesses of Quantum Computing|BBBV97]] (Theorem 3.5).

## Notes

- The exponent $1/2$ cannot be improved: [[bounded-error-quantum-polynomial-time#grover-search|Grover search]] decides $L_A$ in time $O(2^{n/2})$, while relative to a random oracle no classical probabilistic machine decides $L_A$ in time $o(2^n)$ — [[BBBV97 - Strengths and Weaknesses of Quantum Computing|BBBV97]] (Section 3), [[Grover96 - A fast quantum mechanical algorithm for database search|Grover96]].
- Relative to a uniformly random permutation oracle, with probability 1, $\classNP \cap \classcoNP$ is not contained in $\mathrm{BQTime}(T(n))$ for any $T(n) = o(2^{n/3})$ — [[BBBV97 - Strengths and Weaknesses of Quantum Computing|BBBV97]] (Theorem 3.6).
- The converse inclusion also fails relative to an oracle: [[no-bqp-to-np|No relativizing reduction from BQP to NP]] — [[RT19 - Oracle Separation of BQP and PH|RT19]]. Unrelativized, neither $\classNP \subseteq \classBQP$ nor $\classBQP \subseteq \classNP$ is known — standard.
