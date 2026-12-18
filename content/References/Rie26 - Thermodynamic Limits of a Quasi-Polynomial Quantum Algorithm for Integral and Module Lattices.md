---
type: reference
status: draft
title: "Rie26"
source: https://arxiv.org/abs/2612.02416
authors: Ralf Riedinger
venue: preprint
published: 2026-12-01
aliases:
  - Rie26
bibtex: |
  @misc{Rie26,
    author       = {Ralf Riedinger},
    title        = {Thermodynamic limits of a quasi-polynomial quantum algorithm for integral and module lattices},
    howpublished = {Preprint, arXiv:2612.02416v2},
    year         = {2026},
    url          = {https://arxiv.org/abs/2612.02416},
  }
---

# [Rie26] Thermodynamic limits of a quasi-polynomial quantum algorithm for integral and module lattices

**Authors:** Ralf Riedinger | **Venue:** preprint | [Source](https://arxiv.org/abs/2612.02416)

## Abstract

Quantum algorithms with quasi-polynomial running time for integral and module lattices, which underlie post-quantum schemes such as ML-KEM, were recently presented in a manuscript by Anthropic, whose authors describe the resource requirements as galactic. However, asymptotic complexity does not settle whether an algorithm can be executed physically. Here, we quantify the thermodynamic cost of the algorithm as published, per computation of the hidden subgroup, and compare it with the resources inside the cosmic event horizon until star formation ceases, in about $10^{14}$ years. Each qubit of the algorithm must be initialized and operated, which requires at least $k_B T \ln 2$ of work, and the registers consumed by the algorithm carry an entropy that must be either erased or kept. This cost exceeds the cosmic energy budget from a lattice rank $m \approx 86$ for a bath at the temperature of the cosmic microwave background, and from $m \approx 210$ at the de Sitter temperature of the cosmic horizon, where the entropy also exceeds the horizon entropy. In addition, as the class states are prepared independently, a quantum speed limit is exceeded from $m = 246$. As the algorithm outperforms the best known classical heuristic only from $m \approx 6000$, it is thermodynamically impossible to execute it in our universe at any rank where it provides an advantage, unless the number of levels in its central series is at least cut in half. Thus, the published quasi-polynomial algorithm does not impact the practical security of post-quantum cryptography.

# Notes

Unrefereed. The bounds are for the class-state preparation of Part 1 of [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] as published, and the paper states them as conditional on that implementation: halving the number of levels in the central series would void them.
