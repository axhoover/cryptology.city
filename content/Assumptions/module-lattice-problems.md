---
type: assumption
status: stub
aliases:
  - Module-SIVP
  - Module-SVP
  - Module lattice problems
title: Module lattice problems
id: worst-case-module-lattice-problems
variants:
  module-sivp-poly-factor: "#polynomial-factors"
  module-sivp-poly-factor-quantum: "#polynomial-factors-against-quantum-algorithms"
unlisted: true
---

# Module lattice problems

The module analogues of the shortest-vector and shortest-independent-vectors problems, stated for lattices arising as modules over the ring of integers of a number field; Module-LWE and Module-SIS reduce from their worst-case hardness.

TODO: Module-SVP.

## Module-SIVP

Let $R_n = \ZZ[x]/\langle x^n + 1 \rangle$ for $n$ a power of $2$, the ring over which [[shortest-integer-solution#module-sis|Module-SIS]] is stated. A rank-$d$ module $M \subseteq R_n^d$ is an $nd$-dimensional lattice in $\ZZ^{nd}$ through the coefficient vectors of its elements, with successive minima $\lambda_1(M) \le \cdots \le \lambda_{nd}(M)$ for the Euclidean norm. Given a basis of $M$ as a lattice, $\mathrm{Module\text{-}SIVP}_\gamma$ asks for $nd$ linearly independent vectors of $M$, each of norm at most $\gamma \cdot \lambda_{nd}(M)$. Rank $d = 1$ gives SIVP on ideal lattices, and $n = 1$ gives [[shortest-independent-vectors-problem|SIVP]] — [[LS15 - Worst-case to average-case reductions for module lattices|LS15]].

Module-SIVP is **hard** if there is a polynomial-time computable $\gamma(N) \ge 1$ such that for all polynomially bounded, efficiently computable functions $n = n(\secpar)$, a power of $2$, and $d = d(\secpar) \ge 1$ with $n(\secpar) \cdot d(\secpar) \ge \secpar$, every probabilistic polynomial-time classical algorithm, for all sufficiently large $\secpar$, fails with probability above $1/3$ to solve $\mathrm{Module\text{-}SIVP}_{\gamma(nd)}$ on some rank-$d(\secpar)$ module over $R_{n(\secpar)}$. As an object, Module lattice problems denotes this hardness.

# Variations

## Polynomial factors

Module-SIVP is **hard for polynomial factors** if for every constant $c > 0$ and all polynomially bounded, efficiently computable functions $n = n(\secpar)$, a power of $2$, and $d = d(\secpar) \ge 1$ with $n(\secpar) \cdot d(\secpar) \ge \secpar$, every probabilistic polynomial-time classical algorithm, for all sufficiently large $\secpar$, fails with probability above $1/3$ to solve $\mathrm{Module\text{-}SIVP}_{(nd)^c}$ on some rank-$d(\secpar)$ module over $R_{n(\secpar)}$. The bound $nd \ge \secpar$ excludes families of bounded dimension, on which exact SIVP is solvable in polynomial time — standard. This is the hypothesis of the classical reduction to [[shortest-integer-solution#module-sis|Module-SIS]] ([[module-svp-to-module-sis-ls15|Module-SIVP ⇒ Module-SIS]]) — [[LS15 - Worst-case to average-case reductions for module lattices|LS15]].

## Polynomial factors against quantum algorithms

Module-SIVP is **quantumly hard for polynomial factors** if for every constant $c > 0$ and all polynomially bounded, efficiently computable functions $n = n(\secpar)$, a power of $2$, and $d = d(\secpar) \ge 1$ with $n(\secpar) \cdot d(\secpar) \ge \secpar$, every polynomial-time quantum algorithm, for all sufficiently large $\secpar$, fails with probability above $1/3$ to solve $\mathrm{Module\text{-}SIVP}_{(nd)^c}$ on some rank-$d(\secpar)$ module over $R_{n(\secpar)}$. This is the hypothesis of the quantum reduction to [[learning-with-errors#module-lwe|Module LWE]] ([[module-svp-to-module-lwe-ls15|Module-SIVP ⇒ Module LWE]]) — [[LS15 - Worst-case to average-case reductions for module lattices|LS15]].

# Attacks

- **Approximation factors $O(kn)$ in quasi-polynomial quantum time**: for a module lattice $\Lambda$ of rank $k$ over $R_n$, a quantum algorithm computes the canonical filtration of $\Lambda$, and with it $nk$ linearly independent $y_1, \ldots, y_{nk} \in \Lambda$ with $\|y_j\| \le \Phi_{nk}\lambda_j(\Lambda)$ for all $j$, where $\Phi_{nk} = O(kn)$, a point of $\Lambda$ within $(1 + 4\Phi_{nk}^2)^{1/2}$ of the distance of a rational target, and, for every rational $\gamma > 1$, all points of $\Lambda$ within distance $\mathrm{nd}_{\min}(\Lambda)/\gamma$ of a target; the running time is quasi-polynomial in $n$ if and only if $k \le \log^{O(1)} n$ — [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] (Theorems A and B, Corollary 9.9 and Section 9.6). It also solves GapSVP restricted to these lattices within $\sqrt{kn}$. Rank $k > n^{1/7}$ already exceeds $2^{kn}$ steps, against $2^{O(kn)}$ for an approximation of the canonical filtration by [[Dad19 - On Approximating the Covering Radius and Finding Dense Lattice Subspaces|Dad19]], so the bounds are quasi-polynomial only at polylogarithmic rank, and they are asymptotic and galactic in the sense recorded for [[learning-with-errors#quasi-polynomial-quantum-algorithm-for-module-lwe-with-short-secret|Module-LWE]]. No bound here is polynomial time, so [[#Polynomial factors against quantum algorithms|quantum hardness for polynomial factors]], the hypothesis of the reduction to [[learning-with-errors#module-lwe|Module LWE]], is not refuted. On the same lattices the algorithm solves the worst-case problem that [[LS15 - Worst-case to average-case reductions for module lattices|LS15]] reduce to search Module-LWE, at every noise rate at which polynomially many samples determine the secret — [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] (Proposition 13.5).

<!-- BEGIN GENERATED participates-in cb7563eeb203 -->

## Participates in

**Builds on Module lattice problems**

- [[module-sivp-poly-factor-quantum-to-module-sivp-poly-factor|Quantum polynomial-factor Module-SIVP ⇒ Module-SIVP for polynomial factors]] (via [[module-lattice-problems#polynomial-factors-against-quantum-algorithms|Polynomial factors against quantum algorithms]])
- [[module-sivp-poly-factor-to-module-sivp|Module-SIVP for polynomial factors ⇒ Module-SIVP]] (via [[module-lattice-problems#polynomial-factors|Polynomial factors]])
- [[module-svp-to-module-lwe-ls15|Module-SIVP ⇒ Module LWE]] (via [[module-lattice-problems#polynomial-factors-against-quantum-algorithms|Polynomial factors against quantum algorithms]])
- [[module-svp-to-module-sis-ls15|Module-SIVP ⇒ Module-SIS]] (via [[module-lattice-problems#polynomial-factors|Polynomial factors]])

**Produces Module lattice problems**

- [[module-sivp-poly-factor-quantum-to-module-sivp-poly-factor|Quantum polynomial-factor Module-SIVP ⇒ Module-SIVP for polynomial factors]] (via [[module-lattice-problems#polynomial-factors|Polynomial factors]])
- [[module-sivp-poly-factor-to-module-sivp|Module-SIVP for polynomial factors ⇒ Module-SIVP]]

<!-- END GENERATED participates-in -->
