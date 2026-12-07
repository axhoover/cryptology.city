---
type: reduction
status: draft
title: "PRF ⇒ Garbled circuits (BHR)"
aliases: []
id: red-prf-to-garbled-circuits-bhr12
kind: implication
hypotheses: [prf]
conclusion: garbled-circuits
class: fully-black-box
model: standard
source:
  - "[[BHR12 - Foundations of Garbled Circuits|BHR12]]"
security-loss: ""
rationale:
  class: "The scheme calls the PRF only as an oracle, through a dual-key cipher, and the privacy reduction runs any adversary as an oracle to distinguish the PRF from a random function."
  formal: "Proved for Yao's garbling with point-and-permute, with the dual-key cipher $F(k_a, \\cdot) \\oplus F(k_b, \\cdot)$, of every well-formed circuit with $n$ input wires and $G$ gates: evaluation is perfectly correct, and for every input $x$ a distinguisher between the garbling of $x$ and a simulation from the circuit and its output has advantage at most the sum of the PRF advantages of $n + G$ fixed reductions, each making $8G$ non-adaptive queries. The circuit is side information; obliviousness and authenticity are not formalized."
formal:
  - theorem: CityYao.yao_private
    prove2me: 05f9987f-5e07-5639-9314-b10a4b99d1d4
    covers: part
  - theorem: CityYao.yao_correct
    prove2me: 98cddcca-6402-51fa-b990-8b0c20845e88
  - theorem: CityYao.hyb_step
    prove2me: 5bcc007f-9bba-569e-afb0-e0183dc4249f
  - theorem: CityYao.hyb_last
    prove2me: 6946d20f-c9e3-5a0d-b14d-8353fb472323
---

# PRF ⇒ Garbled circuits (BHR)

## Statement

Any [[pseudorandom-function|PRF]] yields a projective [[garbled-circuit|garbling scheme]] achieving [[garbled-circuit#privacy|privacy]]: the garbled circuit, together with the input labels of $x$ and the decoding information, can be simulated from $f$ and $f(x)$. The PRF is turned into a dual-key cipher, which encrypts the rows of each gate's garbled table. BHR12 also analyse the scheme's concrete security and extend it to obliviousness and authenticity — [[BHR12 - Foundations of Garbled Circuits|BHR12]].

## Notes

- Efficiency: each gate's garbled table holds four ciphertexts of the dual-key cipher — standard; BHR12 give blockcipher-based instantiations — [[BHR12 - Foundations of Garbled Circuits|BHR12]].
- With OT, the scheme gives two-party computation secure against semi-honest adversaries ([[gc-and-ot-to-two-party-computation-2pc|Yao's protocol]]) — [[Yao86 - How to Generate and Exchange Secrets|Yao86]], [[LP09 - A Proof of Security of Yao's Protocol for Two-Party Computation|LP09]].
