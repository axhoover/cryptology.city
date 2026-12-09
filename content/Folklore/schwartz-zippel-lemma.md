---
type: folklore
status: draft
aliases:
  - Schwartz-Zippel lemma
  - Schwartz-Zippel
title: Schwartz–Zippel lemma
id: schwartz-zippel-lemma
---

# Schwartz–Zippel lemma

Let $\FF$ be a field, $p \in \FF[x_1, \ldots, x_n]$ a nonzero polynomial of total degree at most $d$, and $S \subseteq \FF$ a finite nonempty set. Then

$$
\Pr_{r \getsr S^n}\!\left[p(r) = 0\right] \le \frac{d}{|S|}
$$

— [[Sch80 - Fast Probabilistic Algorithms for Verification of Polynomial Identities|Sch80]] (Corollary 1). DeMillo and Lipton, and independently Zippel, proved that a nonzero $p$ of degree at most $e < |S|$ in each variable satisfies $\Pr_{r \getsr S^n}\!\left[p(r) = 0\right] \le 1 - (1 - e/|S|)^n$ — [[DL78 - A Probabilistic Remark on Algebraic Program Testing|DL78]], [[Zip79 - Probabilistic Algorithms for Sparse Polynomials|Zip79]]; neither bound implies the other — [[BCPS18 - On Zeros of a Polynomial in a Finite Grid|BCPS18]] (Theorem 4.5, Example 4.7).

Nonzero means nonzero as a formal polynomial, and the bound is informative only for $d < |S|$: the nonzero polynomial $x^q - x$ vanishes on all of $\FF_q$.

## Proof

Induction on $n$. For $n = 1$, a nonzero univariate polynomial of degree at most $d$ has at most $d$ roots. For $n > 1$, write $p = \sum_{i=0}^{k} x_1^i\, p_i(x_2, \ldots, x_n)$ with $p_k \ne 0$; then $p_k$ has total degree at most $d - k$, so $\Pr[p_k(r_2, \ldots, r_n) = 0] \le (d - k)/|S|$ by induction. When $p_k(r_2, \ldots, r_n) \ne 0$, the polynomial $p(x_1, r_2, \ldots, r_n)$ is a nonzero univariate polynomial of degree $k$, so the independent $r_1$ is a root with probability at most $k/|S|$. A union bound gives $d/|S|$ — standard.

The proof uses only that a nonzero univariate polynomial of degree $k$ has at most $k$ roots, so the bound holds over every integral domain — [[Sch80 - Fast Probabilistic Algorithms for Verification of Polynomial Identities|Sch80]].

## Uses

- Two distinct polynomials of total degree at most $d$ agree on at most a $d/|S|$ fraction of $S^n$, which gives a one-sided-error test of whether a polynomial given by an evaluation procedure is identically zero ([[randomized-polynomial-time|polynomial identity testing]]) — [[Sch80 - Fast Probabilistic Algorithms for Verification of Polynomial Identities|Sch80]].
- A univariate polynomial identity of degree at most $d$ over a finite field $\FF$, checked at one uniformly random point of $\FF$ sampled independently of both sides, is sound up to error $d/|\FF|$, as in the divisibility check of a [[arithmetization#qap-quadratic-arithmetic-program|QAP]] ([[GGPR13 - Quadratic Span Programs and Succinct NIZKs without PCPs|GGPR13]]): if the identity is false, the two sides differ by a nonzero polynomial of degree at most $d$, and the lemma with $n = 1$ and $S = \FF$ bounds the probability that the point is one of its roots.
- Generic-group lower bounds, such as [[ggm-to-dlog-sho97|GGM ⇒ DLOG]], use a version of this lemma to bound the probability that two distinct polynomials in the hidden exponents agree at a random point — [[Sho97 - Lower Bounds for Discrete Logarithms and Related Problems|Sho97]].
