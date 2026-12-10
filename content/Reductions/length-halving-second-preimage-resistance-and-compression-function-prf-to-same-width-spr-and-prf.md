---
type: reduction
status: draft
title: "Length-halving SPR hash + Compression-function PRF ⇒ Same-width SPR hash and PRF"
aliases: []
id: red-length-halving-second-preimage-resistance-and-compression-function-prf-to-same-width-spr-and-prf
kind: implication
hypotheses:
  [length-halving-second-preimage-resistance, compression-function-prf]
conclusion: same-width-spr-and-prf
class: fully-black-box
model: standard
source: folklore
security-loss: "a factor $c$ for second-preimage resistance and a factor $q m^2 c$ for pseudorandomness against $q$ queries, for hash width $m$ and PRF width $c$: the second-preimage reduction plants its challenge in one of $c$ blocks, and the PRF bound is GGM's factor $q\\ell$ with $\\ell = mc$ times $m$ for a hybrid over the $m$ seeds of the length-doubling PRG, each step a distinguisher making two queries"
rationale:
  class: "The construction calls the hash family and the compression function only as oracles, and each reduction plants its challenge at a uniformly chosen position and runs any adversary once as an oracle."
---

# Length-halving SPR hash + Compression-function PRF ⇒ Same-width SPR hash and PRF

## Statement

Let $\hash : \calK \times \bits^{2m} \to \bits^m$ be a [[hash-function#length-halving-second-preimage-resistance|length-halving second-preimage-resistant]] family and $f : \bits^c \times \bits^b \to \bits^c$ a [[pseudorandom-function#compression-function-prfs|compression-function PRF]] with keys uniform on $\bits^c$, where $m \ge 1$, $c = \omega(\log \secpar)$ and $b \ge c$ are polynomially bounded and computable from $1^\secpar$ in polynomial time. For $n := mc$, let $\hash' : \calK \times \bits^{2n} \to \bits^n$, with the key generation of $\hash$, apply $\hash(k, \cdot)$ blockwise,

$$
\hash'(k, x_1 \cdots x_c) := \hash(k, x_1) \,\|\, \cdots \,\|\, \hash(k, x_c), \qquad x_1, \ldots, x_c \in \bits^{2m},
$$

and let $F : \bits^n \times \bits^n \to \bits^n$, with keys uniform on $\bits^n$, be the GGM function $F(k, x_1 \cdots x_n) := G_{x_n}(\cdots G_{x_1}(k) \cdots)$ of the length-doubling $G := G_0 \,\|\, G_1 : \bits^n \to \bits^{2n}$ that runs $f$ under $m$ independent keys,

$$
G_\beta(s_1 \cdots s_m) := f(s_1, \beta 0^{b-1}) \,\|\, \cdots \,\|\, f(s_m, \beta 0^{b-1}), \qquad s_1, \ldots, s_m \in \bits^c,\ \beta \in \bits.
$$

Then $(\hash', F)$ is a [[hash-function#same-width-spr-hash-and-prf|same-width SPR hash and PRF]] of width $n$, with input length $n$ for $F$ — folklore. The width $n$ is polynomially bounded and computable from $1^\secpar$, and $n \ge c = \omega(\log \secpar)$. For every $\calA$ against $\hash'$, the adversary $\calB$ of the Sketch runs in the time of $\calA$ plus that of sampling $c - 1$ strings of $2m$ bits and has

$$
\Adv^{\mathrm{spr}}_{\hash',\calA}(\secpar) \le c \cdot \Adv^{\mathrm{spr}}_{\hash,\calB}(\secpar).
$$

For every distinguisher $\calD$ against $G$, the distinguisher $\calB'$ of the Sketch makes two queries and has $\Adv^{\mathrm{prg}}_{G,\calD}(\secpar) \le m \cdot \Adv^{\mathrm{prf}}_{f,\calB'}(\secpar)$, so $G$ is a [[pseudorandom-generator|PRG]] — standard. $F$ is then a compression-function PRF with key length, input length and output length $n$ ([[prg-to-prf-ggm86|PRG ⇒ Compression-function PRF (GGM)]]) — [[GGM86 - How to construct random functions|GGM86]].

## Sketch

Given its challenge $(k, x^*)$, $\calB$ picks $i \getsr [c]$, sets $x_i := x^*$, samples every other block uniformly from $\bits^{2m}$, runs $\calA(1^\secpar, k, x_1 \cdots x_c)$ and outputs block $i$ of its answer $\hat{x}$. The input $\calA$ sees is uniform on $\bits^{2n}$ whatever $i$ is, so $i$ is independent of $\calA$'s view; a second preimage $\hat{x} \ne x$ of $\hash'(k, x)$ has $\hash(k, \hat{x}_j) = \hash(k, x_j)$ for every block $j$ and $\hat{x}_j \ne x_j$ for at least one; the set of such $j$ is independent of $i$, so it contains $i$ with probability at least $1/c$, and then $\hat{x}_i$ is a second preimage of $x^*$. For $G$, hybrid $j \in \{0, \ldots, m\}$ replaces the pairs $(f(s_l, 0^b), f(s_l, 10^{b-1}))$ for $l \le j$ by uniform strings of $\bits^{2c}$; $\calB'$ picks $j \getsr [m]$, fills position $j$ with its oracle's answers on the distinct inputs $0^b$ and $10^{b-1}$, samples the positions $l < j$ uniformly and the seeds $s_l$ for $l > j$, and runs $\calD$, so it plays hybrid $j - 1$ against $f(s_j, \cdot)$ and hybrid $j$ against a random function.

## Notes

- The construction needs $c \ge 1$, which $c = \omega(\log \secpar)$ gives for all large $\secpar$; at the finitely many other $\secpar$, if any, the pair $(\hash, F)$ with $F(k, x) := k$ on $\bits^m$ has width $m$ and leaves the asymptotic statements unchanged — standard.
- A length-halving family of width $m$ and a compression-function PRF of width $c \ne m$ do not form a same-width pair as they stand: a tree that hashes pairs of $c$-bit PRF outputs with a function on $2m$-bit inputs is not defined ([[hash-function#same-width-spr-hash-and-prf|Same-width SPR hash and PRF]]) — standard. Any positive common multiple $n'$ of $m$ and $c$, polynomially bounded and computable from $1^\secpar$ in polynomial time, serves as the width in place of $mc$, with $n'/m$ blocks in $\hash'$ and $n'/c$ keys in $G$, and the factors $c$ and $m$ in the bounds become $n'/m$ and $n'/c$ — standard.
