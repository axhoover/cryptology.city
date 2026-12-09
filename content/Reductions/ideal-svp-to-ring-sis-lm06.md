---
type: reduction
status: draft
title: "Polynomial-factor Ideal-SVP ⇒ Ring-SIS"
aliases: []
id: red-ideal-svp-to-ring-sis-lm06
kind: implication
hypotheses: [ideal-svp-poly-factor]
conclusion: ring-sis
class: fully-black-box
model: standard
source:
  - "[[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]]"
security-loss: "polynomial"
rationale:
  class: "The worst-case algorithm builds random Ring-SIS instances from its input ideal lattice and calls the collision finder only as an oracle, for every solver with noticeable success probability."
---

# Polynomial-factor Ideal-SVP ⇒ Ring-SIS

## Statement

For $n$ a power of $2$, let $R = \ZZ[x]/\langle x^n + 1 \rangle$, $R_q = R/qR$, $\|g\|_\infty$ the largest absolute value of a coefficient of $g$, and $\lambda_1^\infty(I)$ the least $\|g\|_\infty$ over nonzero $g \in I$. For integers $d \ge 1$ and $m > \log q / \log 2d$ with $q > 6dmn^{1.5}\log n$, there is a polynomial-time reduction that, for every nonzero ideal $I$ of $R$, finds a nonzero $g \in I$ with $\|g\|_\infty \le \gamma\,\lambda_1^\infty(I)$, $\gamma = 72dmn\log^2 n$, given any algorithm that finds with non-negligible probability a collision of $h(b_1, \ldots, b_m) = \sum_i a_i b_i \in R_q$ on inputs with $\|b_i\|_\infty \le d$, for uniform $a_1, \ldots, a_m \in R_q$ — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]] (Theorem 5.1, with expansion factor $E = 3$ for $x^n + 1$ by Theorem 3.3 and Section 5.1).

At $q = n^3$, $m = \ell = 3\log n + 1$, $\beta = \sqrt{n\ell}$ and $d = \lceil \beta/2 \rceil$, the parameters lie in the [[shortest-integer-solution#ring-sis|Ring-SIS]] regime $n\ell \ge n \log q + 1$, $\sqrt{n\ell} \le \beta < q$, and the conditions hold for all large $n$: $\log q / \log 2d \le \log q < \ell$, and $6d\ell n^{1.5}\log n \le 6n^2\ell^{1.5}\log n \le 48n^2\log^{2.5} n < n^3$. A Ring-SIS solution $\mathbf{z}$ with $\|\mathbf{z}\| \le \beta \le 2d$ has coefficients in $[-2d, 2d]$, so $\lceil \mathbf{z}/2 \rceil$ and $\lceil \mathbf{z}/2 \rceil - \mathbf{z}$, taken coefficientwise, are a collision on inputs of $\ell_\infty$ norm at most $d$; and $\|g\|_\infty \le \gamma\,\lambda_1^\infty(I)$ gives $\|g\| \le \sqrt{n}\,\gamma\,\lambda_1(I)$, since $\|g\| \le \sqrt{n}\,\|g\|_\infty$ and $\lambda_1^\infty(I) \le \lambda_1(I)$, with $\sqrt{n}\,\gamma \le 576n^2\log^{3.5} n < n^3$ for large $n$ — standard. So if [[ideal-svp#polynomial-factors|Ideal-SVP is hard for polynomial factors]], Ring-SIS over $R$ is hard at these parameters.

## Sketch

Ajtai's iterative basis shortening ([[Ajt96 - Generating hard instances of lattice problems|Ajt96]]) over the ring: random Ring-SIS instances are generated from Gaussian-perturbed points of the worst-case ideal lattice, and a short solution combines the samples into a vector of the ideal lattice shorter than the longest current basis vector; iterating shortens the basis to within a polynomial factor of the shortest vector.

## Notes

- LM06 prove the reduction for every monic $f \in \ZZ[x]$ of degree $n$, irreducible over $\ZZ$ and with polynomially bounded expansion factor, from worst-case approximate SVP on ideal lattices of $\ZZ[x]/\langle f \rangle$; $x^n + 1$ for $n$ a power of $2$ is such an $f$ — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]]. For general $f$, $\ZZ[x]/\langle f \rangle$ need not be the ring of integers of $\mathbb{Q}[x]/\langle f \rangle$ — standard.
- [[PR06 - Efficient Collision-Resistant Hashing from Worst-Case Assumptions on Cyclic Lattices|PR06]] independently and concurrently obtain collision-resistant hashing from worst-case problems on cyclic lattices, $f = x^n - 1$, with the knapsack domain suitably restricted.
