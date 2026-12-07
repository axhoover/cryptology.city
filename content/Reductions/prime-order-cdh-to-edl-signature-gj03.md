---
type: reduction
status: draft
title: "Prime-order CDH ⇒ EDL signatures"
aliases: []
id: red-prime-order-cdh-to-edl-signature-gj03
kind: implication
hypotheses: [prime-order-cdh]
conclusion: edl-signature
class: fully-black-box
model: rom
source:
  - "[[GJ03 - A Signature Scheme as Secure as the Diffie-Hellman Problem|GJ03]]"
security-loss: "tight up to an additive term from a signing salt colliding with an earlier H-query, negligible when 2^{-k} is"
rationale:
  class: "The scheme is fixed, and the reduction runs the forger once as an oracle and programs the random oracle."
  model: "The reduction programs the random oracles to embed the CDH instance and to simulate signatures."
  formal: "Proved for a fixed group of prime order $p$, a finite salt set $R$, every nonempty challenge set $C \\subseteq \\ZZ_p$ and lazily sampled random oracles: a forger making at most $q_1$ queries to $H$, $q_2$ queries to the challenge oracle and $q_S$ signing queries has advantage at most $\\Adv^{\\mathrm{cdh}}_{\\calB} + q_S(q_1 + q_S)/|R| + q_S(q_2 + q_S)/p + (q_2 + 1)/|C|$ for a reduction $\\calB$ fixed before the forger that runs it once."
formal:
  - theorem: CityEDL.edl_security
    prove2me: 68908500-436c-58ca-aad1-d95c2ef63e77
    covers: statement
  - theorem: CityEDL.edl_sim_bound
    prove2me: 97ffc428-1a47-567d-8233-2281c95011cb
  - theorem: CityEDL.edl_extract
    prove2me: b0d5c981-69e3-50f1-a1e3-e77881d5c04d
---

# Prime-order CDH ⇒ EDL signatures

## Statement

In the [[digital-signature#edl-signatures|EDL signature scheme]] the public key is $y = g^x$ in a group of prime order $p$. To sign $m$, the signer samples a salt $r \getsr \bits^k$, for a salt length $k = k(\secpar)$ with $2^{-k}$ negligible, sets $h = H(m, r) \in \GG$ and $z = h^x$, and attaches a Fiat–Shamir Chaum–Pedersen proof that $\log_g y = \log_h z$. The scheme is EUF-CMA secure in the [[random-oracle-model|random-oracle model]] if [[computational-diffie-hellman#cdh-in-prime-order-groups|CDH]] is hard in prime-order groups, with a tight reduction that needs no forking — [[GJ03 - A Signature Scheme as Secure as the Diffie-Hellman Problem|GJ03]].

## Sketch

On input $(g^a, g^b)$ the reduction sets $y = g^a$. It answers each fresh query $H(m, r)$ with $(g^b)^t$ for a fresh $t \getsr \ZZ_p$, except at the salts it picks to sign, where it answers $g^t$, so that $z = y^t$ and the proof can be simulated. By soundness of the proof, a forgery has $z^* = H(m^*, r^*)^a = g^{abt^*}$, which gives $g^{ab} = (z^*)^{1/t^*}$; by a union bound, a signing salt collides with one of the forger's earlier $H$-queries with probability at most $q_S q_H 2^{-k}$ for $q_S$ signing and $q_H$ hash queries, which is negligible.

## Notes

- The scheme had been proposed at least twice before without a security analysis; GJ03 give the first one, with the tight reduction — [[GJ03 - A Signature Scheme as Secure as the Diffie-Hellman Problem|GJ03]].
- The DDH-based [[digital-signature#katz-wang-signatures|Katz–Wang scheme]] signs faster and has shorter signatures, with a tight reduction to DDH ([[prime-order-ddh-to-katz-wang-signature-kw03|Prime-order DDH ⇒ Katz–Wang signatures]]) — [[KW03 - Efficiency Improvements for Signature Schemes with Tight Security Reductions|KW03]].
