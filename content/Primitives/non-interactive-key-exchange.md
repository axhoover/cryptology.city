---
type: primitive
status: draft
aliases:
  - NIKE
  - Non-interactive key exchange
title: Non-interactive key exchange
id: non-interactive-key-exchange
variants:
  multi-party-nike: "#multiparty-non-interactive-key-exchange"
  three-party-nike: "#three-party-nike"
---

# Non-interactive key exchange

A non-interactive key exchange (NIKE) lets any two parties derive the same shared key, each from its own secret key and the other's public key, with no interaction beyond publishing public keys; for honestly generated public keys, the shared key is indistinguishable from uniform.

## Syntax

A NIKE is a tuple $\Pi = (\Setup, \Gen, \Combine)$ of efficient algorithms with a key space $\calK$, which may depend on $\pp$, has at least two elements for every $\pp$, and from which uniform elements can be sampled efficiently:

- $\Setup(1^\secpar) \to \pp$, a randomized algorithm generating public parameters common to all parties, with $\pp = 1^\secpar$ when there is no setup;
- $\Gen(\pp) \to (\pk, \sk)$, a randomized algorithm generating a party's key pair;
- $\Combine(\sk, \pk') \to k$, a deterministic algorithm taking a party's secret key and another party's public key and outputting a shared key $k \in \calK$ or $\bot$.

## Properties

### Correctness

A NIKE $\Pi$ is $(1-\varepsilon)$-**correct**, for a function $\varepsilon = \varepsilon(\secpar)$, if for all $\secpar \in \NN$,

$$
\Pr\!\left[\Combine(\sk_1, \pk_2) = \Combine(\sk_2, \pk_1) \ne \bot\right] \ge 1 - \varepsilon(\secpar),
$$

over $\pp \gets \Setup(1^\secpar)$ and independent $(\pk_1, \sk_1), (\pk_2, \sk_2) \gets \Gen(\pp)$. When $\varepsilon = 0$, $\Pi$ is **perfectly correct**.

### Security for honest key pairs

The adversary sees the public parameters and two honestly generated public keys, and must distinguish their shared key from a uniform key.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{nike}}_{\Pi,\calA}(\secpar)$}
\begin{algorithmic}
\State $\pp \gets \Setup(1^\secpar)$; $b \getsr \bits$
\State $(\pk_1, \sk_1) \gets \Gen(\pp)$; $(\pk_2, \sk_2) \gets \Gen(\pp)$
\State $k_0 := \Combine(\sk_1, \pk_2)$; $k_1 \getsr \calK$
\State $b' \gets \calA(\pp, \pk_1, \pk_2, k_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A NIKE $\Pi$ is **secure** if for all efficient $\calA$,

$$
\Adv^{\mathrm{nike}}_{\Pi,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{nike}}_{\Pi,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

As a node, NIKE denotes a NIKE that is $(1-\varepsilon)$-correct for a negligible function $\varepsilon(\secpar)$ and secure for honest key pairs.

### CKS models

[[FHKP13 - Non-Interactive Key Exchange|FHKP13]] define stronger models, building on the model of [[CKS08 - The Twin Diffie-Hellman Problem and Applications|CKS08]], in which the adversary interacts with many parties named by identities, which $\Gen$ and $\Combine$ take as additional inputs. In the **CKS-light** model the adversary may register honest identities, whose key pairs the challenger generates and whose public keys it returns; register corrupt identities with public keys of its choice; obtain the key an honest identity shares with a corrupt one; and make one $\mathsf{Test}$ query on two honest identities, answered with their shared key ($b = 0$) or a uniform key ($b = 1$) — [[FHKP13 - Non-Interactive Key Exchange|FHKP13]]. The heavier models of [[FHKP13 - Non-Interactive Key Exchange|FHKP13]], among them **CKS-heavy**, add queries that reveal keys shared by two honest identities and secret keys of honest identities outside the tested pairs, and allow several $\mathsf{Test}$ queries; security in CKS-light implies security in each of them, with a polynomial loss — [[FHKP13 - Non-Interactive Key Exchange|FHKP13]]. Each model comes in a version with dishonest key registration, in which the adversary registers arbitrary public keys for corrupt identities, and one with honest key registration, in which it cannot — [[FHKP13 - Non-Interactive Key Exchange|FHKP13]].

[[CKS08 - The Twin Diffie-Hellman Problem and Applications|CKS08]] give a twinned variant of the Diffie–Hellman NIKE and prove it secure under [[computational-diffie-hellman|CDH]] in the [[random-oracle-model|random-oracle model]] against adversaries that also obtain the keys honest parties share with public keys of the adversary's choice; their trapdoor test answers these queries without a DDH oracle.

# Variations

## Multiparty non-interactive key exchange

For $N \ge 2$, an $N$-party NIKE is a tuple $\Pi = (\Setup, \mathsf{Publish}, \mathsf{KeyDer})$ of efficient algorithms with a key space $\calK$, which may depend on $\pp$ and has at least two elements for every $\pp$:

- $\Setup(1^\secpar, 1^N) \to \pp$, a randomized algorithm generating public parameters, with $\pp = (1^\secpar, 1^N)$ when there is no setup;
- $\mathsf{Publish}(\pp, i) \to (\mathit{msg}_i, \sk_i)$, a randomized algorithm run by party $i \in [N]$, which publishes $\mathit{msg}_i$ and keeps $\sk_i$;
- $\mathsf{KeyDer}(\pp, i, \sk_i, (\mathit{msg}_j)_{j \ne i}) \to k$, an algorithm outputting party $i$'s key $k \in \calK$.

$\Pi$ is $(1-\varepsilon)$-**correct**, for a function $\varepsilon = \varepsilon(\secpar)$, if for all $\secpar \in \NN$, $\Pr[k_1 = \cdots = k_N] \ge 1 - \varepsilon(\secpar)$ for $k_i \gets \mathsf{KeyDer}(\pp, i, \sk_i, (\mathit{msg}_j)_{j \ne i})$, over $\pp \gets \Setup(1^\secpar, 1^N)$ and independent $(\mathit{msg}_i, \sk_i) \gets \mathsf{Publish}(\pp, i)$ for $i \in [N]$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{mnike}}_{\Pi,\calA}(\secpar)$}
\begin{algorithmic}
\State $\pp \gets \Setup(1^\secpar, 1^N)$; $b \getsr \bits$
\State $(\mathit{msg}_i, \sk_i) \gets \mathsf{Publish}(\pp, i)$ for every $i \in [N]$
\State $K_0 \gets \mathsf{KeyDer}(\pp, 1, \sk_1, (\mathit{msg}_j)_{j \ne 1})$; $K_1 \getsr \calK$
\State $b' \gets \calA(\pp, \mathit{msg}_1, \ldots, \mathit{msg}_N, K_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

$\Pi$ is **secure** if for all efficient $\calA$,

$$
\Adv^{\mathrm{mnike}}_{\Pi,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{mnike}}_{\Pi,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. As a node, multiparty NIKE denotes, for every polynomial $N = N(\secpar) \ge 2$, an $N$-party NIKE that is $(1-\varepsilon)$-correct for a negligible function $\varepsilon(\secpar)$ and secure. For $N = 2$ and a $\mathsf{Publish}$ that ignores $i$, the syntax is that of a two-party [[#Syntax|NIKE]]; in general, every multiparty NIKE gives a two-party NIKE, by letting each party publish messages for both roles and a nonce that decides its role, repeating $\secpar$ times and taking a Goldreich–Levin bit of the keys ([[multi-party-nike-to-non-interactive-key-exchange|Multiparty NIKE ⇒ NIKE]]) — folklore. [[indistinguishability-obfuscation|iO]] and [[hash-function#preimage-resistance-one-wayness|one-way functions]] give multiparty NIKE, for every polynomial $N$ fixed in advance and without trusted setup ([[io-and-owf-to-multi-party-nike-bz14|iO + OWF ⇒ Multiparty NIKE (Boneh–Zhandry)]]) — [[BZ14 - Multiparty Key Exchange, Efficient Traitor Tracing, and More from Indistinguishability Obfuscation|BZ14]].

### Three-party NIKE

A three-party NIKE is an $N$-party NIKE, as defined above, for $N = 3$; as a node, it denotes a three-party NIKE that is $(1-\varepsilon)$-correct for a negligible function $\varepsilon(\secpar)$ and secure. Multiparty NIKE gives it as the case $N = 3$ ([[multi-party-nike-to-three-party-nike|Multiparty NIKE ⇒ Three-party NIKE]]) — folklore, and it gives a two-party key exchange ([[three-party-nike-to-ke|Three-party NIKE ⇒ KE]]) — folklore.

# Other results

- Diffie–Hellman over a cyclic group is a perfectly correct NIKE with key $g^{ab}$ for public keys $g^a$ and $g^b$, secure if [[decisional-diffie-hellman|DDH]] is hard ([[ddh-to-non-interactive-key-exchange-nike|DDH ⇒ NIKE]]) — [[DH76 - New Directions in Cryptography|DH76]]; under [[computational-diffie-hellman|CDH]] alone, a Goldreich–Levin bit of $g^{ab}$ serves as the key ([[cdh-to-non-interactive-key-exchange-dh76|CDH ⇒ NIKE]]) — [[GL89 - A Hard-Core Predicate for All One-Way Functions|GL89]].
- A NIKE gives a two-message [[key-exchange|key exchange]] ([[non-interactive-key-exchange-to-ke|NIKE ⇒ KE]]) — folklore, and [[public-key-encryption#cpa-security|CPA-secure PKE]] ([[ke-to-pke-dh76|NIKE ⇒ PKE]]) — folklore.
- Joux's tripartite Diffie–Hellman over a symmetric pairing is a [[#Three-party NIKE|three-party NIKE]] under [[bilinear-map-assumptions#decisional-bdh|decisional BDH]] ([[dbdh-to-three-party-nike-jou04|DBDH ⇒ Three-party NIKE]]) — [[Jou04 - A One Round Protocol for Tripartite Diffie–Hellman|Jou04]].

<!-- BEGIN GENERATED participates-in 058fbc040523 -->

## Participates in

**Builds on Non-interactive key exchange**

- [[ke-to-pke-dh76|NIKE ⇒ PKE]]
- [[multi-party-nike-to-non-interactive-key-exchange|Multiparty NIKE ⇒ NIKE]] (via [[non-interactive-key-exchange#multiparty-non-interactive-key-exchange|Multiparty non-interactive key exchange]])
- [[multi-party-nike-to-three-party-nike|Multiparty NIKE ⇒ Three-party NIKE]] (via [[non-interactive-key-exchange#multiparty-non-interactive-key-exchange|Multiparty non-interactive key exchange]])
- [[non-interactive-key-exchange-to-ke|NIKE ⇒ KE]]
- [[three-party-nike-to-ke|Three-party NIKE ⇒ KE]] (via [[non-interactive-key-exchange#three-party-nike|Three-party NIKE]])

**Produces Non-interactive key exchange**

- [[cdh-to-non-interactive-key-exchange-dh76|CDH ⇒ NIKE (Diffie–Hellman with a hard-core bit)]]
- [[dbdh-to-three-party-nike-jou04|DBDH ⇒ Three-party NIKE (Joux)]] (via [[non-interactive-key-exchange#three-party-nike|Three-party NIKE]])
- [[ddh-to-non-interactive-key-exchange-nike|DDH ⇒ Non-interactive key exchange (NIKE)]]
- [[io-and-owf-to-multi-party-nike-bz14|iO + OWF ⇒ Multiparty NIKE (Boneh–Zhandry)]] (via [[non-interactive-key-exchange#multiparty-non-interactive-key-exchange|Multiparty non-interactive key exchange]])
- [[multi-party-nike-to-non-interactive-key-exchange|Multiparty NIKE ⇒ NIKE]]
- [[multi-party-nike-to-three-party-nike|Multiparty NIKE ⇒ Three-party NIKE]] (via [[non-interactive-key-exchange#three-party-nike|Three-party NIKE]])

**Barriers**

- [[no-non-interactive-key-exchange-to-three-party-nike-cla26t|No relativizing reduction from NIKE to three-party NIKE]]

<!-- END GENERATED participates-in -->
