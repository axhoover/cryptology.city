---
type: reduction
status: draft
title: "Injective OWF ⇒ Strong one-time signature (Lamport)"
aliases: []
id: red-injective-one-way-function-to-strong-one-time-signature
kind: implication
hypotheses: [injective-one-way-function]
conclusion: strong-one-time-signature
class: fully-black-box
model: standard
source: folklore
security-loss: "a factor 2ℓ, from guessing which of the 2ℓ key slots the forgery opens"
rationale:
  class: "Key generation and verification evaluate the injective function only as an oracle, and the reduction runs any forger once as an oracle, planting its inversion challenge at a random key slot."
---

# Injective OWF ⇒ Strong one-time signature (Lamport)

## Statement

Let $f$ be an [[injective-one-way-function|injective one-way function]] and $\ell = \ell(\secpar) \ge 1$ a polynomial. Lamport's scheme $\DS$ on $\ell$-bit messages over $f$ — [[Lam79 - Constructing digital signatures from a one way function|Lam79]] — has as signing key $2\ell$ uniform strings $x_{i,b} \in \bits^\secpar$, as verification key the images $y_{i,b} = f(x_{i,b})$ for $i \le \ell$ and $b \in \bits$, and as signature on $m \in \bits^\ell$ the tuple $\sigma = (x_{1,m_1}, \ldots, x_{\ell,m_\ell})$; $\Vrfy(\vk, m, \sigma)$ accepts iff $\sigma = (\sigma_1, \ldots, \sigma_\ell) \in (\bits^\secpar)^\ell$ and $f(\sigma_i) = y_{i,m_i}$ for all $i \le \ell$. $\DS$ is perfectly correct, and for every adversary $\calA$ in the [[digital-signature#strong-one-time-signatures|strong one-time game]] there is an inverter $\calB$, running in the time of $\calA$ plus $2\ell - 1$ evaluations of $f$ and $O(\ell\secpar)$ further steps, with

$$
\Adv^{\mathrm{sots}}_{\DS,\calA}(\secpar) \le 2\ell \cdot \Adv^{\mathrm{owf}}_{f,\calB}(\secpar),
$$

so $\DS$ is a [[digital-signature#strong-one-time-signatures|strong one-time signature]] scheme with $\calM = \bits^\ell$ — folklore.

## Sketch

Since $f$ is injective, $f(\sigma_i) = f(x_{i,m_i})$ forces $\sigma_i = x_{i,m_i}$, so each message has exactly one valid signature, and a winning strong one-time forgery $(\hat m, \hat\sigma)$ has $\hat m$ different from the queried message $m$, if there is one. $\calB$ places its challenge $f(x^*)$ at a uniform slot $(i^*, b^*)$, which is independent of $\calA$'s view since $x^*$ is uniform like every $x_{i,b}$; it answers the signing query with the preimages it holds, aborting if $m_{i^*} = b^*$, and outputs $\hat\sigma_{i^*}$. A winning forgery has a position $j$ with $\hat m_j \ne m_j$ (every $j$, without a query), and when $(i^*, b^*) = (j, \hat m_j)$, which happens with probability at least $1/(2\ell)$, $\calB$ does not abort and $f(\hat\sigma_{i^*}) = f(x^*)$ gives $\hat\sigma_{i^*} = x^*$.

## Notes

- Injectivity is what makes the scheme strongly unforgeable; one-time unforgeability holds over every one-way function ([[hash-function-to-hash-based-signatures-lam79|OWF ⇒ One-time signatures (Lamport)]]). If $g$ is one-way, so is $f(x) := g(x_1 \cdots x_{\secpar - 1})$ on $x \in \bits^\secpar$, and over this $f$ flipping the last bit of the first entry of a signature gives a second valid signature on the signed message — standard.
- A [[one-way-permutation|one-way permutation]] is an injective one-way function ([[owp-to-injective-one-way-function|OWP ⇒ Injective OWF]]) — folklore.
