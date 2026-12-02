---
type: reduction
status: draft
title: "Random permutation model ⇒ Strong PRP on bit strings (Even–Mansour)"
aliases:
  - Even–Mansour cipher
  - Even-Mansour cipher
id: red-ideal-cipher-model-to-strong-bit-string-prp-em91
kind: implication
hypotheses: [ideal-cipher-model]
conclusion: strong-bit-string-prp
class: free
model: other
source:
  - "[[EM91 - A Construction of a Cipher From a Single Pseudorandom Permutation|EM91]]"
  - "[[KR96 - How to Protect DES Against Exhaustive Key Search|KR96]]"
security-loss: "distinguishing advantage at most $2pq/2^n$ for $q$ queries to the cipher and $p$ queries to the public permutation"
rationale:
  class: "The hypothesis is a model of computation rather than a primitive, so no black-box class applies; the bound holds for every adversary that makes few oracle queries, which is the free class scoped by the model."
  model: "The random permutation model, one public uniformly random permutation queried in both directions, is the ideal cipher model with a single key and none of the named models."
  formal: "Proved for blocks in a finite abelian group $X$ ($X = \\bits^n$ under XOR gives the Statement): every adversary making $q$ cipher and $p$ permutation queries, each in either direction, has advantage at most $2pq/|X|$ against two-key and single-key Even–Mansour; dropping either key gives advantage at least $1 - 1/(|X| - 1)$ with two queries of each kind, and on $\\bits^n$, for all $i, j$ with $2 \\le i + j \\le n - 3$, some adversary making $2 \\cdot 2^j + 1$ cipher and $2 \\cdot 2^i + 1$ permutation queries has advantage at least $2^{i+j}/2^{n+1}$ against both."
formal:
  - theorem: CityEM.main
    prove2me: cbc38c4e-8fba-574b-8d2c-7c17237e7e1b
    covers: statement
  - theorem: CityEM.two_key
    prove2me: c0479f83-d94c-5219-8afb-41bc8524eccb
  - theorem: CityEM.one_key
    prove2me: 1e48e7f5-00c0-58e8-ae66-0873cc384b10
  - theorem: CityEM.key_dist
    prove2me: af35fcb4-52fe-5de4-9e4f-7ac0a7f79691
  - theorem: CityEM.whitening_needed
    prove2me: bab7d505-c021-575c-8649-d5f7341ec642
  - theorem: CityEM.daemen_attack
    prove2me: 681cbb84-05e9-596b-8931-8c92be199757
---

# Random permutation model ⇒ Strong PRP on bit strings (Even–Mansour)

## Statement

In the [[ideal-cipher-model|random permutation model]], let $P$ be a uniformly random permutation of $\bits^n$ that every party, the adversary included, can query as $P$ and $P^{-1}$. The Even–Mansour cipher $E_{k_1,k_2}(x) := k_2 \oplus P(x \oplus k_1)$, with $k_1, k_2 \getsr \bits^n$ and inverse $E^{-1}_{k_1,k_2}(y) = k_1 \oplus P^{-1}(y \oplus k_2)$, is from [[EM91 - A Construction of a Cipher From a Single Pseudorandom Permutation|EM91]]. Let $\pi$ be a uniformly random permutation of $\bits^n$ independent of $P$. Every adversary $\calA$ making $q$ queries to its first oracle pair and $p$ queries to $P^{\pm 1}$ has

$$
\left|\Pr\!\left[\calA^{E_{k_1,k_2}^{\pm 1}, P^{\pm 1}} = 1\right] - \Pr\!\left[\calA^{\pi^{\pm 1}, P^{\pm 1}} = 1\right]\right| \le \frac{2pq}{2^n},
$$

the DESX bound $pq/2^{\kappa+n-1}$ of [[KR96 - How to Protect DES Against Exhaustive Key Search|KR96]] for an ideal cipher with $\kappa = 0$ key bits. For $n = \omega(\log \secpar)$ and polynomially many queries this is negligible, so $E$ is a [[pseudorandom-permutation#strong-prps-on-bit-strings|strong PRP on bit strings]] relative to $P$.

## Notes

- [[EM91 - A Construction of a Cipher From a Single Pseudorandom Permutation|EM91]] bound the success probability of forging or inverting $E$ by $O(pq/2^n)$, which are different games from the distinguishing game above — [[DKS12 - Minimalism in Cryptography The Even-Mansour Scheme Revisited|DKS12]].
- The single-key variant $E_k(x) := k \oplus P(x \oplus k)$ has distinguishing advantage $O(pq/2^n)$ as well — [[DKS12 - Minimalism in Cryptography The Even-Mansour Scheme Revisited|DKS12]].
- The bound is tight: with $D$ queries to the cipher and $T$ evaluations of $P$, the key is recovered once $DT \approx 2^n$, from chosen plaintexts ([[Dae91 - Limitations of the Even-Mansour Construction (Rump Session)|Dae91]]) and, by the slidex attack, from known plaintexts ([[DKS12 - Minimalism in Cryptography The Even-Mansour Scheme Revisited|DKS12]]).
- Both keys are needed: with $k_2 = 0$, the queries $E^{-1}(y) = k_1 \oplus P^{-1}(y)$ and $P^{-1}(y)$ reveal $k_1$, and with $k_1 = 0$ the queries $E(x)$ and $P(x)$ reveal $k_2$ — standard.
