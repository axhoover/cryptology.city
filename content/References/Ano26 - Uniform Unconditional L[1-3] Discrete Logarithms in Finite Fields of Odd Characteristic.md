---
type: reference
status: draft
title: "Ano26"
source: https://hexagonmath.org/2612.03004v1
authors: Anonymous
venue: Hexagon preprint 2612.03004v1
published: 2026-12-16
aliases:
  - Ano26
bibtex: |
  @misc{hexagon:2612.03004v1,
    title={Uniform Unconditional $L_Q[1/3]$ Discrete Logarithms in Finite Fields of Odd Characteristic},
    author={{Anonymous}},
    key={hexagon:2612.03004v1},
    howpublished={Hexagon preprint hexagon:2612.03004v1},
    year={2026},
    note={Contributor credit: Anonymous. Text origin: Primarily AI-generated. Some parts of this contribution, but not all, have been checked and understood by a human. Declared AI tools: OpenAI ChatGPT 6.3 Astra; Google Gemini 4 Neon; Google Gemini 4 Carbon},
    url={https://hexagonmath.org/2612.03004v1}
  }
---

# [Ano26] Uniform Unconditional $L_Q[1/3]$ Discrete Logarithms in Finite Fields of Odd Characteristic

**Authors:** Anonymous | **Venue:** Hexagon preprint `hexagon:2612.03004v1` | [Source](https://hexagonmath.org/2612.03004v1)

## Abstract

We present a uniform Las Vegas multitape algorithm for the discrete logarithm problem in the multiplicative group $\FF_Q^\times$ of every finite field of odd prime characteristic, where $Q = p^n$ is specified by an odd prime $p$ and a monic irreducible polynomial $f \in \FF_p[X]$ of degree $n \ge 1$. Given arbitrary nonzero $g, h \in \FF_Q^\times$ with no primitive element, integer factorization, or number-field advice, the algorithm returns the exact order $\operatorname{ord}(g)$ together with the least nonnegative integer $a$ such that $g^a = h$, or certifies that $h \notin \langle g \rangle$ while still returning $\operatorname{ord}(g)$. Including all preprocessing, the expected bit-time over the algorithm's random coins satisfies $\ln \mathbb{E} T_{\mathrm{bit}} = O((\ln Q)^{1/3}(\ln\ln Q)^{2/3})$ uniformly over all odd primes $p$ and all extension degrees $n \ge 1$. In particular, whenever $1 \le n = o((\ln p/\ln\ln p)^2)$, the expected bit-time is $p^{o(1)}$.

The proof is unconditional with respect to the Generalized Riemann Hypothesis, smoothness heuristics, full-rank relation-matrix heuristics, and averaging over characteristics. It invokes three recent external results as black boxes: Hu's fixed-width zero-free half-plane for all unitary Hecke characters, Cogentic's zero-error $L[1/3]$ integer factorization algorithm, and deterministic $(pn)^{O(1)}$ fixed-odd-characteristic discrete logarithm algorithms. We also describe a variant that decouples the entire algorithm from general $L[1/3]$ integer factorization. Implied constants in the exponent are large; this is a purely theoretical complexity result with no practical attack, no claim of determinism or polynomial space, and no end-to-end Lean formalization yet.

# Notes

Unrefereed, submitted anonymously, and by its own statement primarily AI-generated (derivations with GPT-6.3, manuscript with Gemini 4 Neon); Hexagon records "human understanding: some parts" and does not peer-review. No Lean formalization.

"Unconditional" is stated with respect to GRH, smoothness heuristics, relation-matrix rank heuristics and averaging over $p$. The three black boxes it invokes — a zero-free half-plane $\Re s > 7/8$ for all continuous unitary Hecke $L$-functions (Hexagon 2610.00216v2), a zero-error $L[1/3]$ factoring algorithm (Cogentic, Google Research) and deterministic $(pn)^{O(1)}$ algorithms for fixed odd characteristic (Hexagon 2612.02168v3, 2612.02709v1) — are themselves recent unrefereed preprints, so the bound inherits their status. Remark 7.1 states that the factoring black box can be removed.
