---
type: assumption
status: stub
aliases:
  - GapSVP
  - Shortest Vector Problem
  - SVP
title: Shortest Vector Problem
id: gapsvp
variants:
  gapsvp-sub-sqrt-n: "#factors-below-square-root-of-n"
  gapsvp-sqrt-n: "#factor-square-root-of-n"
  gapsvp-sqrt-n-over-log-n: "#factor-square-root-of-n-over-log-n"
  gapsvp-poly-factor: "#polynomial-factors"
  gapsvp-poly-factor-quantum: "#polynomial-factors-against-quantum-algorithms"
---

# Shortest Vector Problem

The promise problem of deciding, given a lattice basis and a parameter $d$, whether the lattice's shortest nonzero vector is shorter than $d$ or longer than $\gamma \cdot d$, for an approximation factor $\gamma$.

An instance of $\mathrm{GapSVP}_\gamma$ is a basis $B$ of an $n$-dimensional lattice $L$ and a rational $d > 0$, with $\lambda_1(L) \le d$ (yes) or $\lambda_1(L) > \gamma(n) \cdot d$ (no). GapSVP is **hard** if there is a polynomial-time computable $\gamma(n) \ge 1$ such that for every probabilistic polynomial-time classical algorithm and all sufficiently large $n$, some $n$-dimensional instance $(B, d)$ meeting the promise is answered wrongly with probability above $1/3$. $\mathrm{GapSVP}_\gamma$ is not hard for every $\gamma$: LLL basis reduction solves $\mathrm{GapSVP}_{2^{n/2}}$ in polynomial time — standard.

# Variations

A larger approximation factor makes the promise problem easier, so a containment proved for $\mathrm{GapSVP}_\gamma$ holds for every $\gamma' \ge \gamma$ — standard.

## Factors below square root of n

$\mathrm{GapSVP}_\gamma$ for $\gamma(n) = n^{1/2 - \varepsilon}$, for a fixed constant $0 < \varepsilon < 1/2$. For every such $\varepsilon$ it is $\classNP$-hard under deterministic Karp reductions ([[np-to-gapsvp-sub-sqrt-n-hs26|NP ⇒ GapSVP below factor √n]]) — [[HS26 - Resolving the Hardness of Approximation Factor for the Euclidean Shortest Vector Problem and More|HS26]].

## Factor square root of n

$\mathrm{GapSVP}_\gamma$ for $\gamma(n) \ge c\sqrt{n}$, where $c$ is the suitable absolute constant for which $\mathrm{GapSVP}_{c\sqrt n}$ lies in $\classcoNP$ — [[AR04 - Lattice Problems in NP intersect coNP|AR04]]. The theorem does not give $c = 1$.

## Factor square root of n over log n

$\mathrm{GapSVP}_\gamma$ for $\gamma(n) \ge c\sqrt{n / \log n}$ for some constant $c > 0$, the regime in which it lies in $\classcoAM$ — [[GG00 - On the limits of non-approximability of lattice problems|GG00]].

## Polynomial factors

GapSVP is **hard for polynomial factors** if for every constant $c > 0$ no probabilistic polynomial-time classical algorithm solves $\mathrm{GapSVP}_{n^c}$ in the worst case: for every such algorithm and all sufficiently large $n$ there are a basis of an $n$-dimensional lattice $L$ and a rational $d > 0$ with $\lambda_1(L) \le d$ or $\lambda_1(L) > n^c d$ on which it answers wrongly with probability above $1/3$. Worst-case hardness of approximating GapSVP to within small polynomial factors is the hypothesis of the classical reductions to [[learning-with-errors|LWE]] — [[Pei09 - Public-Key Cryptosystems from the Worst-Case Shortest Vector Problem|Pei09]], [[BLPRS13 - Classical Hardness of Learning with Errors|BLPRS13]].

## Polynomial factors against quantum algorithms

GapSVP is **quantumly hard for polynomial factors** if for every constant $c > 0$ no polynomial-time quantum algorithm solves $\mathrm{GapSVP}_{n^c}$ in the worst case: for every such algorithm and all sufficiently large $n$ there are a basis of an $n$-dimensional lattice $L$ and a rational $d > 0$ with $\lambda_1(L) \le d$ or $\lambda_1(L) > n^c d$ on which it answers wrongly with probability above $1/3$. This is the hypothesis of the quantum reduction to [[learning-with-errors|LWE]] — [[Reg05 - On Lattices, Learning with Errors, Random Linear Codes, and Cryptography|Reg05]].

<!-- BEGIN GENERATED participates-in 56cc50f74a6b -->

## Participates in

**Builds on Shortest Vector Problem**

- [[gapsvp-poly-factor-quantum-to-gapsvp-poly-factor|Quantum polynomial-factor GapSVP ⇒ GapSVP for polynomial factors]] (via [[shortest-vector-problem#polynomial-factors-against-quantum-algorithms|Polynomial factors against quantum algorithms]])
- [[gapsvp-poly-factor-to-gapsvp|GapSVP for polynomial factors ⇒ GapSVP]] (via [[shortest-vector-problem#polynomial-factors|Polynomial factors]])
- [[gapsvp-poly-factor-to-lwe-blprs13|Polynomial-factor GapSVP ⇒ LWE (polynomial modulus)]] (via [[shortest-vector-problem#polynomial-factors|Polynomial factors]])
- [[gapsvp-poly-factor-to-lwe-pei09|Polynomial-factor GapSVP ⇒ LWE (exponential modulus)]] (via [[shortest-vector-problem#polynomial-factors|Polynomial factors]])
- [[gapsvp-to-coam-gg00|GapSVP ∈ coAM for γ ≥ √(n/log n)]] (via [[shortest-vector-problem#factor-square-root-of-n-over-log-n|Factor square root of n over log n]])
- [[gapsvp-to-conp-ar04|GapSVP ∈ coNP for γ ≥ c√n]] (via [[shortest-vector-problem#factor-square-root-of-n|Factor square root of n]])
- [[gapsvp-to-lwe-reg05|Quantum polynomial-factor GapSVP ⇒ LWE]] (via [[shortest-vector-problem#polynomial-factors-against-quantum-algorithms|Polynomial factors against quantum algorithms]])
- [[gapsvp-to-np|GapSVP ∈ NP]]
- [[gapsvp-to-sis-ajt96|Polynomial-factor GapSVP ⇒ SIS]] (via [[shortest-vector-problem#polynomial-factors|Polynomial factors]])
- [[gapsvp-to-szk-mv03|GapSVP ∈ SZK for γ ≥ √(n/log n)]] (via [[shortest-vector-problem#factor-square-root-of-n-over-log-n|Factor square root of n over log n]])

**Produces Shortest Vector Problem**

- [[gapsvp-poly-factor-quantum-to-gapsvp-poly-factor|Quantum polynomial-factor GapSVP ⇒ GapSVP for polynomial factors]] (via [[shortest-vector-problem#polynomial-factors|Polynomial factors]])
- [[gapsvp-poly-factor-to-gapsvp|GapSVP for polynomial factors ⇒ GapSVP]]
- [[np-to-gapsvp-sub-sqrt-n-hs26|NP ⇒ GapSVP below factor √n (Hair–Sahai)]] (via [[shortest-vector-problem#factors-below-square-root-of-n|Factors below square root of n]])

**Barriers**

- [[no-np-to-gapsvp-ar04|No Karp reduction from NP to GapSVP for γ ≥ c√n unless NP = coNP]] (via [[shortest-vector-problem#factor-square-root-of-n|Factor square root of n]])
- [[no-np-to-gapsvp-gg00|No Karp reduction from NP to GapSVP for γ ≥ √(n/log n) unless coNP ⊆ AM]] (via [[shortest-vector-problem#factor-square-root-of-n-over-log-n|Factor square root of n over log n]])

<!-- END GENERATED participates-in -->
