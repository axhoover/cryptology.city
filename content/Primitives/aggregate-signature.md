---
type: primitive
status: draft
aliases:
  - Aggregate signature
  - Aggregate signatures
title: Aggregate signature
id: aggregate-signature
---

# Aggregate signature

An aggregate signature scheme is a [[digital-signature|digital signature]] scheme in which $n$ signatures, by possibly different signers on possibly different messages, compress into one aggregate that verifies against the list of public keys and messages; no efficient adversary holding one honest key can produce a valid aggregate involving a message that key never signed — [[BGLS03 - Aggregate and Verifiably Encrypted Signatures from Bilinear Maps|BGLS03]].

## Syntax

An aggregate signature scheme is a [[digital-signature|DS]] scheme $\Pi = (\KeyGen, \Sign, \Vrfy)$ with two further efficient algorithms:

- $\Agg((\pk_1, m_1, \sigma_1), \ldots, (\pk_n, m_n, \sigma_n)) \to \sigma$, which combines $n$ signatures, by possibly different signers on possibly different messages, into one;
- $\AggVrfy((\pk_1, m_1), \ldots, (\pk_n, m_n), \sigma) \to b$, which checks an aggregate.

Restrictions such as pairwise-distinct messages belong to a scheme's $\AggVrfy$, not to the game.

The scheme is **compact**: there is a polynomial $p$, fixed with the scheme, such that every output of $\Agg$ on $n$ signatures has length at most $p(\secpar)$, for every $n$. Without this bound, an $\Agg$ that outputs the tuple $(\sigma_1, \ldots, \sigma_n)$, with an $\AggVrfy$ that runs $\Vrfy$ on each component, turns every EUF-CMA-secure [[digital-signature|DS]] scheme into a correct aggregate signature scheme unforgeable in the aggregate chosen-key model, since a winning aggregate contains a forgery under $\pk^*$ in its first component — standard.

## Properties

### Correctness

An aggregate signature scheme $\Pi$ is **correct** if for every polynomial $n = n(\secpar) \ge 1$ and all pairwise-distinct $m_1, \ldots, m_n \in \calM$,

$$
\Pr\!\left[\AggVrfy\big((\pk_i, m_i)_{i \le n}, \Agg((\pk_i, m_i, \sigma_i)_{i \le n})\big) = 1\right] \ge 1 - \negl(\secpar),
$$

over $(\sk_i, \pk_i) \gets \KeyGen(1^\secpar)$, $\sigma_i \gets \Sign(\sk_i, m_i)$ and the coins of $\Agg$.

### Unforgeability in the aggregate chosen-key model

In the **aggregate chosen-key model** the adversary gets one honest key $\pk^*$ and a signing oracle for it, chooses every other key itself with no registration, and wins with an aggregate that verifies on a list whose first entry is $(\pk^*, m_1)$ for a message $m_1$ it never queried — [[BGLS03 - Aggregate and Verifiably Encrypted Signatures from Bilinear Maps|BGLS03]].

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{agg}}_{\Pi,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk^*, \pk^*) \gets \KeyGen(1^\secpar)$; $\calQ \gets \{\}$
\State $((\pk_i, m_i)_{i \le n}, \sigma) \gets \calA^{\calO}(1^\secpar, \pk^*)$
\Comment{$\pk_2, \ldots, \pk_n$ are arbitrary}
\If{$\pk_1 \ne \pk^*$ or $m_1 \in \calQ$}
\Return $0$
\EndIf
\Return $[\AggVrfy((\pk_i, m_i)_{i \le n}, \sigma)]$
\end{algorithmic}
\end{algorithm}
```

```pseudocode
\begin{algorithm}
\algname{Oracle}
\caption{$\calO(m)$}
\begin{algorithmic}
\State $\sigma \gets \Sign(\sk^*, m)$
\State $\calQ \gets \calQ \cup \{m\}$
\Return $\sigma$
\end{algorithmic}
\end{algorithm}
```

An aggregate signature scheme $\Pi$ is **unforgeable in the aggregate chosen-key model** if for all efficient $\calA$,

$$
\Adv^{\mathrm{agg}}_{\Pi,\calA}(\secpar) := \Pr\!\left[\Game^{\mathrm{agg}}_{\Pi,\calA}(\secpar) = 1\right]
$$

is negligible.

As an object, an aggregate signature scheme denotes a correct, compact scheme that is unforgeable in the aggregate chosen-key model. Without correctness, an $\AggVrfy$ that rejects every list meets the game — standard.

# Other results

- In the [[random-oracle-model|random-oracle model]], aggregating [[digital-signature#bls-signatures|BLS signatures]] by multiplication gives an aggregate signature scheme for lists of pairwise-distinct messages, unforgeable in the aggregate chosen-key model if [[co-computational-diffie-hellman|co-CDH]] is hard in a bilinear group pair with an efficiently computable isomorphism ([[co-cdh-to-aggregate-signature-bgls03|co-CDH ⇒ Aggregate signatures (BGLS)]]) — [[BGLS03 - Aggregate and Verifiably Encrypted Signatures from Bilinear Maps|BGLS03]]. An aggregate is one element of $\GG_1$ for every $n$, and verification costs $n + 1$ pairings — [[BGLS03 - Aggregate and Verifiably Encrypted Signatures from Bilinear Maps|BGLS03]].
- In the enhanced BGLS scheme each signer $i$, with $\pk_i = g_2^{x_i}$, signs $\pk_i \| m_i$, its public key prepended to the message, as $\sigma_i = H(\pk_i \| m_i)^{x_i}$, and is secure only for lists whose messages are distinct per signer — [[BNN07 - Unrestricted Aggregate Signatures|BNN07]]. The scheme AS-3 of [[BNN07 - Unrestricted Aggregate Signatures|BNN07]] signs $\pk_i \| m_i$ in the same way, and its $\AggVrfy$ checks only $e(\sigma, g_2) = \prod_{i=1}^n e(H(\pk_i \| m_i), \pk_i)$, with no distinctness check; it is unforgeable in the aggregate chosen-key model for unrestricted lists, in the random-oracle model (Table 1, Theorem 2) — [[BNN07 - Unrestricted Aggregate Signatures|BNN07]]. Two distinct public keys $\pk_1 \ne \pk_2$ signing the same message $m$ hash the distinct inputs $\pk_1 \| m$ and $\pk_2 \| m$. The distinctness check of the basic scheme, which hashes $m$ alone, is not removed.

<!-- BEGIN GENERATED participates-in d8dbec12628b -->

## Participates in

**Produces Aggregate signature**

- [[co-cdh-to-aggregate-signature-bgls03|co-CDH ⇒ Aggregate signatures (BGLS)]]

<!-- END GENERATED participates-in -->
