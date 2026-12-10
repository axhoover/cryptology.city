---
type: reduction
status: draft
title: "DDH + CRHF ⇒ CCA key-hiding PKE (Cramer–Shoup)"
aliases: []
id: red-recognizable-prime-order-ddh-and-arbitrary-length-crhf-to-anonymous-pke-cca2-security-bbdp01
kind: implication
hypotheses: [recognizable-prime-order-ddh, arbitrary-length-crhf]
conclusion: anonymous-pke-cca2-security
class: fully-black-box
model: standard
source:
  - "[[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]]"
  - "[[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]]"
  - "[[RS04 - Cryptographic Hash-Function Basics Definitions, Implications, and Separations for Preimage Resistance, Second-Preimage Resistance, and Collision Resistance|RS04]]"
security-loss: "additive: the IK-CCA advantage is at most twice the DDH advantage plus twice the collision-finding advantage plus (q_d + 2)/2^(λ-3) for q_d decryption queries; the IND-CCA2 loss is that of Cramer–Shoup"
rationale:
  class: "The scheme uses only the group operations and the hash, and BBDP01's DDH distinguisher and collision finder each sample both secret keys themselves and run the IK-CCA adversary once as an oracle, as the Cramer–Shoup reduction does for IND-CCA2."
---

# DDH + CRHF ⇒ CCA key-hiding PKE (Cramer–Shoup)

## Statement

Let a group generator $\GrGen$ output $(\GG, g, q)$ with $q$ prime, $2^{\secpar - 1} < q < 2^{\secpar}$, and membership in $\GG$ decidable in polynomial time, and let $\hash$ be a keyed family mapping $\bits^*$ to $\bits^{\secpar - 1} \subset \ZZ_q$. In the Cramer–Shoup scheme $\PKE$ over common parameters, all users share $(\GG, g_1, q)$ with $g_1 := g$, a uniform $g_2 \getsr \GG$ and a hash key $K$; a key pair is $\sk = (x_1, x_2, y_1, y_2, z) \getsr \ZZ_q^5$ and $\pk = (c, d, h) := (g_1^{x_1} g_2^{x_2}, g_1^{y_1} g_2^{y_2}, g_1^{z})$; the message space is $\GG$; $\Enc(\pk, m)$ samples $r \getsr \ZZ_q$ and outputs $(u_1, u_2, e, v) := (g_1^r, g_2^r, h^r m, c^r d^{r\alpha})$ with $\alpha := \hash_K(u_1, u_2, e)$; and $\Dec$ rejects a ciphertext outside $\GG^4$ or with $u_1^{x_1 + y_1 \alpha} u_2^{x_2 + y_2 \alpha} \ne v$, and otherwise outputs $e / u_1^{z}$ — [[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]], [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]].

If [[decisional-diffie-hellman#ddh-in-prime-order-groups-with-decidable-membership|DDH]] is hard for $\GrGen$ and $\hash$ is [[hash-function#arbitrary-length-collision-resistance|collision resistant]], $\PKE$ is [[public-key-encryption#ik-cca|IK-CCA-secure]]: for every IK-CCA adversary $\calA$ making $q_d$ decryption queries in total to its two oracles there are a DDH distinguisher $\calB$ and a collision finder $\calC$, each running in the time of $\calA$ plus $O(\secpar^3)$, with

$$
\Adv^{\mathrm{ik\text{-}cca}}_{\PKE,\calA}(\secpar) \le 2\Adv^{\mathrm{ddh}}_{\GrGen,\calB}(\secpar) + 2\Adv^{\mathrm{cr}}_{\hash,\calC}(\secpar) + \frac{q_d + 2}{2^{\secpar - 3}}
$$

— [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]] (Theorem 3.2). The restriction of $\hash$ to $\GG^3$ is then collision resistant, hence a UOWHF ([[crhf-to-uowhf-rs04|CRHF ⇒ UOWHF]]) — [[RS04 - Cryptographic Hash-Function Basics Definitions, Implications, and Separations for Preimage Resistance, Second-Preimage Resistance, and Collision Resistance|RS04]] — so the scheme is also [[public-key-encryption#cca-security|IND-CCA2-secure]] ([[ddh-and-uowhf-to-pke-cca2-security-cs98|DDH + UOWHF ⇒ CCA-secure PKE (Cramer–Shoup)]]) — [[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]] — and is a [[public-key-encryption#ik-cca|CCA key-hiding]] PKE.

## Notes

- BBDP01 state Theorem 3.2 for the quadratic residues modulo a prime $2q + 1$, chosen for concreteness; they note that the schemes work over any group of prime order, such as an order-$q$ subgroup of $\ZZ_p^*$ or an elliptic-curve group — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]].
- The collision finder of the proof receives the hash key before $\calA$ chooses the challenge message, and wins when a decryption query has the challenge's hash value on a different triple $(u_1, u_2, e)$ — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]] (Appendix B.3).
- Without $g_2$, $u_2$ and $(c, d, v)$ the scheme is ElGamal, which is IK-CPA-secure under DDH ([[ddh-to-anonymous-public-key-encryption-bbdp01|DDH ⇒ Key-hiding PKE (ElGamal)]]) — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]].
