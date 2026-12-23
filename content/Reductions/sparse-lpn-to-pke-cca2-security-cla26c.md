---
type: reduction
status: draft
title: "Sparse LPN ⇒ IND-CCA PKE (constant noise)"
aliases: []
id: red-sparse-lpn-to-pke-cca2-security-cla26c
kind: implication
hypotheses: [sparse-lpn]
conclusion: pke-cca2-security
class: unstated
model: standard
source:
  - "[[Cla26c - Public-Key Encryption from Noisy 3-XOR at Constant Noise|Cla26c]]"
security-loss: ""
---

# Sparse LPN ⇒ IND-CCA PKE (constant noise)

## Statement

Fix $\varepsilon > 0$ and a constant noise rate $\mu < 1/2$. Suppose that every family of circuits of polynomial size finds the secret $s \in \FF_2^n$ of $3$-sparse [[learning-parity-with-noise#sparse-learning-parity-with-noise|LPN]] from $\lceil n^{1+\varepsilon} \rceil$ samples at noise rate $\mu$ with probability at most $1/2$, for all large $n$. Then there is a polynomial-time [[public-key-encryption#cca-security|IND-CCA-secure PKE]] scheme. If the same holds for circuits of size $2^{n^\delta}$, for some $\delta > 0$, there is also an [[indistinguishability-obfuscation#io-with-negligible-correctness-error|indistinguishability obfuscator with negligible correctness error]] for all circuits, correct on every circuit and input for all but a fraction $2^{-\secpar}$ of its coins — [[Cla26c - Public-Key Encryption from Noisy 3-XOR at Constant Noise|Cla26c]], Theorem 1.1 and §5.1. The hypothesis is a search problem with $n^{1+\varepsilon}$ samples, implied by the decisional [[learning-parity-with-noise#sparse-learning-parity-with-noise|sparse LPN]] game with $d = 3$ at that sample count — standard.

## Notes

- Earlier public-key encryption from sparse LPN needed a noise rate tending to zero or a second assumption — [[Cla26c - Public-Key Encryption from Noisy 3-XOR at Constant Noise|Cla26c]].
- The proof evaluates the same equations under logarithmically many secrets and combines each equation's values into one bit that is nearly noiseless and still pseudorandom, which serves as the local generator of the construction of [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]] — [[Cla26c - Public-Key Encryption from Noisy 3-XOR at Constant Noise|Cla26c]]. The theorem extends from XOR to other predicates of a constant number of bits, and to quantum circuits in the assumption and the conclusion with classical decryption queries — [[Cla26c - Public-Key Encryption from Noisy 3-XOR at Constant Noise|Cla26c]], Section 11.
- The running time is a polynomial whose degree is a tower of exponentials — [[Cla26c - Public-Key Encryption from Noisy 3-XOR at Constant Noise|Cla26c]].
