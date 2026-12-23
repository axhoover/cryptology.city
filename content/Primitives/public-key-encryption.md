---
type: primitive
status: draft
aliases:
  - PKE
  - Public key encryption
title: Public key encryption
id: pke
variants:
  pke-cca1-security: "#cca1-security"
  anonymous-public-key-encryption: "#key-hiding"
  anonymous-pke-cca2-security: "#ik-cca"
  pke-cca2-security: "#cca-security"
  pke-cpa-security: "#cpa-security"
  perfectly-correct-pke-cpa-security: "#perfectly-correct-cpa-secure-pke"
  semantic-security: "#semantic-security"
  pke-nm-cpa-security: "#non-malleability"
  pke-nm-cca2-security: "#nm-cca2"
  pke-ow-cpa: "#ow-cpa-security"
  pke-ow-pca: "#ow-pca-security"
formal:
  - theorem: CityRegev.dual_cpa
    prove2me: efdf4111-35ba-5ddd-900b-7324944fbbc8
  - theorem: CityRegev.dual_correct
    prove2me: d9b0cda3-0da9-5a5a-ac8e-95fdee19aadb
  - theorem: CityOAEP.oaepplus_cca
    prove2me: cd2f99d5-410a-5069-8bb4-8487b270bdd8
    variant: pke-cca2-security
  - theorem: CityFO.react
    prove2me: dbfe1ddb-8f40-5fd1-8a28-cc38e78a277b
    variant: pke-cca2-security
  - theorem: CityTwinDH.twin_pke_cca
    prove2me: 8f02ea69-5354-5df7-b0ab-65e014dd84bb
    variant: pke-cca2-security
  - theorem: CityTwinDH.dhies_cca
    prove2me: d8b10f38-11dc-557e-9431-aa8ffc751e31
    variant: pke-cca2-security
  - theorem: CityROM.br_cca
    prove2me: 09983b76-d2fc-5f05-8141-ac5354fe6530
    variant: pke-cca2-security
  - theorem: CityOAEP.oaep_cpa
    prove2me: e4a89d8b-2a38-579d-afcd-c710f9a656dd
    variant: pke-cpa-security
  - theorem: CityROM.br_cpa
    prove2me: 5048d953-7fe4-5eea-8132-dc664823e0c7
    variant: pke-cpa-security
---

# Public key encryption

A **public key encryption (PKE)** scheme allows anyone to encrypt a message to a receiver using a public key, while the holder of the corresponding secret key can decrypt. Its security notions specify what an adversary can learn about the message, allowing leakage of its length.

## Syntax

A PKE scheme is a tuple of efficient algorithms $\PKE = (\KeyGen, \Enc, \Dec)$ with respect to secret keyspace $\calK_{\mathrm{sk}}$, public keyspace $\calK_{\mathrm{pk}}$, message space $\calM$, and ciphertext space $\calC$:

- $\KeyGen(1^\secpar) \to (\sk, \pk),$ is a randomized algorithm which samples a secret key $\sk \in \calK_{\mathrm{sk}}$ and public key $\pk \in \calK_{\mathrm{pk}}$,
- $\Enc(\pk, m) \to c,$ is a randomized algorithm which takes a public key $\pk \in \calK_{\mathrm{pk}}$ and message $m \in \calM$, outputting a ciphertext $c \in \calC$,
- $\Dec(\sk, c) \to m,$ is a deterministic algorithm which takes a secret key $\sk \in \calK_{\mathrm{sk}}$ and ciphertext $c \in \calC$, outputting a message $m \in \calM$ or $\bot$ to indicate an invalid ciphertext.

$\Enc$ is randomized because a correct scheme with deterministic $\Enc$ is not [[#CPA Security|CPA-secure]], under the conditions stated there: holding $\pk$, the adversary encrypts a candidate message itself and compares the result with the challenge.

Every PKE scheme on this page is $(1-\varepsilon)$-correct, as defined under [[#Correctness|Correctness]], for a negligible function $\varepsilon(\secpar)$, and for every $\secpar$ its message space $\calM = \calM_\secpar$ contains two distinct messages of equal length that an efficient algorithm outputs on input $1^\secpar$, or on input $\pk$ when the message space depends on the public key, as in group-based schemes, as $\calM = \bits^*$ and $\calM = \bits^{\ell(\secpar)}$ with $\ell(\secpar) \ge 1$ do. Without correctness, a scheme whose $\Enc$ ignores its message meets every security notion below, and without two such messages so does the scheme that outputs $m$ in the clear.

## Properties

### Correctness

A PKE scheme $\PKE = (\KeyGen, \Enc, \Dec)$ is $(1-\varepsilon)$-**correct**
if for all $\secpar \in \NN$ and $m \in \calM$,

$$
\Pr\!\left[\Dec(\sk, \Enc(\pk, m)) = m\right] \ge 1 - \varepsilon,
$$

over the choice of $(\sk, \pk) \gets \KeyGen(1^\secpar)$ and randomness of $\Enc.$ When $\varepsilon = 0$, we say $\PKE$ is **perfectly correct**.

### CPA Security

The CPA game takes the form of a single challenge:
the adversary receives $\pk$, submits two messages, and tries to determine
which was encrypted. The adversary can encrypt messages with $\pk$.
An admissible adversary submits $m_0, m_1 \in \calM$ with
$|m_0| = |m_1|$; otherwise ciphertext length may reveal the challenge bit
— standard.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{cpa}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$; $b \getsr \bits$
\State $(m_0, m_1, \stA) \gets \calA(1^\secpar, \pk)$
\Comment{$m_0,m_1 \in \calM$ and $|m_0|=|m_1|$}
\State $c^* \gets \Enc(\pk, m_b)$
\State $b' \gets \calA(c^*, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **CPA-secure** if for all admissible efficient $\calA$,

$$
\Adv^{\mathrm{cpa}}_{\PKE,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{cpa}}_{\PKE,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

A PKE scheme whose $\Enc$ is deterministic is not CPA-secure if the two equal-length messages of [[#Syntax]] are computed from $1^\secpar$ alone, or if it decrypts correctly under every key pair that $\KeyGen$ outputs. Let $m_0 \ne m_1$ be those messages, which $\calA$ computes from $1^\secpar$ or from $\pk$. It submits $(m_0, m_1)$, computes $c_0 := \Enc(\pk, m_0)$ itself, and outputs $b' := [c^* \ne c_0]$. If $b = 0$, then $c^* = c_0$ and $b' = 0$. If $b = 1$, then $b' = 0$ exactly when $\Enc(\pk, m_0) = \Enc(\pk, m_1)$, and then $\Dec(\sk, \cdot)$ returns a wrong message on $\Enc(\pk, m_0)$ or on $\Enc(\pk, m_1)$. Hence

$$
\Adv^{\mathrm{cpa}}_{\PKE,\calA}(\secpar) = 1 - \Pr\!\left[\Enc(\pk, m_0) = \Enc(\pk, m_1)\right],
$$

which in the first case is at least $1 - 2\varepsilon$ for a $(1-\varepsilon)$-correct scheme, by correctness for $m_0$ and for $m_1$ and a union bound, and in the second case is $1$ — standard. Textbook RSA is a scheme of the second kind ([[no-rsa-to-pke-cpa-security-textbook-rsa|No fixed-construction reduction from RSA to CPA-secure PKE (textbook RSA)]]).

### Semantic security

Semantic security compares predicting a function of the plaintext with and without its ciphertext — [[GM84 - Probabilistic encryption|GM84]]. In the following key-dependent, efficiently samplable formulation, the adversary chooses the message distribution after seeing $\pk$ — standard.

In the games below, $\calA = (\calA_1, \calA_2)$ is efficient; $M$ describes an efficient sampler supported on equal-length messages in $\calM$, $f$ an efficiently computable function, and $\st$ auxiliary state; $m$ is drawn from $M$ with fresh coins, and $z$ is the information available in both experiments.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ss\text{-}real}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$
\State $(M, f, \st) \gets \calA_1(1^\secpar, \pk)$
\Comment{$M$ efficiently samplable, supported on equal-length messages in $\calM$; $f$ efficiently computable}
\State $m \gets M$; $z := (1^\secpar, \pk, M, f, \st, |m|)$
\State $y \gets \calA_2(z, \Enc(\pk, m))$
\Return $[y = f(m)]$
\end{algorithmic}
\end{algorithm}
```

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ss\text{-}ideal}}_{\PKE,\calA,\Sim}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$
\State $(M, f, \st) \gets \calA_1(1^\secpar, \pk)$
\Comment{$M$ efficiently samplable, supported on equal-length messages in $\calM$; $f$ efficiently computable}
\State $m \gets M$; $z := (1^\secpar, \pk, M, f, \st, |m|)$
\State $y \gets \Sim(z)$
\Return $[y = f(m)]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **semantically secure** in this formulation if for every such $\calA$ there is an efficient $\Sim$ such that

$$
\left|\Pr\!\left[\Game^{\mathrm{ss\text{-}real}}_{\PKE,\calA}(\secpar) = 1\right] - \Pr\!\left[\Game^{\mathrm{ss\text{-}ideal}}_{\PKE,\calA,\Sim}(\secpar) = 1\right]\right|
$$

is negligible, over key generation, $\calA_1$, the fresh draw from $M$, encryption, and the coins of $\calA_2$ or $\Sim$. The simulator receives the sampler's description, not the coins used to draw $m$. This formulation is [[cpa-security-to-cpa-security|equivalent to IND-CPA security]] — standard; the equivalence of indistinguishability and semantic security originates in [[GM84 - Probabilistic encryption|GM84]] and [[MRS88 - The Notion of Security for Probabilistic Cryptosystems|MRS88]].

### CCA Security

In the **adaptive chosen-ciphertext attack (CCA, or IND-CCA2)** game, the adversary additionally has access to a decryption oracle $\calD$ in two phases: before submitting $(m_0, m_1)$, and after receiving the challenge $c^*$. An **admissible** adversary submits equal-length messages in $\calM$ and, after receiving $c^*$, may not query $\calD$ on $c^*$ itself. The game is the IND-CCA2 game of [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]] (Definition 2.1 of the full version); the adaptive attack is due to [[RS91 - Non-Interactive Zero-Knowledge Proof of Knowledge and Chosen Ciphertext Attack|RS91]], as credited by BDPR98 (Section 1.1).

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{cca}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$; $b \getsr \bits$
\State $\calD(c) := \Dec(\sk, c)$
\State $(m_0, m_1, \stA) \gets \calA^{\calD}(1^\secpar, \pk)$
\Comment{Phase 1: $\calD$ unrestricted; $m_0,m_1 \in \calM$, $|m_0|=|m_1|$}
\State $c^* \gets \Enc(\pk, m_b)$
\State $b' \gets \calA^{\calD}(c^*, \stA)$
\Comment{Phase 2: $\calA$ may not query $\calD$ on $c^*$}
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **CCA-secure** if for all admissible efficient $\calA$,

$$
\Adv^{\mathrm{cca}}_{\PKE,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{cca}}_{\PKE,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. The admissibility restriction is necessary: without it, $\calA$ trivially wins by querying $\calD(c^*)$ to learn $m_b$.

# Variations

## Perfectly correct CPA-secure PKE

An [[#CPA Security|IND-CPA-secure]] scheme that is perfectly correct, $\varepsilon = 0$ ([[perfectly-correct-pke-cpa-security-to-pke-cpa-security|Perfectly correct CPA-secure PKE ⇒ CPA-secure PKE]]). Constructions of non-malleable and chosen-ciphertext-secure encryption that check a proof of consistency between ciphertext components need decryption to be errorless under all but a negligible fraction of key pairs, which perfect correctness guarantees; DNR04 immunize schemes with decryption errors to meet this weaker condition — [[DNR04 - Immunizing Encryption Schemes from Decryption Errors|DNR04]]. With negligible decryption error, a scheme may have rare encryption coins whose ciphertexts decrypt to bits of the secret key; a pair of such ciphertexts carries an honest consistency proof, and decryption queries on such pairs leak the key — standard.

A perfectly correct CPA-secure scheme whose message space depends on $\pk$ gives one with message space $\bits$, the same for every key: $\KeyGen$ appends to $\pk$ and $\sk$ the two distinct equal-length messages $m_0, m_1$ that the efficient algorithm of the syntax outputs on $\pk$, encryption of $\beta \in \bits$ is $\Enc(\pk, m_\beta)$, and decryption returns $\beta$ when $\Dec$ returns $m_\beta$ and $\bot$ otherwise; the CPA reduction computes the pair from $\pk$ itself, and encrypting bit by bit extends this to $\bits^{\ell}$ for every polynomial $\ell$ — standard.

## CCA1 Security

In the **non-adaptive chosen-ciphertext attack (CCA1, or IND-CCA1)** game, also called the _lunchtime attack_, the adversary has the decryption oracle $\calD$ only in Phase 1, before it submits $(m_0, m_1)$, and none after receiving $c^*$. An **admissible** adversary submits $m_0, m_1 \in \calM$ with $|m_0| = |m_1|$; otherwise ciphertext length may reveal $b$. The game is the IND-CCA1 game of [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]] (Definition 2.1 of the full version); the attack model was formalized by [[NY90 - Public-key Cryptosystems Provably Secure against Chosen Ciphertext Attacks|NY90]], as credited by BDPR98 (Section 1.1).

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{cca1}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$; $b \getsr \bits$
\State $\calD(c) := \Dec(\sk, c)$
\State $(m_0, m_1, \stA) \gets \calA^{\calD}(1^\secpar, \pk)$
\Comment{Phase 1: $\calD$ unrestricted; $m_0,m_1 \in \calM$, $|m_0|=|m_1|$}
\State $c^* \gets \Enc(\pk, m_b)$
\State $b' \gets \calA(c^*, \stA)$
\Comment{Phase 2: no access to $\calD$}
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **CCA1-secure** if for all admissible efficient $\calA$,

$$
\Adv^{\mathrm{cca1}}_{\PKE,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{cca1}}_{\PKE,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. CCA1 is an intermediate notion between CPA and CCA2 ([[cca-security-to-cca1-security|CCA Security ⇒ CCA1 Security]]; [[cca1-security-to-cpa-security|CCA1 Security ⇒ CPA Security]]). It is strictly weaker than CCA2 if CCA1-secure schemes exist ([[no-pke-cca1-security-to-pke-cca2-security-bdpr98|CCA1 ⇏ CCA2]]) — [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]] (Theorem 3.5 gives an IND-CCA1-secure scheme that is not NM-CPA-secure, which by Theorem 3.3 is not IND-CCA2-secure). It is strictly stronger than CPA if CPA-secure schemes exist, by letting decryption reveal the secret key on strings that encryption never outputs ([[no-pke-cpa-security-to-pke-cca1-security-bdpr98|CPA ⇏ CCA1]]) — standard; BDPR98 derive this separation from their Theorem 3.6, which assumes an NM-CPA-secure scheme (Section 1.2).

## Non-malleability

A scheme is **non-malleable** if no efficient adversary, given a challenge ciphertext $c^*$, can produce ciphertexts other than $c^*$ whose plaintexts are related to the challenge plaintext. DDN91 define the notion with a simulator — [[DDN91 - Non-Malleable Cryptography (Extended Abstract)|DDN91]]. BDPR98 compare the probability that the plaintexts of the adversary's ciphertexts stand in a relation of its choice to the challenge plaintext with the probability that they stand in it to an independent plaintext from the same distribution, and count an output with a ciphertext that decrypts to $\bot$ as a loss — [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]] (Definition 2.2). The formulation below is indistinguishability under a _parallel_ chosen-ciphertext attack, in which $\calA$ submits one vector of ciphertexts after receiving $c^*$, all at once, and receives their decryptions — [[BS99 - Non-malleable Encryption Equivalence between Two Notions, and an Indistinguishability-Based Characterization|BS99]]. The full version of BS99, which corrects some mistakes of the CRYPTO version, proves indistinguishability under a parallel chosen-ciphertext attack equivalent to a simulation-based definition in the style of DDN91 and to a comparison-based one in the style of BDPR98, for each of chosen-plaintext, chosen-ciphertext and adaptive chosen-ciphertext attacks — [[BS06 - Non-Malleable Encryption Equivalence between Two Notions, and an Indistinguishability-based Characterization|BS06]] (Theorems 5.1–5.3). These two definitions drop the loss on $\bot$, which the original ones of DDN91 and BDPR98 both impose, and let the relation decide whether such an output wins; each original definition is the new one restricted to relations that fail whenever a decryption is $\bot$, so the new definitions imply the original ones — BS06 (Sections 1.3 and 6). Under chosen-plaintext attack the converse fails, under the assumptions of the DDN-Lite scheme's security proof: DDN-Lite meets both original definitions, and an attack of Lindell breaks it under a parallel chosen-ciphertext attack — BS06 (Section 6, Figure 1). The implications and separations that BDPR98 prove between non-malleability and indistinguishability under the three attacks hold unchanged for the parallel notions — BS06 (Section 7, Figure 2).

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{nm\text{-}cpa}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$; $b \getsr \bits$
\State $(m_0, m_1, \stA) \gets \calA(1^\secpar, \pk)$
\Comment{$m_0,m_1 \in \calM$ and $|m_0|=|m_1|$}
\State $c^* \gets \Enc(\pk, m_b)$
\State $((c_1, \ldots, c_\ell), \stA) \gets \calA(c^*, \stA)$
\Comment{$c_i \ne c^*$ for all $i \in [\ell]$}
\State $\tilde m_i \gets \Dec(\sk, c_i)$ for all $i \in [\ell]$
\State $b' \gets \calA(\tilde m_1, \ldots, \tilde m_\ell, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **NM-CPA-secure** if for all admissible efficient $\calA$,

$$
\Adv^{\mathrm{nm\text{-}cpa}}_{\PKE,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{nm\text{-}cpa}}_{\PKE,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. An **admissible** adversary submits equal-length messages in $\calM$ and leaves $c^*$ out of its decryption query, whose answer would otherwise contain $m_b$. With $\ell = 0$ the game is the CPA game, and NM-CPA security implies IND-CPA security ([[pke-nm-cpa-security-to-pke-cpa-security-bdpr98|NM-CPA ⇒ IND-CPA]]) — [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]]. NM-CPA and IND-CCA1 security are incomparable: if schemes meeting one of them exist, some scheme meets it and not the other ([[no-pke-cca1-security-to-pke-nm-cpa-security-bdpr98|IND-CCA1 ⇏ NM-CPA]], [[no-pke-nm-cpa-security-to-pke-cca1-security-bdpr98|NM-CPA ⇏ IND-CCA1]]) — [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]] (Theorems 3.5 and 3.6) for their comparison-based definition, BS06 (Section 7) for the parallel one. Every [[#Perfectly correct CPA-secure PKE|perfectly correct]] IND-CPA-secure scheme can be transformed into an NM-CPA-secure one ([[pke-cpa-security-to-pke-nm-cpa-security-psv06|IND-CPA ⇒ NM-CPA]]) — [[PSV06 - Construction of a Non-malleable Encryption Scheme from Any Semantically Secure One|PSV06]].

### NM-CCA2

In **NM-CCA1** $\calA$ also has the decryption oracle $\calD(c) := \Dec(\sk, c)$ before receiving $c^*$, and in **NM-CCA2** both before and after, with no query on $c^*$ after receiving it; admissibility and the advantage are as for NM-CPA. An NM-CPA adversary is an NM-CCA2 adversary that makes no query to $\calD$, so NM-CCA2 security implies NM-CPA security ([[pke-nm-cca2-security-to-pke-nm-cpa-security|NM-CCA2 ⇒ NM-CPA]]) — folklore. NM-CCA2 security is equivalent to IND-CCA2 security ([[pke-nm-cca2-security-to-pke-cca2-security-bdpr98|NM-CCA2 ⇔ IND-CCA2]]) — [[BDPR98 - Relations Among Notions of Security for Public-Key Encryption Schemes|BDPR98]].

## Key-hiding

A ciphertext hides the public key it was created under: given two public keys, no efficient adversary can tell under which one a ciphertext of a message of its choice was created. **IK-CPA** is the chosen-plaintext version of this _key privacy_ and **IK-CCA** the chosen-ciphertext version — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]]. When keys are generated relative to common parameters, such as a group shared by all users, both key pairs use the same parameters, which $\calA$ also receives — [[BBDP01 - Key-Privacy in Public-Key Encryption|BBDP01]]. The IK games and the key-hiding object are defined for schemes whose message space $\calM$ depends only on $\secpar$ and the common parameters, so both key pairs share it. When $\calM$ depends on $\pk$, independent keys can have disjoint message spaces, and a scheme with $\calM_\pk = \{\pk \| 0, \pk \| 1\}$ that appends $\pk$ to each ciphertext would meet IK-CPA vacuously — standard.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ik\text{-}cpa}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk_0, \pk_0) \gets \KeyGen(1^\secpar)$; $(\sk_1, \pk_1) \gets \KeyGen(1^\secpar)$; $b \getsr \bits$
\State $(m, \stA) \gets \calA(1^\secpar, \pk_0, \pk_1)$
\Comment{$m \in \calM$, shared by both keys}
\State $c^* \gets \Enc(\pk_b, m)$
\State $b' \gets \calA(c^*, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **IK-CPA-secure** if for all efficient $\calA$,

$$
\Adv^{\mathrm{ik\text{-}cpa}}_{\PKE,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{ik\text{-}cpa}}_{\PKE,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. Key privacy and CPA security are independent: appending $\pk$ to every ciphertext preserves CPA security and breaks IK-CPA security, and the scheme that outputs $m$ unencrypted is IK-CPA-secure — standard. As an object, key-hiding PKE denotes a scheme with such a message space that is both CPA-secure and IK-CPA-secure.

### IK-CCA

In the IK-CCA game $\calA$ also has decryption oracles under both secret keys in both phases. An **admissible** adversary submits $m \in \calM$ and, after receiving $c^*$, queries neither oracle on $c^*$; without this restriction $\calA$ wins against every scheme whose decryption under the wrong key does not return $m$, by comparing $\calD_0(c^*)$ and $\calD_1(c^*)$ with $m$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ik\text{-}cca}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk_0, \pk_0) \gets \KeyGen(1^\secpar)$; $(\sk_1, \pk_1) \gets \KeyGen(1^\secpar)$; $b \getsr \bits$
\State $\calD_0(c) := \Dec(\sk_0, c)$; $\calD_1(c) := \Dec(\sk_1, c)$
\State $(m, \stA) \gets \calA^{\calD_0, \calD_1}(1^\secpar, \pk_0, \pk_1)$
\Comment{Phase 1: $\calD_0, \calD_1$ unrestricted; $m \in \calM$, shared by both keys}
\State $c^* \gets \Enc(\pk_b, m)$
\State $b' \gets \calA^{\calD_0, \calD_1}(c^*, \stA)$
\Comment{Phase 2: $\calA$ may not query $\calD_0$ or $\calD_1$ on $c^*$}
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ is **IK-CCA-secure** if for all admissible efficient $\calA$,

$$
\Adv^{\mathrm{ik\text{-}cca}}_{\PKE,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{ik\text{-}cca}}_{\PKE,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. As an object, CCA key-hiding PKE denotes a scheme with such a message space that is both [[#CCA Security|CCA-secure]] and IK-CCA-secure.

## OW-CPA security

**One-wayness under chosen-plaintext attack (OW-CPA)** asks that no efficient adversary, given $\pk$ and the encryption of a uniform message, recover the message; the game below is that of [[HHM22 - Failing Gracefully Decryption Failures and the Fujisaki-Okamoto Transform|HHM22]] (Definition 2), and differs from the game OW-CPA of [[HHK17 - A Modular Analysis of the Fujisaki-Okamoto Transformation|HHK17]] (Definition 2.1, Figure 3), the oracle-free case of their games OW-ATK, only in its winning condition, compared under [[#OW-PCA security]]. The notion applies to schemes whose message space $\calM_\secpar$ depends only on $\secpar$, can be sampled uniformly in time polynomial in $\secpar$, and has $1/|\calM_\secpar|$ negligible. Security forces the last condition, since the adversary that outputs a uniform element of $\calM_\secpar$ wins with probability $1/|\calM_\secpar|$; with $|\calM_\secpar| \le \poly(\secpar)$, as for bit encryption, no scheme is OW-CPA-secure — standard.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ow\text{-}cpa}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$; $m^* \getsr \calM_\secpar$
\State $c^* \gets \Enc(\pk, m^*)$
\State $m' \gets \calA(1^\secpar, \pk, c^*)$
\Return $[m' = m^*]$
\end{algorithmic}
\end{algorithm}
```

A PKE scheme $\PKE$ with such a message space is **OW-CPA-secure** if for all efficient $\calA$,

$$
\Adv^{\mathrm{ow\text{-}cpa}}_{\PKE,\calA}(\secpar) := \Pr\!\left[\Game^{\mathrm{ow\text{-}cpa}}_{\PKE,\calA}(\secpar) = 1\right]
$$

is negligible.

A PKE scheme is **$\delta$-correct** if the decryption-failure probability of the worst message for each key pair, averaged over the key pair, is at most $\delta$,

$$
\mathbb{E}_{(\sk, \pk) \gets \KeyGen(1^\secpar)}\!\left[\max_{m \in \calM_\secpar} \Pr\!\left[\Dec(\sk, \Enc(\pk, m)) \ne m\right]\right] \le \delta,
$$

with the inner probability over the coins of $\Enc$ — HHK17 (Section 2.1); such a scheme is $(1-\delta)$-correct — standard. For a scheme defined relative to a random oracle, $\delta = \delta(q)$ bounds the probability that an unbounded adversary, given the key pair, outputs a message that fails to decrypt, where the oracle is evaluated at most $q$ times in this experiment, by the adversary and by the encryption and decryption of its output — [[HHK17 - A Modular Analysis of the Fujisaki-Okamoto Transformation|HHK17]] (Section 2.1, Figure 2, with the count of the proof of Theorem 3.1). As an object, OW-CPA-secure PKE denotes a scheme with such a message space that is OW-CPA-secure and $\delta$-correct for a negligible $\delta$, which for a scheme defined relative to a random oracle means $\delta(q)$ negligible for every polynomial $q$. Encrypting $x \in \bits^\secpar$ bit by bit under any CPA-secure scheme gives one ([[pke-cpa-security-to-pke-ow-cpa|CPA-secure PKE ⇒ OW-CPA-secure PKE]]) — folklore. The Fujisaki–Okamoto KEM with implicit rejection of HHK17 is IND-CCA-secure in the random oracle model if its base scheme is OW-CPA-secure, by a non-tight reduction — [[HHK17 - A Modular Analysis of the Fujisaki-Okamoto Transformation|HHK17]] (Sections 1.1.2 and 3.3).

## OW-PCA security

**One-wayness under plaintext-checking attack (OW-PCA)** is OW-CPA security against an adversary that also has a plaintext-checking oracle $\calO_{\mathrm{pc}}$, which on $(m, c)$ reports whether $c$ decrypts to $m$. It applies to schemes with a message space as in [[#OW-CPA security]]. The notion is due to [[OP01 - REACT Rapid Enhanced-Security Asymmetric Cryptosystem Transform|OP01]], as credited by [[ABD+20 - FrodoKEM Learning With Errors Key Encapsulation Algorithm Specifications And Supporting Documentation|ABD+20]] (Definition 5.2); [[HHK17 - A Modular Analysis of the Fujisaki-Okamoto Transformation|HHK17]] (Section 1) name it as the assumption of the REACT transform of OP01, and their game OW-PCA (Definition 2.1, Figure 3) is the one below up to the winning condition.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ow\text{-}pca}}_{\PKE,\calA}(\secpar)$}
\begin{algorithmic}
\State $(\sk, \pk) \gets \KeyGen(1^\secpar)$; $m^* \getsr \calM_\secpar$
\State $c^* \gets \Enc(\pk, m^*)$
\State $\calO_{\mathrm{pc}}(m, c) := [\Dec(\sk, c) = m]$
\Comment{Every query has $m \in \calM_\secpar$; queries with $c = c^*$ are allowed}
\State $m' \gets \calA^{\calO_{\mathrm{pc}}}(1^\secpar, \pk, c^*)$
\Return $[m' = m^*]$
\end{algorithmic}
\end{algorithm}
```

An **admissible** adversary queries $\calO_{\mathrm{pc}}$ only on messages $m \in \calM_\secpar$; a query $(\bot, c)$ would report whether $c$ is rejected, which is a ciphertext-validity oracle. HHK17 (Section 2.1, Figure 3) restrict the oracle in the same way and for the same reason, answering $\bot$ on $m \notin \calM$, and give the validity oracle separately, in their games OW-VA and OW-PCVA. Queries on $c^*$ are allowed, since each tests one candidate for $m^*$. A PKE scheme $\PKE$ with such a message space is **OW-PCA-secure** if for all admissible efficient $\calA$,

$$
\Adv^{\mathrm{ow\text{-}pca}}_{\PKE,\calA}(\secpar) := \Pr\!\left[\Game^{\mathrm{ow\text{-}pca}}_{\PKE,\calA}(\secpar) = 1\right]
$$

is negligible. HHK17 (Definition 2.1, Figure 3) count as a win every output $m'$ with $\Dec(\sk, c^*) = m'$, the answer of $\calO_{\mathrm{pc}}(m', c^*)$; the two winning events coincide when $c^*$ decrypts to $m^*$, so their probabilities differ by at most $\delta$ for a $\delta$-correct scheme — HHK17 (Section 2.1). As an object, OW-PCA-secure PKE denotes a scheme with such a message space that is OW-PCA-secure and $\delta$-correct for a negligible $\delta$, as defined under [[#OW-CPA security]]. An OW-CPA adversary is an OW-PCA adversary that makes no query, so OW-PCA security implies OW-CPA security ([[pke-ow-pca-to-pke-ow-cpa|OW-PCA-secure PKE ⇒ OW-CPA-secure PKE]]) — folklore. In the random oracle model, the transform T of HHK17, which derandomizes encryption with a random oracle and adds a re-encryption check to decryption, turns every OW-CPA-secure scheme into an OW-PCA-secure one ([[pke-ow-cpa-to-pke-ow-pca-hhk17|OW-CPA PKE ⇒ OW-PCA PKE (Fujisaki–Okamoto transform T)]]) — [[HHK17 - A Modular Analysis of the Fujisaki-Okamoto Transformation|HHK17]] (Theorem 3.1).

# Other results

- [[pke-to-hash-function|PKE ⇒ OWF]]
- [[tdp-to-pke|TDP ⇒ PKE]]
- [[ddh-to-pke-elgamal85|DDH ⇒ CPA-secure PKE (ElGamal)]]
- [[lwe-to-pke-reg05|LWE with polynomial ratio ⇒ CPA-secure PKE (Regev)]]
- [[normal-form-lwe-to-pke-cpa-security-lp11b|Normal-form LWE ⇒ CPA-secure PKE (Lindner–Peikert)]]
- [[noise-level-to-pke-ale03|Mid-noise LPN ⇒ PKE]]
- [[noisy-k-lin-and-pc-to-pke-ghjs25|Noisy k-LIN + PC ⇒ PKE]]
- [[forward-secure-public-key-encryption|Forward-secure PKE]]: the decryption key evolves over $T$ periods, and exposing the key of one period leaves ciphertexts of earlier periods secure — [[CHK03 - A Forward-Secure Public-Key Encryption Scheme|CHK03]].
- [[proxy-re-encryption|Proxy re-encryption]]: a proxy holding a re-encryption key converts ciphertexts for one user into ciphertexts for another without learning the plaintext — [[BBS98 - Divertible Protocols and Atomic Proxy Cryptography|BBS98]], [[AFGH05 - Improved Proxy Re-Encryption Schemes with Applications to Secure Distributed Storage|AFGH05]].
- [[deterministic-public-key-encryption|Deterministic PKE]]: deterministic encryption that is secure for plaintexts of high min-entropy chosen independently of the public key — [[BBO07 - Deterministic and Efficiently Searchable Encryption|BBO07]].
- [[public-key-encryption-with-keyword-search|PEKS]]: a ciphertext tags a keyword so that a holder of the trapdoor for a keyword can test for it, while without a trapdoor the tag reveals nothing about the keyword — [[BDOP04 - Public Key Encryption with Keyword Search|BDOP04]].
- [[leakage-resilient-public-key-encryption|Leakage-resilient PKE]]: CPA security when the adversary also learns up to $\ell$ bits of efficiently computable functions of $\sk$ before the challenge — [[AGV09 - Simultaneous Hardcore Bits and Cryptography against Memory Attacks|AGV09]], [[NS09 - Public-Key Cryptosystems Resilient to Key Leakage|NS09]].
- [[anamorphic-encryption|Anamorphic encryption]]: an extension of a PKE scheme in which holders of a double key embed covert messages that a holder of the secret key cannot detect — [[PPY22 - Anamorphic Encryption Private Communication against a Dictator|PPY22]].

<!-- BEGIN GENERATED participates-in 9b53fae49aa9 -->

## Participates in

**Builds on Public key encryption**

- [[anonymous-pke-cca2-security-to-anonymous-public-key-encryption|CCA key-hiding PKE ⇒ Key-hiding PKE]] (via [[public-key-encryption#ik-cca|IK-CCA]])
- [[anonymous-pke-cca2-security-to-pke-cca2-security|CCA key-hiding PKE ⇒ CCA-secure PKE]] (via [[public-key-encryption#ik-cca|IK-CCA]])
- [[anonymous-public-key-encryption-to-pke-cpa-security|Key-hiding PKE ⇒ CPA-secure PKE]] (via [[public-key-encryption#key-hiding|Key-hiding]])
- [[cca-security-to-cca1-security|CCA Security ⇒ CCA1 Security]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[cca1-security-to-cpa-security|CCA1 Security ⇒ CPA Security]] (via [[public-key-encryption#cca1-security|CCA1 Security]])
- [[claw-free-tdp-and-cca2-pke-to-uc-multi-commitment-cf01|Claw-free TDP + CCA2 PKE ⇒ UC multi-commitment in the CRS model (Canetti–Fischlin)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[cpa-security-to-cpa-security|IND-CPA ⇔ Semantic security]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[ind-cpa-kem-to-ind-cca-security|IND-CPA PKE ⇒ IND-CCA KEM (Fujisaki–Okamoto)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[hash-function-and-io-to-fe-sw14|iO + PKE + SS-NIZK ⇒ FE]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[perfectly-correct-pke-cpa-security-to-pke-cpa-security|Perfectly correct CPA-secure PKE ⇒ CPA-secure PKE]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[pke-cpa-security-and-nizk-to-pke-cca1-security-ny90|CPA-secure PKE + NIZK ⇒ CCA1-secure PKE (Naor–Yung)]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[pke-cpa-security-and-nizk-to-pke-cca2-security-ddn91|CPA-secure PKE + NIZK ⇒ CCA2-secure PKE (DDN, Sahai)]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[pke-cpa-security-to-dpke-bbo07|CPA-secure PKE ⇒ D-PKE (Encrypt-with-Hash, random oracle model)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-cpa-security-to-forward-secure-pke|CPA-secure PKE ⇔ Forward-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-cpa-security-to-pke|IND-CPA PKE ⇒ PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-cpa-security-to-pke-nm-cpa-security-psv06|IND-CPA PKE ⇒ NM-CPA PKE (Pass–shelat–Vaikuntanathan)]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[pke-cpa-security-to-pke-ow-cpa|CPA-secure PKE ⇒ OW-CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-cpa-security-to-pke-ow-pca-hhk17|IND-CPA PKE ⇒ OW-PCA PKE (Fujisaki–Okamoto transform T)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-nm-cca2-security-to-pke-cca2-security-bdpr98|NM-CCA2 ⇔ IND-CCA2]] (via [[public-key-encryption#nm-cca2|NM-CCA2]])
- [[pke-nm-cca2-security-to-pke-nm-cpa-security|NM-CCA2 ⇒ NM-CPA]] (via [[public-key-encryption#nm-cca2|NM-CCA2]])
- [[pke-nm-cpa-security-to-pke-cpa-security-bdpr98|NM-CPA ⇒ IND-CPA]] (via [[public-key-encryption#non-malleability|Non-malleability]])
- [[pke-ow-cpa-to-pke-ow-pca-hhk17|OW-CPA PKE ⇒ OW-PCA PKE (Fujisaki–Okamoto transform T)]] (via [[public-key-encryption#ow-cpa-security|OW-CPA security]])
- [[pke-ow-pca-to-ind-cca-kem-hhk17|OW-PCA PKE ⇒ IND-CCA KEM (Fujisaki–Okamoto transform U, implicit rejection)]] (via [[public-key-encryption#ow-pca-security|OW-PCA security]])
- [[pke-ow-pca-to-pke-ow-cpa|OW-PCA-secure PKE ⇒ OW-CPA-secure PKE]] (via [[public-key-encryption#ow-pca-security|OW-PCA security]])
- [[pke-to-com|Perfectly correct PKE ⇒ COM]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[pke-to-hash-function|PKE ⇒ OWF]]
- [[pke-to-ke|PKE ⇒ KE]]
- [[pke-to-kem|PKE ⇒ KEM]] (via [[public-key-encryption#cpa-security|CPA Security]])

**Produces Public key encryption**

- [[anonymous-pke-cca2-security-to-anonymous-public-key-encryption|CCA key-hiding PKE ⇒ Key-hiding PKE]] (via [[public-key-encryption#key-hiding|Key-hiding]])
- [[anonymous-pke-cca2-security-to-pke-cca2-security|CCA key-hiding PKE ⇒ CCA-secure PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[anonymous-public-key-encryption-to-pke-cpa-security|Key-hiding PKE ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[cca-security-to-cca1-security|CCA Security ⇒ CCA1 Security]] (via [[public-key-encryption#cca1-security|CCA1 Security]])
- [[cca1-security-to-cpa-security|CCA1 Security ⇒ CPA Security]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[circuit-private-he-nc1-to-pke-cpa-security|Circuit-private HE for NC1 ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[cpa-security-to-cpa-security|IND-CPA ⇔ Semantic security]] (via [[public-key-encryption#semantic-security|Semantic security]])
- [[dcr-safe-primes-to-pke-cca2-security-cs02|DCR (safe-prime moduli) ⇒ CCA-secure PKE (Cramer–Shoup)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[dcr-to-pke-pai99|DCR ⇒ PKE]]
- [[ddh-and-uowhf-to-pke-cca2-security-cs98|DDH + UOWHF ⇒ CCA-secure PKE (Cramer–Shoup)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[ddh-to-anonymous-public-key-encryption-bbdp01|DDH ⇒ Key-hiding PKE (ElGamal)]] (via [[public-key-encryption#key-hiding|Key-hiding]])
- [[ddh-to-pke-elgamal85|DDH ⇒ CPA-secure PKE (ElGamal)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[decisional-linear-to-pke-bbs04|DLIN ⇒ PKE (Linear Encryption)]]
- [[deniable-encryption-to-pke-cpa-security|Deniable encryption ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[factoring-blum-integers-and-uowhf-to-pke-cca2-security-hk09|Factoring + UOWHF ⇒ CCA-secure PKE (Hofheinz–Kiltz)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[factoring-blum-integers-to-pke-cpa-security-bg84|Factoring ⇒ CPA-secure PKE (Blum–Goldwasser)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[goldreich-owf-to-pke-cca2-security-cla26a|Goldreich OWF ⇒ IND-CCA PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[goppa-code-indistinguishability-and-lpn-and-strong-one-time-signature-to-pke-cca2-security-ddmn12|Goppa code indistinguishability + LPN + strong OTS ⇒ CCA-secure PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[group-signature-to-pke-aw04|CPA-anonymous group signatures ⇒ PKE]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[hash-function-and-io-to-pke-sw14|OWF + iO ⇒ PKE]]
- [[hash-proof-system-to-pke-cpa-security-cs02|HPS ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[he-to-pke-cpa-security|HE ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[higher-residuosity-to-pke|Higher residuosity ⇒ PKE]]
- [[ibe-to-pke|IBE ⇒ PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[ind-cpa-kem-and-ske-to-pke-cpa-security|IND-CPA KEM + SKE ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[ind-cpa-kem-to-pke-cpa-security|IND-CPA KEM ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[ind-sid-cpa-to-pke-cca2-security-chk04|Selective-ID IBE ⇒ CCA-secure PKE (CHK)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[ke-to-pke-dh76|NIKE ⇒ PKE]]
- [[kem-and-ske-to-pke|IND-CCA KEM + one-time CCA-secure SKE ⇒ IND-CCA PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[leakage-resilient-pke-to-pke-cpa-security|LR-PKE ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[lossy-trapdoor-functions-to-pke|Lossy trapdoor functions ⇒ IND-CCA PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[lpn-high-noise-to-perfectly-correct-pke-cpa-security-cla26e|High-noise LPN ⇒ Perfectly correct PKE]] (via [[public-key-encryption#perfectly-correct-cpa-secure-pke|Perfectly correct CPA-secure PKE]])
- [[lpn-mid-noise-to-pke-cca2-security-kmp14|Mid-noise LPN ⇒ IND-CCA PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[lwe-to-pke-reg05|LWE with polynomial ratio ⇒ CPA-secure PKE (Regev)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[noise-level-to-pke-ale03|Mid-noise LPN ⇒ PKE]]
- [[noisy-k-lin-and-pc-to-pke-ghjs25|Noisy k-LIN + PC ⇒ PKE]]
- [[normal-form-lwe-to-pke-cpa-security-lp11b|Normal-form LWE ⇒ CPA-secure PKE (Lindner–Peikert)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[ntru-to-pke-hps98|NTRU ⇒ PKE]]
- [PC + Search noisy $k$-LIN ⇒ PKE](pc-and-search-noisy-k-lin-to-pke-ghjs25)
- [[perfectly-correct-pke-cpa-security-to-pke-cpa-security|Perfectly correct CPA-secure PKE ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-cpa-security-and-nizk-to-pke-cca1-security-ny90|CPA-secure PKE + NIZK ⇒ CCA1-secure PKE (Naor–Yung)]] (via [[public-key-encryption#cca1-security|CCA1 Security]])
- [[pke-cpa-security-and-nizk-to-pke-cca2-security-ddn91|CPA-secure PKE + NIZK ⇒ CCA2-secure PKE (DDN, Sahai)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[pke-cpa-security-to-pke|IND-CPA PKE ⇒ PKE]]
- [[pke-cpa-security-to-pke-nm-cpa-security-psv06|IND-CPA PKE ⇒ NM-CPA PKE (Pass–shelat–Vaikuntanathan)]] (via [[public-key-encryption#non-malleability|Non-malleability]])
- [[pke-cpa-security-to-pke-ow-cpa|CPA-secure PKE ⇒ OW-CPA-secure PKE]] (via [[public-key-encryption#ow-cpa-security|OW-CPA security]])
- [[pke-cpa-security-to-pke-ow-pca-hhk17|IND-CPA PKE ⇒ OW-PCA PKE (Fujisaki–Okamoto transform T)]] (via [[public-key-encryption#ow-pca-security|OW-PCA security]])
- [[pke-nm-cca2-security-to-pke-cca2-security-bdpr98|NM-CCA2 ⇔ IND-CCA2]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[pke-nm-cca2-security-to-pke-nm-cpa-security|NM-CCA2 ⇒ NM-CPA]] (via [[public-key-encryption#non-malleability|Non-malleability]])
- [[pke-nm-cpa-security-to-pke-cpa-security-bdpr98|NM-CPA ⇒ IND-CPA]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[pke-ow-cpa-to-pke-ow-pca-hhk17|OW-CPA PKE ⇒ OW-PCA PKE (Fujisaki–Okamoto transform T)]] (via [[public-key-encryption#ow-pca-security|OW-PCA security]])
- [[pke-ow-pca-to-pke-ow-cpa|OW-PCA-secure PKE ⇒ OW-CPA-secure PKE]] (via [[public-key-encryption#ow-cpa-security|OW-CPA security]])
- [[qr-to-pke-gm84|QR ⇒ PKE]]
- [[ddh-and-crhf-to-anonymous-pke-cca2-security-bbdp01|DDH + CRHF ⇒ CCA key-hiding PKE (Cramer–Shoup)]] (via [[public-key-encryption#ik-cca|IK-CCA]])
- [[ring-lwe-to-ntru-ss11|Ring LWE ⇒ PKE (NTRUEncrypt with Gaussian keys)]]
- [[rsa-to-ind-cca-pke-oaep-fops01|RSA ⇒ IND-CCA PKE (RSA-OAEP)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[rsa-to-pke-rsa78|RSA ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[secret-key-xor-homomorphic-encryption-to-pke-rot11|Compact private-key XOR-homomorphic encryption ⇒ PKE]]
- [[semi-homomorphic-encryption-to-pke-cpa-security|Semi-homomorphic encryption ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[somewhat-homomorphic-encryption-to-pke-cpa-security|SHE ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[sparse-lpn-to-pke-cca2-security-cla26c|Sparse LPN ⇒ IND-CCA PKE (constant noise)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[strongly-homomorphic-encryption-to-pke-cpa-security|Strongly homomorphic encryption ⇒ IND-CPA PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[subexponential-lpn-to-pke-yz16|Subexponential LPN ⇒ IND-CCA PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[subexponential-lwe-to-pke-reg05|Sub-exponential LWE ⇒ CPA-secure PKE (Regev)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[subset-sum-to-pke-lps10|Subset sum at the LPS10 parameters ⇒ PKE]]
- [[tdp-to-pke|TDP ⇒ CPA-secure PKE]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[universal2-hash-proof-system-to-pke-cca2-security-cs02|Universal-2 HPS ⇒ CCA-secure PKE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[witness-encryption-and-prg-to-pke-ggsw13|WE + PRG ⇒ PKE (GGSW)]]

**Barriers**

- [[no-bit-string-tdp-and-rom-to-pke-cca2-security-oaep-sho01a|No relativizing reduction from TDP over bit strings + ROM to CCA-secure PKE (OAEP)]] (via [[public-key-encryption#cca-security|CCA Security]]) — circumvented by [[rsa-to-ind-cca-pke-oaep-fops01|RSA ⇒ IND-CCA PKE (RSA-OAEP)]]
- [[no-hash-function-to-pke-cca2-security-cgh98|No fixed-construction reduction from Hash function to CCA-secure PKE (random-oracle instantiation)]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[no-hash-function-to-pke-gkm-00|No relativizing reduction from OWF to PKE]]
- [[no-hash-function-to-semantic-security-cgh98|No fixed-construction reduction from Hash function to semantically secure PKE (random-oracle instantiation)]] (via [[public-key-encryption#semantic-security|Semantic security]])
- [[no-he-to-cca-security|No fixed-construction reduction from HE to IND-CCA2 Security]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[no-ke-to-pke-rud91|No relativizing reduction from KE to PKE]]
- [[no-ot-to-pke-gkm-00|No fully-black-box reduction from OT to PKE]]
- [[no-pke-cca1-security-to-pke-cca2-security-bdpr98|No fixed-construction reduction from CCA1 security to CCA2 security]] (via [[public-key-encryption#cca1-security|CCA1 Security]], [[public-key-encryption#cca-security|CCA Security]])
- [[no-pke-cca1-security-to-pke-nm-cpa-security-bdpr98|No fixed-construction reduction from CCA1 security to NM-CPA security]] (via [[public-key-encryption#cca1-security|CCA1 Security]], [[public-key-encryption#non-malleability|Non-malleability]]) — circumvented by [[pke-cpa-security-to-pke-nm-cpa-security-psv06|IND-CPA PKE ⇒ NM-CPA PKE (Pass–shelat–Vaikuntanathan)]]
- [[no-pke-cca2-security-to-ibe-bprvw08|No fully-black-box reduction from CCA-secure PKE to IBE]] (via [[public-key-encryption#cca-security|CCA Security]])
- [[no-pke-cpa-security-to-bit-circular-security-rot13|No fixed-construction reduction from IND-CPA security to circular security of bit encryption]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[no-pke-cpa-security-to-k-circular-security-ap16|No fixed-construction reduction from IND-CPA security to circular security for key cycles (LWE)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[no-pke-cpa-security-to-k-circular-security-krw15|No fixed-construction reduction from IND-CPA security to circular security for key cycles (iO)]] (via [[public-key-encryption#cpa-security|CPA Security]])
- [[no-pke-cpa-security-to-pke-cca1-security-bdpr98|No fixed-construction reduction from CPA security to CCA1 security]] (via [[public-key-encryption#cca1-security|CCA1 Security]], [[public-key-encryption#cpa-security|CPA Security]])
- [[no-pke-cpa-security-to-pke-cca1-security-gmm07|No shielding black-box reduction from CPA-secure PKE to CCA1-secure PKE]] (via [[public-key-encryption#cca1-security|CCA1 Security]], [[public-key-encryption#cpa-security|CPA Security]])
- [[no-pke-nm-cpa-security-to-pke-cca1-security-bdpr98|No fixed-construction reduction from NM-CPA security to CCA1 security]] (via [[public-key-encryption#cca1-security|CCA1 Security]], [[public-key-encryption#non-malleability|Non-malleability]])
- [[no-pke-to-injective-trapdoor-function-gmr01|No fully-black-box reduction from PKE to injective TDF]]
- [[no-pke-to-ot-gkm-00|No fully-black-box reduction from PKE to OT]]
- [[no-pke-to-tdp-gkm-00|No fully-black-box reduction from PKE to TDP]]
- [[no-rsa-to-pke-cpa-security-textbook-rsa|No fixed-construction reduction from RSA to CPA-secure PKE (textbook RSA)]] (via [[public-key-encryption#cpa-security|CPA Security]]) — circumvented by [[rsa-to-pke-rsa78|RSA ⇒ CPA-secure PKE]]

<!-- END GENERATED participates-in -->
