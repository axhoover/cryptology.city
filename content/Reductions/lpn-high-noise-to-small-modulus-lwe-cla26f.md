---
type: reduction
status: draft
title: "High-noise LPN ⇒ LWE with a small power-of-two modulus"
aliases: []
id: red-lpn-high-noise-to-small-modulus-lwe-cla26f
kind: implication
hypotheses: [lpn-high-noise]
conclusion: small-modulus-lwe
class: unstated
model: standard
source:
  - "[[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]]"
security-loss: ""
---

# High-noise LPN ⇒ LWE with a small power-of-two modulus

## Statement

Suppose that [[learning-parity-with-noise|LPN]] in dimension $k$ with noise rate $k^{-\phi}$ is hard, for one constant $\phi \in (0, 1)$, against classical circuits of polynomial size with any polynomial number of samples. Then for every constant $C$, [[learning-with-errors#lwe-with-a-small-power-of-two-modulus|LWE]] in dimension $n$ is hard in the same sense for every power-of-two modulus $q \le 2^{C\sqrt{\log n}}$ and every width $s \ge 1$, with uniform matrix and secret and independent discrete Gaussian errors — [[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]], Theorem 1.1. For $\phi < 1/2$ the hypothesis is [[learning-parity-with-noise#high-noise-lpn|high-noise LPN]], and for $\phi \ge 1/2$ it is mid-noise LPN, which implies it ([[lpn-mid-noise-to-lpn-high-noise|Mid-noise LPN ⇒ High-noise LPN]]) — folklore.

## Notes

- With a sub-exponentially hard one-way function in addition, the modulus goes up to $q \le n^c$ for a tiny constant $c > 0$, and if LPN is sub-exponentially hard it can serve as that function; assuming LPN at every rate $k^{-\phi}$, $\phi \in (0, 1)$, and a function of $\ell$ bits computable in space $O(\ell)$ and time $2^{o(\ell)}$ that is one-way for circuits of size $2^{\Omega(\ell)}$, LWE is hard for every power-of-two $q \le n^{1/2-\varepsilon}$ with width $s \ge 1$, and for every $q \le 2^{\poly(n)}$ with width $s \ge \max(n^\varepsilon, q/n^{1/2-\varepsilon})$ — [[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]], Theorems 1.2 and 1.3. None of these ratios reaches the $\approx \sqrt{n}$ that Regev's encryption needs ([[gapsvp-to-lwe-reg05|Reg05]]) — [[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]].
- The proof starts from the lift of LPN to $\ZZ_{2^J}$ by one LPN instance per binary digit, whose errors can be as large as $q/2$, and sets the LWE secret to a redundant record of a computation on the LPN secret so that the large factors act on the codewords but not on the errors — [[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]].
- The same hypothesis gives [[learning-with-errors#learning-with-rounding|learning with rounding]] at the moduli of Theorems 1.1 and 1.2 — [[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]], Proposition 11.3. The proof of Theorem 1.1 with $C = 1$ takes $n$ to be $k$ raised to an exponent above a million — [[Cla26f - LPN Implies LWE with a Small Modulus|Cla26f]].
