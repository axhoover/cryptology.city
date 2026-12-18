---
type: reference
status: draft
title: "Kil26"
source: https://hexagonmath.org/2612.03048v1
authors: Eike Kiltz
venue: Hexagon preprint 2612.03048v1
published: 2026-12-16
aliases:
  - Kil26
bibtex: |
  @misc{hexagon:2612.03048v1,
    title={Elliptic Curve Discrete Logarithms in L[1/2, 2] Time},
    author={{Eike Kiltz}},
    key={hexagon:2612.03048v1},
    howpublished={Hexagon preprint hexagon:2612.03048v1},
    year={2026},
    note={Contributor credit: Eike Kiltz. Text origin: Primarily AI-generated. None of this contribution has been checked and understood by any human. Declared AI tools: OpenAI Codex 6.3},
    url={https://hexagonmath.org/2612.03048v1}
  }
---

# [Kil26] Elliptic Curve Discrete Logarithms in L[1/2, 2] Time

**Authors:** Eike Kiltz | **Venue:** Hexagon preprint `hexagon:2612.03048v1` | [Source](https://hexagonmath.org/2612.03048v1)

## Abstract

We compute discrete logarithms on arbitrary elliptic curves $E/\FF_q$ in $L_q[1/2, 2]$ bit time, improving Zhang's $L_q[1/2, \sqrt{12}]$ bound. Given a prime factorization of $\#E(\FF_q)$ or the order of the base point $P$, our deterministic algorithm meets this worst-case time bound using $2^{O(\sqrt{\log q})}$ working bits. Without order information, our Las Vegas algorithm achieves the same time bound in expectation and uses at most $L_q[1/2, 1/2]$ working bits on every run.

For $Q = [x]P$ with $P$ of known prime order $\ell$ and $\log q = (\log \ell)^{O(1)}$, the deterministic bounds are $L_\ell[1/2, 2]$ time and $2^{O(\sqrt{\log \ell})}$ working bits. In the main case, $P$ and $Q$ give two generators of a subgroup $H \subset E^4$ of order $\ell^2$ encoding $x$. We sum a product of four theta functions over $[\ell]Z + H$. On small torsion grids, the zeros of this sum reveal four linear equations from which we reconstruct a polynomial determining $x$. We split the sum into two nested sums of length $\ell$. Consistent scaling preserves cancellation and lets us evaluate the outer sum using only $2^{O(\sqrt{\log \ell})}$ inner sums. Large hidden constants currently make this attack impractical for NIST P-256 and secp256k1.

# Notes

Unrefereed; Hexagon records the submission as primarily AI-generated text with "human understanding: no parts", and the tool used as OpenAI Codex 6.3. The argument follows [[Zha26 - Elliptic Curve Discrete Logarithms in L[1-2] Time|Zha26]] and improves the leading constant by needing $g$ rather than $2g$ base-$B$ digit levels, which lowers the frequency count per interpolation point from $Y^4$ to $Y^2$ (Section 1.1). No Lean formalization.
