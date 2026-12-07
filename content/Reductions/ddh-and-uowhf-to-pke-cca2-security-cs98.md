---
type: reduction
status: draft
title: DDH + UOWHF ⇒ CCA-secure PKE (Cramer–Shoup)
aliases:
  - Cramer–Shoup cryptosystem
id: red-ddh-and-uowhf-to-pke-cca2-security-cs98
kind: implication
hypotheses: [recognizable-prime-order-ddh, uowhf]
conclusion: pke-cca2-security
class: fully-black-box
model: standard
source:
  - "[[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]]"
security-loss: "additive: the CCA advantage is at most twice the sum of the DDH and target-collision advantages, plus O(Q/q) for Q decryption queries"
rationale:
  class: "The scheme uses only the group operations and the hash as an oracle, and the reduction answers decryption queries with a secret key it samples itself, running any CCA adversary once as an oracle on a challenge built from its DDH tuple."
  formal: "Proved for a fixed group of prime order $q$ with $g_1 = g \\ne 1$ fixed and $g_2 = g^w$ for uniform $w$, any keyed hash $\\GG^3 \\to \\ZZ_q$, a single challenge and a decryption budget $q_D$ enforced by the challenger: $\\Adv^{\\mathrm{cca}}_{\\calA} \\le 2\\Adv^{\\mathrm{ddh}}_{\\calB_1} + 2\\Adv^{\\mathrm{tcr}}_{\\calB_2} + (8q_D + 4)/q$ for two fixed reductions that run $\\calA$ as a black box, and decryption inverts encryption. Ciphertexts are typed group elements, so the membership test of $\\Dec$ is not modelled."
formal:
  - theorem: CityCS.cs_cca
    prove2me: a497cb47-a961-5671-a7f6-2cf08ae6b542
    covers: statement
  - theorem: CityCS.cs_correct
    prove2me: f8eb5383-d52e-5523-9952-3cb177039d72
  - theorem: CityCS.cs_real
    prove2me: 172d9f99-7edc-5931-8878-8722f946e14b
  - theorem: CityCS.cs_rand
    prove2me: 94c04670-3079-51f6-a8c5-0dfb52f0a9cb
---

# DDH + UOWHF ⇒ CCA-secure PKE (Cramer–Shoup)

## Statement

Let $\GG$ be a group of prime order $q$, with membership in $\GG$ decidable in polynomial time, in which [[decisional-diffie-hellman#ddh-in-prime-order-groups-with-decidable-membership|DDH]] holds, and let $\hash$ be a [[hash-function#target-collision-resistance-universal-one-wayness|universal one-way hash function]] family mapping $\GG^3$ into $\ZZ_q$. The Cramer–Shoup cryptosystem below is [[public-key-encryption#cca-security|IND-CCA2-secure]] — [[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]]. Decidable membership is what defines $\Dec$ on arbitrary strings: its first step rejects every ciphertext outside $\GG^4$.

```pseudocode
\begin{algorithm}
\algname{Algorithm}
\caption{Cramer–Shoup}
\begin{algorithmic}
\State $\KeyGen$: $g_1, g_2 \getsr \GG$; $x_1, x_2, y_1, y_2, z \getsr \ZZ_q$; $k \getsr \calK$
\State $\pk := (g_1, g_2, c = g_1^{x_1} g_2^{x_2}, d = g_1^{y_1} g_2^{y_2}, h = g_1^{z}, k)$; $\sk := (x_1, x_2, y_1, y_2, z)$
\State $\Enc(\pk, m)$: $r \getsr \ZZ_q$; $u_1 := g_1^r$; $u_2 := g_2^r$; $e := h^r m$; $\alpha := \hash_k(u_1, u_2, e)$; $v := c^r d^{r\alpha}$
\Return $(u_1, u_2, e, v)$
\State $\Dec(\sk, (u_1, u_2, e, v))$:
\If{$(u_1, u_2, e, v) \notin \GG^4$}
\Return $\bot$
\EndIf
\State $\alpha := \hash_k(u_1, u_2, e)$
\If{$u_1^{x_1 + y_1 \alpha} u_2^{x_2 + y_2 \alpha} \ne v$}
\Return $\bot$
\EndIf
\Return $e / u_1^{z}$
\end{algorithmic}
\end{algorithm}
```

## Sketch

Given $(g_1, g_2, u_1, u_2)$, the reduction samples $x_1, x_2, y_1, y_2, z_1, z_2 \getsr \ZZ_q$, publishes $h := g_1^{z_1} g_2^{z_2}$, which is distributed as in $\KeyGen$, and decrypts by $e / (u_1^{z_1} u_2^{z_2})$, which agrees with $\Dec$ whenever $\log_{g_1} u_1 = \log_{g_2} u_2$. It builds the challenge from $u_1, u_2$ and these exponents. On a DDH tuple this is the real game. On a random tuple, $u_1^{z_1} u_2^{z_2}$ is uniform given the public key, so the hidden bit is information-theoretically hidden, provided every decryption query with $\log_{g_1} u_1' \ne \log_{g_2} u_2'$ is rejected; each such query passes the check with probability $O(1/q)$ unless it carries the challenge's hash value on a different input, which is a target collision — [[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]].

## Notes

- Efficiency: a ciphertext is four group elements, twice ElGamal's; encryption costs about five exponentiations and decryption about three — [[CS98 - A Practical Public Key Cryptosystem Provably Secure Against Adaptive Chosen Ciphertext Attack|CS98]].
- Without $g_2$, $u_2$ and the $(c, d, v)$ components the scheme is [[ddh-to-pke-elgamal85|ElGamal]] — [[ElGamal85 - A Public Key Cryptosystem and a Signature Scheme Based on Discrete Logarithms|ElGamal85]] — which is IND-CPA-secure under DDH — [[TY98 - On the Security of ElGamal Based Encryption|TY98]] — and malleable — standard.
- The proof generalizes to [[hash-proof-system#universal-2-hash-proof-systems|universal hash proof systems]], which give IND-CCA2 encryption from quadratic residuosity and from decisional composite residuosity — [[CS02 - Universal Hash Proofs and a Paradigm for Adaptive Chosen Ciphertext Secure Public-Key Encryption|CS02]].
