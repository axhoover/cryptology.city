---
type: primitive
status: draft
aliases:
  - BARG
  - Batch argument
  - Batch arguments for NP
  - Non-interactive batch argument
title: Batch argument
id: barg-for-np
---

# Batch argument

A non-interactive batch argument (BARG) for $\classNP$ proves, in the CRS model, that each of $k$ statements $x_1, \ldots, x_k$ is satisfiable for one Boolean circuit $C$, with a single proof whose size grows only polylogarithmically in $k$; soundness holds against efficient provers for statements fixed before the CRS is sampled — [[CJJ21 - SNARGs for P from LWE|CJJ21]].

## Syntax

A statement is a tuple $(C, x_1, \ldots, x_k)$ for a Boolean circuit $C$, true when every $x_i$ has a witness $w_i$ with $C(x_i, w_i) = 1$. A BARG is a triple of efficient algorithms $\Pi = (\Setup, \Prove, \Vrfy)$:

- $\Setup(1^\secpar, k, |C|) \to \crs$, a randomized algorithm, where a construction may ignore $k$ or $|C|$;
- $\Prove(\crs, C, x_1, \ldots, x_k, w_1, \ldots, w_k) \to \pi$;
- $\Vrfy(\crs, C, x_1, \ldots, x_k, \pi) \to \bits$, running in polynomial time.

A proof has size $\poly(\secpar, |C|, \log k)$ — [[CJJ21 - SNARGs for P from LWE|CJJ21]]. Without this bound, the $k$ witnesses form a proof — standard.

## Properties

### Completeness

$\Pi$ is **complete** if for every true statement $(C, x_1, \ldots, x_k)$ with witnesses $w_1, \ldots, w_k$, fixed before the setup runs,

$$
\Pr\!\left[\Vrfy(\crs, C, x_1, \ldots, x_k, \Prove(\crs, C, x_1, \ldots, x_k, w_1, \ldots, w_k)) = 1\right] \ge 1 - \negl(\secpar),
$$

over $\crs \gets \Setup(1^\secpar, k, |C|)$ and the coins of $\Prove$.

### Non-adaptive soundness

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{barg}}_{\Pi,\calA}(\secpar, C, x_1, \ldots, x_k)$}
\begin{algorithmic}
\State $\crs \gets \Setup(1^\secpar, k, |C|)$
\Comment{the statement is fixed before $\crs$ is sampled}
\State $\pi \gets \calA(\crs)$
\Return $\Vrfy(\crs, C, x_1, \ldots, x_k, \pi)$
\end{algorithmic}
\end{algorithm}
```

$\Pi$ is **non-adaptively sound** if for every false statement $(C, x_1, \ldots, x_k)$, some $x_i$ having no witness, and all efficient $\calA$,

$$
\Adv^{\mathrm{barg}}_{\Pi,\calA}(\secpar, C, x_1, \ldots, x_k) := \Pr\!\left[\Game^{\mathrm{barg}}_{\Pi,\calA}(\secpar, C, x_1, \ldots, x_k) = 1\right]
$$

is negligible — [[CJJ21 - SNARGs for P from LWE|CJJ21]].

As a node, a BARG for $\classNP$ is a complete and non-adaptively sound BARG with proofs of size $\poly(\secpar, |C|, \log k)$.

# Other results

- [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE with polynomial modulus-to-noise ratio]] gives a BARG for $\classNP$, the first from LWE alone, by instantiating [[fiat-shamir-heuristic|Fiat–Shamir]] with correlation-intractable hashing for an interactive batch argument ([[polynomial-ratio-lwe-to-barg-for-np-cjj21|LWE with polynomial ratio ⇒ BARG for NP]]); it is the main ingredient of their [[succinct-argument#snargs-for-p|SNARG for P]] ([[polynomial-ratio-lwe-to-snarg-for-p-cjj21|LWE with polynomial ratio ⇒ SNARG for P]]) — [[CJJ21 - SNARGs for P from LWE|CJJ21]].
- The [$k$-Lin assumption](bilinear-map-assumptions#k-linear-assumption) in a prime-order [[pairings|pairing group]], for any $k \ge 1$, and the [[bilinear-map-assumptions#subgroup-decision|subgroup decision assumption]] in composite-order bilinear groups each give a BARG for $\classNP$, without correlation-intractable hashing or PCPs ([[bilinear-pairing-and-k-linear-assumption-to-barg-for-np-ww22|Bilinear pairing + k-Lin ⇒ BARG for NP]], [[subgroup-decision-to-barg-for-np-ww22|Subgroup decision ⇒ BARG for NP]]) — [[WW22 - Batch Arguments for NP and More from Standard Bilinear Group Assumptions|WW22]].

<!-- BEGIN GENERATED participates-in 5dc103fa3816 -->

## Participates in

**Produces Batch argument**

- [[bilinear-pairing-and-k-linear-assumption-to-barg-for-np-ww22|Bilinear pairing + k-Lin ⇒ BARG for NP]]
- [[polynomial-ratio-lwe-to-barg-for-np-cjj21|LWE with polynomial ratio ⇒ BARG for NP]]
- [[subgroup-decision-to-barg-for-np-ww22|Subgroup decision ⇒ BARG for NP]]

<!-- END GENERATED participates-in -->
