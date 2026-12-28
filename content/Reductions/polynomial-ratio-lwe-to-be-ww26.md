---
type: reduction
status: draft
title: "LWE ⇒ BE (Waters–Wu)"
aliases: []
id: red-polynomial-ratio-lwe-to-be-ww26
kind: implication
hypotheses: [polynomial-ratio-lwe]
conclusion: be
class: unstated
model: standard
source:
  - "[[WW26 - Broadcast Encryption from Plain Learning with Errors|WW26]]"
security-loss: ""
---

# LWE ⇒ BE (Waters–Wu)

## Statement

If [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE with polynomial modulus-to-noise ratio]] is hard against polynomial-time adversaries, there is an adaptively secure flexible (distributed) [[broadcast-encryption|broadcast encryption]] scheme: each user samples its own key pair without a trusted authority, the public parameters are the lattice parameters, computed deterministically from $\secpar$ with no trusted sampling of a random or structured string, and a ciphertext for a recipient set $S$ has size $\sqrt{|S|} \cdot \poly(\secpar)$ — [[WW26 - Broadcast Encryption from Plain Learning with Errors|WW26]].

## Notes

- A flexible scheme gives a scheme in the syntax of [[broadcast-encryption#syntax|BE]] by letting $\Setup$ run every user's key generation, publish the public keys in $\pp$ and keep the secret keys as $\msk$ — folklore.
- The earlier lattice-based BE with $\poly(\secpar, \log N)$-size parameters and ciphertexts rests on [[learning-with-errors#evasive-lwe|evasive LWE]] and is only selectively secure ([[evasive-lwe-to-be-wee22|Evasive LWE + LWE ⇒ Selectively secure BE]]) — [[Wee22 - Optimal Broadcast Encryption and CP-ABE from Evasive Lattice Assumptions|Wee22]].
- WW26 state that an initial version of the scheme was found in an interaction with an AI model, and that the authors simplified it and proved adaptive security — [[WW26 - Broadcast Encryption from Plain Learning with Errors|WW26]].
