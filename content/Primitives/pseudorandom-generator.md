---
type: primitive
status: draft
aliases:
  - PRG
  - Pseudorandom generator
title: Pseudorandom generator
id: prg
variants:
  non-uniform-prg: "#security-against-non-uniform-adversaries"
  trapdoor-pseudorandom-generator: "#trapdoor-pseudorandom-generators"
  co-nondeterministic-hsg: "#hitting-set-generators-against-co-nondeterministic-circuits"
formal:
  - theorem: CityPRG.yao
    prove2me: 7d5720c7-0d4d-5ca0-89a4-4cd4a16b4d49
  - theorem: CityPRG.nb_converse
    prove2me: 167986e1-4373-502a-bc99-76f15680bbd2
  - theorem: CityPRG.stretch
    prove2me: d6ce39ee-84e1-550e-98f4-fe9d8da48ad3
  - theorem: CityPRG.hybrid
    prove2me: b55ce8ff-15e1-5e1a-83ea-7c26206358ea
---

# Pseudorandom generator

A **Pseudorandom Generator (PRG)** stretches a short, uniformly random seed into a longer string that is computationally indistinguishable from a truly random string of the same length.

## Syntax

A PRG $\PRG$ is an efficient deterministic function with respect to seed space $\calS$ and output space $\calR,$ where $|\calR| \ge 2|\calS|$ (for $\calS = \bits^\secpar$ and $\calR = \bits^{m(\secpar)}$ this is $m(\secpar) > \secpar$):

- $\PRG : \calS \to \calR,$ takes a seed $s \in \calS$ and outputs a string $r \in \calR.$

For $\calS = \bits^\secpar$ and $\calR = \bits^{m(\secpar)}$, the output length $m(\secpar)$ is the **stretch** of $\PRG$ and $m(\secpar) - \secpar$ its **additive stretch**.

## Properties

### Pseudorandomness

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{prg}}_{\PRG,\calA}(\secpar)$}
\begin{algorithmic}
\State $s \getsr \calS$; $b \getsr \bits$
\State $r_0 \gets \PRG(s)$; $r_1 \getsr \calR$
\State $b' \gets \calA(1^\secpar, r_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A PRG $\PRG$ is **pseudorandom** if for all efficient $\calA,$

$$
\Adv^{\mathrm{prg}}_{\PRG,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{prg}}_{\PRG,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

A PRG $\bits^n \to \bits^m$ with $m(\secpar) > n(\secpar)$ yields, for every polynomial $p(\secpar) > n(\secpar)$, a PRG $\bits^n \to \bits^{p(\secpar)}$: output the last $m - n$ bits of $\PRG(s)$, re-seed with the first $n$, repeat, and keep the first $p$ output bits. A [[hybrid-argument|hybrid]] over the iterations loses a factor of their number — standard. For other $\calS$ and $\calR$, $\PRG$ is a [[hash-function#preimage-resistance-one-wayness|one-way function]] on $\calS$, since the argument of [[prg-to-hash-function|PRG ⇒ OWF]] uses only $|\calR| \ge 2|\calS|$, and [[owf-to-prg-hill99|OWF ⇒ PRG]] then gives a PRG on bit strings — standard.

### Next-bit unpredictability

Let $\PRG$ output $m = m(\secpar)$ bits.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{nb}}_{\PRG,\calA}(\secpar)$}
\begin{algorithmic}
\State $s \getsr \calS$; $i \getsr [m]$; $r \gets \PRG(s)$
\State $\beta \gets \calA(1^\secpar, r_1 \cdots r_{i-1})$
\Return $[\beta = r_i]$
\end{algorithmic}
\end{algorithm}
```

$\PRG$ is **next-bit unpredictable** if for all efficient $\calA$,

$$
\Adv^{\mathrm{nb}}_{\PRG,\calA}(\secpar) := \Pr\!\left[\Game^{\mathrm{nb}}_{\PRG,\calA}(\secpar) = 1\right] - \frac12
$$

is negligible. Next-bit unpredictability is equivalent to pseudorandomness: a distinguisher with advantage $\varepsilon$ gives a predictor with advantage $\varepsilon/m$ by a [[hybrid-argument|hybrid argument]] over the prefixes of $\PRG(s)$ followed by uniform bits, and a predictor with advantage $\delta$ gives a distinguisher with advantage $\delta$ — [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]], [[Gol01 - Foundations of Cryptography Basic Tools|Gol01]]. The constructions of [[dlog-to-prg-bm84|Blum–Micali]] and [[owp-to-prg-yao82a-gl89|Yao]] are proved through this characterization, with the bits output in the order that makes each one unpredictable from those before it — [[BM84 - How to Generate Cryptographically Strong Sequences of Pseudo-Random Bits|BM84]], [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]].

### Security against non-uniform adversaries

Let $\calA = \{\calA_\secpar\}_{\secpar \in \NN}$ be a family of polynomial-size circuits, a [[uniform-and-non-uniform-adversaries#non-uniform-adversaries|non-uniform adversary]], with $\calA_\secpar$ playing the [[#Pseudorandomness|pseudorandomness]] game $\Game^{\mathrm{prg}}_{\PRG,\calA}(\secpar)$. $\PRG$ is **pseudorandom against non-uniform adversaries** if for every such family $\calA$, $\Adv^{\mathrm{prg}}_{\PRG,\calA}(\secpar)$ is negligible. Security against all non-uniform adversaries implies security against all uniform ones ([[non-uniform-prg-to-prg|Non-uniform PRG ⇒ PRG]]) — standard.

# Variations

## Keyed PRG

A **keyed PRG** is a pair of efficient algorithms $(\Gen, \Eval)$ where $\Gen(1^\secpar) \to k$ samples a public key and $\Eval(k, s) \to r$ deterministically maps a seed $s \in \calS_k$ to $r \in \calR_k$, with $|\calR_k| \ge 2|\calS_k|$. This models a PRG whose parameters (seed length, output length) are determined by a key generation algorithm. Security is the game above with $k \gets \Gen(1^\secpar)$, $s \getsr \calS_k$, $r_0 = \Eval(k, s)$ and $r_1 \getsr \calR_k$, where the adversary receives $(k, r_b)$.

## Trapdoor pseudorandom generators

A **trapdoor PRG** is a tuple $G$ of efficient
algorithms $(\Gen, \Eval, \Invert)$ such that

- $\Gen(1^{\secpar}) \to \td,$ takes a security parameter $\secpar$
  and outputs a trapdoor $\td \in \calT$,
- $\Eval(\td,k) \to r,$ takes a trapdoor $\td \in \calT$ and a key $k \getsr \calK$,
  sampled fresh by the caller on each evaluation, and outputs a value $r \in \calR$,
- $\Invert(\td,r) \to b,$ takes as input a trapdoor $\td \in \calT$ and a value
  $r \in \calR$ and outputs a bit $b \in \bits$ indicating whether the value
  was generated pseudorandomly or not.

A trapdoor PRG is **pseudorandom** if for all efficient $\calA$,
$\left|\Pr\!\left[\calA^{\calO_{\td}}(1^\secpar) = 1\right] - \Pr\!\left[\calA^{R}(1^\secpar) = 1\right]\right|$
is negligible, where $\td \gets \Gen(1^\secpar)$, each query to $\calO_{\td}$
samples a fresh $k \getsr \calK$ and returns $\Eval(\td,k)$, and each query to
$R$ returns a fresh uniform $r \getsr \calR$. As an object, a trapdoor PRG denotes a pseudorandom $(\Gen, \Eval, \Invert)$ that is $(1-\varepsilon)$-complete and $(1-\delta)$-sound for negligible functions $\varepsilon(\secpar)$, $\delta(\secpar)$:

- $(1-\varepsilon)$-**complete**: for all $\secpar \in \NN,$
  $$
      \Pr\!\left[\Invert(\td, \Eval(\td,k)) = 1 : \td \gets \Gen(1^{\secpar}),\ k \getsr \calK\right] \ge 1 - \varepsilon,
  $$
- $(1-\delta)$-**sound**: for all $\secpar \in \NN,$
  $$
      \Pr\!\left[\Invert(\td,r) = 0 : \td \gets \Gen(1^{\secpar}),\ r \getsr \calR\right] \ge 1 - \delta.
  $$

Every [[pseudorandom-error-correcting-code#zero-bit-prc|zero-bit PRC]] is a trapdoor PRG whose completeness is robust to noise ([[zero-bit-prc-to-trapdoor-pseudorandom-generators|Zero-bit PRC ⇒ Trapdoor pseudorandom generators]]) — folklore; [[CG24 - Pseudorandom Error-Correcting Codes|CG24]] for the PRC definition.

## Hitting-set generators against co-nondeterministic circuits

A co-nondeterministic circuit $C$ is given by a circuit $C'(y, z)$, and $C$ accepts $y$ iff $C'(y, z) = 1$ for every $z$. A **hitting-set generator against co-nondeterministic circuits** is a family $G_m : \bits^{O(\log m)} \to \bits^m$, computable in time $\poly(m)$, such that for every $m$, every co-nondeterministic circuit $C$ of size $m$ on $m$ input bits that accepts at least half of $\bits^m$ accepts $G_m(s)$ for some seed $s$; equivalently, every nondeterministic circuit of size $m$ that rejects at least half of $\bits^m$ rejects some $G_m(s)$ — [[BOV03 - Derandomization in Cryptography|BOV03]]. With logarithmic seed length all seeds can be enumerated in polynomial time, so such a generator is a derandomization assumption rather than a cryptographic generator — standard. One exists if $\mathbf{E} = \mathbf{DTIME}(2^{O(n)})$ has a function of nondeterministic circuit complexity $2^{\Omega(n)}$ — [[MV99 - Derandomizing Arthur-Merlin Games using Hitting Sets|MV99]], [[BOV03 - Derandomization in Cryptography|BOV03]].

# Other results

- A length-doubling PRG implies [[pseudorandom-function#compression-function-prfs|compression-function PRFs]], hence [[pseudorandom-function|PRF]]s, via the GGM binary-tree construction ([[prg-to-prf-ggm86|PRG ⇒ Compression-function PRF (GGM)]]) — [[GGM86 - How to construct random functions|GGM86]]
- The cipher $\Enc(k, m) := \PRG(k) \oplus m$ is one-time secure for messages longer than its key but, being deterministic, not CPA-secure ([[prg-to-long-message-ske|PRG ⇒ One-time SKE for messages longer than the key]]); CPA-secure [[symmetric-key-encryption|SKE]] follows via [[prg-to-prf-ggm86|PRG ⇒ Compression-function PRF (GGM)]], [[compression-function-prf-to-length-preserving-prf|Compression-function PRF ⇒ Length-preserving PRF]] and [[prf-to-ske|Length-preserving PRF ⇒ CPA-secure SKE]] — folklore. A [[leakage-resilient-stream-cipher#syntax|stream cipher]] produces such a pad block by block from an evolving state.

<!-- BEGIN GENERATED participates-in a7be76b4b666 -->

## Participates in

**Builds on Pseudorandom generator**

- [[ideal-ot-and-prg-to-uc-mpc-ips08|Ideal OT + PRG ⇒ UC MPC (IPS)]]
- [[non-uniform-prg-to-prg|Non-uniform PRG ⇒ PRG]] (via [[pseudorandom-generator#security-against-non-uniform-adversaries|Security against non-uniform adversaries]])
- [[prg-to-com-naor91|PRG ⇒ COM]]
- [[prg-to-dpf-gi14|PRG ⇒ DPF]]
- [[prg-to-hash-function|PRG ⇒ OWF]]
- [[prg-to-leakage-resilient-stream-cipher-dp08|PRG ⇒ Leakage-resilient stream cipher]] (via [[pseudorandom-generator#security-against-non-uniform-adversaries|Security against non-uniform adversaries]])
- [[prg-to-long-message-ske|PRG ⇒ One-time SKE for messages longer than the key]]
- [[prg-to-np-average-case-hardness|PRG ⇒ Average-case hardness of NP]]
- [[prg-to-prf-ggm86|PRG ⇒ Compression-function PRF (GGM)]]
- [[prg-to-puncturable-prf-bw13|PRG ⇒ puncturable PRF]]
- [[witness-encryption-and-prg-to-pke-ggsw13|WE + PRG ⇒ PKE (GGSW)]]
- [[zap-and-co-nondeterministic-hsg-to-non-interactive-zap-bov03|Zap + HSG ⇒ Non-interactive zaps (BOV)]] (via [[pseudorandom-generator#hitting-set-generators-against-co-nondeterministic-circuits|Hitting-set generators against co-nondeterministic circuits]])

**Produces Pseudorandom generator**

- [[dlog-to-prg-bm84|DLOG ⇒ PRG]]
- [[factoring-with-known-factor-structure-to-prg|Factoring with known factor structure ⇒ PRG]]
- [[lpn-constant-noise-to-prg-bfkl93|Constant-noise LPN ⇒ PRG]]
- [[non-uniform-prg-to-prg|Non-uniform PRG ⇒ PRG]]
- [[owf-to-prg-hill99|OWF ⇒ PRG]]
- [[owp-to-prg-yao82a-gl89|OWP ⇒ PRG (Blum–Micali–Yao)]]
- [[qr-to-prg-bbs86|QR ⇒ PRG (Blum–Blum–Shub)]]
- [[subset-sum-to-prg-in96|Subset sum at constant density below one ⇒ PRG]]
- [[syndrome-decoding-to-prg-fs96|SD at the FS96 parameters ⇒ PRG]]
- [[zero-bit-prc-to-trapdoor-pseudorandom-generators|Zero-bit PRC ⇒ Trapdoor pseudorandom generators]] (via [[pseudorandom-generator#trapdoor-pseudorandom-generators|Trapdoor pseudorandom generators]])

<!-- END GENERATED participates-in -->
