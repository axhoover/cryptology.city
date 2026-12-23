---
type: reduction
status: draft
title: "Sparse LPN ⇒ Leveled FHE"
aliases: []
id: red-sparse-lpn-to-leveled-fully-homomorphic-encryption-cla26d
kind: implication
hypotheses: [sparse-lpn]
conclusion: leveled-fully-homomorphic-encryption
class: unstated
model: standard
source:
  - "[[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]]"
security-loss: ""
---

# Sparse LPN ⇒ Leveled FHE

## Statement

Let $k \ge 3$ be an integer and $0 < \mu < 1$ rational, and put $b = 1 + (k/2 - 1)(1 - \mu)$. Say a circuit _recovers_ $s \in \FF_2^n$ if it outputs $s$ when $k$ is odd, and $s$ or its complement $s + 1^n$ when $k$ is even; for even $k$ the two have identical samples, since every row has even weight. Suppose there is a constant $\sigma < 1$ such that for every polynomial $p$ and all sufficiently large powers of two $n$, every circuit of size $p(n)$ recovers a uniform $s \in \FF_2^n$ from $2\lfloor n^b \rfloor$ samples of $k$-sparse [[learning-parity-with-noise#sparse-learning-parity-with-noise|LPN]] (rows uniform of weight $k$) at noise rate $n^{-\mu}/\log^{16} n$ with probability at most $\sigma$. Then there is a [[homomorphic-encryption#leveled-fully-homomorphic-encryption|leveled fully homomorphic]] public-key encryption scheme, secure against chosen-plaintext attacks with negligible decryption error. For security parameter $n$ and depth $d$, a ciphertext has $\tilde{O}(n^\mu)$ bits, the secret key $\tilde{O}(n)$ bits and the public key $\tilde{O}(d n^{2b})$ bits — [[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]], Theorem 3.1 and Definition 5.1. Correctness holds when the circuit and its inputs are chosen independently of the keys — [[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]].

## Notes

- At $k = 3$ and $\mu = 0.2$ the assumption is that of Applebaum, Barak and Wigderson's public-key encryption, with the noise rate lowered by $\log^{16} n$ and hardness against circuits — [[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]].
- Ciphertexts are sums of key variables; a multiplication relinearizes with published encryptions of products and squares the weight, and the scheme brings the weight back down by adding public encryptions of zero that cancel more variables than they introduce, with majority votes to correct occasional errors — [[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]]. With an additively homomorphic scheme, sparse LPN gives only a bounded number of multiplications ([[ddh-and-sparse-learning-parity-with-noise-to-somewhat-homomorphic-encryption-she-chkv25|DDH + Sparse LPN ⇒ SHE]]) — [[CHKV25 - Somewhat Homomorphic Encryption from Linear Homomorphism and Sparse LPN|CHKV25]].
- The setting of [[CHKV25 - Somewhat Homomorphic Encryption from Linear Homomorphism and Sparse LPN|CHKV25]] fixes the exponents of the noise rate and of the sample count while $k$ grows, and the method does not extend to it — [[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]]. Sub-exponential hardness gives sub-exponential security — [[Cla26d - Leveled Fully Homomorphic Encryption from Sparse LPN|Cla26d]], Theorem 10.1.
