---
type: reference
status: stub
title: "BIJ18"
source: https://arxiv.org/abs/1806.03656
authors: Jean-François Biasse, Annamaria Iezzi, Michael J. Jacobson Jr.
venue: INDOCRYPT 2018
published: 2018
aliases:
  - BIJ18
cryptobib_key: INDOCRYPT:BiaIezJac18
---

# [BIJ18] A Note on the Security of CSIDH

**Authors:** Jean-François Biasse, Annamaria Iezzi, Michael J. Jacobson Jr. | **Venue:** INDOCRYPT 2018 | [Source](https://arxiv.org/abs/1806.03656)

## Abstract

We propose an algorithm for computing an isogeny between two elliptic curves $E_1,E_2$ defined over a finite field such that there is an imaginary quadratic order $\mathcal{O}$ satisfying $\mathcal{O}\simeq \operatorname{End}(E_i)$ for $i = 1,2$. This concerns ordinary curves and supersingular curves defined over $\mathbb{F}_p$ (the latter used in the recent CSIDH proposal). Our algorithm has heuristic asymptotic run time $e^{O\left(\sqrt{\log(|\Delta|)}\right)}$ and requires polynomial quantum memory and $e^{O\left(\sqrt{\log(|\Delta|)}\right)}$ classical memory, where $\Delta$ is the discriminant of $\mathcal{O}$. This asymptotic complexity outperforms all other available method for computing isogenies. We also show that a variant of our method has asymptotic run time $e^{\tilde{O}\left(\sqrt{\log(|\Delta|)}\right)}$ while requesting only polynomial memory (both quantum and classical).

# Notes

Contribution 1 of the introduction calls the algorithm "a quantum algorithm for computing an isogeny between $E_1$ and $E_2$ with heuristic asymptotic run time in $e^{O(\sqrt{\log(|\Delta|)})}$ and with quantum memory in $\mathrm{Poly}(\log(|\Delta|))$ and quantumly accessible classical memory in $e^{O(\sqrt{\log(|\Delta|)})}$". For supersingular curves, $\operatorname{End}(E_i)$ is read over $\FF_p$: "When a supersingular curve is defined over $\FF_p$, then the ring of its $\FF_p$-endomorphisms is isomorphic to an imaginary quadratic order" (Section 2). Section 3 describes the CSIDH exchange: with secret ideal classes $[\mathfrak{a}]$, $[\mathfrak{b}]$, Alice sends $[\mathfrak{a}] \ast E$, Bob sends $[\mathfrak{b}] \ast E$, and both compute $[\mathfrak{a}\mathfrak{b}] \ast E$.
