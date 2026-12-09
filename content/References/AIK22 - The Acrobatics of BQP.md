---
type: reference
status: draft
title: "AIK22"
source: https://arxiv.org/abs/2111.10409
authors: Scott Aaronson, DeVon Ingram, William Kretschmer
venue: CCC 2022
published: 2021-11-19
aliases:
  - AIK22
bibtex: |
  @inproceedings{AIK22,
    author    = {Scott Aaronson and DeVon Ingram and William Kretschmer},
    title     = {The Acrobatics of {BQP}},
    booktitle = {37th Computational Complexity Conference (CCC 2022)},
    series    = {LIPIcs},
    volume    = {234},
    pages     = {20:1--20:17},
    year      = {2022},
    doi       = {10.4230/LIPIcs.CCC.2022.20},
    url       = {https://arxiv.org/abs/2111.10409}
  }
---

# [AIK22] The Acrobatics of BQP

**Authors:** Scott Aaronson, DeVon Ingram, William Kretschmer | **Venue:** CCC 2022 | [Source](https://arxiv.org/abs/2111.10409)

## Abstract

One can fix the randomness used by a randomized algorithm, but there is no analogous notion of fixing the quantumness used by a quantum algorithm. Underscoring this fundamental difference, we show that, in the black-box setting, the behavior of quantum polynomial-time ($\classBQP$) can be remarkably decoupled from that of classical complexity classes like $\classNP$. Specifically:

- There exists an oracle relative to which $\classNP^{\classBQP} \not\subset \classBQP^{\mathbf{PH}}$, resolving a 2005 problem of Fortnow. As a corollary, there exists an oracle relative to which $\classP = \classNP$ but $\classBQP \neq \classQCMA$.
- Conversely, there exists an oracle relative to which $\classBQP^{\classNP} \not\subset \mathbf{PH}^{\classBQP}$.
- Relative to a random oracle, $\classPP = \mathbf{PostBQP}$ is not contained in the "$\classQMA$ hierarchy" $\classQMA^{\classQMA^{\classQMA^{\cdots}}}$.
- Relative to a random oracle, $\mathbf{\Sigma}_{k+1}^{\classP} \not\subset \classBQP^{\mathbf{\Sigma}_{k}^{\classP}}$ for every $k$.
- There exists an oracle relative to which $\classBQP = \classP^{\classsharpP}$ and yet $\mathbf{PH}$ is infinite.
- There exists an oracle relative to which $\classP = \classNP \neq \classBQP = \classP^{\classsharpP}$.

To achieve these results, we build on the 2018 achievement by Raz and Tal of an oracle relative to which $\classBQP \not\subset \mathbf{PH}$, and associated results about the Forrelation problem. We also introduce new tools that might be of independent interest. These include a "quantum-aware" version of the random restriction method, a concentration theorem for the block sensitivity of $\mathrm{AC}^0$ circuits, and a (provable) analogue of the Aaronson-Ambainis Conjecture for sparse oracles.
