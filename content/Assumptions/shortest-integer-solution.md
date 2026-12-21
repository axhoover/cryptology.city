---
type: assumption
status: draft
aliases:
  - SIS
  - Shortest Integer Solution
  - Ring-SIS
  - Module-SIS
  - ISIS
title: Shortest Integer Solution
id: sis
variants:
  bit-compressing-sis: "#bit-compressing-sis"
  module-sis: "#module-sis"
  inhomogeneous-sis: "#isis-inhomogeneous-sis"
  ring-sis: "#ring-sis"
  trapdoor-sampling-sis: "#sis-at-trapdoor-sampling-parameters"
formal:
  - theorem: CitySIS.isis_le_sis
    prove2me: b8bf11d1-13e4-501f-9010-84f9211147be
    variant: inhomogeneous-sis
  - theorem: CitySIS.sis_le_lwe
    prove2me: f3ee19f4-9e8d-534b-acc8-3d64833d2409
  - theorem: CitySIS.com_binding
    prove2me: fc6c6b8d-a139-508c-a0e1-910f8e7cc332
  - theorem: CitySIS.com_hiding
    prove2me: 78445682-a755-530c-a04e-f875b0f64e62
  - theorem: CityGadget.trapdoor_uniform
    prove2me: 86f996e1-c2dd-5e83-a5fe-49935ff607cb
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.trapdoor_preimage
    prove2me: 0e54cb8e-cd42-5bed-b973-23e0f3c0c73d
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.trapdoor_short_kernel
    prove2me: 451b7d15-9152-509f-94dc-ddb97a2d7727
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.trapdoor_invert_lwe
    prove2me: 0aebe4d7-a2d7-5c6c-83dd-7d224ad4519d
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.trapdoor_identity
    prove2me: 992f50e0-09f1-5c08-9611-1ae4f71dff10
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.gadget_bitDecomp
    prove2me: bfb611d0-256d-5bbd-ba46-338d0b85ecda
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.gadget_decode
    prove2me: 739efe16-75e0-5216-a427-96af7f9d4658
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.lhl_matrix
    prove2me: af46940f-5d06-5049-b820-f72a121ae061
    variant: trapdoor-sampling-sis
  - theorem: CityGadget.lhl_column
    prove2me: 118d7cd3-762f-5c2c-a375-c592767677af
    variant: trapdoor-sampling-sis
---

# Shortest Integer Solution

The _Shortest Integer Solution (SIS)_ problem is a lattice problem used as the hardness foundation for collision-resistant hash functions ([[sis-to-hash-function-ajt96|SIS ⇒ CRHF]]) and lattice-based signature schemes ([[sis-to-ds|SIS ⇒ SUF-CMA DS]]). Unlike [[learning-with-errors|LWE]], which is an indistinguishability problem, SIS is a search problem.

## Assumption

Informally, SIS asks: given a random matrix $\mathbf{A} \in \ZZ_q^{n \times m}$, find a nonzero short integer vector $\mathbf{z} \in \ZZ^m$ in the kernel of $\mathbf{A}$ modulo $q$. Such a vector always exists when $m > n \log q$ (by a pigeonhole argument), so the hardness lies purely in _finding_ one efficiently.

The assumption is parameterized by a lattice dimension $n = n(\secpar)$, a column count $m = m(\secpar)$, a modulus $q = q(\secpar)$, and a norm bound $\beta = \beta(\secpar)$: functions of the security parameter, computable in time $\poly(\secpar)$, with $n, m, \lceil \log q \rceil \le \poly(\secpar)$, so that the condition $\beta < q$ of the hardness statement below also gives $\lceil \log \beta \rceil \le \poly(\secpar)$. The variants below bound their parameters in the same way. Typical parameters satisfy $q = \poly(n)$, $m = \Theta(n \log q)$, and $\beta \ll q$.

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\text{sis}}_{n,m,q,\beta,\calA}(\secpar)$}
\begin{algorithmic}
\State $\mathbf{A} \getsr \ZZ_q^{n \times m}$
\State $\mathbf{z} \gets \calA(1^\secpar, \mathbf{A})$
\Return $[\mathbf{A}\mathbf{z} = \mathbf{0} \pmod{q} \;\wedge\; \mathbf{z} \neq \mathbf{0} \;\wedge\; \|\mathbf{z}\|_2 \leq \beta]$
\end{algorithmic}
\end{algorithm}
```

**SIS is hard** for $(n, m, q, \beta)$ with $m > n \log q$ and $\sqrt{m} \le \beta < q$, the regime in which a $\{-1, 0, 1\}$ solution always exists and the trivial solution $q\mathbf{e}_1$ is excluded, if for all efficient $\calA$,

$$
\Adv^{\text{sis}}_{n,m,q,\beta,\calA}(\secpar) := \Pr\!\left[\Game^{\text{sis}}_{n,m,q,\beta,\calA}(\secpar) = 1\right]
$$

is negligible. Here $\|\cdot\|$ is the Euclidean norm; the ISIS, Ring-SIS and Module-SIS variants below use the same norm on the coefficient vector. An $\ell_\infty$ version ($\|\mathbf{z}\|_\infty \leq \beta$) is also used, e.g. Module-SIS in Dilithium — [[DKL+18 - CRYSTALS-Dilithium A Lattice-Based Digital Signature Scheme|DKL+18]].

## Known Results

### Worst-case hardness

Solving [[#bit-compressing-sis|bit-compressing SIS]] on average over uniform $\mathbf{A}$ is at least as hard as approximating the **Shortest Independent Vectors Problem (SIVP)** ([[sivp-to-sis-ajt96|Polynomial-factor SIVP ⇒ SIS]]) and the **Shortest Vector Problem (GapSVP)** ([[gapsvp-to-sis-ajt96|Polynomial-factor GapSVP ⇒ SIS]]) on $n$-dimensional lattices in the **worst case**, by classical reductions that call the SIS solver as an oracle. For polynomially bounded $m$ and $\beta$ and every $q \ge 8n\sqrt{m}\,\beta$, an algorithm solving SIS for $(n, m, q, \beta)$ with non-negligible probability yields one for $\mathrm{SIVP}_\gamma$ with $\gamma = 8\beta\sqrt{n} \cdot f(n)$, for every $f(n) = \omega(\sqrt{\log n})$ — [[MR07 - Worst-Case to Average-Case Reductions Based on Gaussian Measures|MR07]] (Corollary 5.13 with Lemma 3.3); for odd $q = n^{O(1)}$ with $q \ge 4\sqrt{m}\,n^{1.5}\beta$, one for $\mathrm{GapSVP}_\gamma$ with $\gamma = 14\pi\sqrt{n}\,\beta$ — [[MR07 - Worst-Case to Average-Case Reductions Based on Gaussian Measures|MR07]] (Theorem 5.23 with Lemmas 5.5 and 5.22). At $q = n^3$ (for GapSVP, the odd one of $n^3$ and $n^3 + 1$), $m = \lceil n \log q \rceil + 1$ and $\beta = \sqrt{m}$, both conditions on $q$ hold for all large $n$, the parameters are bit-compressing, and the factors are $O(n\sqrt{\log n}) \cdot f(n)$ and $O(n\sqrt{\log n})$. The first such reduction, from SIVP within a polynomial factor, is [[Ajt96 - Generating hard instances of lattice problems|Ajt96]]'s — [[MR07 - Worst-Case to Average-Case Reductions Based on Gaussian Measures|MR07]] (Section 1).

### Collision-resistant hash functions

For $m \ge n \log q + 1$ and $\sqrt{m} \le \beta < q$, the function family $\{f_\mathbf{A} : \bits^m \to \ZZ_q^n,\ \mathbf{z} \mapsto \mathbf{Az} \bmod q\}$ of [[Ajt96 - Generating hard instances of lattice problems|Ajt96]] is a [[hash-function#collision-resistance|collision-resistant hash function]] family under [[#bit-compressing-sis|bit-compressing SIS]] hardness ([[sis-to-hash-function-ajt96|SIS ⇒ CRHF]]) — [[GGH96 - Collision-Free Hashing from Lattice Problems|GGH96]]. A collision $f_\mathbf{A}(\mathbf{z}) = f_\mathbf{A}(\mathbf{z}')$ with $\mathbf{z} \neq \mathbf{z}'$ yields $\mathbf{A}(\mathbf{z} - \mathbf{z}') = \mathbf{0} \pmod q$ with $\mathbf{z} - \mathbf{z}' \in \{-1, 0, 1\}^m$, a SIS solution of norm at most $\sqrt{m} \le \beta$.

The construction is also used on $d$-ary inputs $\{0, \ldots, d - 1\}^m$ — [[MR09 - Lattice-based Cryptography|MR09]] (Section 4.1, Algorithm 1). Under bit-compressing SIS it stays collision-resistant on $\{0, \ldots, D\}^m$ for $D = \lfloor \beta/\sqrt{m} \rfloor \ge 1$: distinct inputs differ by a nonzero vector in $\{-D, \ldots, D\}^m$, of norm at most $D\sqrt{m} \le \beta$, and indexing $\{0, \ldots, 2^k - 1\}^m$, $k = \lfloor \log(D + 1) \rfloor$, by $\bits^{km}$ keeps the map compressing, since $\mathbf{Az} \bmod q$, an integer below $q^n \le 2^{m-1}$, fits in $m - 1 < km$ bits — standard.

### Total search complexity

[[#bit-compressing-sis|Bit-compressing SIS]], with $m \ge n \log q + 1$ and $\sqrt{m} \le \beta < q$, lies in [[total-function-np#pwpp|PWPP]] ([[sis-to-pwpp-szz18|SIS ∈ PWPP]]): $\mathbf{z} \mapsto \mathbf{A}\mathbf{z} \bmod q$ maps $\bits^m$ into $\bits^{m-1}$, and a collision gives a solution — standard. Constrained SIS, a generalization, is [[total-function-np#ppp|PPP]]-complete, and its weak form, a binary collision problem whose unconstrained case is the collision form of SIS, is PWPP-complete — [[SZZ18 - PPP-Completeness with Connections to Cryptography|SZZ18]]. Membership does not make SIS itself PWPP-hard.

## Attacks

- **Module-SIS in quasi-polynomial quantum time:** for $R = \ZZ[x]/\langle x^n + 1\rangle$ with $n$ a power of two, $1 \le d < k$, $q \ge 2$ and an arbitrary $\mathbf{A} \in R_q^{d \times k}$, a quantum algorithm computes with zero error a nonzero $\mathbf{y} \in R^k$ with $\mathbf{A}\mathbf{y} = \mathbf{0}$ modulo $q$, $\|\mathbf{y}\| \le \Phi_{kn}\,q^{d/k}$ and $\|\mathbf{y}\|_\infty \le \Phi^\infty_{kn}q^{d/k}$, where $\Phi^\infty_r = (\sqrt{r} + 7)(\ln(16r))^{1/2}/\pi$ and $\Phi_r = O(r)$; Minkowski's first theorem guarantees a solution of norm $\sqrt{kn}\,q^{d/k}$, so the output is within $O(\sqrt{kn})$ of that bound, and the trivial solutions $q\mathbf{e}_i$ are excluded once $q^{1 - d/k} > \Phi_{kn}$ — [[Ant26 - Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices|Ant26]] (Theorem D(a)). The running time is quasi-polynomial in $n$ only at rank $k \le \log^{O(1)} n$, and the bounds are asymptotic and galactic in the sense recorded for [[learning-with-errors#quasi-polynomial-quantum-algorithm-for-module-lwe-with-short-secret|Module-LWE]]; at ring degree $n = 1$, the case of plain SIS, they give nothing sub-exponential, and the Module-SIS parameters of ML-DSA are not treated.
- **$\ell_\infty$ SIS with many columns:** for prime $q$, an efficient deterministic classical algorithm solves worst-case $\mathrm{SIS}^\infty_{n,m,q,\beta}$, the $\ell_\infty$ version of SIS, whenever $m \ge 1 + n(n\log q)^{\lceil \log(q/2\beta) \rceil}$, and average-case ISIS$^\infty$ whenever $m \ge 4n(n\log q)^{\lceil \log(q/2\beta) \rceil}$; the earlier quantum algorithm of [[CLZ22 - Quantum Algorithms for Variants of Average-Case Lattice Problems via Filtering|CLZ22]] and a classical one of Kothari, O'Donnell and Wu need $m = O_q(n^{q/2\beta})$ columns — [[LS26 - Efficient SIS-infinity Algorithms with Fewer Columns|LS26]].
- **Lattice reduction (LLL/BKZ):** The best known attacks find short vectors in the $q$-ary lattice $\Lambda^\perp(\mathbf{A}) = \{\mathbf{z} \in \ZZ^m : \mathbf{Az} = \mathbf{0} \pmod q\}$ using BKZ-style block reduction algorithms. Runtime is exponential in the block size $b$: $2^{\Theta(b)}$ with a sieving SVP oracle — _standard_.

# Variations

## Bit-compressing SIS

**Bit-compressing SIS** is SIS restricted to $m \ge n \log q + 1$ and $\sqrt{m} \le \beta < q$. Then $q^n \le 2^{m-1}$, so $\mathbf{z} \mapsto \mathbf{A}\mathbf{z} \bmod q$, with its value written as an integer below $q^n$, maps $\bits^m$ into $\bits^{m-1}$. **Bit-compressing SIS is hard** for such polynomially bounded $(n, m, q, \beta)$ if for all efficient $\calA$, $\Adv^{\text{sis}}_{n,m,q,\beta,\calA}(\secpar)$ is negligible. For $n \log q < m < n \log q + 1$, inside the SIS regime, $q^n < 2^m$ but the integers below $q^n$ need $m$ bits.

## SIS at trapdoor-sampling parameters

**SIS is hard at trapdoor-sampling parameters** for polynomially bounded $(n, m, q, \beta)$ and $L = L(\secpar)$, with $q$ prime, $m \ge 2n \log q$ and $\sqrt{m} \le \beta < q$, if three conditions hold: (i) an efficient algorithm outputs $\mathbf{A}$ within negligible statistical distance of uniform on $\ZZ_q^{n \times m}$, together with a basis $\mathbf{T}$ of $\Lambda^\perp_q(\mathbf{A})$ with $\|\tilde{\mathbf{T}}\| \le L$ ([[lattice-trapdoor#definitions|Gram–Schmidt quality]]); (ii) $\beta = 2s\sqrt{m}$ with $s = L \cdot g(m)$ for some function $g(m) = \omega(\sqrt{\log m})$; and (iii) for all efficient $\calA$, $\Adv^{\text{sis}}_{n,m,q,\beta,\calA}(\secpar)$ is negligible. Such generators exist for $m \ge C n \log q$ with a suitable constant $C$ ([[lattice-trapdoor#generation|lattice trapdoors]]) — [[Ajt99 - Generating Hard Instances of the Short Basis Problem|Ajt99]], [[AP09 - Generating Shorter Bases for Hard Random Lattices|AP09]] — so condition (i) can be met.

## ISIS (Inhomogeneous SIS)

**Inhomogeneous SIS (ISIS)** generalizes SIS by replacing the homogeneous target $\mathbf{0}$ with an arbitrary syndrome. Given $\mathbf{A} \getsr \ZZ_q^{n \times m}$ and a target $\mathbf{t} \getsr \ZZ_q^n$, find a short $\mathbf{z} \in \ZZ^m$ with $\mathbf{Az} = \mathbf{t} \pmod{q}$ and $\|\mathbf{z}\| \leq \beta$.

**ISIS is hard** for $(n, m, q, \beta)$, bounded as for SIS, with $m + 1 > n \log q$, $\sqrt{m} \le \beta$ and $\beta^2 + 1 < q^2$, if for all efficient $\calA$,

$$
\Pr\!\left[\mathbf{A}\mathbf{z} = \mathbf{t} \pmod{q} \;\wedge\; \|\mathbf{z}\| \le \beta\right]
$$

is negligible, where $\mathbf{A} \getsr \ZZ_q^{n \times m}$, $\mathbf{t} \getsr \ZZ_q^n$ and $\mathbf{z} \gets \calA(1^\secpar, \mathbf{A}, \mathbf{t})$. In this regime a solution exists with probability above $1/3$, for every $q$: the number $N$ of $\mathbf{z} \in \bits^m$ with $\mathbf{A}\mathbf{z} = \mathbf{t}$ has $\mathbb{E}[N] = 2^m/q^n > 1/2$, the events $\mathbf{A}\mathbf{z} = \mathbf{t}$ for distinct such $\mathbf{z}$ are pairwise independent because two distinct vectors in $\bits^m$ differ by a vector with a $\pm 1$ entry, so $\Pr[N > 0] \ge \mathbb{E}[N]/(1 + \mathbb{E}[N]) > 1/3$, and every such $\mathbf{z}$ has norm at most $\sqrt{m} \le \beta$ — standard.

SIS hardness for $(n, m+1, q, \sqrt{\beta^2+1})$ implies ISIS hardness for $(n, m, q, \beta)$ ([[isis-inhomogeneous-sis-to-sis|SIS ⇒ ISIS]]) — folklore. ISIS is the hard-preimage problem underlying lattice-based digital signatures: a signature on a message $\mu$ is a short preimage $\mathbf{z}$ satisfying $\mathbf{Az} = H(\mu) \pmod q$ for a hash function $H$ — [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]].

## Ring-SIS

**Ring-SIS** replaces the random matrix $\mathbf{A} \in \ZZ_q^{n \times m}$ with a structured matrix defined by $\ell = m/n$ elements of the polynomial ring $R_q = \ZZ_q[x]/\langle x^n + 1 \rangle$ (for $n$ a power of 2). Specifically, the matrix is the concatenation of the negacyclic convolution matrices of random $a_1, \ldots, a_\ell \getsr R_q$, and a Ring-SIS solution is a short nonzero $(z_1, \ldots, z_\ell) \in R^\ell$, $R = \ZZ[x]/\langle x^n + 1 \rangle$, with $\sum_i a_i z_i = 0$ in $R_q$ — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]]. [[PR06 - Efficient Collision-Resistant Hashing from Worst-Case Assumptions on Cyclic Lattices|PR06]] independently use the ring $\ZZ[x]/\langle x^n - 1 \rangle$ — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]] (Section 1).

**Ring-SIS is hard** for $(n, \ell, q, \beta)$, functions of $\secpar$ computable in time $\poly(\secpar)$ with $n, \ell, \lceil \log q \rceil \le \poly(\secpar)$, $n$ a power of $2$, $n\ell \ge n \log q + 1$ and $\sqrt{n\ell} \le \beta < q$, if for all efficient $\calA$,

$$
\Pr\!\left[\textstyle\sum_i a_i z_i = 0 \text{ in } R_q \;\wedge\; \mathbf{z} \neq \mathbf{0} \;\wedge\; \|\mathbf{z}\| \le \beta\right]
$$

is negligible, where $a_1, \ldots, a_\ell \getsr R_q$ and $\mathbf{z} = (z_1, \ldots, z_\ell) \gets \calA(1^\secpar, a_1, \ldots, a_\ell)$. This is the [[#bit-compressing-sis|bit-compressing]] regime for the $n\ell$ columns of the matrix: $q^n \le 2^{n\ell - 1}$, so two of the $2^{n\ell}$ elements of $R^\ell$ with coefficients in $\bits$ have the same value of $\sum_i a_i z_i$ and their difference is a solution of norm at most $\sqrt{n\ell}$, while $\beta < q$ excludes $q\mathbf{e}_1$ — standard.

At $q = n^3$, $\ell = 3\log n + 1$ and $\beta = \sqrt{n\ell}$, inside this regime, Ring-SIS is at least as hard as approximating SVP on the ideal lattices of $R$ in the worst case within a polynomial factor ([[ideal-svp-to-ring-sis-lm06|Ideal-SVP ⇒ Ring-SIS]]) — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]] (Theorem 5.1). A key is $m \log q$ bits rather than $nm \log q$, and, for a suitable polynomial defining the ring, each ring product takes time $O(n \log n \log\log n)$ with the FFT — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]]. A collision in the generalized compact knapsack $h(z_1, \ldots, z_\ell) = \sum_i a_i z_i$ on short inputs is a Ring-SIS solution, so Ring-SIS hardness gives collision-resistant hashing ([[ring-sis-to-crhf-lm06|Ring-SIS ⇒ CRHF]]) — [[LM06 - Generalized compact knapsacks, cyclic lattices, and efficient one-way functions|LM06]].

## Module-SIS

**Module-SIS** interpolates between plain SIS (unstructured) and Ring-SIS (fully structured) by using rank-$k$ modules over $R_q$. The random matrix $\mathbf{A} \in R_q^{k \times \ell}$ has ring elements as entries, and a Module-SIS solution is a short nonzero vector $\mathbf{z} \in R^\ell$ with $\mathbf{Az} = \mathbf{0}$ in $R_q^k$. Setting $k = 1$ recovers Ring-SIS; setting the ring degree $n = 1$ (so $R = \ZZ$) recovers plain SIS — [[LS15 - Worst-case to average-case reductions for module lattices|LS15]].

The instance is parameterized by $(n, k, \ell, q, \beta)$, with $R = \ZZ[x]/\langle x^n + 1 \rangle$ for $n$ a power of $2$, $R_q = R/qR$ and $\mathbf{A} \getsr R_q^{k \times \ell}$, and a solution must satisfy $\|\mathbf{z}\| \le \beta$ for the Euclidean norm of the coefficient vector of $\mathbf{z}$ in $\ZZ^{n\ell}$. For $\ell > k \log q$ and $\sqrt{n\ell} \le \beta < q$, the analogue of the SIS regime, a solution with coefficients in $\{-1, 0, 1\}$ always exists and the trivial solution $q\mathbf{e}_1$ is excluded — standard. Dilithium's Module-SIS bounds $\|\mathbf{z}\|_\infty$ instead — [[DKL+18 - CRYSTALS-Dilithium A Lattice-Based Digital Signature Scheme|DKL+18]].

Hardness of Module-SIS reduces to worst-case problems on module lattices ([[module-svp-to-module-sis-ls15|Module-SIVP ⇒ Module-SIS]]) — [[LS15 - Worst-case to average-case reductions for module lattices|LS15]]. Dilithium (ML-DSA, FIPS 204) is unforgeable in the random-oracle model under Module-SIS together with [[learning-with-errors#module-lwe|Module LWE]] ([[module-lwe-and-module-sis-to-ds|Module LWE + Module-SIS ⇒ SUF-CMA DS]]) — [[DKL+18 - CRYSTALS-Dilithium A Lattice-Based Digital Signature Scheme|DKL+18]].

<!-- BEGIN GENERATED participates-in fb19609c77b9 -->

## Participates in

**Builds on Shortest Integer Solution**

- [[bit-compressing-sis-to-sis|Bit-compressing SIS ⇒ SIS]] (via [[shortest-integer-solution#bit-compressing-sis|Bit-compressing SIS]])
- [[module-lwe-and-module-sis-to-ds|Module LWE + Module-SIS ⇒ SUF-CMA DS]] (via [[shortest-integer-solution#module-sis|Module-SIS]])
- [[module-sis-to-crhf|Module-SIS ⇒ CRHF]] (via [[shortest-integer-solution#module-sis|Module-SIS]])
- [[ring-sis-to-crhf-lm06|Ring-SIS ⇒ CRHF]] (via [[shortest-integer-solution#ring-sis|Ring-SIS]])
- [[sis-to-ds|SIS ⇒ SUF-CMA DS]] (via [[shortest-integer-solution#sis-at-trapdoor-sampling-parameters|SIS at trapdoor-sampling parameters]])
- [[sis-to-hash-function-ajt96|SIS ⇒ CRHF]] (via [[shortest-integer-solution#bit-compressing-sis|Bit-compressing SIS]])
- [[isis-inhomogeneous-sis-to-sis|SIS ⇒ ISIS (Inhomogeneous SIS)]]
- [[sis-to-pwpp-szz18|SIS ∈ PWPP]] (via [[shortest-integer-solution#bit-compressing-sis|Bit-compressing SIS]])
- [[trapdoor-sampling-sis-to-sis|SIS at trapdoor-sampling parameters ⇒ SIS]] (via [[shortest-integer-solution#sis-at-trapdoor-sampling-parameters|SIS at trapdoor-sampling parameters]])

**Produces Shortest Integer Solution**

- [[bit-compressing-sis-to-sis|Bit-compressing SIS ⇒ SIS]]
- [[gapsvp-to-sis-ajt96|Polynomial-factor GapSVP ⇒ SIS]] (via [[shortest-integer-solution#bit-compressing-sis|Bit-compressing SIS]])
- [[ideal-svp-to-ring-sis-lm06|Polynomial-factor Ideal-SVP ⇒ Ring-SIS]] (via [[shortest-integer-solution#ring-sis|Ring-SIS]])
- [[module-svp-to-module-sis-ls15|Module-SIVP ⇒ Module-SIS]] (via [[shortest-integer-solution#module-sis|Module-SIS]])
- [[polynomial-ratio-lwe-to-sis|LWE with polynomial ratio ⇒ SIS]] (via [[shortest-integer-solution#bit-compressing-sis|Bit-compressing SIS]])
- [[isis-inhomogeneous-sis-to-sis|SIS ⇒ ISIS (Inhomogeneous SIS)]] (via [[shortest-integer-solution#isis-inhomogeneous-sis|ISIS (Inhomogeneous SIS)]])
- [[sivp-to-sis-ajt96|Polynomial-factor SIVP ⇒ SIS]] (via [[shortest-integer-solution#bit-compressing-sis|Bit-compressing SIS]])
- [[trapdoor-sampling-sis-to-sis|SIS at trapdoor-sampling parameters ⇒ SIS]]

<!-- END GENERATED participates-in -->
