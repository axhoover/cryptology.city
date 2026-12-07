---
type: reduction
status: draft
title: "Additively homomorphic encryption + Sparse LPN ⇒ SHE"
aliases: []
id: red-partially-homomorphic-encryption-phe-and-sparse-learning-parity-with-noise-to-somewhat-homomorphic-encryption-she-chkv25
kind: implication
hypotheses: [additively-homomorphic-encryption, sparse-lpn]
conclusion: somewhat-homomorphic-encryption
class: unstated
model: standard
source:
  - "[[CHKV25 - Somewhat Homomorphic Encryption from Linear Homomorphism and Sparse LPN|CHKV25]]"
security-loss: ""
rationale:
  formal: "Proved with concrete bounds for the scheme of CHKV25 over an abstract linearly homomorphic encryption scheme: the advantage of every adversary is at most the sum, over the challenge bit, of one advantage against the linearly homomorphic scheme, two key-dependent-message advantages for sparse LPN, whose key-dependent-message security (Lemma 2.4) is taken as an assumption, and one sparse-LPN advantage of fixed reductions (Theorem 3.1); and compacting and decrypting a sum of $M$ products of $d$ independent $(t, \\varepsilon)$-good ciphertexts, each product taking a fresh left operand, fails with probability at most $M\\varepsilon\\sum_{j<d} t^j$ (Claim B.5). The parameter setting that gives $O(\\log\\secpar/\\log\\log\\secpar)$ multiplications and the ciphertext length are not formalized."
formal:
  - theorem: CitySHE.she_secure
    prove2me: 58815de5-3f36-50c1-905e-7a66b6f0316b
    covers: part
  - theorem: CitySHE.she_correct
    prove2me: 280efbc5-7ec4-5c90-825c-a179b122abbe
  - theorem: CitySHE.fresh_err
    prove2me: 368a151b-efd8-5768-b949-32ef9b5620aa
  - theorem: CitySHE.fresh_good
    prove2me: 78d86d23-adc2-5a31-864f-ca157e926b0f
  - theorem: CitySHE.good_closure
    prove2me: 87b75ba8-20a4-56f9-93c7-c63f059a7588
  - theorem: CitySHE.chain_good
    prove2me: f209885b-abc2-560d-af5b-3173f4841273
---

# Additively homomorphic encryption + Sparse LPN ⇒ SHE

## Statement

If [[learning-parity-with-noise#sparse-learning-parity-with-noise|sparse LPN]] is hard, any linearly homomorphic PKE, such as an [[homomorphic-encryption#additively-homomorphic-encryption|additively homomorphic encryption]] scheme like Paillier's from [[decisional-composite-residuosity|DCR]], yields a [[homomorphic-encryption#somewhat-homomorphic-encryption-she|somewhat homomorphic encryption]] scheme supporting an a-priori bounded number of homomorphic operations, $O(\log \secpar / \log\log \secpar)$ multiplications followed by $\poly(\secpar)$ additions, whose ciphertexts, before and after homomorphic evaluation, have bit length a fixed polynomial in $\secpar$, independent of the number of homomorphic operations the scheme supports — [[CHKV25 - Somewhat Homomorphic Encryption from Linear Homomorphism and Sparse LPN|CHKV25]].

## Notes

- The evaluation key is large: its size scales with the complexity of the homomorphic computation performed, and it can be reused across any polynomial number of encryptions and evaluations — [[CHKV25 - Somewhat Homomorphic Encryption from Linear Homomorphism and Sparse LPN|CHKV25]].
