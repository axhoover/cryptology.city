---
type: primitive
status: draft
aliases:
  - cPIR
  - Single-Server Private Information Retrieval
  - Single-server Private Information Retrieval
title: Private Information Retrieval
id: cpir
variants:
  secret-key-pir: "#secret-key-pir-sk-pir"
  single-server-symmetric-pir: "#symmetric-private-information-retrieval-single-server"
  nontrivial-cpir: "#non-trivial-pir"
  total-nontrivial-cpir: "#pir-with-total-communication-below-n"
  one-round-sublinear-cpir: "#one-round-sublinear-pir"
  polylog-cpir: "#pir-with-polylogarithmic-communication"
  keyword-pir: "#keyword-pir"
  client-preprocessing-pir: "#pir-with-client-preprocessing"
formal:
  - theorem: CityPrepPIR.main
    prove2me: 07c952de-6c7c-5144-a2a5-9f6e65271df1
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.correct_real
    prove2me: bff50447-fa90-5542-b1eb-d6782d3c3fd2
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.private_real
    prove2me: 1a114f1c-ff58-5e17-9b9d-813e584ee49e
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.data_private
    prove2me: 7c337b41-40ad-57a3-9ba7-9749dad0d6ae
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.server_local
    prove2me: 6b0caf00-be9c-59a7-82c9-d312d4b1cf92
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.correct_ideal
    prove2me: 7e8c4473-0a4e-5255-9b7a-8147fb7c1efb
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.private_ideal
    prove2me: 8d2d2a25-3657-501f-b9b2-1aa71b30731e
    variant: client-preprocessing-pir
  - theorem: CityPrepPIR.binTail_le
    prove2me: a889cbf9-f822-506b-883d-bf2a9ce7fec0
    variant: client-preprocessing-pir
---

# Private Information Retrieval

(Single-server) PIR is the principal variant of PIR that is studied in the literature, introduced by [[KO97 - Replication is not needed single database, computationally-private information retrieval|KO97]]. It is deployed in a setting where a server holds a database (represented as an array) and a client is interested in learning one of the database items. A PIR protocol allows the client to learn the entry without revealing which entry the client is interested in.

The protocol where the client downloads the entire database is known as the _trivial PIR_.

## Syntax

A PIR scheme is a tuple of efficient algorithms $\PIR = (\Setup, \Query, \Answer, \Decode)$ with respect to database size $n$, modeled as a bit-string $D\in \bits^n$:

- $\Setup(1^\secpar, 1^n) \to \pp,$ is a randomized algorithm that generates public parameters encoding the database size $n,$
- $\Query(\pp, i) \to (q, \st),$ is a randomized algorithm that takes an index $i \in [n]$, outputting a query $q$ to send to the server and a client state $\st,$
- $\Answer(D, q) \to a,$ is a possibly randomized algorithm that takes a database
  $D \in \bits^n$ and query $q$, outputting an answer $a,$
- $\Decode(\st, a) \to x,$ is a deterministic algorithm that takes client state $\st$ and answer $a$, outputting a value $x \in \bits.$

While PIR is typically represented with data-elements as single bits, most
constructions support words from $\bits^{w}.$ There is also a generic
transformation between the two. In particular, one can treat any $w$-width
word database as a bit-string and just query for the $w$ consecutive bits
the client is interested in.

In general, PIR may be any arbitrary-round
[[interactive-protocol|two-party protocol]]. However, most practical schemes
to-date require only a single round of interaction, so it is more standard
to present the protocol in the 1-round notation with explicit functions.

## Properties

### Correctness

A PIR $\PIR$ is $(1-\varepsilon)$-**correct** if for all
$D \in \bits^n$ and $i \in [n]$,

$$
\Pr\!\left[\Decode(\st, \Answer(D, q)) = D[i]\right] \ge 1 - \varepsilon,
$$

where $\pp \gets \Setup(1^\secpar, 1^n)$, $(q, \st) \gets \Query(\pp, i)$ and the probability is also over the coins of $\Answer$.

TODO: state what a PIR scheme denotes as an object. With $\varepsilon$ free, an empty query and answer with $\Decode := 0$ meet the base notion with no assumption. A $(1 - \negl(\secpar))$-correct, query-private scheme with no communication bound is met by the trivial PIR with no assumption — [[BIKM99 - One-Way Functions Are Essential for Single-Server Private Information Retrieval|BIKM99]]; [[tdh-to-cpir-amr25|TDH ⇒ cPIR]] gives that level only once the trapdoor hash function's error $\tau$ is bounded; its hypothesis has one-bit hints.

### Query Privacy

The server's view — the query $q$ — should reveal nothing about the queried index $i$. The following game captures this: the adversary picks two indices, a challenge bit selects one, and the adversary sees only the resulting query.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{priv}}_{\PIR,\calA}(\secpar)$}
\begin{algorithmic}
\State $\pp \gets \Setup(1^\secpar, 1^n)$
\State $(i_0, i_1, \stA) \gets \calA(\pp)$
\State $b \getsr \bits$
\State $(q, \st) \gets \Query(\pp, i_b)$
\State $b' \gets \calA(q, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PIR $\PIR$ has **query privacy** if for every polynomial $n = n(\secpar)$ and all efficient $\calA$,

$$
\Adv^{\mathrm{priv}}_{\PIR,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{priv}}_{\PIR,\calA}(\secpar)=1\right]-1\right|
$$

is negligible, where the game runs $\Setup(1^\secpar, 1^n)$ at that $n$. Here $\calA$ is stateful: it runs in two phases, first choosing the challenge indices, then guessing the bit after seeing the query.

### Several rounds

For a scheme with several rounds, $\calA$ also chooses $D$ with $(i_0, i_1)$ and receives, in place of $q$, the server's view $\View_S$ of an honest execution between the client on input $(\pp, i_b)$ and the server on input $D$; the scheme has query privacy if for every polynomial $n = n(\secpar)$ this advantage, with $\pp \gets \Setup(1^\secpar, 1^n)$ at that $n$, is negligible for all efficient $\calA$. It is $(1-\varepsilon)$-correct if for all $D \in \bits^n$ and $i \in [n]$ the client on input $(\pp, i)$, run with the server on input $D$, outputs $D[i]$ with probability at least $1 - \varepsilon$ over $\pp \gets \Setup(1^\secpar, 1^n)$ and all coins of the execution, and its server is deterministic if each server message is a function of $D$ and the client's messages so far. The non-trivial, total-communication and symmetric (SPIR) notions below use this form.

# Variations

- [[multi-server-private-information-retrieval|Multi-server PIR]] is an information-theoretic variant, which requires multiple servers
- [[symmetric-private-information-retrieval-single-server-to-cpir|Symmetric private information retrieval (Single-server) ⇒ cPIR]]
- [[single-server-private-information-retrieval#Secret-Key PIR (SK-PIR)|Secret-Key PIR (SK-PIR)]] achieves sublinear online communication using client preprocessing with a secret key
- [[single-server-private-information-retrieval#keyword-pir|Keyword PIR]] retrieves a value by its keyword rather than by its index
- [[single-server-private-information-retrieval#pir-with-client-preprocessing|PIR with client preprocessing]] gives the client a hint before it chooses its indices, for sublinear amortized server computation on an unencoded database
- [[single-server-private-information-retrieval#batch-pir|Batch PIR]] retrieves several entries at once

## Non-trivial PIR

A PIR scheme, of one round or several, is **non-trivial** if it has query privacy, at every polynomial $n$ as above, and there is a polynomial $n = n(\secpar)$ at which it is $(1 - 1/(8n))$-correct and on every $n$-bit database the server sends fewer than $n$ bits in total. Communication is counted as in communication complexity: each message is drawn from a prefix-free set of strings fixed by $(\secpar, n)$ and the messages before it, and a party sends the sum of its messages' lengths — standard. The error bound $1/(8n)$ is the one at which the implication to one-way functions ([[cpir-to-owf-bikm99|Non-trivial cPIR ⇒ OWF]]) is proved for this communication bound — [[BIKM99 - One-Way Functions Are Essential for Single-Server Private Information Retrieval|BIKM99]]. The communication bound $n$ is where assumptions start: the trivial PIR, which downloads the database, is perfectly correct and perfectly private with no assumption — [[BIKM99 - One-Way Functions Are Essential for Single-Server Private Information Retrieval|BIKM99]]. With one server, a perfectly correct scheme with information-theoretic (perfect) privacy requires $n$ bits of communication on $n$-bit databases, so the trivial scheme is optimal — [[CGKS98 - Private information retrieval|CGKS98]].

### PIR with total communication below $n$

A PIR scheme has **total communication below $n$** if it has query privacy, at every polynomial $n$ as above, is perfectly correct, has a deterministic server and there is a polynomial $n = n(\secpar)$ at which, on every $n$-bit database, the client and the server together send fewer than $n$ bits, counted as in [[#Non-trivial PIR|§ Non-trivial PIR]]; the communication bound is the notion of non-triviality of [[DMO00 - Single Database Private Information Retrieval Implies Oblivious Transfer|DMO00]]. Such a scheme is non-trivial in the sense above ([[total-nontrivial-cpir-to-nontrivial-cpir|cPIR with total communication below n ⇒ Non-trivial cPIR]]).

## One-round sublinear PIR

A PIR scheme is **one-round sublinear** if it has query privacy, is perfectly correct, consists of the query $q$ and the answer $a$ alone, as in the syntax above, and has communication $|q| + |a| \le p(\secpar) \cdot n^c$ for a polynomial $p$ and a constant $c < 1$ — [[IKO05 - Sufficient Conditions for Collision-Resistant Hashing|IKO05]]; its $\Answer$ is also deterministic, so that a fixed query defines a function of the database. Perfect correctness makes this free: $\Answer$ with its coins fixed to any value is still perfectly correct and leaves the query and the communication unchanged — folklore.

## PIR with polylogarithmic communication

A PIR scheme has **polylogarithmic communication** if it has query privacy, is $(1 - \varepsilon)$-correct for a negligible $\varepsilon$, consists of the query $q$ and the answer $a$ alone, as in the syntax above, and, for a polynomial $p$ and every $n$, has communication $|q| + |a| \le p(\secpar, \log n)$ on every $n$-bit database. The first such scheme rests on the [[rsa-assumption#φ-hiding|Φ-hiding assumption]] ([[hiding-to-cpir|Φ-Hiding ⇒ cPIR]]) — [[CMS99 - Computationally Private Information Retrieval with Polylogarithmic Communication|CMS99]]. On databases of large polynomial size, with each message prefixed by its length, the error is below $1/(8n)$ and the server sends fewer than $n$ bits ([[polylog-cpir-to-nontrivial-cpir|PIR with polylogarithmic communication ⇒ Non-trivial cPIR]]), so such a scheme implies [[hash-function#preimage-resistance-one-wayness|one-way functions]] ([[cpir-to-owf-bikm99|Non-trivial cPIR ⇒ OWF]]) — [[BIKM99 - One-Way Functions Are Essential for Single-Server Private Information Retrieval|BIKM99]]. Such PIR suffices for non-interactive delegation of all polynomial-time computations with a designated verifier ([[polylog-cpir-to-dv-delegation-for-p-bhk17|PIR with polylogarithmic communication ⇒ Designated-verifier delegation for P]]) — [[BHK17 - Non-interactive delegation and batch NP verification from standard computational assumptions|BHK17]].

## Symmetric private information retrieval (Single-server)

In **symmetrically private information retrieval (SPIR)** the privacy of the data is guaranteed as well as the privacy of the user: in every invocation the user learns a single physical bit of the database and no other information about it — [[GIKM00 - Protecting Data Privacy in Private Information Retrieval Scheme|GIKM00]], who introduce the model for several servers ([[IT-SPIR]]). OS07 call the single-database definition identical to that of $1$-out-of-$n$ [[OT]] — [[OS07 - A Survey of Single-Database Private Information Retrieval Techniques and Applications (Invited Talk)|OS07]].

A single-server SPIR scheme is a PIR scheme in the form for [[single-server-private-information-retrieval#several-rounds|several rounds]], run between the client $C$ on input $(\pp, i)$ and the server $S$ on input $D$, that is also [[single-server-private-information-retrieval#data-privacy|data-private]]. As an object, single-server SPIR denotes a scheme in the form for several rounds that is $(1 - \negl(\secpar))$-correct, query-private and data-private at every polynomial $n = n(\secpar)$, and in which on every $n$-bit database the client and the server together send at most $p(\secpar) \cdot n^c$ bits, for a polynomial $p$ and a constant $c < 1$, so fewer than $n$ bits once $n > p(\secpar)^{1/(1-c)}$. Such a scheme is a PIR scheme ([[symmetric-private-information-retrieval-single-server-to-cpir|Symmetric private information retrieval (Single-server) ⇒ cPIR]]).

Every PIR protocol with [total communication below $n$](single-server-private-information-retrieval#pir-with-total-communication-below-n) yields $1$-out-of-$n$ OT, which DMO00 call SPIR, by a communication-efficient reduction — [[DMO00 - Single Database Private Information Retrieval Implies Oblivious Transfer|DMO00]]. NP05's computationally secure $1$-out-of-$N$ OT uses only $\log N$ executions of $1$-out-of-$2$ OT; as a corollary, any PIR protocol, combined with that $1$-out-of-$N$ OT, transforms efficiently into one that also has data privacy — [[NP05 - Computationally Secure Oblivious Transfer|NP05]]. DMO00's abstract calls the reduction only communication-efficient and does not bound the communication of the resulting protocol.

### Data privacy

The client's view should reveal nothing about the database beyond the retrieved entry. The adversary chooses an index and two databases that agree at it, and sees the honest client's view of an execution with the server on one of them.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{d\text{-}priv}}_{\PIR,\calA}(\secpar)$}
\begin{algorithmic}
\State $\pp \gets \Setup(1^\secpar, 1^n)$
\State $(i, D_0, D_1, \stA) \gets \calA(\pp)$
\Comment{Admissible: $D_0, D_1 \in \bits^n$, $i \in [n]$ and $D_0[i] = D_1[i]$}
\State $b \getsr \bits$
\State Run $\langle C(\pp, i), S(D_b) \rangle$; let $\View_C$ denote $C$'s view
\State $b' \gets \calA(\View_C, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

The databases must agree at $i$, since otherwise the client's correct output $D_b[i]$ alone reveals $b$. A single-server SPIR scheme is **data-private** if for every polynomial $n = n(\secpar)$ and all efficient admissible $\calA$,

$$
\Adv^{\mathrm{d\text{-}priv}}_{\PIR,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{d\text{-}priv}}_{\PIR,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. The notion is semi-honest: the client follows the protocol, and $\calA$ only sees its view.

## Secret-Key PIR (SK-PIR)

In secret-key PIR, the client holds a secret key $\sk$ sampled without access to the database, and the server holds an encoding $D'$ of the database computed under $\sk$; online queries have sublinear communication, without requiring sublinear server computation (contrast: [[doubly-efficient-pir|SK-DEPIR]], which requires both) — [[CIMR25 - Secret-Key PIR from Random Linear Codes|CIMR25]], [[BM26 - Secret-Key PIR from One-Way Functions|BM26]].

### Syntax

An SK-PIR scheme is a tuple $(\KeyGen, \Setup, \Query, \Answer, \Decode)$:

- $\KeyGen(1^\secpar, 1^N) \to \sk$: randomized; samples the client's secret key without access to the database.
- $\Setup(\sk, D) \to D'$: randomized; encodes the database $D \in \bits^N$ under $\sk$ as the server's database $D'$.
- $\Query(\sk, i) \to (q, \st)$: randomized; outputs online query $q$ and client state $\st$.
- $\Answer(D', q) \to a$: deterministic server response.
- $\Decode(\sk, \st, a) \to x$: deterministic; recovers $x \in \bits$.

Key generation without access to the database, followed by its encoding, is the syntax of [[CIMR25 - Secret-Key PIR from Random Linear Codes|CIMR25]] (Definition 4.3), whose key generation takes $1^\secpar$ and the database size. A key computed from $D$ makes the notion trivial: $\sk = D$, $\Query(\sk, i)$ outputs the empty query and $\st = i$, and $\Decode$ returns $\sk[i]$ — folklore.

### Correctness

An SK-PIR scheme is $(1-\varepsilon)$-**correct** if for all $D \in \bits^N$ and $i \in [N]$,

$$
\Pr\!\left[\Decode(\sk, \st, \Answer(D', q)) = D[i]\right] \ge 1 - \varepsilon,
$$

where $\sk \gets \KeyGen(1^\secpar, 1^N)$, $D' \gets \Setup(\sk, D)$ and $(q, \st) \gets \Query(\sk, i)$. When $\varepsilon = 0$, the scheme is **perfectly correct**.

As an object, SK-PIR denotes a $(1-\negl(\secpar))$-correct scheme in this syntax that is secret-key private and meets the online-communication bound below. Without correctness, $\Decode := 0$ with an empty query and answer meets both, and for $\varepsilon \ge 1/2$ so does a $\Decode$ that outputs a uniform bit — folklore. The SK-PIR definitions of [[CIMR25 - Secret-Key PIR from Random Linear Codes|CIMR25]] (Definition 4.3) and [[BM26 - Secret-Key PIR from One-Way Functions|BM26]] (Definition 2.2) require perfect correctness, which meets this level; BM26 prove their scheme perfectly correct (Claim 4.3).

### Online communication

Every SK-PIR scheme has a polynomial $p$ and a function $s$ with $s(N) = o(N)$ such that for every $\secpar$, $N$, $D \in \bits^N$ and $i \in [N]$, the online communication $|q| + |a|$ is at most $p(\secpar) + s(N)$: the communication bound of [doubly-efficient PIR](doubly-efficient-pir#efficiency), without its bound on computation. A bound of $o(N)$ for each fixed $\secpar$ is met with no assumption, with $D' = D$, by sending all of $D$ when $N \le 2^\secpar$ and $i$ in the clear otherwise, since no efficient adversary outputs a larger database; communication $p(\secpar) \cdot N^c$ for a constant $c < 1$ meets the bound above, since $p(\secpar) \cdot N^c \le p(\secpar)^{2/(1-c)} + N^{(1+c)/2}$ — folklore.

### Security

The adversary acts as the server: it chooses the database, then sees the encoded database $D'$ and polynomially many online queries under the same $\sk$, each for index $i_b$ of an adaptively chosen pair $(i_0, i_1)$. $\KeyGen$ and $\Setup$ run once, and neither $\sk$ nor $D'$ is updated between queries — [[CIMR25 - Secret-Key PIR from Random Linear Codes|CIMR25]], [[BM26 - Secret-Key PIR from One-Way Functions|BM26]]. Security requires the queries to reveal nothing about $b$ despite the adversary knowing $D'$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{sk\text{-}priv}}_{\PIR,\calA}(\secpar)$}
\begin{algorithmic}
\State $(D, \stA) \gets \calA(1^\secpar)$
\State $\sk \gets \KeyGen(1^\secpar, 1^N)$; $D' \gets \Setup(\sk, D)$
\State $b \getsr \bits$
\State $b' \gets \calA^{\calO_b}(D', \stA)$
\Comment{$\calA$ sees $D'$ but not $\sk$}
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

```pseudocode
\begin{algorithm}
\algname{Oracle}
\caption{$\calO_b(i_0, i_1)$}
\begin{algorithmic}
\State $(q, \st) \gets \Query(\sk, i_b)$
\Return $q$
\end{algorithmic}
\end{algorithm}
```

An SK-PIR scheme is **secret-key private** if for all efficient $\calA$,

$$
\Adv^{\mathrm{sk\text{-}priv}}_{\PIR,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{sk\text{-}priv}}_{\PIR,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

## Keyword PIR

In **keyword PIR** the server holds $n$ pairs $(w_j, v_j)_{j \in [n]}$ with distinct keywords $w_j \in \bits^\ell$ and values $v_j \in \bits^m$, and a client holding a keyword $w$ runs a protocol $\langle C(1^\secpar, w), S((w_j, v_j)_{j \in [n]}) \rangle$, of any number of rounds, at the end of which it outputs $v_j$ if $w = w_j$ and $\bot$ if $w$ is no keyword, except with negligible probability. The communication is at most $p(\secpar, \ell, m) \cdot n^c$ for a polynomial $p$ and a constant $c < 1$, which rules out sending every pair. The notion is due to [[CGN98 - Private Information Retrieval by Keywords|CGN98]]. Below, $(y, V) \gets \langle C(\cdot), S(\cdot) \rangle$ denotes an execution in which the client outputs $y$ and $V = \View_S$ is the server's view.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{kw\text{-}priv}}_{\PIR,\calA}(\secpar)$}
\begin{algorithmic}
\State $((w_j, v_j)_{j \in [n]}, w^0, w^1, \stA) \gets \calA(1^\secpar)$; $b \getsr \bits$
\State $(y, V) \gets \langle C(1^\secpar, w^b), S((w_j, v_j)_{j \in [n]}) \rangle$
\Comment{$\calA$ sees only the server's view}
\State $b' \gets \calA(V, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A keyword PIR $\PIR$ is **keyword-private** if for all efficient $\calA$,

$$
\Adv^{\mathrm{kw\text{-}priv}}_{\PIR,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{kw\text{-}priv}}_{\PIR,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

## PIR with client preprocessing

A single-server **PIR with client preprocessing** (offline/online PIR) is a protocol between a client $C$ and a server $S$ that stores $D \in \bits^n$ unencoded and nothing else. In an offline phase, run before the client chooses any index, the client obtains a hint $h$, written $(h, V) \gets \langle C(1^\secpar, 1^n), S(D) \rangle$ with $V = \View_S$ the server's view. In the online phase the client retrieves $D[i_1], D[i_2], \ldots$ for adaptively chosen indices, each retrieval an execution $((h', x_j), V) \gets \langle C(h, i_j), S(D) \rangle$ that outputs $x_j$ and may update the hint to $h'$; after every $Q = Q(\secpar, n)$ retrievals the offline phase is rerun. The scheme is **correct** if for every $D$ and every sequence of indices each retrieval outputs $x_j = D[i_j]$ except with negligible probability. It is **sublinear** if there are a polynomial $p$ and a function $s$ with $s(n) = o(n)$ such that, for every $\secpar$, $n$ and $D \in \bits^n$, the client's storage, and the server's computation and the communication of one offline phase with its $Q$ retrievals divided by $Q$, are each at most $p(\secpar) + s(n)$, the form of the bound of [doubly-efficient PIR](doubly-efficient-pir#efficiency). A bound $p(\secpar) \cdot f(n)$ with $f(n) = o(n)$ is met with no assumption, with $f(n) = n / \log n$, by a client that downloads $D$ as its hint when $n \le 2^\secpar$ and sends its indices in the clear otherwise, since no efficient adversary outputs a larger database — folklore. The offline/online model is due to [[CK20 - Private Information Retrieval with Sublinear Online Time|CK20]]; sublinear amortized server time with adaptive queries is due to [[CHK22 - Single-Server Private Information Retrieval with Sublinear Amortized Time|CHK22]]. Every PIR with client preprocessing below is required to be sublinear.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{cp\text{-}priv}}_{\PIR,\calA}(\secpar)$}
\begin{algorithmic}
\State $(D, \stA) \gets \calA(1^\secpar)$; $b \getsr \bits$; $j \gets 0$
\State $(h, V) \gets \langle C(1^\secpar, 1^n), S(D) \rangle$
\Comment{Offline phase, independent of the indices}
\State $b' \gets \calA^{\calO_b}(V, \stA)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

```pseudocode
\begin{algorithm}
\algname{Oracle}
\caption{$\calO_b(i_0, i_1)$}
\begin{algorithmic}
\State $j \gets j + 1$
\State $((h, x), V) \gets \langle C(h, i_b), S(D) \rangle$
\If{$j \equiv 0 \pmod{Q}$}
\State $(h, V') \gets \langle C(1^\secpar, 1^n), S(D) \rangle$; $V \gets (V, V')$
\EndIf
\Return $V$
\end{algorithmic}
\end{algorithm}
```

A PIR with client preprocessing $\PIR$ is **private** if for all efficient $\calA$,

$$
\Adv^{\mathrm{cp\text{-}priv}}_{\PIR,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{cp\text{-}priv}}_{\PIR,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

### Constructions and lower bounds

- Constructions exist from one-way functions ([[owf-to-client-preprocessing-pir-zpzs24|OWF ⇒ PIR with client preprocessing (Piano)]]) — [[ZPZS24 - Piano Extremely Simple, Single-Server PIR with Sublinear Server Computation|ZPZS24]] — and, through linearly homomorphic encryption, from [[decisional-diffie-hellman|DDH]] ([[ddh-to-client-preprocessing-pir-chk22|DDH ⇒ PIR with client preprocessing]]) and [[quadratic-residuosity|QR]] ([[qr-to-client-preprocessing-pir-chk22|QR ⇒ PIR with client preprocessing]]), among other assumptions — [[CHK22 - Single-Server Private Information Retrieval with Sublinear Amortized Time|CHK22]].
- Under [[learning-with-errors#decision-lwe|decision LWE]], a hint computed by the server gives single-server PIR whose server performs fewer than one 32-bit multiplication and one 32-bit addition per database byte, about 10 GB/s per core: for a 1 GB database the client downloads a 121 MB hint once and then makes any number of queries of 242 KB each; DoublePIR shrinks the hint to 16 MB at 345 KB per query and 7.4 GB/s per core — [[HHCMV23 - One Server for the Price of Two Simple and Fast Single-Server Private Information Retrieval|HHCMV23]]. In SimplePIR the hint is the database, arranged as a matrix, times the public LWE matrix, so it depends on no client secret; for $N$ entries and LWE secret dimension $\ell$ it has about $\ell\sqrt N$ elements of $\ZZ_q$ and each query and answer about $\sqrt N$, while DoublePIR's hint is independent of $N$. The concrete parameters take $q = 2^{32}$ and a discrete Gaussian error — [[HHCMV23 - One Server for the Price of Two Simple and Fast Single-Server Private Information Retrieval|HHCMV23]]. Online server time stays linear in the database size, so these schemes are not sublinear in the sense above.
- For databases stored unencoded, the offline/online protocols of CK20 are optimal for the trade-off between communication and online running time — [[CK20 - Private Information Retrieval with Sublinear Online Time|CK20]].
- Under [[learning-with-errors|LWE]], a single-server scheme with client preprocessing has amortized server and client computation $\tilde O_\secpar(\sqrt n)$ and amortized bandwidth $\tilde O_\secpar(1)$ per query, completes in a single round trip and needs client storage $\tilde O_\secpar(\sqrt n)$; its bandwidth and server computation are optimal up to polylogarithmic factors — [[ZLTS23 - Optimal Single-Server Private Information Retrieval|ZLTS23]].
- An $r$-bit hint and $t$ entries accessed per retrieval require $t \cdot r = \Omega(n)$, which is tight and closes a logarithmic gap; the bound holds for error at most $1/15$, against efficient adversaries corrupting one of $\ell = O(1)$ servers, when entries are stored unmodified though possibly replicated — [[Yeo23 - Lower Bounds for (Batch) PIR with Private Preprocessing|Yeo23]]. Proving such lower bounds for two-server PIR in general computational models would imply the online matrix-vector conjecture — [[Yeo23 - Lower Bounds for (Batch) PIR with Private Preprocessing|Yeo23]].
- Information-theoretic single-server schemes exist, with non-trivial trade-offs between server computation, client space and bandwidth; they obey a nearly tight lower bound on the trade-off between client space and bandwidth, and a computational scheme beating it that meets a natural syntactic requirement implies a hard problem in $\classSZK$ — [[ISW24 - PIR with Client-Side Preprocessing Information-Theoretic Constructions and Lower Bounds|ISW24]]. HPY26 describe ISW24's syntactic requirement as single-round-trip, database-oblivious queries: the database is stored unencoded, and every client request depends only on the queried index and the client's randomness — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]] (§1, §5.2).
- With cryptography used only as a black box, random oracles and VBB obfuscation included, a client storing $s$ bits needs $\Omega(n/s)$ amortized online computation over $k = \Omega(s)$ queries: either $\Omega(n/s)$ amortized online communication or $\Omega(n/s)$ cryptographic operations by the server, and each alternative is tight — [[HPY26 - Lower Bounds for PIR with Preprocessing from Blackbox Cryptography|HPY26]].

## Batch PIR

A batch code encodes a string into $m$ buckets so that any $k$ of its bits can be decoded by reading at most one bit, or more generally $t$ bits, from each bucket; batch codes amortize the computational cost of retrieving $k$ entries by PIR — [[IKOS04 - Batch codes and their applications|IKOS04]]. Probabilistic batch codes trade a small probability that some queries of a batch fail, about one in a trillion multi-queries, for far fewer buckets, which cuts the network cost of batch-code-based multi-query PIR; with them the server amortizes its computation over a batch of requests from one client, up to $40\times$ faster than processing the queries one at a time — [[ACLS18 - PIR with Compressed Queries and Amortized Query Processing|ACLS18]]. With vectorized homomorphic encryption, batch PIR can be efficient in both computation and communication: retrieving a batch of $256$ entries from a database of one million $256$-byte entries takes $7.5$ to $98.5$ times less communication than earlier schemes — [[MR23 - Vectorized Batch Private Information Retrieval|MR23]]. With an $r$-bit client hint, batch retrieval of $k$ entries accessing $t$ entries needs $t \cdot r = \Omega(nk)$ when $r \ge k$, and $t = \Omega(n)$ when $r < k$ — [[Yeo23 - Lower Bounds for (Batch) PIR with Private Preprocessing|Yeo23]].

# Other results

- [[cpir-to-ot-dmo00|cPIR with total communication below n ⇒ OT]]
- [[no-np-to-cpir-lv15|No reduction from NP to one-round sublinear cPIR]]
- Every single-server PIR without preprocessing in which the server sends fewer than $n$ bits, built from public-key primitives in DH24's black-box model, performs $\Omega(n)$ public-key operations, however many symmetric-key operations it uses — [[DH24 - Lower-Bounds on Public-Key Operations in PIR|DH24]]
- In every perfectly private, perfectly correct PIR whose servers store only the database and whose client keeps no state between queries, for any number $k$ of servers and whatever its communication, the servers together read at least $n$ database bits per query in expectation — [[BIM00 - Reducing the Servers Computation in Private Information Retrieval PIR with Preprocessing|BIM00]]. The $\Omega(n)$ bound on server time holds with computational privacy too, but for a client that keeps state it bounds only the first query — [[CHK22 - Single-Server Private Information Retrieval with Sublinear Amortized Time|CHK22]]. [[doubly-efficient-pir|Doubly-efficient PIR]] stores an encoding of the database instead, and [PIR with client preprocessing](single-server-private-information-retrieval#pir-with-client-preprocessing) moves the linear server work into an offline phase run before the client chooses its index — [[CK20 - Private Information Retrieval with Sublinear Online Time|CK20]].

## Practical single-server schemes

- SealPIR compresses the client's query, which in the CPU-efficient cPIR protocols it targets holds a number of ciphertexts proportional to the database size, with size reductions of up to $274\times$ — [[ACLS18 - PIR with Compressed Queries and Amortized Query Processing|ACLS18]].
- OnionPIR composes two lattice-based somewhat homomorphic schemes, for a response overhead of $4.2$ times the insecure baseline against $100$ times for earlier schemes — [[MCR21 - OnionPIR Response Efficient Single-Server PIR|MCR21]].
- Spiral composes the Regev and Gentry–Sahai–Waters schemes; its streaming variant SpiralStreamPack, on databases with over a million records, reaches a server throughput of $1.9$ GB/s at rate $0.81$, against $200$ MB/s and $0.24$ for earlier protocols — [[MW22 - SPIRAL Fast, High-Rate Single-Server PIR via FHE Composition|MW22]].
- YPIR combines LWE with ring-LWE response compression and needs no offline communication: for a 1-bit or 1-byte record of a 32 GB database it achieves $12.1$ GB/s/core with $2.5$ MB of total communication, where SimplePIR achieves $12.5$ GB/s/core with $1.5$ MB but first downloads a $724$ MB hint — [[MW24 - YPIR High-Throughput Single-Server PIR with Silent Preprocessing|MW24]].
- For a database of one million $1$ KB elements, FrodoPIR reports a server-side financial cost of about \$1 for answering $100{,}000$ client queries — [[DPC23 - FrodoPIR Simple, Scalable, Single-Server Private Information Retrieval|DPC23]].

## Constructions

- [[tdh-to-cpir-amr25|TDH ⇒ cPIR]]
- [[ddh-to-tdh-dgi-19|DDH ⇒ TDH]]
- [[qr-to-tdh-dgi-19|QR ⇒ TDH]]
- [[lwe-to-tdh-dgi-19|LWE with superpolynomial ratio ⇒ TDH]]
- [[lpn-to-secret-key-pir-sk-pir-cimr25|High-noise LPN ⇒ Secret-Key PIR (SK-PIR)]]
- [[hash-function-to-secret-key-pir-sk-pir-bm26|OWF ⇒ Secret-Key PIR (SK-PIR)]]

<!-- BEGIN GENERATED participates-in 7afe17ecbd1b -->

## Participates in

**Builds on Private Information Retrieval**

- [[cpir-to-crhf-iko05|One-round sublinear cPIR ⇒ CRHF]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[cpir-to-ot-dmo00|cPIR with total communication below n ⇒ OT]] (via [PIR with total communication below $n$](single-server-private-information-retrieval#pir-with-total-communication-below-n))
- [[cpir-to-owf-bikm99|Non-trivial cPIR ⇒ OWF]] (via [[single-server-private-information-retrieval#non-trivial-pir|Non-trivial PIR]])
- [[one-round-sublinear-cpir-to-keyword-pir-cgn98|One-round sublinear cPIR ⇒ Keyword PIR]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[one-round-sublinear-cpir-to-total-nontrivial-cpir|One-round sublinear cPIR ⇒ cPIR with total communication below n]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[polylog-cpir-to-cpir|PIR with polylogarithmic communication ⇒ cPIR]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])
- [[polylog-cpir-to-dv-delegation-for-p-bhk17|PIR with polylogarithmic communication ⇒ Designated-verifier delegation for P]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])
- [[polylog-cpir-to-nontrivial-cpir|PIR with polylogarithmic communication ⇒ Non-trivial cPIR]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])
- [[symmetric-private-information-retrieval-single-server-to-cpir|Symmetric private information retrieval (Single-server) ⇒ cPIR]] (via [[single-server-private-information-retrieval#symmetric-private-information-retrieval-single-server|Symmetric private information retrieval (Single-server)]])
- [[symmetric-private-information-retrieval-single-server-to-ot|Symmetric private information retrieval (Single-server) ⇒ OT]] (via [[single-server-private-information-retrieval#symmetric-private-information-retrieval-single-server|Symmetric private information retrieval (Single-server)]])
- [[total-nontrivial-cpir-to-nontrivial-cpir|cPIR with total communication below n ⇒ Non-trivial cPIR]] (via [PIR with total communication below $n$](single-server-private-information-retrieval#pir-with-total-communication-below-n))

**Produces Private Information Retrieval**

- [[additively-homomorphic-encryption-to-cpir-ste98|Additively homomorphic encryption ⇒ cPIR]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[dcr-to-cpir-cha04|DCR ⇒ One-round sublinear cPIR]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[ddh-to-client-preprocessing-pir-chk22|DDH ⇒ PIR with client preprocessing (CHK22)]] (via [[single-server-private-information-retrieval#pir-with-client-preprocessing|PIR with client preprocessing]])
- [[depir-to-cpir|Unkeyed DEPIR ⇒ cPIR with total communication below n]] (via [PIR with total communication below $n$](single-server-private-information-retrieval#pir-with-total-communication-below-n))
- [[hash-function-to-secret-key-pir-sk-pir-bm26|OWF ⇒ Secret-Key PIR (SK-PIR)]] (via [[single-server-private-information-retrieval#secret-key-pir-sk-pir|Secret-Key PIR (SK-PIR)]])
- [[hiding-to-cpir|Φ-Hiding ⇒ cPIR]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])
- [[length-flexible-additively-homomorphic-encryption-to-polylog-cpir-lip05|Length-flexible additively homomorphic encryption ⇒ PIR with polylogarithmic communication (Lipmaa)]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])
- [[lpn-to-secret-key-pir-sk-pir-cimr25|High-noise LPN ⇒ Secret-Key PIR (SK-PIR)]] (via [[single-server-private-information-retrieval#secret-key-pir-sk-pir|Secret-Key PIR (SK-PIR)]])
- [[lsn-to-secret-key-pir-sk-pir-cimr25|LSN ⇒ Secret-Key PIR (SK-PIR)]] (via [[single-server-private-information-retrieval#secret-key-pir-sk-pir|Secret-Key PIR (SK-PIR)]])
- [[one-round-sublinear-cpir-to-keyword-pir-cgn98|One-round sublinear cPIR ⇒ Keyword PIR]] (via [[single-server-private-information-retrieval#keyword-pir|Keyword PIR]])
- [[one-round-sublinear-cpir-to-total-nontrivial-cpir|One-round sublinear cPIR ⇒ cPIR with total communication below n]] (via [PIR with total communication below $n$](single-server-private-information-retrieval#pir-with-total-communication-below-n))
- [[owf-to-client-preprocessing-pir-zpzs24|OWF ⇒ PIR with client preprocessing (Piano)]] (via [[single-server-private-information-retrieval#pir-with-client-preprocessing|PIR with client preprocessing]])
- [[polylog-cpir-to-cpir|PIR with polylogarithmic communication ⇒ cPIR]]
- [[polylog-cpir-to-nontrivial-cpir|PIR with polylogarithmic communication ⇒ Non-trivial cPIR]] (via [[single-server-private-information-retrieval#non-trivial-pir|Non-trivial PIR]])
- [[qr-to-client-preprocessing-pir-chk22|QR ⇒ PIR with client preprocessing (CHK22)]] (via [[single-server-private-information-retrieval#pir-with-client-preprocessing|PIR with client preprocessing]])
- [[qr-to-cpir-ko97|QR ⇒ cPIR (Kushilevitz–Ostrovsky)]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[symmetric-private-information-retrieval-single-server-to-cpir|Symmetric private information retrieval (Single-server) ⇒ cPIR]]
- [[tdh-to-cpir-amr25|TDH ⇒ cPIR]]
- [[tdp-to-cpir-ko00|TDP ⇒ cPIR with total communication below n (Kushilevitz–Ostrovsky)]] (via [PIR with total communication below $n$](single-server-private-information-retrieval#pir-with-total-communication-below-n))
- [[total-nontrivial-cpir-to-nontrivial-cpir|cPIR with total communication below n ⇒ Non-trivial cPIR]] (via [[single-server-private-information-retrieval#non-trivial-pir|Non-trivial PIR]])

**Barriers**

- [[no-enhanced-trapdoor-permutation-to-one-round-sublinear-cpir-hhs08|No polynomially-preserving fully-black-box reduction from enhanced TDP to one-round sublinear cPIR]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[no-enhanced-trapdoor-permutation-to-polylog-cpir-hhs08|No polynomially-preserving fully-black-box reduction from enhanced TDP to PIR with polylogarithmic communication]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])
- [[no-np-to-cpir-lv15|No fully-black-box reduction from NP to one-round sublinear cPIR]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[no-tdp-to-one-round-sublinear-cpir-hhs08|No polynomially-preserving fully-black-box reduction from TDP to one-round sublinear cPIR]] (via [[single-server-private-information-retrieval#one-round-sublinear-pir|One-round sublinear PIR]])
- [[no-tdp-to-polylog-cpir-hhs08|No polynomially-preserving fully-black-box reduction from TDP to PIR with polylogarithmic communication]] (via [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]])

<!-- END GENERATED participates-in -->
