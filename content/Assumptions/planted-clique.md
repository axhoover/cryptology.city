---
type: assumption
status: draft
aliases:
  - PC
  - planted clique
  - Planted clique
  - planted clique conjecture
title: Planted clique assumption
id: pc
variants:
  ghjs25-planted-clique: "#ghjs25-planted-clique-conjecture"
  pc-search-all-sublinear-sizes: "#search-planted-clique-at-every-size-below-the-square-root"
---

# Planted clique assumption

The _planted clique assumption_ conjectures that no efficient adversary can distinguish an Erdős–Rényi random graph $\calG(n,1/2)$ from one in which a uniformly random $k$-clique has been planted. For $k = \Omega(\sqrt{n})$, efficient spectral algorithms solve the detection problem ([[AKS98 - Finding a Large Hidden Clique in a Random Graph|AKS98]]); the conjecture concerns sub-square-root clique sizes $k = n^\delta$ for $\delta \in (0, 1/2)$. The [[#GHJS25 planted clique conjecture|variant]] used in [[GHJS25 - Public-Key Encryption from Planted Clique and Noisy k-LIN Over Expanders|GHJS25]] allows adversaries of size $n^{O((\log n)^\alpha)}$ and bounds their advantage by $1/3$.

## Assumption

Let $\calG(n,1/2)$ denote the Erdős–Rényi distribution on $n$-vertex graphs where each edge appears independently with probability $1/2$. A planted $k$-clique instance is produced by sampling $G \sim \calG(n,1/2)$ and then forcing all edges within a uniformly random $k$-subset $S \subset [n]$ to be present. The game takes $n$ and $k$ as parameters; hardness below sets $n = \secpar$ and $k = \lceil n^\delta \rceil$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{pc}}_{n,k,\calA}(\secpar)$}
\begin{algorithmic}
\State $b \getsr \bits$
\State $\mathbf{G} \getsr \calG(n, 1/2)$
\If{$b = 0$}
  \State $S \getsr \binom{[n]}{k}$
  \Comment{Uniform random $k$-subset of $[n]$}
  \State $\mathbf{G}_{ij} \gets 1$ for all $i \neq j \in S$
  \Comment{Plant a $k$-clique on $S$}
\EndIf
\State $b' \gets \calA(1^\secpar, \mathbf{G})$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

Let

$$
\Adv^{\mathrm{pc}}_{n,k,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{pc}}_{n,k,\calA}(\secpar) = 1\right] - 1\right|.
$$

**Planted clique is hard** if for every constant $\delta \in (0, 1/2)$, every efficient $\calA$ and all sufficiently large $n$, with $n = \secpar$,

$$
\Adv^{\mathrm{pc}}_{n,\lceil n^\delta \rceil,\calA}(\secpar) \le \frac{1}{3}.
$$

The bound cannot be negligible: for $k \le \sqrt{n}$, comparing the edge count of $\mathbf{G}$ with its mean $\binom{n}{2}/2$ under $\calG(n, 1/2)$ has advantage $\Theta(k^2/n)$, which is $\Theta(n^{2\delta - 1})$ for $k = \lceil n^\delta \rceil$ — standard. As an object, planted clique denotes this assumption. For large $n$, a clique of size $n^\delta$ exceeds $2\log_2 n$, which bounds the clique number of $\calG(n, 1/2)$ except with probability $o(1)$, so the two distributions are statistically far apart and the assumption is not information-theoretic — standard.

## Known Results

- For $k = \Omega(\sqrt{n})$, the planted clique can be detected in polynomial time via spectral methods: the top eigenvector of the centered adjacency matrix $\mathbf{G} - \tfrac{1}{2}\mathbf{J}$ concentrates on the planted set — [[AKS98 - Finding a Large Hidden Clique in a Random Graph|AKS98]]
- [[noisy-k-lin-and-pc-to-pke-ghjs25|Noisy k-LIN + PC ⇒ PKE]]
- [PC + Search noisy $k$-LIN ⇒ PKE](pc-and-search-noisy-k-lin-to-pke-ghjs25)

# Variations

## GHJS25 planted clique conjecture

Let $\calG(n, 1/2, n^\delta)$ be the distribution that samples $G \sim \calG(n, 1/2)$ and plants a clique on $n^\delta$ uniformly random vertices. The **GHJS25 planted clique conjecture** states that there exist constants $\alpha \in (0, 1)$ and $\delta \in (0, 1/2)$ such that for every constant $c > 0$, all sufficiently large $n$ and every algorithm $\calA$ of size at most $n^{c(\log n)^\alpha}$,

$$
\left|\Pr\!\left[\calA(G) = 1 : G \gets \calG(n, 1/2)\right] - \Pr\!\left[\calA(G) = 1 : G \gets \calG(n, 1/2, n^\delta)\right]\right| \le \frac{1}{3}
$$

— [[GHJS25 - Public-Key Encryption from Planted Clique and Noisy k-LIN Over Expanders|GHJS25]] (arXiv v1, Conjectures 1.1 and 4.1), who write the size bound as $n^{O((\log n)^\alpha)}$. The left-hand side is $\Adv^{\mathrm{pc}}_{n,\lceil n^\delta \rceil,\calA}$, reading $n^\delta$ as $\lceil n^\delta \rceil$. The conjecture is stated in the graph size $n$, not in a security parameter; the size bound $n^{O((\log n)^\alpha)} = 2^{O((\log n)^{1+\alpha})}$ exceeds every polynomial in $n$ and is below $2^{n^\epsilon}$ for every $\epsilon > 0$. It is stated for one $\delta$ against adversaries of size $n^{O((\log n)^\alpha)}$, while the base assumption quantifies every $\delta \in (0, 1/2)$ against polynomial-size adversaries, so neither contains the other by definition. GHJS25 take $n = 2^{(\log \secpar)^{1/(1+\alpha)}}$, so that adversaries of size $\poly(\secpar)$ have size $n^{O((\log n)^\alpha)}$, build a public-key bit encryption scheme with constant distinguishing advantage, and amplify it to a semantically secure one — [[GHJS25 - Public-Key Encryption from Planted Clique and Noisy k-LIN Over Expanders|GHJS25]].

## Search planted clique at every size below the square root

**Search planted clique is hard at every size below the square root** if for every function $\kappa$ with $1 \le \kappa(N) = o(\sqrt{N})$, every constant $C$ and all sufficiently large $N$, no circuit of size $N^C$, given $G \sim \calG(N, 1/2)$ with a clique planted on $\kappa(N)$ uniformly random vertices, outputs the planted vertex set with probability at least $0.9$ — [[Cla26g - Key Agreement from Planted Clique|Cla26g]], Assumption 1.1. It is a search assumption over every size $o(\sqrt{N})$, including sizes such as $\sqrt{N}/\log N$ that exceed $N^\delta$ for every $\delta < 1/2$, so neither it nor the base assumption implies the other by definition. It gives [[key-exchange|key agreement]] ([[pc-search-all-sublinear-sizes-to-ke-cla26g|Search planted clique ⇒ KE]]) — [[Cla26g - Key Agreement from Planted Clique|Cla26g]].

## Planted dense subgraph

Planted dense subgraph generalizes planted clique: a random $k$-vertex subgraph with edge density $q > 1/2$ is embedded in $G(n,1/2)$. The distinguishing threshold depends on the signal-to-noise ratio $(q-1/2)^2/(q(1-q))$; planted clique is the special case $q = 1$.

# Attacks

- **Spectral**: For $k = \Omega(\sqrt{n})$, the top eigenvector of $\mathbf{G} - \tfrac{1}{2}\mathbf{J}$ (where $\mathbf{J}$ is the all-ones matrix) concentrates on $S$, enabling detection and recovery in polynomial time — [[AKS98 - Finding a Large Hidden Clique in a Random Graph|AKS98]]
- **Degree threshold**: Vertices in the planted clique have expected degree $\tfrac{n-1}{2} + \tfrac{k-1}{2}$ versus $\tfrac{n-1}{2}$ for unplanted vertices; the $k$ vertices of highest degree are $S$ with high probability when $k \ge c_0\sqrt{n \log n}$ for a sufficiently large constant $c_0$ — [[Kuc95 - Expected complexity of graph partitioning problems|Kuc95]]

<!-- BEGIN GENERATED participates-in c8126c1022f7 -->

## Participates in

**Builds on Planted clique assumption**

- [[noisy-k-lin-and-pc-to-pke-ghjs25|Noisy k-LIN + PC ⇒ PKE]] (via [[planted-clique#ghjs25-planted-clique-conjecture|GHJS25 planted clique conjecture]])
- [PC + Search noisy $k$-LIN ⇒ PKE](pc-and-search-noisy-k-lin-to-pke-ghjs25) (via [[planted-clique#ghjs25-planted-clique-conjecture|GHJS25 planted clique conjecture]])
- [[pc-search-all-sublinear-sizes-to-ke-cla26g|Search planted clique ⇒ KE]] (via [[planted-clique#search-planted-clique-at-every-size-below-the-square-root|Search planted clique at every size below the square root]])

<!-- END GENERATED participates-in -->
