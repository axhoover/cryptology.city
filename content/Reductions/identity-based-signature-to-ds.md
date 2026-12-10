---
type: reduction
status: draft
title: "IBS ⇒ DS"
aliases: []
id: red-identity-based-signature-to-ds
kind: implication
hypotheses: [identity-based-signature]
conclusion: ds
class: fully-black-box
model: standard
source: folklore
security-loss: "tight: the reduction preserves the advantage exactly"
rationale:
  class: "The construction calls the identity-based signature scheme's Setup, Extract, Sign and Vrfy, and its algorithm that outputs an identity and two messages, only as oracles, and the reduction runs the forger only as an oracle."
---

# IBS ⇒ DS

## Statement

Any [[identity-based-signature#existential-unforgeability|EUF-ID-CMA]]-unforgeable [[identity-based-signature|identity-based signature]] scheme yields an [[digital-signature#existential-unforgeability|EUF-CMA]] [[digital-signature|signature scheme]]: $\KeyGen$ runs $(\mpk, \msk) \gets \Setup(1^\secpar)$, fixes an identity $\mathit{id}$ that an efficient algorithm outputs on input $1^\secpar$ or $\mpk$, and outputs $\vk = (\mpk, \mathit{id})$ and $\sk = \Extract(\msk, \mathit{id})$; signing is $\Sign(\sk, \cdot)$ and verification is $\Vrfy(\mpk, \mathit{id}, \cdot, \cdot)$. If the identity space and message space depend on $\secpar$ only and the identity and two distinct messages are computed from $1^\secpar$, the scheme keeps the message space, and it is $(1-\negl(\secpar))$-correct on each message $m$ because the identity-based scheme is on $(\mathit{id}, m)$. Otherwise $\KeyGen$ also keeps the two distinct messages $m_0 \ne m_1$ that the same algorithm outputs with $\mathit{id}$, puts them in both keys, and the scheme signs one bit $b$ as $m_b$, as in [[ds-to-selective-ds|DS ⇒ Selectively unforgeable DS]]: it is $(1-\negl(\secpar))$-correct because the identity-based scheme is correct for the identities and messages so computed, and a forgery on an unqueried bit $b$ is one on $(\mathit{id}, m_b)$, never queried because $m_{1-b} \ne m_b$. The reduction answers signing queries with $\calO_{\Sign}(\mathit{id}, \cdot)$ and makes no extraction queries — folklore.
