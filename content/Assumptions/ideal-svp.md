---
type: assumption
status: draft
aliases:
  - Ideal-SVP
  - Ideal Shortest Vector Problem
title: Ideal Shortest Vector Problem
id: ideal-svp
variants:
  ideal-svp-poly-factor: "#polynomial-factors"
  ideal-svp-poly-factor-quantum: "#polynomial-factors-against-quantum-algorithms"
unlisted: true
---

# Ideal Shortest Vector Problem

The Shortest Vector Problem restricted to ideal lattices: given an ideal of a power-of-two cyclotomic ring, find a nonzero element within a factor $\gamma$ of the shortest.

## Assumption

For $n$ a power of $2$, let $R_n := \ZZ[x]/\langle x^n + 1 \rangle$, the ring of integers of the $2n$-th cyclotomic field. An **ideal lattice** of $R_n$ is a nonzero ideal $I \subseteq R_n$, given by a $\ZZ$-basis and normed by the Euclidean norm $\|\cdot\|$ of coefficient vectors in $\ZZ^n$; $\lambda_1(I)$ is the norm of a shortest nonzero element of $I$. For $x^n + 1$ the canonical embedding is $\sqrt{n}$ times an isometry of the coefficient embedding, so the problem below is the same in either embedding — standard.

For $\gamma = \gamma(n) \ge 1$, **$\gamma$-Ideal-SVP** asks: given an ideal lattice $I$ of $R_n$, output a nonzero $v \in I$ with $\|v\| \le \gamma \cdot \lambda_1(I)$. A larger $\gamma$ makes the problem easier: a solution for $\gamma$ is one for every $\gamma' \ge \gamma$ — standard.

**Ideal-SVP is hard** for a factor $\gamma(n)$ if no probabilistic polynomial-time classical algorithm solves $\gamma$-Ideal-SVP in the worst case: for every such algorithm and all sufficiently large powers of two $n$ there is an ideal lattice $I$ of $R_n$ on which it fails, with probability above $1/3$, to output a nonzero $v \in I$ with $\|v\| \le \gamma(n) \cdot \lambda_1(I)$. As an object, Ideal-SVP denotes worst-case hardness of $\gamma$-Ideal-SVP for some factor $\gamma(n) \ge 1$.

# Variations

## Polynomial factors

Ideal-SVP is **hard for polynomial factors** if for every constant $c > 0$ no probabilistic polynomial-time classical algorithm solves $n^c$-Ideal-SVP in the worst case: for every such algorithm and all sufficiently large powers of two $n$ there is an ideal lattice $I$ of $R_n$ on which it fails, with probability above $1/3$, to output a nonzero $v \in I$ with $\|v\| \le n^c \cdot \lambda_1(I)$. Since $\|v\|_\infty \le \|v\| \le \sqrt{n}\,\|v\|_\infty$, the family of factors $n^c$ is the same in the $\ell_\infty$ norm — standard. This is the hypothesis of the classical reduction to [[shortest-integer-solution#ring-sis|Ring-SIS]] — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]].

## Polynomial factors against quantum algorithms

Ideal-SVP is **quantumly hard for polynomial factors** if for every constant $c > 0$ no polynomial-time quantum algorithm solves $n^c$-Ideal-SVP in the worst case: for every such algorithm and all sufficiently large powers of two $n$ there is an ideal lattice $I$ of $R_n$ on which it fails, with probability above $1/3$, to output a nonzero $v \in I$ with $\|v\| \le n^c \cdot \lambda_1(I)$. This is the hypothesis of the quantum reduction to [[learning-with-errors#ring-lwe|Ring LWE]] — [[LPR10 - On ideal lattices and learning with errors over rings|LPR10]].

# Attacks

- **Polynomial factors in quasi-polynomial quantum time**: over $R_n$, a quantum algorithm solves $\gamma$-Ideal-SVP in the worst case for $\gamma = (1 + o(1))\,n/(2\pi)$, in time quasi-polynomial in $n$ — [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] (Theorem B(b) at module rank $k = 1$, and Section 9.4). For a number field $K$ of degree $n$ that is Galois over a totally real subfield — a totally real field, a CM field or any Galois extension of $\mathbb{Q}$ — given a $\ZZ$-basis of $\mathcal{O}_K$, its multiplication table and the complex conjugations of $K$, a Las Vegas quantum algorithm computes from a fractional ideal $I$ linearly independent $y_1, \ldots, y_n \in I$ of norm at most $\gamma \lambda_1(I)$ in the canonical embedding, so solving approximate SVP and SIVP on fractional ideals within $\gamma$; for $K$ totally real or a CM field, which includes the cyclotomic fields, $\gamma \le C' n (\ln 2n)^{1/2}\mathrm{rd}_K$ for an absolute constant $C'$, and the root discriminant $\mathrm{rd}_K$ of a cyclotomic field is at most its degree, so $\gamma \le C' n^2 (\ln 2n)^{1/2}$ there. The expected number of steps is $n^{2\log n}\poly(\beta)$ on an input of $\beta$ bits — [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] (Theorem 26.3(b), Remark 26.4 and Section 26.3). Neither bound is polynomial time, so neither refutes [[#Polynomial factors against quantum algorithms|quantum hardness for polynomial factors]], the hypothesis of the reduction to [[learning-with-errors#ring-lwe|Ring LWE]]; both are galactic in the sense recorded for [[learning-with-errors#quasi-polynomial-quantum-algorithm-for-module-lwe-with-short-secret|Module-LWE]]. By comparison, a quantum polynomial-time algorithm finds a $2^{\tilde{O}(\sqrt{n})}$-approximate shortest vector in any _principal_ ideal of a cyclotomic ring of prime-power index — [[CDPR16 - Recovering Short Generators of Principal Ideals in Cyclotomic Rings|CDPR16]] — and, under a number-theoretic hypothesis on close principal multiples, in any ideal of such a ring — [[CDW17 - Short Stickelberger Class Relations and Application to Ideal-SVP|CDW17]].

<!-- BEGIN GENERATED participates-in 992ae93e2327 -->

## Participates in

**Builds on Ideal Shortest Vector Problem**

- [[ideal-svp-poly-factor-quantum-to-ideal-svp-poly-factor|Quantum polynomial-factor Ideal-SVP ⇒ Ideal-SVP for polynomial factors]] (via [[ideal-svp#polynomial-factors-against-quantum-algorithms|Polynomial factors against quantum algorithms]])
- [[ideal-svp-poly-factor-to-ideal-svp|Ideal-SVP for polynomial factors ⇒ Ideal-SVP]] (via [[ideal-svp#polynomial-factors|Polynomial factors]])
- [[ideal-svp-to-ring-lwe-lpr10|Quantum polynomial-factor Ideal-SVP ⇒ Ring LWE]] (via [[ideal-svp#polynomial-factors-against-quantum-algorithms|Polynomial factors against quantum algorithms]])
- [[ideal-svp-to-ring-sis-lm06|Polynomial-factor Ideal-SVP ⇒ Ring-SIS]] (via [[ideal-svp#polynomial-factors|Polynomial factors]])

**Produces Ideal Shortest Vector Problem**

- [[ideal-svp-poly-factor-quantum-to-ideal-svp-poly-factor|Quantum polynomial-factor Ideal-SVP ⇒ Ideal-SVP for polynomial factors]] (via [[ideal-svp#polynomial-factors|Polynomial factors]])
- [[ideal-svp-poly-factor-to-ideal-svp|Ideal-SVP for polynomial factors ⇒ Ideal-SVP]]

<!-- END GENERATED participates-in -->
