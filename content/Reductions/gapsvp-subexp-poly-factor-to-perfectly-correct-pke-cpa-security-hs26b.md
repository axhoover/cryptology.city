---
type: reduction
status: draft
title: "Subexponentially hard GapSVP ⇒ Perfectly correct PKE (Hair–Sahai)"
aliases: []
id: red-gapsvp-subexp-poly-factor-to-perfectly-correct-pke-cpa-security-hs26b
kind: implication
hypotheses: [gapsvp-subexp-poly-factor]
conclusion: perfectly-correct-pke-cpa-security
class: unstated
model: standard
source:
  - "[[HS26b - Public Key Encryption from Subexponential Worst-Case Hardness of GapSVP, which is NP-Complete|HS26b]]"
security-loss: ""
---

# Subexponentially hard GapSVP ⇒ Perfectly correct PKE (Hair–Sahai)

## Statement

For every fixed rational $0 < \kappa < 1$, if [GapSVP is subexponentially hard at factor $n^\kappa$](shortest-vector-problem#subexponential-hardness-at-factor-n-to-the-kappa), then Regev's encryption scheme with an exponential modulus is a [[public-key-encryption#perfectly-correct-cpa-secure-pke|perfectly correct public-key encryption scheme]] secure against polynomial-time adversaries — [[HS26b - Public Key Encryption from Subexponential Worst-Case Hardness of GapSVP, which is NP-Complete|HS26b]]. At $\kappa = 1/2 - \varepsilon$ this bases public-key encryption on the subexponential worst-case hardness of $\mathrm{GapSVP}_{n^{1/2-\varepsilon}}$, which is $\classNP$-hard under deterministic polynomial-time reductions ([arXiv 2612.12869](https://arxiv.org/abs/2612.12869)) — [[HS26b - Public Key Encryption from Subexponential Worst-Case Hardness of GapSVP, which is NP-Complete|HS26b]].

## Notes

- The hypothesis concerns classical algorithms only, so the reduction is classical, unlike the quantum reduction from GapSVP to [[learning-with-errors|LWE]] ([[gapsvp-to-lwe-reg05|GapSVP ⇒ LWE (Regev)]]) — [[HS26b - Public Key Encryption from Subexponential Worst-Case Hardness of GapSVP, which is NP-Complete|HS26b]].
- Version 1 of HS26b is a preliminary draft whose main results were found by an AI model in conversation with the authors — [[HS26b - Public Key Encryption from Subexponential Worst-Case Hardness of GapSVP, which is NP-Complete|HS26b]].
