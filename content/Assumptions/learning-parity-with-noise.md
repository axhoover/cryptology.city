---
type: assumption
status: draft
aliases:
  - LPN
  - Learning parity with noise
title: Learning parity with noise
id: lpn
variants:
  sparse-lpn: "#sparse-learning-parity-with-noise"
  lpn-low-noise: "#low-noise-lpn"
  subexponential-lpn: "#subexponential-lpn"
  subexponential-lpn-above-half: "#subexponential-lpn-with-exponent-above-12"
  subexponential-lpn-fp: "#sub-exponential-lpn-over-large-fields"
  subexponential-lpn-inverse-polynomial-noise: "#subexponential-lpn-at-inverse-polynomial-noise"
  polylog-dimension-lpn: "#polylogarithmic-dimension-lpn"
  lpn-mid-noise: "#mid-noise-lpn"
  ring-lpn: "#ring-lpn"
  lpn-constant-noise: "#constant-noise-lpn"
  lpn-high-noise: "#high-noise-lpn"
formal:
  - theorem: CityLPN.piling_up
    prove2me: 345b8723-5c8d-599b-af4d-e662a9d7e914
  - theorem: CityLPN.bkw_step
    prove2me: 735837d9-1e54-5c9e-8709-b2812cfe03e7
  - theorem: CityLPN.majority_chernoff
    prove2me: efb2726d-62ef-5ecc-9844-ebf41a1684c2
---

# Learning parity with noise

The _learning parity with noise (LPN)_ assumption states that noisy random linear equations over $\FF_2$, $(\mathbf{A}, \mathbf{A}\mathbf{s}+\mathbf{e})$ with Bernoulli noise $\mathbf{e}$, are indistinguishable from uniform. It can be viewed as [[learning-with-errors|LWE]] specialized to the binary field.

## Assumption

For a dimension $k = k(\secpar)$ polynomially related to $\secpar$, noise rate $\varepsilon = \varepsilon(k)$ with $0 < \varepsilon < 1/2$ and $1/2 - \varepsilon(k) \ge 1/p(k)$ for a polynomial $p$, and sample count $m \in \poly(\secpar)$, the LPN game asks an adversary to distinguish a noisy linear system $(\mathbf{A}, \mathbf{As}+\mathbf{e})$ from a uniformly random pair. The bound on $1/2 - \varepsilon$ excludes noise rates such as $1/2 - 2^{-k}$, at which $m$ samples are within statistical distance $m \cdot 2^{-k}$ of uniform and LPN would hold unconditionally — standard.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{lpn}}_{k,\varepsilon,m,\calA}(\secpar)$}
\begin{algorithmic}
\State $\mathbf{A} \getsr \FF_2^{m \times k}$
\State $\mathbf{s} \getsr \FF_2^k$; $\mathbf{e} \getsr \mathrm{Ber}(\varepsilon)^m$
\State $b \getsr \bits$
\State $\mathbf{v}_0 := \mathbf{A} \cdot \mathbf{s} + \mathbf{e}$
\State $\mathbf{v}_1 \getsr \FF_2^m$
\State $b' \gets \calA(1^\secpar, \mathbf{A}, \mathbf{v}_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

**$(k,\varepsilon)$-LPN is hard** if for all efficient $\calA$ and all polynomials $m = m(\secpar)$,

$$
\Adv^{\mathrm{lpn}}_{k,\varepsilon,m,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{lpn}}_{k,\varepsilon,m,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

LPN is naturally stated over $\FF_2$. However, it generalizes to any finite field $\FF_q$: replace $\FF_2$ with $\FF_q$ throughout, and let each noise coordinate $e_i$ be zero with probability $1-\varepsilon$ and uniformly random in $\FF_q \setminus \{0\}$ with probability $\varepsilon$.

### Noise Level

Depending on $\varepsilon$ relative to $k$, $(k,\varepsilon)$-LPN has several regimes, which imply different results. The regimes below are ordered from weakest to strongest assumption: hardness at lower noise implies hardness at higher noise — folklore.

- [[noise-level-to-noise-level|Low-noise LPN ⇒ Mid-noise LPN]]
- [[lpn-mid-noise-to-lpn-high-noise|Mid-noise LPN ⇒ High-noise LPN]]
- [[lpn-high-noise-to-lpn-constant-noise|High-noise LPN ⇒ Constant-noise LPN]]

#### Constant-noise LPN

$(k, \varepsilon)$-LPN is hard for some constant $\varepsilon \in (0, 1/2)$.

#### High-noise LPN

$(k, k^{-\gamma})$-LPN is hard for some constant $0 < \gamma < 1/2$.

#### Mid-noise LPN

$(k, k^{-\gamma})$-LPN is hard for some constant $1/2 \le \gamma < 1$. Since $k^{-\gamma} \le k^{-1/2}$ and hardness is monotone in the noise rate, this is equivalent to hardness of $(k, k^{-1/2})$-LPN — folklore.

#### Low-noise LPN

$(k, \log^c(k)/k)$-LPN is hard for efficient adversaries for every constant $c > 1$.

At $\varepsilon = O(\log(k)/k)$, [[#Attacks|Gaussian elimination]] recovers $\mathbf{s}$ in polynomial time — standard.

The trapdoor hash function of AMR25 assumes $(k,\varepsilon)$-LPN hard, against efficient adversaries as defined above, at noise rate $\varepsilon = \Theta(\log^{1+\beta}(k)/k)$ for a constant $\beta \in (0,1)$ — [[AMR25 - Trapdoor Hash Functions and PIR from Low-Noise LPN|AMR25]]. At this rate [[#Attacks|Gaussian elimination]] recovers $\mathbf{s}$ in time $\poly(k) \cdot (1-\varepsilon)^{-k} = 2^{O(\log^{1+\beta} k)}$, so the assumption fails against adversaries of size $2^{C \log^{1+\beta} k}$ for a large enough constant $C$; this quasi-polynomial ceiling on attainable security is not part of the premise — standard.

### Subexponential LPN

For a function $T = T(k)$, $(k,\varepsilon)$-LPN is **$T$-hard** if for all sufficiently large $k$, every adversary running in time at most $T$, given any number $m \le T$ of samples, has advantage at most $1/T$ in the game above. **Subexponential LPN** holds if there are a constant $\varepsilon \in (0, 1/2)$ and a function $f(k) = \omega(\sqrt{k})$ such that $(k,\varepsilon)$-LPN is $2^{f(k)}$-hard. Constant-noise LPN with this hardness, $2^{\omega(n^{1/2})}$ for secret size $n$, gives IND-CCA PKE and OT — [[YZ16 - Cryptography with Auxiliary Input and Trapdoor from Constant-Noise LPN|YZ16]].

[[YZW+19 - Collision Resistant Hashing from Sub-exponential Learning Parity with Noise|YZW+19]] assume the stronger [exponent above 1/2](learning-parity-with-noise#subexponential-lpn-with-exponent-above-12), [[CG24 - Pseudorandom Error-Correcting Codes|CG24]] the weaker [[#Polylogarithmic-dimension LPN|polylogarithmic-dimension LPN]], and [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]] [[#Sub-exponential LPN over large fields|sub-exponential LPN over large fields]].

The standard assumption bounds only polynomial-time adversaries.

#### Subexponential LPN with exponent above 1/2

There are constants $\varepsilon \in (0, 1/2)$ and $\delta > 0$ such that $(k,\varepsilon)$-LPN is $2^{k^{1/2+\delta}}$-hard — [[YZW+19 - Collision Resistant Hashing from Sub-exponential Learning Parity with Noise|YZW+19]]. It implies subexponential LPN, with $f(k) = k^{1/2+\delta}$ ([[subexponential-lpn-above-half-to-subexponential-lpn|Subexponential LPN with exponent above 1/2 ⇒ Subexponential LPN]]) — folklore.

#### Polylogarithmic-dimension LPN

For a constant $\eta \in (0, 1/2)$ and a function $g : \NN \to \NN$, the $\mathrm{LPN}_{g,\eta}$ assumption states that for every $n \in \NN$ and every polynomial-time adversary $\calA$,

$$
\left|\Pr\!\left[\calA(\mathbf{A}, \mathbf{A}\mathbf{s} + \mathbf{e}) = 1\right] - \Pr\!\left[\calA(\mathbf{A}, \mathbf{u}) = 1\right]\right| \le \negl(n),
$$

over $\mathbf{A} \getsr \FF_2^{n \times g(n)}$, $\mathbf{s} \getsr \FF_2^{g(n)}$, $\mathbf{e} \gets \mathrm{Ber}(\eta)^n$ and $\mathbf{u} \getsr \FF_2^n$: the secret has dimension $g(n)$, and the number $n$ of samples is the security parameter. **Polylogarithmic-dimension LPN** is the assumption that there is a constant $\eta \in (0, 1/2)$ such that $\mathrm{LPN}_{g,\eta}$ holds for every function $g(n) = \Omega(\log^2 n)$ — [[CG24 - Pseudorandom Error-Correcting Codes|CG24]], Assumptions 1 and 2. At secret dimension $k = g(n) = \Theta(\log^2 n)$ the adversary has $n = 2^{\Theta(\sqrt{k})}$ samples and time $2^{O(\sqrt{k})}$, which is the sense of the $2^{O(\sqrt{n})}$-hardness of LPN, for secret dimension $n$, in CG24's abstract — standard. It implies pseudorandom error-correcting codes ([[subexponential-lpn-to-prc-cg24|Subexponential LPN ⇒ PRC]]) — [[CG24 - Pseudorandom Error-Correcting Codes|CG24]].

#### Sub-exponential LPN over large fields

There is a constant $\delta \in (0, 1)$ with the following property. Take any $\PPT$ sampler $S(1^\secpar)$ of $\secpar$-bit primes $p$, any polynomial $\ell = \ell(\secpar) \ge \secpar$, and any polynomial $m = m(\secpar)$. Then there is a constant $c > 0$ such that, for all sufficiently large $\secpar$, every adversary of size at most $2^{\secpar^c}$ has advantage at most $2^{-\secpar^c}$ against LPN over $\FF_p$, in the field generalization above, with dimension $\ell$, $m$ samples and noise rate $\ell^{-\delta}$, even when given $p$ and the coins of $S$ — [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]] (arXiv v1, Theorem 5.5 with Definitions 2.1 and 2.3). The coins of $S$ let a reduction that receives an instance rebuild whatever $S$ sampled along with $p$, such as a bilinear group of order $p$.

The noise distribution $D_r(p)$ of [[JLS21 - Indistinguishability obfuscation from well-founded assumptions|JLS21]], which is $0$ with probability $1 - r$ and uniform in $\ZZ_p$, $0$ included, with probability $r$, is within statistical distance $r/p$ of the noise above at rate $r$ in each coordinate, so $m$ samples change by at most $m r / p = 2^{-\Omega(\secpar)}$ — standard.

#### Subexponential LPN at inverse-polynomial noise

There are constants $\delta \in (0, 1)$ and $\varepsilon > 0$ such that for every constant $C$ and all sufficiently large $k$, every circuit of size at most $2^{k^\varepsilon}$ has advantage at most $2^{-k^\varepsilon}$ in the game above against $(k, k^{-\delta})$-LPN with $m = k^C$ samples — [[Cla26b - Obfuscation from LPN Alone|Cla26b]], Theorem 1.1, which fixes $C$ as a function of $\delta$. The best known attacks take time $2^{O(k^{1-\delta})}$, so the assumption is believed for every $\varepsilon < 1 - \delta$ — [[Cla26b - Obfuscation from LPN Alone|Cla26b]]. Neither this variant nor [[#Subexponential LPN|subexponential LPN]] implies the other by definition: the noise here is lower, and the hardness exponent may be smaller. It gives [[indistinguishability-obfuscation#io-with-negligible-correctness-error|iO with negligible correctness error]] ([[subexponential-lpn-inverse-polynomial-noise-to-negligible-error-io-cla26b|Subexponential LPN at inverse-polynomial noise ⇒ negligible-error iO]]) — [[Cla26b - Obfuscation from LPN Alone|Cla26b]].

## Known Results

- [[noise-level-to-pke-ale03|Mid-noise LPN ⇒ PKE]]
- [[noise-level-to-hash-function-blvw19|Low-noise LPN ⇒ CRHF]]
- [[lpn-to-secret-key-pir-sk-pir-cimr25|High-noise LPN ⇒ Secret-Key PIR (SK-PIR)]]
- [[subexponential-lpn-to-pke-yz16|Subexponential LPN ⇒ IND-CCA PKE]]
- [[lpn-mid-noise-to-pke-cca2-security-kmp14|Mid-noise LPN ⇒ IND-CCA PKE]]
- [[lpn-low-noise-and-ddh-to-nizk-argument-for-np-bkm20|Low-noise LPN + DDH ⇒ NIZK argument for NP]]
- [[subexponential-lpn-to-ot-yz16|Subexponential LPN ⇒ OT]]
- [[subexponential-lpn-to-crhf-yzw-19|Subexponential LPN ⇒ CRHF]]
- [[subexponential-lpn-to-prc-cg24|Polylogarithmic-dimension LPN ⇒ PRC]]
- [[lwe-to-zero-bit-prc-cg24|Polylogarithmic-dimension LPN ⇒ Substitution-robust zero-bit PRC]]

# Variations

## Sparse Learning Parity with Noise

Sparse LPN replaces the uniformly random matrix $\mathbf{A}$ with one whose rows are $d$-sparse: each row is sampled uniformly from all binary vectors of Hamming weight exactly $d$. The secret and noise distributions are unchanged.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{slpn}}_{k,\varepsilon,m,d,\calA}(\secpar)$}
\begin{algorithmic}
\State $\mathbf{A} \getsr \FF_2^{m \times k}$ with each row sampled uniformly from weight-$d$ vectors
\State $\mathbf{s} \getsr \FF_2^k$; $\mathbf{e} \getsr \mathrm{Ber}(\varepsilon)^m$
\State $b \getsr \bits$
\State $\mathbf{v}_0 := \mathbf{A} \cdot \mathbf{s} + \mathbf{e}$
\State $\mathbf{v}_1 \getsr \FF_2^m$
\State $b' \gets \calA(1^\secpar, \mathbf{A}, \mathbf{v}_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

**$(k,\varepsilon,d)$-Sparse LPN is hard** if for all efficient $\calA$ and all polynomials $m = m(\secpar)$,

$$
\Adv^{\mathrm{slpn}}_{k,\varepsilon,m,d,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{slpn}}_{k,\varepsilon,m,d,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

Sparse LPN yields, in the random-oracle model, pseudorandom correlation functions and hence [[pseudorandom-correlation-generator|pseudorandom correlation generators]] for VOLE and OT correlations — [[BCM+25 - Fast Pseudorandom Correlation Functions from Sparse LPN|BCM+25]].

### Known results

- [[sparse-learning-parity-with-noise-to-pseudorandom-correlation-generators-pcg|Sparse LPN ⇒ PCG]]
- [[partially-homomorphic-encryption-phe-and-sparse-learning-parity-with-noise-to-somewhat-homomorphic-encryption-she-chkv25|Additively homomorphic encryption + Sparse LPN ⇒ SHE]]
- [[ddh-and-sparse-learning-parity-with-noise-to-somewhat-homomorphic-encryption-she-chkv25|DDH + Sparse Learning Parity with Noise ⇒ Somewhat homomorphic encryption (SHE)]]
- [[noisy-k-lin-over-expanders|Noisy k-LIN over expanders]], a worst-case-support analogue over $\FF_p$ with $p = n^{\Omega(1)}$ and advantage bounded by $1/4$ rather than an instance of this page's Sparse LPN, together with [[planted-clique|planted clique]] gives PKE ([[noisy-k-lin-and-pc-to-pke-ghjs25|Noisy k-LIN + PC ⇒ PKE]]) — [[GHJS25 - Public-Key Encryption from Planted Clique and Noisy k-LIN Over Expanders|GHJS25]]

## Ring-LPN

Ring-LPN replaces the matrix $\mathbf{A} \in \FF_2^{m \times k}$ with multiplication by a random element of $R = \FF_2[x]/(f(x))$ for a fixed polynomial $f$ of degree $k$. For a secret $s \getsr R$, it asks to distinguish samples $(a, a \cdot s + e)$, with fresh $a \getsr R$ and noise $e \in R$ whose coefficients are drawn independently from $\mathrm{Ber}(\varepsilon)$, from uniform samples over $R^2$ — [[HKLPP12 - Lapin An Efficient Authentication Protocol Based on Ring-LPN|HKLPP12]]. Each ring sample $(a, a \cdot s + e)$ gives $k$ noisy parities of $s$, whose $k \times k$ coefficient matrix (multiplication by $a$ in $R$) is described by the $k$ bits of $a$ rather than the $k^2$ bits of a uniform block of $\mathbf{A}$, and $a \cdot s$ is one polynomial multiplication — standard.

Ring-LPN over $\FF_2[x]/(f(x))$ yields Lapin, a two-round symmetric-key authentication protocol secure against active attacks — [[HKLPP12 - Lapin An Efficient Authentication Protocol Based on Ring-LPN|HKLPP12]].

### Sparse Ring-LPN

For a prime $p$, a polynomial $F \in \ZZ_p[X]$, $R_p = \ZZ_p[X]/(F(X))$, and a weight $t$, Sparse Ring-LPN asks to distinguish $(a, a e + f)$ from $(a, u)$ for uniform $a, u \in R_p$ and $t$-sparse $e, f \in R_p$ — [[BCG+20 - Efficient Pseudorandom Correlation Generators from Ring-LPN|BCG+20]].

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{srlpn}}_{p,F,t,\calA}(\secpar)$}
\begin{algorithmic}
\State $a \getsr R_p$; $b \getsr \bits$
\State $e, f \gets$ $t$-sparse elements of $R_p$
\State $v_0 := a e + f$
\State $v_1 \getsr R_p$
\State $b' \gets \calA(1^\secpar, a, v_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

TODO: state the hardness notion from the R-LPN definition of [[BCG+20 - Efficient Pseudorandom Correlation Generators from Ring-LPN|BCG+20]], then register it as a variant and restore BCG+20's PCG theorem as a reduction. The definition must fix $N = \deg F$ as a polynomially bounded function of $\secpar$; a prime $p = p(\secpar) \ge N$ with $F$ splitting into $N$ distinct linear factors modulo $p$; the weight $t(\secpar)$ and the noise distribution (exact weight $t$, or regular); the regime of $t$ against $N$, since the PCG seeds, of size $O(t^2 \log N)$, must be sublinear in $N$, and $t$ near $N/2$ makes $(a, ae + f)$ statistically close to uniform; and whether hardness is assumed for every such family or for one that [[BCG+20 - Efficient Pseudorandom Correlation Generators from Ring-LPN|BCG+20]] fix.

Sparse Ring-LPN yields pseudorandom correlation generators for OLE and authenticated multiplication triples over large fields — [[BCG+20 - Efficient Pseudorandom Correlation Generators from Ring-LPN|BCG+20]].

# Attacks

- **Gaussian elimination.** Solving $\mathbf{A}'\mathbf{s}' = \mathbf{v}'$ on $k$ fresh samples with invertible $\mathbf{A}'$ returns $\mathbf{s}$ whenever their $k$ noise bits are all $0$, which happens with probability $(1-\varepsilon)^k$; repeating and testing each candidate on further samples recovers $\mathbf{s}$ in time and samples $\poly(k) \cdot (1-\varepsilon)^{-k}$. This is polynomial for $\varepsilon = O(\log(k)/k)$, quasi-polynomial in the [[#Low-noise LPN|low-noise regime]], and $e^{O(\sqrt{k})}$ at $\varepsilon = 1/\sqrt{k}$ — standard.
- **BKW.** For every constant noise rate $\varepsilon < 1/2$, the Blum–Kalai–Wasserman algorithm recovers $\mathbf{s}$ in time $2^{O(k/\log k)}$ from $2^{O(k/\log k)}$ samples — [[BKW03 - Noise-Tolerant Learning, the Parity Problem, and the Statistical Query Model|BKW03]]. It adds pairs of samples that agree on a block of coordinates, zeroing the block at the cost of squaring the noise bias, until only the last block is nonzero; the samples that are then a unit vector reveal the corresponding bit of $\mathbf{s}$ by majority vote — [[BKW03 - Noise-Tolerant Learning, the Parity Problem, and the Statistical Query Model|BKW03]].
- **Fewer samples.** At constant noise rate, with $k^{1+\delta}$ samples for a constant $\delta > 0$, time $2^{O(k/\log\log k)}$ suffices — [[Lyu05 - The Parity Problem in the Presence of Noise, Decoding Random Linear Codes, and the Subset Sum Problem|Lyu05]].
- **Walsh–Hadamard final step.** Keeping every sample in BKW's last stage and recovering the last block of $\mathbf{s}$ with a fast Walsh–Hadamard transform reduces the number of samples needed; applied to the parameters of the HB+ authentication protocol, this gives an attack with work factor $2^{52}$ — [[LF06 - An Improved LPN Algorithm|LF06]].
- **Decoding.** $m$ samples are a decoding instance for a random binary $[m, k]$ code under Bernoulli noise, so the information-set-decoding attacks on [[syndrome-decoding|syndrome decoding]] apply — standard.

<!-- BEGIN GENERATED participates-in bb670a1cc9cc -->

## Participates in

**Builds on Learning parity with noise**

- [[ddh-and-sparse-learning-parity-with-noise-to-somewhat-homomorphic-encryption-she-chkv25|DDH + Sparse Learning Parity with Noise ⇒ Somewhat homomorphic encryption (SHE)]] (via [[learning-parity-with-noise#sparse-learning-parity-with-noise|Sparse Learning Parity with Noise]])
- [[goppa-code-indistinguishability-and-lpn-and-strong-one-time-signature-to-pke-cca2-security-ddmn12|Goppa code indistinguishability + LPN + strong OTS ⇒ CCA-secure PKE]]
- [[lpn-constant-noise-to-prg-bfkl93|Constant-noise LPN ⇒ PRG]] (via [[learning-parity-with-noise#constant-noise-lpn|Constant-noise LPN]])
- [[lpn-high-noise-to-lpn-constant-noise|High-noise LPN ⇒ Constant-noise LPN]] (via [[learning-parity-with-noise#high-noise-lpn|High-noise LPN]])
- [[lpn-high-noise-to-perfectly-correct-pke-cpa-security-cla26e|High-noise LPN ⇒ Perfectly correct PKE]] (via [[learning-parity-with-noise#high-noise-lpn|High-noise LPN]])
- [[lpn-high-noise-to-small-modulus-lwe-cla26f|High-noise LPN ⇒ LWE with a small power-of-two modulus]] (via [[learning-parity-with-noise#high-noise-lpn|High-noise LPN]])
- [[lpn-low-noise-and-ddh-to-nizk-argument-for-np-bkm20|Low-noise LPN + DDH ⇒ NIZK argument for NP]] (via [[learning-parity-with-noise#low-noise-lpn|Low-noise LPN]])
- [[lpn-mid-noise-to-lpn-high-noise|Mid-noise LPN ⇒ High-noise LPN]] (via [[learning-parity-with-noise#mid-noise-lpn|Mid-noise LPN]])
- [[lpn-mid-noise-to-pke-cca2-security-kmp14|Mid-noise LPN ⇒ IND-CCA PKE]] (via [[learning-parity-with-noise#mid-noise-lpn|Mid-noise LPN]])
- [[lpn-to-secret-key-pir-sk-pir-cimr25|High-noise LPN ⇒ Secret-Key PIR (SK-PIR)]] (via [[learning-parity-with-noise#high-noise-lpn|High-noise LPN]])
- [[lwe-to-zero-bit-prc-cg24|Polylogarithmic-dimension LPN ⇒ Substitution-robust zero-bit PRC]] (via [[learning-parity-with-noise#polylogarithmic-dimension-lpn|Polylogarithmic-dimension LPN]])
- [[noise-level-to-hash-function-blvw19|Low-noise LPN ⇒ CRHF]] (via [[learning-parity-with-noise#low-noise-lpn|Low-noise LPN]])
- [[noise-level-to-noise-level|Low-noise LPN ⇒ Mid-noise LPN]] (via [[learning-parity-with-noise#low-noise-lpn|Low-noise LPN]])
- [[noise-level-to-pke-ale03|Mid-noise LPN ⇒ PKE]] (via [[learning-parity-with-noise#mid-noise-lpn|Mid-noise LPN]])
- [[partially-homomorphic-encryption-phe-and-sparse-learning-parity-with-noise-to-somewhat-homomorphic-encryption-she-chkv25|Additively homomorphic encryption + Sparse LPN ⇒ SHE]] (via [[learning-parity-with-noise#sparse-learning-parity-with-noise|Sparse Learning Parity with Noise]])
- [[sparse-learning-parity-with-noise-to-pseudorandom-correlation-generators-pcg|Sparse Learning Parity with Noise ⇒ Pseudorandom correlation generators (PCG)]] (via [[learning-parity-with-noise#sparse-learning-parity-with-noise|Sparse Learning Parity with Noise]])
- [[sparse-lpn-to-leveled-fully-homomorphic-encryption-cla26d|Sparse LPN ⇒ Leveled FHE]] (via [[learning-parity-with-noise#sparse-learning-parity-with-noise|Sparse Learning Parity with Noise]])
- [[sparse-lpn-to-pke-cca2-security-cla26c|Sparse LPN ⇒ IND-CCA PKE (constant noise)]] (via [[learning-parity-with-noise#sparse-learning-parity-with-noise|Sparse Learning Parity with Noise]])
- [[subexponential-lpn-above-half-to-subexponential-lpn|Subexponential LPN with exponent above 1/2 ⇒ Subexponential LPN]] (via [[learning-parity-with-noise#subexponential-lpn-with-exponent-above-12|Subexponential LPN with exponent above 1/2]])
- [[subexponential-lpn-inverse-polynomial-noise-to-negligible-error-io-cla26b|Subexponential LPN at inverse-polynomial noise ⇒ negligible-error iO]] (via [[learning-parity-with-noise#subexponential-lpn-at-inverse-polynomial-noise|Subexponential LPN at inverse-polynomial noise]])
- [[subexponential-lpn-to-crhf-yzw-19|Subexponential LPN ⇒ CRHF]] (via [[learning-parity-with-noise#subexponential-lpn-with-exponent-above-12|Subexponential LPN with exponent above 1/2]])
- [[subexponential-lpn-to-ot-yz16|Subexponential LPN ⇒ OT]] (via [[learning-parity-with-noise#subexponential-lpn|Subexponential LPN]])
- [[subexponential-lpn-to-pke-yz16|Subexponential LPN ⇒ IND-CCA PKE]] (via [[learning-parity-with-noise#subexponential-lpn|Subexponential LPN]])
- [[subexponential-lpn-to-polylog-dimension-lpn|Subexponential LPN ⇒ Polylogarithmic-dimension LPN]] (via [[learning-parity-with-noise#subexponential-lpn|Subexponential LPN]])
- [[subexponential-lpn-to-prc-cg24|Polylogarithmic-dimension LPN ⇒ PRC]] (via [[learning-parity-with-noise#polylogarithmic-dimension-lpn|Polylogarithmic-dimension LPN]])

**Produces Learning parity with noise**

- [[lpn-high-noise-to-lpn-constant-noise|High-noise LPN ⇒ Constant-noise LPN]] (via [[learning-parity-with-noise#constant-noise-lpn|Constant-noise LPN]])
- [[lpn-mid-noise-to-lpn-high-noise|Mid-noise LPN ⇒ High-noise LPN]] (via [[learning-parity-with-noise#high-noise-lpn|High-noise LPN]])
- [[noise-level-to-noise-level|Low-noise LPN ⇒ Mid-noise LPN]] (via [[learning-parity-with-noise#mid-noise-lpn|Mid-noise LPN]])
- [[subexponential-lpn-above-half-to-subexponential-lpn|Subexponential LPN with exponent above 1/2 ⇒ Subexponential LPN]] (via [[learning-parity-with-noise#subexponential-lpn|Subexponential LPN]])
- [[subexponential-lpn-to-polylog-dimension-lpn|Subexponential LPN ⇒ Polylogarithmic-dimension LPN]] (via [[learning-parity-with-noise#polylogarithmic-dimension-lpn|Polylogarithmic-dimension LPN]])

<!-- END GENERATED participates-in -->
