---
type: reference
status: stub
title: "BGJT14"
source: https://arxiv.org/abs/1306.4244
authors: Razvan Barbulescu, Pierrick Gaudry, Antoine Joux, Emmanuel Thomé
venue: EUROCRYPT 2014
published: 2014
aliases:
  - BGJT14
cryptobib_key: EC:BGJT14
---

# [BGJT14] A Heuristic Quasi-Polynomial Algorithm for Discrete Logarithm in Finite Fields of Small Characteristic

**Authors:** Razvan Barbulescu, Pierrick Gaudry, Antoine Joux, Emmanuel Thomé | **Venue:** EUROCRYPT 2014 | [Source](https://arxiv.org/abs/1306.4244)

## Abstract

In the present work, we present a new discrete logarithm algorithm, in the same vein as in recent works by Joux, using an asymptotically more efficient descent approach. The main result gives a quasi-polynomial heuristic complexity for the discrete logarithm problem in finite field of small characteristic. By quasi-polynomial, we mean a complexity of type $n^{O(\log n)}$ where $n$ is the bit-size of the cardinality of the finite field. Such a complexity is smaller than any $L(\varepsilon)$ for $\epsilon>0$. It remains super-polynomial in the size of the input, but offers a major asymptotic improvement compared to $L(1/4+o(1))$.

# Notes

- The abstract above is that of the arXiv listing of arXiv:1306.4244, titled _A quasi-polynomial algorithm for discrete logarithm in finite fields of small characteristic_ (v1 2013-06-18, v2 2013-11-26). The EUROCRYPT 2014 paper is at https://doi.org/10.1007/978-3-642-55220-5_1.
- Abstract of arXiv:1306.4244v2, verbatim:

  > The difficulty of computing discrete logarithms in fields $\FF_{q^k}$ depends on the relative sizes of $k$ and $q$. Until recently all the cases had a sub-exponential complexity of type $L(1/3)$, similar to the factorization problem. In 2013, Joux designed a new algorithm with a complexity of $L(1/4 + \epsilon)$ in small characteristic. In the same spirit, we propose in this article another heuristic algorithm that provides a quasi-polynomial complexity when $q$ is of size at most comparable with $k$. By quasi-polynomial, we mean a runtime of $n^{O(\log n)}$ where $n$ is the bit-size of the input. For larger values of $q$ that stay below the limit $L_{q^k}(1/3)$, our algorithm loses its quasi-polynomial nature, but still surpasses the Function Field Sieve.
