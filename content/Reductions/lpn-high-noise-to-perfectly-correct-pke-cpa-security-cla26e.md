---
type: reduction
status: draft
title: "High-noise LPN ⇒ Perfectly correct PKE"
aliases: []
id: red-lpn-high-noise-to-perfectly-correct-pke-cpa-security-cla26e
kind: implication
hypotheses: [lpn-high-noise]
conclusion: perfectly-correct-pke-cpa-security
class: unstated
model: standard
source:
  - "[[Cla26e - Public-Key Encryption from LPN beyond Alekhnovich's Barrier|Cla26e]]"
security-loss: ""
---

# High-noise LPN ⇒ Perfectly correct PKE

## Statement

If for some $0 < \delta < 1$ and every constant $b$, circuits of size polynomial in $k$ have negligible advantage in distinguishing $k^b$ [[learning-parity-with-noise|LPN]] samples of dimension $k$ and noise rate $k^{-\delta}$ from uniform, then there is a [[public-key-encryption#perfectly-correct-cpa-secure-pke|perfectly correct public-key encryption scheme]] secure against chosen-plaintext attacks by circuits of polynomial size — [[Cla26e - Public-Key Encryption from LPN beyond Alekhnovich's Barrier|Cla26e]], Theorem 1.2. For $\delta < 1/2$ this is [[learning-parity-with-noise#high-noise-lpn|high-noise LPN]]; for $\delta \ge 1/2$ it is [[learning-parity-with-noise#mid-noise-lpn|mid-noise LPN]], which implies high-noise LPN ([[lpn-mid-noise-to-lpn-high-noise|Mid-noise LPN ⇒ High-noise LPN]]) — folklore.

## Notes

- [[noise-level-to-pke-ale03|Alekhnovich's scheme]] needs noise rate about $k^{-1/2}$, the barrier this result passes — [[Ale03 - More on average case vs approximation complexity|Ale03]]. Where that scheme has bits and sparse noise, this one has matrices and noise of low rank in every sum, so decryption is a rank computation and never fails — [[Cla26e - Public-Key Encryption from LPN beyond Alekhnovich's Barrier|Cla26e]].
- The same assumption makes MinRank with $\lceil N^x \rceil$ matrices and rank $\lceil N^y \rceil$ hard on average for $x > 0$, $0 < y < 1$, $x + 2y > 2$ — [[Cla26e - Public-Key Encryption from LPN beyond Alekhnovich's Barrier|Cla26e]], Theorem 7.1(b).
- Public keys have $\secpar^e$ bits for an exponent $e$ above $2^{2^{1000000}}$, and the reduction needs $k^b$ samples for a similarly large $b$, where Alekhnovich's scheme needs $O(k)$ — [[Cla26e - Public-Key Encryption from LPN beyond Alekhnovich's Barrier|Cla26e]].
