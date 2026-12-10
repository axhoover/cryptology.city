---
type: reference
status: stub
title: "GHH+18"
source: https://arxiv.org/abs/1802.07702
authors: Bernd Gärtner, Thomas Dueholm Hansen, Pavel Hubáček, Karel Král, Hagar Mosaad, Veronika Slívová
venue: arXiv 2018
published: 2018-02-21
aliases:
  - GHH+18
bibtex: |
  @misc{GHH+18,
    author        = {Bernd G{\"a}rtner and Thomas Dueholm Hansen and Pavel Hub{\'a}{\v c}ek and Karel Kr{\'a}l and Hagar Mosaad and Veronika Sl{\'i}vov{\'a}},
    title         = {{ARRIVAL}: Next Stop in {CLS}},
    year          = {2018},
    eprint        = {1802.07702},
    archivePrefix = {arXiv},
    primaryClass  = {cs.CC},
    url           = {https://arxiv.org/abs/1802.07702}
  }
---

# [GHH+18] ARRIVAL: Next Stop in CLS

**Authors:** Bernd Gärtner, Thomas Dueholm Hansen, Pavel Hubáček, Karel Král, Hagar Mosaad, Veronika Slívová | **Venue:** arXiv 2018 | [Source](https://arxiv.org/abs/1802.07702)

## Abstract

We study the computational complexity of ARRIVAL, a zero-player game on $n$-vertex switch graphs introduced by Dohrau, Gärtner, Kohler, Matoušek, and Welzl. They showed that the problem of deciding termination of this game is contained in $\classNP \cap \classcoNP$. Karthik C. S. recently introduced a search variant of ARRIVAL and showed that it is in the complexity class PLS. In this work, we significantly improve the known upper bounds for both the decision and the search variants of ARRIVAL.

First, we resolve a question suggested by Dohrau et al. and show that the decision variant of ARRIVAL is in $\mathbf{UP} \cap \mathbf{coUP}$. Second, we prove that the search variant of ARRIVAL is contained in CLS. Third, we give a randomized $\mathcal{O}(1.4143^n)$-time algorithm to solve both variants.

Our main technical contributions are (a) an efficiently verifiable characterization of the unique witness for termination of the ARRIVAL game, and (b) an efficient way of sampling from the state space of the game. We show that the problem of finding the unique witness is contained in CLS, whereas it was previously conjectured to be FPSPACE-complete. The efficient sampling procedure yields the first algorithm for the problem that has expected runtime $\mathcal{O}(c^n)$ with $c<2$.
