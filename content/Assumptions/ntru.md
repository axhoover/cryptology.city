---
type: assumption
status: draft
aliases:
  - NTRU
title: NTRU
id: ntru
variants:
  ntru-ow-cpa: "#one-wayness-of-ntru-encryption"
  ntru-hrss-ow-cpa: "#one-wayness-of-ntru-hrss"
formal:
  - theorem: CityNTRU.ntru_rlwe_secure
    prove2me: e54c490f-1a05-5e78-854d-c5b7d4eafeec
  - theorem: CityNTRU.ntru_lattice
    prove2me: 9cb06653-cc4c-5f1a-af34-284d23b904d0
  - theorem: CityNTRU.short_vector_decrypts
    prove2me: 6892071d-dc94-5443-a32e-64d05339cb3a
  - theorem: CityNTRU.eval_one_leak
    prove2me: 5c70885a-1331-52f2-a288-47854fc6dfb2
  - theorem: CityNTRU.fone_correct
    prove2me: bd5038ce-34a3-5515-bef0-0759ec9bc0d9
---

# NTRU

The _NTRU assumption_ is a lattice-based hardness assumption over polynomial rings, introduced alongside the NTRU public-key cryptosystem ([[ntru-to-pke-hps98|NTRU ⇒ PKE]]) — [[HPS98 - NTRU a ring-based public key cryptosystem|HPS98]]. The public key is a ratio $h = g \cdot f^{-1} \bmod q$ of two ternary polynomials, and hardness asserts that no efficient algorithm finds, from $h$ alone, a ternary pair $(\hat{f}, \hat{g})$ with $\hat{f}$ invertible and $h \cdot \hat{f} \equiv \hat{g} \pmod{q}$.

## Assumption

The assumption is parameterized by a degree $n$, a modulus $q$, a small modulus $p$ (typically $p = 3$) with $\gcd(p, q) = 1$, and the numbers $d_f, d_g$ of nonzero coefficients of the secret polynomials. All arithmetic takes place in the ring $R = \ZZ[x]/(x^n - 1)$, with reductions modulo $q$ taken coefficient-wise into $[-q/2, q/2)$. For integers $d_1, d_2 \ge 0$ with $d_1 + d_2 \le n$, $\calL(d_1, d_2) \subset R$ is the set of polynomials with $d_1$ coefficients equal to $1$, $d_2$ coefficients equal to $-1$ and the rest $0$ — [[HPS98 - NTRU a ring-based public key cryptosystem|HPS98]]; $\calT \subset R$ is the set of polynomials with all coefficients in $\{-1, 0, 1\}$.

**Key generation.** Sample $f$ uniformly from the polynomials in $\calL(d_f, d_f - 1)$ that are invertible modulo both $p$ and $q$, and $g \getsr \calL(d_g, d_g)$. Set

$$h \equiv g \cdot f^{-1} \pmod{q}.$$

The public key is $h$; the private key is $(f, g)$.

### NTRU Problem

Given only $h$, the NTRU problem asks for a pair $(\hat{f}, \hat{g}) \in \calT^2$ with $\hat{f}$ invertible modulo $q$ and $h \cdot \hat{f} \equiv \hat{g} \pmod{q}$; the private key $(f, g)$ is one such pair.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\text{ntru}}_{n,p,q,d_f,d_g,\calA}(\secpar)$}
\begin{algorithmic}
\State $f \getsr \{f \in \calL(d_f, d_f - 1) : f \text{ invertible modulo } p \text{ and } q\}$; $g \getsr \calL(d_g, d_g)$
\State $h \gets g \cdot f^{-1} \bmod q$
\State $(\hat{f}, \hat{g}) \gets \calA(1^\secpar, h)$
\Return $[\hat{f}, \hat{g} \in \calT\ \wedge\ \hat{f}\ \text{invertible modulo}\ q\ \wedge\ h \cdot \hat{f} \equiv \hat{g} \pmod{q}]$
\end{algorithmic}
\end{algorithm}
```

**NTRU is hard** if for some $\poly(\secpar)$-computable functions $n(\secpar), q(\secpar), d_f(\secpar), d_g(\secpar)$ with $n(\secpar), q(\secpar) \le \poly(\secpar)$, $d_f \ge 1$, $2d_f - 1 \le n$ and $2d_g \le n$, and a constant $p \ge 2$ with $\gcd(p, q(\secpar)) = 1$, such that for every $\secpar$ some $f \in \calL(d_f, d_f - 1)$ is invertible modulo $p$ and $q$, for all efficient $\calA$,

$$
\Adv^{\text{ntru}}_{n,p,q,d_f,d_g,\calA}(\secpar) := \Pr\!\left[\Game^{\text{ntru}}_{n,p,q,d_f,d_g,\calA}(\secpar) = 1\right]
$$

is negligible. Requiring $\hat{f}$ to be invertible excludes the pair $(1 + x + \cdots + x^{n-1}, 0)$: $g(1) = 0$ forces $h(1) = 0$, so $h \cdot (1 + x + \cdots + x^{n-1}) = h(1) \cdot (1 + x + \cdots + x^{n-1}) \equiv 0 \pmod{q}$ — standard.

### SIS over NTRU lattices

The _NTRU lattice_ of $h$ is $\Lambda_h = \{(u, v) \in R^2 : u + v \cdot h \equiv 0 \pmod{q}\}$, and SIS over NTRU lattices asks, given $h$, for a nonzero $(u, v) \in \Lambda_h$ whose coefficient vector has Euclidean norm at most $\beta$. The GPV hash-and-sign signatures over NTRU lattices of [[DLP14 - Efficient Identity-Based Encryption over NTRU Lattices|DLP14]], instantiated as Falcon, rest on this problem over $\ZZ[x]/(x^n + 1)$, with $f, g$ drawn from a discrete Gaussian — [[DLP14 - Efficient Identity-Based Encryption over NTRU Lattices|DLP14]], [[FHK+20 - Falcon Fast-Fourier Lattice-based Compact Signatures over NTRU|FHK+20]]. Falcon takes $n$ a power of two and $q = 12289$, and samples each coefficient of $f$ and $g$ from $D_{\ZZ,\sigma_{f,g}}$, with mass proportional to $\exp(-x^2/2\sigma_{f,g}^2)$ and $\sigma_{f,g} = 1.17\sqrt{q/2n}$, starting over until $f$ is invertible modulo $q$, the secret basis has Gram–Schmidt norm at most $1.17\sqrt{q}$, and $F, G$ with $fG - gF = q$ are found. A signature on $m$ is a salt $r$ and a pair $(s_1, s_2)$ with $s_1 + s_2 h \equiv H(r \Vert m) \pmod{q}$ and $\lVert (s_1, s_2) \rVert^2 \le \lfloor (1.1 \cdot \sigma\sqrt{2n})^2 \rfloor$, for $\sigma$ the standard deviation of the signature sampler — [[FHK+20 - Falcon Fast-Fourier Lattice-based Compact Signatures over NTRU|FHK+20]] (Sections 2.3, 2.6, 3.3 and 3.10, Algorithm 5). The Falcon specification proves no security theorem of its own: it says that the random-oracle proof of [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]] under SIS adapts straightforwardly to an "NTRU-SIS" assumption — [[FHK+20 - Falcon Fast-Fourier Lattice-based Compact Signatures over NTRU|FHK+20]] (Section 2.2.1). Over $R = \ZZ[x]/(x^n - 1)$ with the key distribution above the problem is easy for every $\beta \ge \sqrt{n}$: $h(1) = 0$, so $(0, 1 + x + \cdots + x^{n-1}) \in \Lambda_h$ — standard.

TODO — read the GPV-over-NTRU signature theorem of DLP14 (eprint 2014/794): its norm bound $\beta(\secpar)$ for this problem and its other premises (e.g. pseudorandomness of $h$); then encode this problem over $\ZZ[x]/(x^n + 1)$, with $n(\secpar)$ a power of two, $q(\secpar) \le \poly(\secpar)$ and $f, g \gets D_{\ZZ^n,\sigma_{f,g}}$ with $f$ invertible modulo $q$, and record the signature result as a reduction.

### One-wayness of NTRU encryption

NTRU encryption encrypts a message $m \in \calM = \{m \in R : \text{coefficients in } [-(p-1)/2, (p-1)/2]\}$ under $h$ as $c = p \cdot r \cdot h + m \bmod q$ for $r \getsr \calL(d_r, d_r)$; decryption computes $a = f \cdot c \bmod q$ and outputs the element of $\calM$ congruent to $f^{-1} \cdot a$ modulo $p$ — [[HPS98 - NTRU a ring-based public key cryptosystem|HPS98]]. One-wayness asks to recover a uniform $m$ from $(h, c)$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\text{ntru-ow}}_{n,p,q,d_f,d_g,d_r,\calA}(\secpar)$}
\begin{algorithmic}
\State $f \getsr \{f \in \calL(d_f, d_f - 1) : f \text{ invertible modulo } p \text{ and } q\}$; $g \getsr \calL(d_g, d_g)$
\State $h \gets g \cdot f^{-1} \bmod q$
\State $r \getsr \calL(d_r, d_r)$; $m \getsr \calM$
\State $c \gets p \cdot r \cdot h + m \bmod q$
\State $\hat{m} \gets \calA(1^\secpar, h, c)$
\Return $[\hat{m} = m]$
\end{algorithmic}
\end{algorithm}
```

Decryption is **perfectly correct** at $(n, p, q, d_f, d_g, d_r)$ if $\lVert p \cdot r \cdot g + f \cdot m \rVert_\infty < q/2$ for every $f, g$ in the support of key generation, every $r \in \calL(d_r, d_r)$ and every $m \in \calM$, where $\lVert \cdot \rVert_\infty$ is the largest absolute value of a coefficient. Then $f \cdot c \bmod q = p \cdot r \cdot g + f \cdot m$ over $R$, and reducing modulo $p$ and multiplying by $f^{-1} \bmod p$ recovers $m$ ([[ntru-to-pke-hps98|NTRU ⇒ PKE]]).

**NTRU encryption is one-way** if for some $\poly(\secpar)$-computable functions $n(\secpar), q(\secpar), d_f(\secpar), d_g(\secpar), d_r(\secpar)$ and a constant $p$ satisfying the conditions of the [[#NTRU Problem|NTRU problem]], with $2d_r \le n$ and decryption perfectly correct at every $\secpar$, for all efficient $\calA$,

$$
\Adv^{\text{ntru-ow}}_{n,p,q,d_f,d_g,d_r,\calA}(\secpar) := \Pr\!\left[\Game^{\text{ntru-ow}}_{n,p,q,d_f,d_g,d_r,\calA}(\secpar) = 1\right]
$$

is negligible.

## Related results

- [[ring-lwe-to-ntru-ss11|Ring LWE ⇒ PKE (NTRUEncrypt with Gaussian keys)]] over $\ZZ[x]/(x^n+1)$, not the NTRU problem above — [[SS11 - Making NTRU as secure as worst-case problems over ideal lattices|SS11]]
- [[ntru-to-pke-hps98|NTRU ⇒ PKE]]

# Variations

## One-wayness of NTRU-HRSS

NTRU-HRSS is the encryption scheme from which [[HRSS17 - High-Speed Key Encapsulation from NTRU|HRSS17]] build their KEM: [[#One-wayness of NTRU encryption|NTRU encryption]] with $p = 3$, ternary sample spaces of arbitrary weight, decryption modulo $(3, \Phi_n)$, and $q$ fixed by $n$ so that decryption never fails — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Sections 1.1 and 6.1), [[CDH+19 - NTRU Algorithm Specifications and Supporting Documentation|CDH+19]] (Sections 1.1, 1.3.3 and 2.2.4).

The parameters are an odd prime $n$ such that $2$ and $3$ both have order $n - 1$ in $(\ZZ/n)^\times$, a constant $k \ge 1$ (recommended $k = 2$) and $q = 2^{\lceil 7/2 + \log_2 n \rceil}$, with $\Phi_1 = x - 1$ and $\Phi_n = (x^n - 1)/(x - 1)$ — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Sections 1.2–1.4). The conditions on $n$ make $\ZZ[x]/(2, \Phi_n)$ and $\ZZ[x]/(3, \Phi_n)$ fields — [[CDH+19 - NTRU Algorithm Specifications and Supporting Documentation|CDH+19]] (Section 2.2.4) — so a nonzero ternary polynomial of degree at most $n - 2$ is invertible modulo $(3, \Phi_n)$ and modulo $(q, \Phi_n)$. For $a \in \ZZ[x]$, $S_3(a)$ is the ternary polynomial of degree at most $n - 2$ congruent to $a$ modulo $(3, \Phi_n)$ — [[CDH+19 - NTRU Algorithm Specifications and Supporting Documentation|CDH+19]] (Section 1.2).

**Distributions.** $\chi_k$ is the distribution of $v = \sum_{i=0}^{n-2} v_i x^i$ with independent coefficients, each a centred binomial $\sum_{j=1}^{k} (b_j - b'_j)$ of $2k$ uniform bits reduced modulo $3$ into $\{-1, 0, 1\}$; for $k = 2$ a coefficient is $-1, 0, 1$ with probabilities $5/16, 6/16, 5/16$. $\chi_k^+$ is the distribution of $v \gets \chi_k$ with every even-index coefficient negated when $\sum_i v_i v_{i+1} < 0$, so that $\sum_i v_i v_{i+1} \ge 0$. These are the specification's samplers `Sample_T` and `Sample_Tplus`, which take the bits from SHAKE128 on a seed — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Sections 1.8.1, 1.8.2 and 5.1).

**Scheme.** Key generation samples $f \gets \chi_k^+$ and $v \gets \chi_k^+$, sets $g = \Phi_1 \cdot v$ and $h = 3 \cdot g \cdot f_q \bmod (q, x^n - 1)$ for $f_q$ the inverse of $f$ modulo $(q, \Phi_n)$, and keeps $f$ and its inverse $f_p$ modulo $(3, \Phi_n)$ as the private key. Encryption of a message $m$ with randomness $r \gets \chi_k$ outputs $c = r \cdot h + \mathrm{Lift}(m) \bmod (q, x^n - 1)$, where $\mathrm{Lift}(m) = \Phi_1 \cdot S_3(m / \Phi_1)$ with the quotient taken modulo $(3, \Phi_n)$; decryption outputs $S_3(a \cdot f_p)$ for $a = c \cdot f \bmod (q, x^n - 1)$ — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Sections 1.7.1 and 1.10.2–1.10.7), [[CDH+19 - NTRU Algorithm Specifications and Supporting Documentation|CDH+19]] (Section 2.2.4, Figure 5). The KEM draws its messages from $\chi_k$ — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Section 1.10.4).

**Correctness.** Decryption is perfectly correct when every coefficient of $3 \cdot r \cdot g + f \cdot \mathrm{Lift}(m) \bmod (x^n - 1)$ lies in $[-q/2, q/2)$ for all nonzero $f$ and all $v$ in the support of $\chi_k^+$ and all $r, m$ in the support of $\chi_k$: then $a = 3 \cdot r \cdot g + f \cdot \mathrm{Lift}(m)$ in $\ZZ[x]/(x^n - 1)$, because $\Phi_1$ divides $g$ and $f \cdot f_q \equiv 1 \pmod{(q, \Phi_n)}$, and $S_3(a \cdot f_p) = S_3(\mathrm{Lift}(m)) = m$ — standard. The coefficients of $\Phi_1 \cdot u \cdot w \bmod (x^n - 1)$ for ternary $u, w$ of degree at most $n - 2$ with $\sum_i u_i u_{i+1} \ge 0$ are bounded by $\sqrt{2}(n - 1)$, so the condition holds for every $q > 8\sqrt{2}(n - 1)$ — [[CDH+19 - NTRU Algorithm Specifications and Supporting Documentation|CDH+19]] (Sections 1.3.3 and 2.2.4), citing [[HRSS17 - High-Speed Key Encapsulation from NTRU|HRSS17]] (Lemma 1). The specification takes for $q$ the smallest power of two that guarantees correctness, $2^{\lceil 7/2 + \log_2 n \rceil}$ — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Section 1.4).

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\text{ntru-hrss-ow}}_{n,k,\calA}(\secpar)$}
\begin{algorithmic}
\State $q \gets 2^{\lceil 7/2 + \log_2 n \rceil}$
\State $f \gets \chi_k^+$ conditioned on $f \ne 0$; $v \gets \chi_k^+$; $g \gets \Phi_1 \cdot v$
\State $f_q \gets f^{-1} \bmod (q, \Phi_n)$; $h \gets 3 \cdot g \cdot f_q \bmod (q, x^n - 1)$
\State $r \gets \chi_k$; $m \gets \chi_k$
\State $c \gets r \cdot h + \mathrm{Lift}(m) \bmod (q, x^n - 1)$
\State $\hat{m} \gets \calA(1^\secpar, h, c)$
\Return $[\hat{m} = m]$
\end{algorithmic}
\end{algorithm}
```

The game conditions $f$ on $f \ne 0$ so that $f_q$ exists. A coefficient of $\chi_k$ is $0$ with probability $(1 + 2^{1-2k})/3$ — [[SHRS17 - NTRU-HRSS-KEM|SHRS17]] (Section 5.1, Fact 1) — so $\chi_k^+$ outputs $0$ with probability $((1 + 2^{1-2k})/3)^{n-1}$, which bounds the statistical distance the conditioning introduces — standard.

**NTRU-HRSS is one-way** if for some $\poly(\secpar)$-computable function $n(\secpar) \le \poly(\secpar)$, each $n(\secpar)$ an odd prime such that $2$ and $3$ have order $n(\secpar) - 1$ in $(\ZZ/n(\secpar))^\times$, and some constant $k \ge 1$, so that $q(\secpar) = 2^{\lceil 7/2 + \log_2 n(\secpar) \rceil} \le 16\sqrt{2} \cdot n(\secpar)$, for all efficient $\calA$,

$$
\Adv^{\text{ntru-hrss-ow}}_{n,k,\calA}(\secpar) := \Pr\!\left[\Game^{\text{ntru-hrss-ow}}_{n,k,\calA}(\secpar) = 1\right]
$$

is negligible.

## NTRU Prime

**NTRU Prime** replaces the ring $\ZZ[x]/(x^n - 1)$ with $\ZZ[x]/(x^n - x - 1)$ for a prime $n$, eliminating the small subgroup structure of $x^n - 1$ that can be exploited by certain attacks.

## NTRU Encrypt / NTRUSign

**NTRUEncrypt** (PKE and KEM variants) and NTRU-HRSS-KEM ([[HRSS17 - High-Speed Key Encapsulation from NTRU|HRSS17]]) were NIST PQC round-1 submissions, merged into the round-2 candidate NTRU — [[CDH+19 - NTRU Algorithm Specifications and Supporting Documentation|CDH+19]]. **NTRUSign** ([[HHPSW03 - NTRUSign Digital Signatures Using the NTRU Lattice|HHPSW03]]) predates the NIST process: its signatures leak the secret basis — [[NR06 - Learning a Parallelepiped Cryptanalysis of GGH and NTRU Signatures|NR06]] — and its perturbation countermeasure is also broken — [[DN12 - Learning a Zonotope and More Cryptanalysis of NTRUSign Countermeasures|DN12]].

# Attacks

- **Lattice reduction (BKZ)**: the NTRU public key $h$ defines a $2n$-dimensional lattice containing short vectors $(f, g)$; BKZ-style algorithms attack this lattice. Parameter sizes have been revised upward over time to maintain security margins against improved BKZ variants.
- **Meet-in-the-middle**: applies when $d_f$ or $d_g$ is small relative to $n$.
- **Densest rank-one submodule in quasi-polynomial quantum time**: for an NTRU lattice modulo $q$ over $R = \ZZ[x]/(x^n + 1)$, $n$ a power of two, a quantum algorithm computes the densest rank-one submodule $L$ of the rank-two module lattice whenever $L$ is denser than the lattice, in time quasi-polynomial in $n$; if the secret key lies in a saturated rank-one submodule $L$ with normalized determinant $\mathrm{nd}(L) < \sqrt{q}$, which $\|(f, g)\| < \sqrt{q}$ implies, the algorithm returns that submodule, as in the search NTRU module problem — [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] (Theorem D(b), Corollary 13.8 and Section 13.5). Recovering the key from $L$ is not treated, the bounds are asymptotic and galactic (see [[learning-with-errors#quasi-polynomial-quantum-algorithm-for-module-lwe-with-short-secret|Module-LWE]]), the keys of Falcon are not covered, and the rings of [[#NTRU Prime|NTRU Prime]], NTRU-HPS and [[#One-wayness of NTRU-HRSS|NTRU-HRSS]] are not of the form $R$.
- Apart from that structured regime, NTRU has no known quantum speedup beyond the generic square-root speedup of Grover's algorithm applied to brute-force lattice search.

<!-- BEGIN GENERATED participates-in cbe7892dea6d -->

## Participates in

**Builds on NTRU**

- [[ntru-to-kem|NTRU ⇒ IND-CCA KEM]] (via [[ntru#one-wayness-of-ntru-hrss|One-wayness of NTRU-HRSS]])
- [[ntru-to-pke-hps98|NTRU ⇒ PKE]]

<!-- END GENERATED participates-in -->
