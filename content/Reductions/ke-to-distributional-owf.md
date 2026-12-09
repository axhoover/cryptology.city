---
type: reduction
status: draft
title: "KE ⇒ Distributional OWF"
aliases: []
id: red-ke-to-distributional-owf
kind: implication
hypotheses: [ke]
conclusion: distributional-owf
class: fully-black-box
model: standard
source: folklore
security-loss: "one inverter call: an inverter at average statistical distance δ from a uniform preimage gives an eavesdropper with advantage at least 1/2 − 2ε − δ, for ε the correctness error"
rationale:
  class: "The function runs both parties' algorithms on its input coins, using the protocol only as an oracle, and one fixed reduction runs any inverter once as an oracle and reruns A's algorithm on the coins it returns."
---

# KE ⇒ Distributional OWF

## Statement

Let $\Pi = (\mathsf{KE}_A, \mathsf{KE}_B)$ be a [[key-exchange|key exchange]]: $\mathsf{KE}_A$ and $\mathsf{KE}_B$ are PPT, $\Pi$ is $(1-\varepsilon)$-[[key-exchange#correctness|correct]] for a negligible $\varepsilon$, it is [[key-exchange#security-indistinguishability-from-random|secure]] against eavesdroppers, and $|\calK_\tau| \ge 2$ for every transcript $\tau$. Let $\ell_A(\secpar)$ and $\ell_B(\secpar)$ be the numbers of coins of $\mathsf{KE}_A(1^\secpar)$ and $\mathsf{KE}_B(1^\secpar)$, padded so that $n := \ell_A(\secpar) + \ell_B(\secpar) \ge \secpar$ determines $\secpar$. Then $f(r_A, r_B) := \tau$, the transcript of the execution in which $A$ uses coins $r_A \in \bits^{\ell_A(\secpar)}$ and $B$ uses coins $r_B \in \bits^{\ell_B(\secpar)}$, is [[hash-function#distributional-one-wayness|distributionally one-way]] with $p := 3$, $n$ ranging over these lengths — folklore.

## Sketch

Each party's messages depend only on its own coins and the messages it received, so the coins consistent with $\tau$ form a product set $R_A(\tau) \times R_B(\tau)$, and given $\tau$ the real coins $(r_A, r_B)$ and an independent uniform preimage $(\rho_A, \rho_B)$ are independent uniform elements of it; $(\rho_A, r_B)$ is then distributed as the coins of an honest execution with transcript $\tau$, and correctness applied to it and to $(r_A, r_B)$ shows that $A$'s key on coins $\rho_A$ and the messages of $B$ in $\tau$ equals $k_A$ except with probability $2\varepsilon$. The eavesdropper runs an inverter at average statistical distance $\delta$ on $(1^n, \tau)$, obtains $(r_A', r_B')$, and outputs $0$ iff $A$'s key on coins $r_A'$ and the messages of $B$ in $\tau$ equals the key $k_b$ it was given: it outputs $0$ with probability at least $1 - 2\varepsilon - \delta$ when $b = 0$, and at most $\mathbb{E}[1/|\calK_\tau|] \le 1/2$ when $b = 1$. Security therefore forces $\delta \ge 1/2 - 2\varepsilon(\secpar) - \Adv^{\mathrm{ke}}_{\Pi,\calA}(\secpar)$, which is at least $1/3$ for all sufficiently large $\secpar$.

## Notes

- With [[distributional-owf-to-owf-il89|Distributional OWF ⇒ OWF]], key exchange implies [[hash-function#preimage-resistance-one-wayness|one-way functions]] — [[IL89 - One-way Functions are Essential for Complexity Based Cryptography|IL89]].
- Correctness is needed for this function: the protocol in which the parties send nothing and output independent uniform keys is secure, while its $f$ is constant and the inverter that outputs uniform coins is exact — standard.
