---
type: reduction
status: draft
title: "Goldreich OWF ⇒ IND-CCA PKE"
aliases: []
id: red-goldreich-owf-to-pke-cca2-security-cla26a
kind: implication
hypotheses: [goldreich-owf]
conclusion: pke-cca2-security
class: unstated
model: standard
source:
  - "[[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]]"
security-loss: ""
---

# Goldreich OWF ⇒ IND-CCA PKE

## Statement

If [[hash-function#one-wayness-of-goldreichs-function|Goldreich's function]] with the predicate $x_1 + x_2 + x_3 + x_4 x_5$ and $n^{1+1/d}$ outputs is one-way against circuits of polynomial size, for some integer $d \ge 1$, then there is a one-bit [[public-key-encryption#cca-security|IND-CCA-secure PKE]] scheme whose algorithms run in time polynomial in $\secpar$ and which, for every $j$ and all large $\secpar$, is $\secpar^j$-secure: all keys but a fraction $\secpar^{-j}$ decrypt every honest ciphertext correctly, and circuits of size $\secpar^j$ have advantage at most $\secpar^{-j}$ in an adaptive chosen-ciphertext attack — [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]], Theorem 10.2(a). If the function is sub-exponentially one-way, the scheme is $2^\secpar$-secure and there is also an [[indistinguishability-obfuscation#io-with-negligible-correctness-error|indistinguishability obfuscator with negligible correctness error]] for circuits with $\secpar$ inputs, gates and outputs that is $2^\secpar$-secure and, for all but a fraction $2^{-\secpar}$ of its coins, correct on every circuit and input — [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]], Theorem 10.2(b).

## Notes

- The schemes never evaluate Goldreich's function: the public key is built from products of random codewords of public linear codes, and the function enters only the security proof, which uses its locality and so is not a black-box use of a one-way function — [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]]. Key agreement has no relativizing construction from one-way permutations ([[no-owp-to-ke-ir89|No relativizing reduction from OWP to KE]]) — [[IR89 - Limits on the provable consequences of one-way permutations|IR89]]; the proof avoids this barrier by using the locality of the function, which a random oracle lacks — [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]].
- The result holds for every balanced predicate on a constant number of bits and every output exponent above $1$; if the function resists quantum circuits, both conclusions hold against quantum attackers with classical decryption queries — [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]], Theorems 11.1, 11.2 and Section 30.
- The public key has $\secpar^C$ bits for a constant $C$ given by a tower of exponentials — [[Cla26a - Public-Key Encryption from Three XORs and an AND Gate|Cla26a]].
- The obfuscator errs on a $2^{-\secpar}$ fraction of its coins, so it is not a perfectly correct [[indistinguishability-obfuscation|iO]]; this reduction records only the PKE conclusion.
