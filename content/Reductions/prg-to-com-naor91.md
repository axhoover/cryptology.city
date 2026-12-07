---
type: reduction
status: draft
title: "PRG ⇒ COM"
aliases: []
id: red-prg-to-com-naor91
kind: implication
hypotheses: [prg]
conclusion: adversarial-pp-hiding-commitment
class: fully-black-box
model: standard
source:
  - "[[Naor91 - Bit commitment using pseudorandomness|Naor91]]"
security-loss: "hiding: at most twice the PRG advantage of the length-tripling $G$, and stretching a given PRG to $G$ adds its own loss; binding: statistical, error at most $2^{-\\secpar}$"
rationale:
  class: "The committer calls the PRG only as an oracle, the hiding reduction runs any distinguisher as an oracle in two PRG hybrids, and binding is statistical and needs no reduction."
  formal: "Proved for any $G : S \\to V$ into a finite abelian group $V$ ($S = \\bits^\\secpar$, $V = \\bits^{3\\secpar}$ under XOR gives the Statement), with unbounded parties and explicit black-box reductions: a committer opens one commitment to both bits with probability at most $|S|^2/|V|$ over the receiver's uniform $\\pp$, and a receiver that chooses $\\pp$ has hiding advantage at most the sum of the PRG advantages of two fixed reductions; stretching a PRG to $G$ is not part of these theorems."
formal:
  - theorem: CityCoin.naor_binding
    prove2me: b0c58459-51ee-5814-97d8-22249ee1549e
    covers: statement
  - theorem: CityCoin.naor_hiding
    prove2me: ce7d27cb-8ac6-569c-8cde-883e67e2d5e4
---

# PRG ⇒ COM

## Statement

A length-tripling [[pseudorandom-generator|PRG]] $G : \bits^\secpar \to \bits^{3\secpar}$ yields a statistically binding bit [[commitment-scheme|commitment]], computationally [[commitment-scheme#hiding-for-adversarial-public-parameters|hiding for every]] $\pp$: the receiver sends $\pp \getsr \bits^{3\secpar}$; the committer samples $s \getsr \bits^\secpar$ and sends $G(s)$ to commit to $0$ or $G(s) \oplus \pp$ to commit to $1$; opening reveals $(b, s)$ — [[Naor91 - Bit commitment using pseudorandomness|Naor91]]. Any PRG can be [[pseudorandom-generator#pseudorandomness|stretched]] to length $3\secpar$ — standard.

## Sketch

An honest opening always verifies. Hiding: $G(s)$ and $G(s) \oplus \pp$ are each one PRG hybrid from uniform, so commitments to $0$ and $1$ are two hybrids apart. Binding: opening to both bits requires seeds $s_0, s_1$ with $G(s_0) \oplus G(s_1) = \pp$; at most $2^{2\secpar}$ of the $2^{3\secpar}$ strings $\pp$ admit such a pair, so binding fails with probability at most $2^{-\secpar}$ over the receiver's message.

## Notes

- The commit phase is interactive: the receiver sends $\pp$ first, so binding uses that an honest receiver samples $\pp$ uniformly, while hiding holds for every $\pp$ — [[Naor91 - Bit commitment using pseudorandomness|Naor91]].
- Efficiency: committing to one bit costs one evaluation of $G$ and $3\secpar$ bits of communication. One receiver message $\pp$ serves any number of commitments, since binding fails only for the at most $2^{-\secpar}$ fraction of strings $\pp$ that admit two openings — standard.
