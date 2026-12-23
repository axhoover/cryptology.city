---
type: reduction
status: draft
title: "OWF ⇒ Watermarking"
aliases: []
id: red-owf-to-language-model-watermarking-cgz24
kind: implication
hypotheses: [owf]
conclusion: language-model-watermarking
class: unstated
model: standard
source:
  - "[[CGZ24 - Undetectable Watermarks for Language Models|CGZ24]]"
security-loss: ""
rationale:
  formal: "The Lean proves, for the CGZ scheme over a binary model with a PRF $F$, undetectability with advantage at most $\\Adv^{\\mathrm{prf}}_F(\\calR) + \\binom{Q}{2}2^{-\\secpar}$ against $Q$ adaptive prompts, soundness with $\\Pr_k[\\mathsf{Detect}_k(x) = 1] \\le \\Adv^{\\mathrm{prf}}_F(\\calR_x) + |x|(4/5)^\\secpar$ for every fixed text $x$, and completeness for $b(L) = (4/\\ln 2)\\secpar\\sqrt{L}$ with failure probability at most a PRF advantage plus $\\exp(-\\secpar^2/2 + (L_{\\max} + \\secpar\\sqrt{L_{\\max}})/2^g) + 2L_{\\max}/2^\\secpar$, the middle factor accounting for $(m+g)$-bit discretization of the model's probabilities; the PRF is a hypothesis rather than built from a one-way function, and only binary-token models are formalized."
formal:
  - theorem: CityCGZ.undetectable
    prove2me: b30de59e-fd86-586c-876b-0673e6777447
    covers: part
  - theorem: CityCGZ.sound
    prove2me: f85c0d4e-c4da-504a-a52e-760ee7879566
  - theorem: CityCGZ.complete
    prove2me: c7887e5a-ca5f-5dc3-8290-0aa165d9e9ea
  - theorem: CityCGZ.exp_tail
    prove2me: 92a852c1-02d5-501d-a6c6-dac19315d3f1
  - theorem: CityCGZ.low_entropy
    prove2me: cb8389ae-ab93-5b7f-9c9d-ac5c1d74fcb2
---

# OWF ⇒ Watermarking

## Statement

If [[hash-function#preimage-resistance-one-wayness|one-way functions]] exist, there is a [[language-model-watermarking|watermarking scheme]] that, for every language model whose responses have length at most $\poly(\secpar)$, is [[language-model-watermarking#undetectability|undetectable]]: without the secret key, polynomially many responses to adaptively chosen prompts are computationally indistinguishable from the model's own outputs; $b(L)$-[[language-model-watermarking#completeness|complete]] for some $b(L) = O(\secpar\sqrt{L})$, so the probability that a watermarked response $x$ has empirical entropy at least $b(|x|)$ yet is not detected is negligible; and [[language-model-watermarking#soundness|sound]], so every text of length at most $\poly(\secpar)$ fixed independently of the key is detected with negligible probability over the choice of key — [[CGZ24 - Undetectable Watermarks for Language Models|CGZ24]] (Theorem 1).

## Notes

- Undetectable, sound watermarks whose detection survives cropping, with an entropy threshold linear in the substring length, follow from [[pseudorandom-error-correcting-code#substitution-robust-zero-bit-prc|substitution-robust zero-bit pseudorandom codes]] ([[zero-bit-prc-to-watermarking-cg24|Substitution-robust zero-bit PRC ⇒ Substring-complete watermarking]]) — [[CG24 - Pseudorandom Error-Correcting Codes|CG24]].
