---
type: glossary
status: draft
aliases:
  - ICM
  - Ideal cipher
  - Ideal cipher model
  - Random permutation model
title: Ideal cipher model
id: ideal-cipher-model
formal:
  - theorem: CityICM.dm_cr
    prove2me: 5b3f03f5-9351-5dec-9ae2-f042ebd8abf3
  - theorem: CityICM.dm_inv
    prove2me: c92f4914-7be5-5110-ad84-324617c16e4e
  - theorem: CityICM.md_dm
    prove2me: 75bedff4-22d1-5710-b03f-feb5407315f8
  - theorem: CityICM.mmo_mp_cr
    prove2me: a56cf61f-9a19-5c07-8b44-d035ad455ea3
  - theorem: CityICM.type1_cr
    prove2me: cb5d3570-9777-5b7b-b927-98a3e3a4ab34
  - theorem: CityICM.md_extract
    prove2me: 895bf91f-5885-56b3-a2e5-9d96ebbdf1b9
  - theorem: CityICM.no_feedforward_attack
    prove2me: 2832d6f3-bf33-5e00-95b9-caad123ec589
  - theorem: CityICM.dm_fixed_point
    prove2me: 40bafc97-9bec-520c-89e0-790d7244ed92
  - theorem: CityICM.ic_lazy
    prove2me: 1575a2dc-bc93-5b66-9e58-6b2313d9a98b
---

# Ideal cipher model

In the **ideal cipher model (ICM)**, every party has oracle access to a uniformly random block cipher $E : \bits^\kappa \times \bits^n \to \bits^n$, a family of $2^\kappa$ independent uniformly random permutations $E(k, \cdot)$ of $\bits^n$, together with the inverses $E^{-1}(k, \cdot)$; security is proved over the choice of $E$ — standard. The model of a block cipher as a family of random permutations goes back to [[Sha49 - Communication Theory of Secrecy Systems|Sha49]]. The **random permutation model** is the case $\kappa = 0$: a single public uniformly random permutation $P$ of $\bits^n$, queried as $P$ and $P^{-1}$ — standard; the Even–Mansour cipher $k_2 \oplus P(x \oplus k_1)$ is analysed in it — [[EM91 - A Construction of a Cipher From a Single Pseudorandom Permutation|EM91]] (see [[pseudorandom-permutation]]). Results proved in either model record `other`, listed with any other idealised model the proof also uses, and a rationale naming the model, as in [[tdp-to-fixed-ring-ring-signature-rst01|TDP over bit strings ⇒ Ring signatures with fixed-ring unforgeability]], whose proof also uses a random oracle.

## Relation to the random-oracle model

The ICM and the [[random-oracle-model|random-oracle model]] are equivalent for single-stage security games: a random oracle is indifferentiably constructible from an ideal cipher, and an ideal cipher from a random oracle by a Feistel network with enough rounds — [[CDMP05 - Merkle-Damgard Revisited How to Construct a Hash Function|CDMP05]], [[HKT11 - The Equivalence of the Random Oracle Model and the Ideal Cipher Model Revisited|HKT11]]. See [[indifferentiability]] for the round counts and the limits of the equivalence.

As for random oracles ([[CGH98 - The Random Oracle Methodology Revisited|CGH98]]), the model cannot always be instantiated: there is a blockcipher-based [[hash-function|hash function]] that is secure in the ICM but insecure under every instantiation of the cipher — [[Bla06 - The Ideal-Cipher Model Revisited An Uninstantiable Blockcipher-Based Hash Function|Bla06]].

## Results in the model

- **Block-cipher-based hashing.** The 64 compression functions $f(h, m) = E_a(b) \oplus c$ of Preneel–Govaerts–Vandewalle, with $\kappa = n$ and each of $a$, $b$, $c$ one of $h$, $m$, $h \oplus m$ or a fixed constant $v$, are analysed in the ICM, with $q$ counting the queries to $E$ and $E^{-1}$. Iterated from a fixed $h_0$, the 12 that Preneel–Govaerts–Vandewalle regarded as secure have collision advantage at most $q(q+1)/2^n$, since their compression functions are collision resistant, and 8 more have collision advantage at most $3q(q+1)/2^n$, although theirs are not. One-wayness separates these 20: inverting a uniform point has advantage at most $q/2^{n-1}$ for the 12 and at most $9(q+3)^2/2^n$ for the 8. Matching attacks make all four bounds tight up to constant factors — [[BRS02 - Black-Box Analysis of the Block-Cipher-Based Hash-Function Constructions from PGV|BRS02]] (full version, Theorems 3.1, 4.1, 6.1 and 6.4; attacks in Theorems 5.1, 5.3 and 6.6–6.8). In BRS02's numbering, the 12 include $f_5 = E_m(h) \oplus h$, the Davies–Meyer scheme, $f_1 = E_h(m) \oplus m$ and $f_3 = E_h(m) \oplus m \oplus h$ — [[BRS02 - Black-Box Analysis of the Block-Cipher-Based Hash-Function Constructions from PGV|BRS02]]; $f_1$ and $f_3$ are the Matyas–Meyer–Oseas and Miyaguchi–Preneel schemes — standard.
- **Cascade encryption.** Double encryption improves security only marginally, leaving triple encryption as the shortest reasonable cascade — [[GM09 - Cascade Encryption Revisited|GM09]]; the generic attack is the meet-in-the-middle attack of [[pseudorandom-permutation#multiple-encryption|multiple encryption]]. Three-key triple encryption is proved secure in the ICM: for DES parameters ($\kappa = 56$, $n = 64$) an adversary's maximal advantage is small until it asks about $2^{78}$ queries — [[BR06 - The Security of Triple Encryption and a Framework for Code-Based Game-Playing Proofs|BR06]]. [[GM09 - Cascade Encryption Revisited|GM09]] rephrase that proof in Maurer's random-systems framework, address errors in it, and show that for block ciphers whose key space is smaller than their message space, as for DES, longer cascades improve security up to a limit.
- **Key whitening.** Let $\mathrm{FX}_{k, k_1, k_2}(x) = k_2 \oplus E_k(x \oplus k_1)$ with $k_1, k_2 \in \bits^n$; DESX is the case where $E$ is DES. An unbounded adversary that makes $m$ queries to an oracle computing either $\mathrm{FX}$ under a uniform key or a uniform permutation of $\bits^n$, and $t$ queries to $E$ and $E^{-1}$, tells the two apart with advantage at most $mt \cdot 2^{-\kappa-n+1}$, so $\mathrm{FX}$ has effective key length at least $\kappa + n - 1 - \log_2 m$ against key search — [[KR01 - How to Protect DES Against Exhaustive Key Search (an Analysis of DESX)|KR01]] (Theorem 3.1); earlier version [[KR96 - How to Protect DES Against Exhaustive Key Search|KR96]].
- **Password-authenticated key exchange.** The two-flow protocol at the core of Encrypted Key Exchange is a secure [[password-authenticated-key-exchange|PAKE]] in an ideal-cipher model, assuming [[computational-diffie-hellman|CDH]] is hard in the underlying group — [[BPR00 - Authenticated Key Exchange Secure against Dictionary Attacks|BPR00]].
- **Ring signatures.** The Rivest–Shamir–Tauman [[ring-signature|ring signature]] is proved with the symmetric cipher modeled as an ideal cipher and the hash function as a random oracle — [[RST01 - How to Leak a Secret|RST01]] ([[tdp-to-fixed-ring-ring-signature-rst01|TDP over bit strings ⇒ Ring signatures with fixed-ring unforgeability]]).

<!-- BEGIN GENERATED participates-in 9d4a8ecb42d9 -->

## Participates in

**Builds on Ideal cipher model**

- [[ideal-cipher-model-to-strong-bit-string-prp-em91|Random permutation model ⇒ Strong PRP on bit strings (Even–Mansour)]]

<!-- END GENERATED participates-in -->
