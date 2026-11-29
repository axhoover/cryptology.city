---
type: reduction
status: draft
title: Secure sketch ⇒ Fuzzy extractor
aliases: []
id: red-secure-sketch-to-fuzzy-extractor-dors08
kind: implication
hypotheses: [secure-sketch]
conclusion: fuzzy-extractor
class: free
model: standard
source:
  - "[[DORS08 - Fuzzy Extractors How to Generate Strong Keys from Biometrics and Other Noisy Data|DORS08]]"
via:
  - "[[leftover-hash-lemma|leftover hash lemma]]"
security-loss: ""
rationale:
  class: "The theorem is information-theoretic: the sketch's guarantee is an entropy bound, not a game against an adversary, so there is no hardness assumption for a black-box reduction to break."
  formal: "The Lean theorem assumes an average-case secure sketch (DORS08 Definition 4), which is stronger than the worst-case sketch of the Statement, and a hash family whose collision probability is exactly $2^{-\\ell}$; it concludes an average-case fuzzy extractor with the same key length."
formal:
  - theorem: FuzzyExtractors.Hamming.lemma_4_3_avg
    prove2me: af1dc6df-b3d8-46e2-9760-2885421c7fe0
    covers: part
  - theorem: FuzzyExtractors.Hamming.lemma_4_1_avg
    prove2me: 8e5ca6e4-49fe-4630-a747-196b8f19823d
---

# Secure sketch ⇒ Fuzzy extractor

## Statement

Let $(\mathsf{SS}, \mathsf{Rec})$ be an $(m, \tilde m, t)$-[[fuzzy-extractor#secure-sketches|secure sketch]] for a metric space $\calW$ whose elements are represented as $n$-bit strings, and let $\{h_x : \bits^n \to \bits^\ell\}_{x \in X}$ be a [[universal-hash-function#universal|universal]] hash family with $\ell \le \tilde m - 2\log(1/\varepsilon) + 2$. Then $\Gen(w)$, which samples $x \getsr X$ and outputs $R = h_x(w)$ and $P = (\mathsf{SS}(w), x)$, with $\mathsf{Rep}(w', (s, x)) = h_x(\mathsf{Rec}(w', s))$, is an $(m, \ell, t, \varepsilon)$-[[fuzzy-extractor|fuzzy extractor]] for $\calW$, by the [[leftover-hash-lemma#average-min-entropy|leftover hash lemma for average min-entropy]]; in particular the key can have length $\ell = \tilde m - 2\log(1/\varepsilon) + 2$ — [[DORS08 - Fuzzy Extractors How to Generate Strong Keys from Biometrics and Other Noisy Data|DORS08]].

## Sketch

$\mathsf{Rep}$ is correct because $\mathsf{Rec}(w', \mathsf{SS}(w)) = w$ whenever $\mathrm{dis}(w, w') \le t$. For security, $\tilde H_\infty(W \mid \mathsf{SS}(W)) \ge \tilde m$, so the leftover hash lemma with side information $\mathsf{SS}(W)$ bounds the statistical distance between $(h_x(W), x, \mathsf{SS}(W))$ and $(U_\ell, x, \mathsf{SS}(W))$ by $\tfrac12 \sqrt{2^{\ell - \tilde m}} \le \varepsilon$ — [[DORS08 - Fuzzy Extractors How to Generate Strong Keys from Biometrics and Other Noisy Data|DORS08]].

## Notes

- The same construction works with any average-case $(n, \tilde m, \ell, \varepsilon)$-strong extractor $\mathrm{Ext}$ in place of the hash family, that is, one with $(\mathrm{Ext}(W; x), x, I)$ $\varepsilon$-close to $(U_\ell, x, I)$ for every $(W, I)$ with $\tilde H_\infty(W \mid I) \ge \tilde m$; a worst-case $(n, \tilde m - \log(1/\delta), \ell, \varepsilon)$-strong extractor gives an $(m, \ell, t, \varepsilon + \delta)$-fuzzy extractor — [[DORS08 - Fuzzy Extractors How to Generate Strong Keys from Biometrics and Other Noisy Data|DORS08]].
- If the sketch is average-case, with $\tilde H_\infty(W \mid \mathsf{SS}(W), I) \ge \tilde m$ for every $(W, I)$ with $\tilde H_\infty(W \mid I) \ge m$, then so is the fuzzy extractor: $(R, P, I)$ is $\varepsilon$-close to $(U_\ell, P, I)$ for every such $(W, I)$ — [[DORS08 - Fuzzy Extractors How to Generate Strong Keys from Biometrics and Other Noisy Data|DORS08]].
- A sketch whose output takes at most $2^\lambda$ values has entropy loss at most $\lambda$, so the construction gives an $(m, m - \lambda - 2\log(1/\varepsilon) + 2, t, \varepsilon)$-fuzzy extractor for every $m$ — [[DORS08 - Fuzzy Extractors How to Generate Strong Keys from Biometrics and Other Noisy Data|DORS08]].
