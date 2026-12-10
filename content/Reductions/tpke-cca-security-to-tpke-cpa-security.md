---
type: reduction
status: draft
title: "TPKE CCA Security ⇒ TPKE CPA Security"
aliases: []
id: red-tpke-cca-security-to-tpke-cpa-security
kind: implication
hypotheses: [tpke-cca-security]
conclusion: tpke-cpa-security
class: fully-black-box
model: standard
source: folklore
security-loss: "additive $4q\\varepsilon$ for $q$ phase-2 $\\calE$ queries and correctness error $\\varepsilon$"
rationale:
  class: "The construction is the identity on schemes, and the fixed reduction runs the CPA adversary once as an oracle, answering each of its encryption queries by encrypting and querying the decryption-share oracle, and stopping with a guess when a phase-2 encryption equals the challenge ciphertext."
---

# TPKE CCA Security ⇒ TPKE CPA Security

## Statement

Every [[threshold-encryption#cca-security|CCA-secure]] [[threshold-encryption|threshold encryption]] scheme is [[threshold-encryption#cpa-security|CPA-secure]] against the same static corruptions, with the same algorithms, correctness and message space — folklore. For a $(1-\varepsilon)$-[[threshold-encryption#correctness|correct]] scheme and a CPA adversary $\calA$ making at most $q$ phase-2 $\calE$ queries, there are CCA adversaries $\calB$ and $\calB'$, each running $\calA$ once, with

$$
\Adv^{\mathrm{cpa}}_{\mathsf{TPKE},\calA}(\secpar, n, t) \le \max\left(\Adv^{\mathrm{cca}}_{\mathsf{TPKE},\calB}(\secpar, n, t), \Adv^{\mathrm{cca}}_{\mathsf{TPKE},\calB'}(\secpar, n, t)\right) + 4q\varepsilon.
$$

## Sketch

$\calB$ runs $\calA$, answers each $\calE(m)$ query with $c \gets \Enc(\pk, m)$ and $(c, \calD(c))$, forwards $(m_0, m_1)$ and $c^*$, and, if a phase-2 encryption $c$ of a queried $m$ equals $c^*$, which it may not submit to $\calD$, stops and outputs $0$ if $m = m_0$ and $1$ otherwise. The simulation is exact until such a stop, the stop names $b$ when $m = m_b$ and $m_0 \ne m_1$, and the run is independent of $b$ when $m_0 = m_1$, so $\Pr[\calA \text{ wins}] \le \Pr[\calB \text{ wins}] + \Pr[\mathrm{Bad}]$, where $\mathrm{Bad}$ is the event that some phase-2 query $m \ne m_b$ has $c = c^*$. With $\delta_x(c)$ the probability that honestly computed shares of $c$ from a fixed $T$ with $|T| = t$ fail to combine to $x$, $\delta_{m_b}(c^*) + \delta_m(c^*) \ge 1$ when $m \ne m_b$, so each query is bad with probability at most $\mathbb{E}[\delta_{m_b}(c^*)] + \mathbb{E}[\Pr[\Enc(\pk, m) = c^*] \, \delta_m(c^*)]$; each term is at most the expected decryption error of the worst message for the keys, which [[threshold-encryption#correctness|correctness]] bounds by $\varepsilon$, so $\Pr[\mathrm{Bad}] \le 2q\varepsilon$ and $2\Pr[\calA \text{ wins}] - 1 \le \Adv^{\mathrm{cca}}_{\mathsf{TPKE},\calB} + 4q\varepsilon$; $\calB'$ is $\calB$ run on $\calA$ with $\calA$'s final output bit flipped, which bounds $1 - 2\Pr[\calA \text{ wins}]$ the same way.
