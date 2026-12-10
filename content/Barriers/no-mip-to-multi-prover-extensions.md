---
type: barrier
status: draft
title: "No free reduction from MIP* to MIP"
aliases: []
id: bar-mip-star-to-mip
hypotheses: [mip-star]
conclusion: mip
class: free
consequences:
  - kind: contradiction
    target: ""
    class: free
strength: unconditional
source:
  - "[[BFL90 - Non-Deterministic Exponential Time Has Two-Prover Interactive Protocols|BFL90]]"
  - "[[NW19 - NEEXP is Contained in MIP-star|NW19]]"
rationale:
  class: "The non-inclusion is proved outright, so it rules out the inclusion whatever proof would establish it, not one proof technique."
---

# No free reduction from MIP\* to MIP

## Statement

No reduction of any class from [[quantum-interactive-proofs#multi-prover-extensions|MIP*]] to [[multi-prover-interactive-proofs|MIP]] exists, since $\mathbf{MIP^*} \not\subseteq \mathbf{MIP}$: $\mathbf{MIP} = \mathbf{NEXP}$ — [[BFL90 - Non-Deterministic Exponential Time Has Two-Prover Interactive Protocols|BFL90]]; $\mathbf{NEEXP} \subseteq \mathbf{MIP^*}$ — [[NW19 - NEEXP is Contained in MIP-star|NW19]]; and $\mathbf{NEXP} \subsetneq \mathbf{NEEXP}$ by the nondeterministic time hierarchy theorem — [[Gol08 - Computational Complexity A Conceptual Perspective|Gol08]].

## Sketch

If $\mathbf{MIP^*} \subseteq \mathbf{MIP}$, then $\mathbf{NEEXP} \subseteq \mathbf{MIP^*} \subseteq \mathbf{MIP} = \mathbf{NEXP}$. The hierarchy theorem, for two-tape Turing machines, gives $\mathbf{NTIME}(t_1) \subsetneq \mathbf{NTIME}(t_2)$ for every time-constructible non-decreasing $t_1$ with $t_1(n) > n$ and every $t_2$ with $t_2(n) \ge (\log t_1(n+1))^2 \cdot t_1(n+1)$ — [[Gol08 - Computational Complexity A Conceptual Perspective|Gol08]]. With $t_1(n) = 2^{2^n}$ and $t_2(n) = 2^{2^{n+2}}$, which satisfies $(\log t_1(n+1))^2 \cdot t_1(n+1) = 2^{2^{n+1} + 2n + 2} \le t_2(n)$ for every $n$ since $2n + 2 \le 2^{n+1}$, it yields $\mathbf{NEXP} \subseteq \mathbf{NTIME}(t_1) \subsetneq \mathbf{NTIME}(t_2) \subseteq \mathbf{NEEXP}$, the first inclusion because every bound $2^{\poly(n)}$ is below $t_1(n)$ for all large $n$, contradicting $\mathbf{NEEXP} \subseteq \mathbf{NEXP}$.

## Notes

- The converse $\mathbf{MIP} \subseteq \mathbf{MIP^*}$ holds: $\mathbf{MIP} = \mathbf{NEXP} \subseteq \mathbf{NEEXP} \subseteq \mathbf{MIP^*}$ — [[BFL90 - Non-Deterministic Exponential Time Has Two-Prover Interactive Protocols|BFL90]], [[NW19 - NEEXP is Contained in MIP-star|NW19]].
