---
type: barrier
status: draft
title: "No relativizing reduction from QMA to QCMA"
aliases: []
id: bar-qma-to-qcma-bhnz25
hypotheses: [qma]
conclusion: qcma
class: relativizing
consequences:
  - kind: contradiction
    target: ""
    class: relativizing
strength: unconditional
oracle: "a standard classical oracle (spectral Forrelation)"
source:
  - "[[BHNZ25 - Separating QMA from QCMA with a Classical Oracle|BHNZ25]]"
  - "[[BHV26 - Separating Quantum and Classical Advice with Good Codes|BHV26]]"
rationale:
  class: "BHNZ25 give an oracle relative to which QMA is not contained in QCMA, which rules out exactly the relativizing proofs of the inclusion (and, by the partial order, every fully-black-box one) and says nothing about non-relativizing ones."
---

# No relativizing reduction from QMA to QCMA

## Statement

No relativizing proof places [[quantum-merlin-arthur|QMA]] inside [[quantum-classical-merlin-arthur|QCMA]]: there is a standard classical oracle relative to which $\classQMA \not\subseteq \classQCMA$ — [[BHNZ25 - Separating QMA from QCMA with a Classical Oracle|BHNZ25]]. The separating problem is spectral Forrelation: decide whether some quantum state has computational-basis measurement supported on one oracle-defined set and Fourier-basis measurement supported on another. [[BHV26 - Separating Quantum and Classical Advice with Good Codes|BHV26]] give a simpler proof using good error-correcting codes.

## Notes

- Earlier, restricted separations of the same pair: a quantum unitary oracle — [[AK07 - Quantum versus Classical Proofs and Advice|AK07]]; a randomized in-place permutation oracle, with no access to the inverse permutation — [[FK18 - Quantum vs Classical Proofs and Subset Verification|FK18]] (Theorems 4 and 12); a randomized in-place oracle, against verifiers with $O(\log n)$ extra workspace qubits — [[BFM23 - On the Power of Nonstandard Quantum Oracles|BFM23]] (Theorem 4.9); a distributional classical oracle, with the honest quantum witness and every classical witness depending only on the oracle distribution — [[NN23 - A Distribution Testing Oracle Separation between QMA and QCMA|NN23]] (Theorem 1); a classical oracle that the verifier may query only on classical inputs — [[LLPY24 - Classical vs Quantum Advice and Proofs Under Classically-Accessible Oracle|LLPY24]] (Theorem 5.4); a standard classical oracle, against verifiers making $o(\log n / \log\log n)$ rounds of polynomially many parallel queries — [[BK24 - Oracle Separation of QMA and QCMA with Bounded Adaptivity|BK24]] (Theorem 1).
- [[AK07 - Quantum versus Classical Proofs and Advice|AK07]] (quantum oracle), [[LLPY24 - Classical vs Quantum Advice and Proofs Under Classically-Accessible Oracle|LLPY24]] (classically-accessible classical oracle) and [[BHV26 - Separating Quantum and Classical Advice with Good Codes|BHV26]] (classical oracle) also separate $\classBQP/\mathrm{qpoly}$ from $\classBQP/\mathrm{poly}$.
- Unrelativized, whether $\classQMA \subseteq \classQCMA$ is open — standard. The reverse inclusion $\classQCMA \subseteq \classQMA$ holds — folklore; see [[qcma-to-qma|QCMA ⊆ QMA]].
