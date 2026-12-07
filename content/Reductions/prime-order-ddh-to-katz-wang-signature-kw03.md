---
type: reduction
status: draft
title: "Prime-order DDH ⇒ Katz–Wang signatures"
aliases: []
id: red-prime-order-ddh-to-katz-wang-signature-kw03
kind: implication
hypotheses: [prime-order-ddh]
conclusion: katz-wang-signature
class: fully-black-box
model: rom
source:
  - "[[KW03 - Efficiency Improvements for Signature Schemes with Tight Security Reductions|KW03]]"
security-loss: "tight"
rationale:
  class: "The scheme is fixed, and the distinguisher runs the forger once as an oracle and programs the random oracle."
  model: "The distinguisher programs the random oracle to simulate signatures."
  formal: "Proved for a fixed group of prime order $p$, every nonempty challenge set $C \\subseteq \\ZZ_p$ and a lazily sampled random oracle: a forger making at most $q_H$ hash and $q_S$ signing queries has advantage at most $\\Adv^{\\mathrm{ddh}}_{\\calB} + q_S(q_H + q_S)/p + 1/p + (q_H + 1)/|C|$ for a distinguisher $\\calB$ fixed before the forger that runs it once."
formal:
  - theorem: CityKW.kw_security
    prove2me: ab9335e1-aadc-5f0d-8ff1-9b45e9efe2f1
    covers: statement
  - theorem: CityKW.kw_sim_bound
    prove2me: ceb0bf99-88ee-58b4-8f20-f7e660a8d044
  - theorem: CityKW.kw_nonDH_bound
    prove2me: ef8b6f8d-f81d-515a-b1ff-fca61535cccc
  - theorem: CityKW.cp_special_soundness
    prove2me: 0f8f4c9d-b2a5-5345-9d0e-38e10abebaf8
  - theorem: CityKW.cp_hvzk
    prove2me: 716b4dd4-dd4b-5867-a79c-d08df6a3746a
  - theorem: CityKW.cp_soundness
    prove2me: 450f5053-649c-5703-bd73-45ae4b37cb78
---

# Prime-order DDH ⇒ Katz–Wang signatures

## Statement

The [[digital-signature#katz-wang-signatures|Katz–Wang signature scheme]] has public key $(g, h, y_1 = g^x, y_2 = h^x)$ in a group of prime order $p$, and a signature on $m$ is a Fiat–Shamir proof that $(g, h, y_1, y_2)$ is a Diffie–Hellman tuple: $(c, s)$ with $c = H(\pk, g^r, h^r, m) \in C$, for a challenge space $C \subseteq \ZZ_p$ with $1/|C|$ negligible, and $s = r + cx \bmod p$. The scheme is EUF-CMA secure in the [[random-oracle-model|random-oracle model]] if [[decisional-diffie-hellman#ddh-in-prime-order-groups|DDH]] is hard in prime-order groups, with a tight reduction — [[KW03 - Efficiency Improvements for Signature Schemes with Tight Security Reductions|KW03]].

## Sketch

Given a tuple $(g, h, y_1, y_2)$, the distinguisher uses it as the public key, answers signing queries with the HVZK simulator by programming $H$, and outputs "Diffie–Hellman" iff the forgery verifies. On a Diffie–Hellman tuple the simulation is perfect up to programming collisions. On a random tuple a valid signature is a proof of a false statement, which the soundness of the Chaum–Pedersen proof bounds by about $q_H/|C|$ for $q_H$ hash queries and challenge space $C$.

## Notes

- Compared with the CDH-based [[digital-signature#edl-signatures|EDL scheme]] ([[prime-order-cdh-to-edl-signature-gj03|Prime-order CDH ⇒ EDL signatures]]) — [[GJ03 - A Signature Scheme as Secure as the Diffie-Hellman Problem|GJ03]], signing is about 33% faster and signatures are about 75% shorter — [[KW03 - Efficiency Improvements for Signature Schemes with Tight Security Reductions|KW03]].
- [[GJKW07 - Efficient Signature Schemes with Tight Reductions to the Diffie-Hellman Problems|GJKW07]] is the joint journal version of KW03 and GJ03.
