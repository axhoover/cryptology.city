---
type: reduction
status: draft
title: "Weak OWP ⇒ OWP (expander walks)"
aliases: []
id: red-weak-owp-to-owp-gilvz90
kind: implication
hypotheses: [weak-owp]
conclusion: owp
class: fully-black-box
model: standard
source:
  - "[[GILVZ90 - Security Preserving Amplification of Hardness|GILVZ90]]"
  - "[[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]]"
security-loss: "security preserving: the input grows from n to O(n) bits, and an inverter running in time ε(n)²T(n)/poly(n) with success probability at least ε(n) gives an inverter for f running in time T(n) that fails with probability at most 1/p(n); the constants depend on p"
rationale:
  class: "F evaluates f only as an oracle between the steps of an explicit expander, and the reduction inverts f by placing its challenge at a uniform point of a random walk and running any inverter for F only as an oracle."
  formal: "The Lean proves the expander-walk construction with any $1/2$-expanding steps interleaved with the permutation, fully black-box: for every $d$ one reduction family making at most $n^c + c$ queries inverts $f_n$ with probability greater than $1 - 1/q(n)$ wherever an adversary inverts the amplified function with $t(n) = n \\cdot q(n)$ steps with probability at least $n^{-d}$, with a concrete version and the hitting bound for walks with interleaved permutations, under which a $\\lambda$-expanding walk of $t$ steps misses a set of density $\\alpha$ with probability at most $(1-\\alpha)(1-(1-\\lambda)\\alpha)^t$, i.e. $(1-\\alpha)(1-\\alpha/2)^t$ for the $1/2$-expanding steps of the asymptotic theorem, weaker than the Statement's $(1-\\alpha)^{k/2}$, which needs $\\lambda \\le 1/3$; it counts queries rather than running time, fixes the walk length to $n \\cdot q(n)$ rather than iterating $k(n) = 3n$ as in the Statement, and does not state that the amplified function is a permutation or its security-preserving time bound $T'$."
formal:
  - theorem: CityOWFAmp.gilvz_weak_to_strong
    prove2me: 815e7d01-0bd2-534a-89f4-7b8408cb8be5
    covers: part
  - theorem: CityOWFAmp.gilvz_concrete
    prove2me: 387056fe-6937-5e6c-b1be-7cdeefe38567
  - theorem: CityOWFAmp.walk_hit
    prove2me: 0bd53756-8b75-5bc7-9bbf-2e3a3b2c18c9
---

# Weak OWP ⇒ OWP (expander walks)

## Statement

A length-preserving permutation $f$ is $\alpha$-one-way with respect to time $T$ if every algorithm running in time $T(n)$ fails to invert it on a uniform $x \getsr \bits^n$ with probability greater than $\alpha(n)$, for all sufficiently large $n$. Let $\{G_n\}$ be an explicitly constructed family of $d$-regular expander graphs, $G_n$ with vertex set $\bits^n$, a self-loop at every vertex and every nontrivial eigenvalue of its normalized adjacency matrix at most $1/3$ in absolute value, and let $g_\ell(x)$ be the vertex reached from $x$ along the edge labelled $\ell \in [d]$. For $k : \NN \to \NN$, define

$$
F_k(x, \sigma_1, \ldots, \sigma_{k(n)}) := (\sigma_1, \ldots, \sigma_{k(n)}, x_{k(n)}), \qquad x_0 := x, \quad x_i := g_{\sigma_i}(f(x_{i-1})),
$$

for $x \in \bits^n$ and $\sigma_i \in [d]$, so that $f$ alternates with the steps of a random walk on $G_n$. If $f$ is polynomial-time computable and $\alpha$-one-way with respect to time $T$, for polynomial-time computable $\alpha \le 1/2$ and $T$, then for every polynomial-time computable $\varepsilon$, $F_k$ is polynomial-time computable and $(1-\varepsilon)\beta$-one-way with respect to time $T'$, where $\beta(n) := 1 - (1-\alpha(n))^{k(n)/2}$ and $T'(n + k(n)\log_2 d) := \varepsilon(n)^2 \alpha(n) T(n)/(k(n) \cdot n)$ — [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Proposition 2.6.4.

Applying this $\delta + 1$ times with $k(n) := 3n$, where $\delta$ is the degree of $p$, turns a polynomial-time computable permutation $f$ that is $1/p$-one-way with respect to time $T$, for a polynomial $p$ and a polynomial-time computable $T$, into a permutation $F$ on $O(n)$-bit inputs that, for every polynomial-time computable $\varepsilon$, is $(1-\varepsilon)$-one-way with respect to time $T'_\varepsilon$, where $T'_\varepsilon(O(n)) := \varepsilon(n)^2 T(n)/\poly(n)$ and the constants depend on $p$ — [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Theorem 2.6.2, which takes the amplification from [[GILVZ90 - Security Preserving Amplification of Hardness|GILVZ90]]. $F$ depends on neither $T$ nor $\varepsilon$, so a [[one-way-permutation#weak-one-way-permutations|weak one-way permutation]] yields a permutation that every efficient inverter inverts with negligible probability, and padding as for [[weak-owp-to-owp-yao82a|the direct product]] makes it a [[one-way-permutation|one-way permutation]] of every $\bits^N$ — standard.

## Sketch

Composing the edges of an expander with a permutation of its vertices gives an expander with the same expansion, so for a suitable family a walk of $k$ steps alternating $f$ and $G_n$ visits any set of measure $\alpha(n) \le 1/2$ with probability at least $\beta(n)$. The inverter for $f$ places its challenge at a uniform position $i$ of a uniform walk, computes the rest of the walk with $F$, asks the inverter for $F$ for the start, and walks forward $i - 1$ steps; on all but an $\alpha(n)$ fraction of inputs a pass succeeds with probability at least $\varepsilon\beta/k$, so $kn/(\varepsilon\beta)$ passes suffice — [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Lemmas 2.6.5 and 2.6.6.

## Notes

- The direct product of independent copies also amplifies a weak one-way permutation, but turns hardness on $n$-bit inputs into hardness only on $n^2 p(n)$-bit inputs ([[weak-owp-to-owp-yao82a|Weak OWP ⇒ OWP (direct product)]]) — [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]]; [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Section 2.6.
- If every nontrivial eigenvalue of the normalized adjacency matrix of $G_n$ is at most $\lambda$ in absolute value, a walk of $k$ steps with any permutations of $\bits^n$ interleaved stays inside a set of measure $\mu$ with probability at most $\mu(\mu + \lambda(1-\mu))^k$ — standard. For $\lambda \le 1/3$ it therefore misses a set of measure $\alpha \le 1/2$ with probability at most $(1-\alpha)(1-2\alpha/3)^k \le (1-\alpha)^{k/2}$, since $(1-2\alpha/3)^2 \le 1-\alpha$ — standard. [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Lemma 2.6.5, states the bound $(1-\alpha)^{k/2}$ for expanders; it needs an eigenvalue bound such as this one: the walk on $\bits^3$ that XORs one of $000, 001, 010, 100$, uniformly and independently at each step, has nontrivial eigenvalues $1/2$, $0$ and $-1/2$, and stays in $\{x : x_1 = 0\}$ for $16$ steps with probability $\tfrac12(3/4)^{16} > 2^{-8} = (1 - 1/2)^{16/2}$ — standard. Since $1 - x \ge e^{-2x}$ for $0 \le x \le 1/2$, the bound $(1 - 1/p(n))^{k(n)/2}$ is at least $e^{-k(n)/p(n)}$, so it is exponentially small in $n$ only for $k(n) = \Omega(n \cdot p(n))$ — standard. The $\delta + 1$ rounds of $3n$-step walks raise the hardness to $1/2$ in $\delta$ rounds and to $1 - \varepsilon$ in the last, keeping the input length linear in $n$ — [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Section 2.6.
- An efficient amplification, from hardness for time $T$ on $n$-bit inputs to hardness for time $T'$ with $T'(O(n)) = T(n)$, can also be obtained for regular one-way functions, for which every image has between $m(n)/p(n)$ and $m(n) \cdot p(n)$ preimages of length $n$, for a polynomial-time computable $m$ and a polynomial $p$ — [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Section 2.6.
