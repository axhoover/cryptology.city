---
type: reduction
status: draft
title: "OWF ⇒ One-time signatures (Lamport)"
aliases: []
id: red-hash-function-to-hash-based-signatures-lam79
kind: implication
hypotheses: [owf]
conclusion: one-time-signature
class: fully-black-box
model: standard
source:
  - "[[Lam79 - Constructing digital signatures from a one way function|Lam79]]"
security-loss: "a factor 2ℓ, from guessing which of the 2ℓ key slots the forgery opens"
rationale:
  class: "Key generation and verification evaluate the one-way function only as an oracle, and the reduction runs any forger once as an oracle, planting its inversion challenge at a random key slot."
  formal: "Proved for a fixed unkeyed function $f : X \\to Y$ on a finite set $X$ and $\\ell \\ge 1$, with unbounded parties: every one-time forger has advantage at most $2\\ell$ times the inversion advantage, on $f(x)$ for uniform $x$, of a reduction fixed before $f$ that runs the forger as a black box. Correctness is not formalized."
formal:
  - theorem: CityHBS.lamport
    prove2me: 14302707-b15d-5f2e-8ed5-bbb02e83964f
    covers: part
---

# OWF ⇒ One-time signatures (Lamport)

## Statement

If $\hash$ is a [[hash-function#preimage-resistance-one-wayness|one-way function]], then for every polynomial $\ell = \ell(\secpar) \ge 1$, Lamport's scheme on $\ell$-bit messages is a [[digital-signature#one-time-signatures|one-time signature]]: EUF-CMA-unforgeable against all efficient adversaries making at most one signing query. The signing key is $2\ell$ uniform preimages $x_{i,b}$, the verification key is a key $k$ of $\hash$ with their images $y_{i,b} = \hash(k, x_{i,b})$, and the signature on $m$ reveals $(x_{i,m_i})_{i \le \ell}$ — [[Lam79 - Constructing digital signatures from a one way function|Lam79]]. The scheme is perfectly correct by its verification equation — standard.

## Sketch

A forgery on $\hat{m} \ne m$ reveals a preimage of some $y_{i,1-m_i}$ that the signature on $m$ did not open. The reduction plants its one-wayness challenge at a uniformly random one of the $2\ell$ slots, aborts if the signing query opens it, answers that query with the preimages it holds, and inverts $\hash(k, \cdot)$ whenever the forgery opens it — a factor-$2\ell$ loss.

```pseudocode
\begin{algorithm}
\algname{Algorithm}
\caption{$\KeyGen(1^\secpar)$}
\begin{algorithmic}
\State $k \gets \hash.\KeyGen(1^\secpar)$
\For{$i = 1, \dots, \ell$ and $b \in \bits$}
\State $x_{i,b} \getsr \calD$; $y_{i,b} \gets \hash(k, x_{i,b})$
\EndFor
\Return $(\sk, \vk) := \big((x_{i,b})_{i,b},\ (k, (y_{i,b})_{i,b})\big)$
\end{algorithmic}
\end{algorithm}

\begin{algorithm}
\algname{Algorithm}
\caption{$\Sign(\sk, m \in \bits^\ell)$}
\begin{algorithmic}
\Return $\sigma := (x_{1,m_1}, \dots, x_{\ell,m_\ell})$
\end{algorithmic}
\end{algorithm}

\begin{algorithm}
\algname{Algorithm}
\caption{$\Vrfy(\vk, m, \sigma)$}
\begin{algorithmic}
\Return $[\hash(k, \sigma_i) = y_{i,m_i} \text{ for all } i \in \{1,\dots,\ell\}]$
\end{algorithmic}
\end{algorithm}
```

## Notes

- The Winternitz one-time signature was first mentioned in [[Mer89 - A Certified Digital Signature|Mer89]], as a generalization of Merkle's one-time signature — [[BDE+11 - On the Security of the Winternitz One-Time Signature Scheme|BDE+11]] (Section 2.1), [[BH12 - XMSS A Practical Forward Secure Signature Scheme Based on Minimal Security Assumptions (Full Version)|BH12]] (Section 2). It writes the message and a checksum in base $w$ and signs each digit $b$ by iterating a function $b$ times on a secret input. For $\ell$-bit messages and $n$-bit function outputs, a signature has about $\ell n/\log_2 w$ bits and signing takes about $w\ell/\log_2 w$ hash evaluations, so $w$ trades signature size against signing time — [[BDE+11 - On the Security of the Winternitz One-Time Signature Scheme|BDE+11]] (Sections 1 and 2.1).
- Efficiency: for $\ell$-bit messages the keys hold $2\ell$ preimages and images and a signature holds $\ell$ preimages; signing evaluates nothing and verification evaluates $\hash$ $\ell$ times. Signing a collision-resistant hash of the message makes $\ell = O(\secpar)$ — standard.
