---
type: reduction
status: draft
title: "Multiparty NIKE ⇒ NIKE"
aliases: []
id: red-multi-party-nike-to-non-interactive-key-exchange
kind: implication
hypotheses: [multi-party-nike]
conclusion: non-interactive-key-exchange
class: fully-black-box
model: standard
source: folklore
via:
  - "[[hardcore-predicate|Goldreich–Levin]]"
security-loss: "polynomial: a key distinguisher with advantage α yields, through the Goldreich–Levin decoder, an algorithm that outputs the λ role-1 keys with probability polynomial in α and 1/(λL), up to an additive λε + 2^{−λ}, and the hybrid over the copies turns probability a into a two-party distinguisher with advantage at least (a − 2^{−λ})/2"
rationale:
  class: "The NIKE calls Setup, Publish and KeyDer only as oracles, and one fixed reduction runs any key distinguisher as an oracle inside the Goldreich–Levin decoder and the hybrid over the copies, generating the other copies with Publish and KeyDer."
---

# Multiparty NIKE ⇒ NIKE

## Statement

Let $\Pi = (\Setup, \mathsf{Publish}, \mathsf{KeyDer})$ be a [[key-exchange#multiparty-non-interactive-key-exchange|multiparty NIKE]], used with $N = 2$, whose keys are encoded in $\bits^{L(\secpar)}$, and let $\lambda := \secpar$. The two-party scheme $\Pi' = (\Setup', \Gen', \Combine')$ is as follows. $\Setup'(1^\secpar) := \Setup(1^\secpar, 1^2)$. $\Gen'(\pp)$ samples a nonce $s \getsr \bits^\lambda$, a string $r \getsr \bits^{\lambda L}$ and $(\mathit{msg}_{j,t}, \sk_{j,t}) \gets \mathsf{Publish}(\pp, j)$ for each role $j \in \{1, 2\}$ and copy $t \in [\lambda]$, together with the coins of $\mathsf{KeyDer}$ if it is randomized, and outputs $\pk := (s, r, (\mathit{msg}_{j,t})_{j,t})$ and an $\sk$ holding $\pp$, $\pk$, the $\sk_{j,t}$ and those coins. $\Combine'(\sk, \pk')$ outputs $\bot$ if $s = s'$; otherwise the party with the smaller nonce takes role $j := 1$ and the other role $j := 2$, it computes $k^t := \mathsf{KeyDer}(\pp, j, \sk_{j,t}, \mathit{msg}'_{3-j,t})$ for $t \in [\lambda]$, and it outputs the inner product over $\FF_2$ of $x := k^1 \cdots k^\lambda$ with the string $r$ of the role-1 party. If $\Pi$ is $(1-\varepsilon)$-correct and secure, then $\Pi'$ is a [[key-exchange#non-interactive-key-exchange-nike|NIKE]] with key space $\bits$, $(1 - \lambda\varepsilon - 2^{-\lambda})$-correct and secure for honest key pairs — folklore.

## Sketch

The nonces are independent of the messages, so when they differ, the role-1 messages of the smaller-nonce party and the role-2 messages of the other are independent outputs of $\mathsf{Publish}(\pp, 1)$ and $\mathsf{Publish}(\pp, 2)$, and the $\lambda$ copies agree except with probability $\lambda\varepsilon$; then both parties' keys are $\langle x, r \rangle$ for the role-1 party's $x$ and $r$. If an efficient $\calG$ outputs the role-1 party's $x$ from $(\pp, \pk_1, \pk_2)$ with probability $a_\lambda$, and $a_t$ is the probability that it gets copies $1, \ldots, t$ right, the two-party distinguisher that places its challenge $(\mathit{msg}_1^*, \mathit{msg}_2^*, K)$ in copy $t$ of the role-1 slot of the smaller-nonce party and the role-2 slot of the other, generates all other copies itself, and accepts iff $\calG$ is right on copies $1, \ldots, t-1$ and outputs $K$ on copy $t$, accepts with probability $a_t$ for the real key and at most $a_{t-1}/2$ for a uniform key from a key space of at least two elements; choosing $t$ with probability proportional to $2^t$ gives advantage at least $(a_\lambda - 2^{-\lambda})/2$, so $a_\lambda$ is negligible. Since $r$ is uniform and independent of $x$ and of the rest of the public data, a distinguisher between $\langle x, r \rangle$ and a uniform bit predicts $\langle x, r \rangle$ from that data and $r$, and the Goldreich–Levin list decoder, in its general form for any value that is hard to compute from given data, queries the predictor only on that data and strings of its choice and outputs $x$ with probability polynomial in the advantage and $1/(\lambda L)$ — [[Gol08 - Computational Complexity A Conceptual Perspective|Gol08]]; so the advantage is negligible.

## Notes

- A multiparty NIKE's $\mathsf{Publish}$ may depend on the party index and its key space need not be efficiently samplable, so the case $N = 2$ is not itself a NIKE. The Goldreich–Levin bit supplies the samplable key space $\bits$, and it needs the $\lambda$ copies: a single key from a two-element $\calK$ is guessed with probability $1/2$. Ordering the parties by nonces rather than by whole public keys lets the reduction choose the pair of roles that is used — folklore.
