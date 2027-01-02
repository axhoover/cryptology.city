---
type: reduction
status: draft
title: Weak OWF ⇒ OWF (Yao)
aliases:
  - Hardness amplification of one-way functions
id: red-weak-owf-to-owf-yao82a
kind: implication
hypotheses: [weak-owf]
conclusion: owf
class: fully-black-box
model: standard
source:
  - "[[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]]"
security-loss: "polynomial: the input grows from n to n²p(n) bits, and the inverter for f makes polynomially many calls to the inverter for F"
rationale:
  class: "F evaluates f only as an oracle on independent blocks, and one fixed reduction inverts f by planting its challenge in a random block of the input of any inverter for F, which it runs only as an oracle."
  formal: "The Lean proves the direct product $F_n = f_n^{t(n)}$, $t(n) = n \\cdot q(n)$, fully black-box: for every $d$ one reduction family making at most $n^c + c$ queries inverts $f_n$ with probability greater than $1 - 1/q(n)$ at every large $n$ where an adversary inverts $F_n$ with probability at least $n^{-d}$, with a concrete version for fixed $t$ and round count; only oracle queries are counted, so the reduction's running time is not asserted."
formal:
  - theorem: CityOWFAmp.yao_weak_to_strong
    prove2me: 9d738ff8-1809-5264-bed6-e1b634f6b011
    covers: part
  - theorem: CityOWFAmp.yao_concrete
    prove2me: 3cf9fd0c-0989-5a3e-b2aa-96d8b777257d
---

# Weak OWF ⇒ OWF (Yao)

## Statement

Let $f$ be a [[hash-function#weak-one-wayness|weak one-way function]] on $\bits^n$: there is a polynomial $p$ such that every efficient inverter fails on a uniform $x \getsr \bits^n$ with probability at least $1/p(n)$, for all sufficiently large $n$. Then the direct product

$$
F(x_1, \ldots, x_t) := (f(x_1), \ldots, f(x_t)), \qquad t := n \cdot p(n),
$$

on independent uniform blocks $x_i \getsr \bits^n$, is a [[hash-function#preimage-resistance-one-wayness|one-way function]] — [[Yao82a - Theory and Applications of Trapdoor Functions|Yao82a]].

## Sketch

The inverter for $f$ plants its challenge $y$ at a uniform position $i \in [t]$ among $t-1$ honestly sampled blocks $f(x_j)$, runs an inverter $\calA$ for $F$ that succeeds with probability $\varepsilon$, and outputs the $i$-th block of a successful answer, repeating $O(tn/\varepsilon)$ times. Call $y$ good if one trial succeeds with probability at least $\varepsilon/(2t)$: if more than a $1/(2p)$ fraction of inputs map to bad $y$, then all $t$ blocks of a uniform input to $F$ are good with probability at most $(1 - 1/(2p))^{t} \le e^{-n/2}$, and a union bound over the bad block bounds $\calA$'s success elsewhere by $\varepsilon/2$, so $\varepsilon \le 2e^{-n/2}$. Otherwise the repeated trials invert $f$ on all but a $1/(2p) + e^{-n}$ fraction of inputs, contradicting weak one-wayness — [[Gol01 - Foundations of Cryptography Basic Tools|Gol01]].

## Notes

- Every one-way function is weakly one-way — folklore; with this reduction, weak one-way functions exist iff one-way functions do.
- The amplification is not security preserving: the security of $F$ on $N$-bit inputs rests on that of $f$ on $n$-bit inputs with $N = n^2 p(n)$. For a weak one-way permutation, alternating the permutation with the steps of a $3n$-step random walk on an expander graph, and repeating this $\delta + 1$ times for $\delta$ the degree of $p$, replaces the independent blocks: the input length stays $O(n)$, the constant depending on $p$, and running time is lost only by a factor $\varepsilon(n)^2/\poly(n)$ against success probability $\varepsilon(n)$ ([[weak-owp-to-owp-gilvz90|Weak OWP ⇒ OWP (expander walks)]]) — [[GILVZ90 - Security Preserving Amplification of Hardness|GILVZ90]]; [[Gol98 - Foundations of Cryptography Working Draft of Chapter 2 Computational Difficulty|Gol98]], Theorem 2.6.2.
