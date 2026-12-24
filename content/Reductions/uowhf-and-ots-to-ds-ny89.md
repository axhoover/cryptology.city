---
type: reduction
status: draft
title: UOWHF + One-time signature ⇒ DS (Naor–Yung)
aliases: []
id: red-uowhf-and-ots-to-ds-ny89
kind: implication
hypotheses: [uowhf, one-time-signature]
conclusion: ds
class: fully-black-box
model: standard
source:
  - "[[NY89 - Universal One-Way Hash Functions and Their Cryptographic Applications|NY89]]"
security-loss: "a factor polynomial in the number of signing queries and the tree depth, from guessing where the forgery departs from the signer's tree"
rationale:
  class: "The signer calls the hash family and the one-time scheme only as oracles, and the reduction runs any forger once as an oracle, planting either a one-time verification key or, after committing to that node's input as the target, the challenge hash key at a guessed node."
  formal: "The Lean proves that the depth-$d$ authentication tree with hashed node messages is unforgeable against adaptive chosen-message attacks with advantage at most $(d+1)2^d$ times the one-time and target-collision advantages of fixed reductions, so it signs an a-priori bounded number $2^d$ of messages with all node keys generated up front, and instantiates it with Lamport signatures and the Naor–Yung hash from one-way permutations; it also proves correctness, while an EUF-CMA scheme for an unbounded number of messages is not formalized."
formal:
  - theorem: CitySigOWP.tree_sig
    prove2me: 957c4c69-78d7-5162-bd6b-0e7c8ee36abe
    covers: part
  - theorem: CitySigOWP.sig_owp
    prove2me: 3eef08d1-9c9c-59e8-bb5c-54e0523560c3
  - theorem: CitySigOWP.lamport_ots
    prove2me: 5a5b9024-c593-5ec4-af94-fc7036f31658
  - theorem: CitySigOWP.tree_correct
    prove2me: 5cdb9619-09e6-5257-afd3-113b023b54fa
---

# UOWHF + One-time signature ⇒ DS (Naor–Yung)

## Statement

A [[hash-function#target-collision-resistance-universal-one-wayness|universal one-way hash function]] family and a [[digital-signature#one-time-signatures|one-time signature]] scheme for messages of fixed length together yield an [[digital-signature#existential-unforgeability|EUF-CMA]]-unforgeable [[digital-signature|signature scheme]] — [[NY89 - Universal One-Way Hash Functions and Their Cryptographic Applications|NY89]]. The scheme is $(1-\negl(\secpar))$-correct when the one-time scheme is, since a signature carries polynomially many one-time signatures, each verifying except with negligible probability — standard.

## Sketch

A one-time key signs a long message $m$ by signing $(k, \hash_k(m))$ for a fresh key $k$, which the signer samples only after $m$ is fixed, so a forgery on a different message with the same $(k, \hash_k(m))$ is a target collision. Many-time signatures authenticate a tree of one-time keys, each node signing the hash of its children's verification keys; a forgery either forges a one-time signature at some node or finds a target collision there, and the reduction guesses which — [[Gol04 - Foundations of Cryptography Basic Applications|Gol04]].

## Notes

- With an arbitrary-length collision-resistant hash, one Merkle tree over $2^h$ one-time keys, computed at key generation, gives a stateful scheme for $2^h$ signatures: [[hash-function-and-hash-based-signatures-to-ds-mer89|Arbitrary-length CRHF + One-time signature ⇒ Stateful DS (Merkle)]] — [[Mer89 - A Certified Digital Signature|Mer89]].
- With [[owp-to-uowhf-ny89|OWP ⇒ UOWHF (Naor–Yung)]], this gives signatures from any one-way permutation — [[NY89 - Universal One-Way Hash Functions and Their Cryptographic Applications|NY89]], as credited by [[GB08 - Lecture Notes on Cryptography|GB08]] (Section 10.4). Both ingredients follow from one-way functions ([[owf-to-uowhf-rom90|OWF ⇒ UOWHF]], [[hash-function-to-hash-based-signatures-lam79|OWF ⇒ one-time signatures]]), giving [[hash-function-to-ds|OWF ⇒ DS]] — [[Rom90 - One-way functions are necessary and sufficient for secure signatures|Rom90]].
