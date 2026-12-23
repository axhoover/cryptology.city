---
type: primitive
status: draft
aliases:
  - LTDF
  - Lossy TDF
  - Lossy trapdoor function
  - Lossy trapdoor functions
title: Lossy trapdoor function
id: lossy-trapdoor-function
variants:
  highly-lossy-trapdoor-function: "#highly-lossy-trapdoor-functions"
---

# Lossy trapdoor function

A lossy trapdoor function is a family of functions whose index is sampled in one of two computationally indistinguishable modes: in the injective mode the function is injective and invertible with a trapdoor, and in the lossy mode its image is much smaller than its domain — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

## Syntax

For polynomials $n = n(\secpar)$ and $k = k(\secpar) \le n$, a collection of $(n, k)$-lossy trapdoor functions is a triple of efficient algorithms $(\Gen, \Eval, \Invert)$:

- $\Gen(1^\secpar, \mathsf{inj}) \to (s, \td)$, a randomized algorithm outputting a function index $s$ and a trapdoor $\td$, and $\Gen(1^\secpar, \mathsf{lossy}) \to s$, a randomized algorithm outputting a function index only;
- $\Eval(s, x) \to y$, a deterministic algorithm computing $f_s(x)$ for $x \in \bits^n$;
- $\Invert(\td, y) \to x$, a deterministic algorithm.

$r := n - k$ is the _residual leakage_ — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

## Properties

### Injective mode

For every $(s, \td)$ output by $\Gen(1^\secpar, \mathsf{inj})$, $f_s$ is injective on $\bits^n$ and $\Invert(\td, \Eval(s, x)) = x$ for every $x \in \bits^n$. One-wayness of $f_s$ is not required; it follows from the other properties when $k = \omega(\log \secpar)$ ([[lossy-trapdoor-function-to-injective-trapdoor-function-pw08|Lossy TDF ⇒ Injective TDF]]) — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

### Lossy mode

For every $s$ output by $\Gen(1^\secpar, \mathsf{lossy})$, $f_s$ has at most $2^{n-k} = 2^r$ images on $\bits^n$, so it loses at least $k$ bits of its input — [[PW08 - Lossy trapdoor functions and their applications|PW08]].

### Mode indistinguishability

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{ltdf}}_{\Pi,\calA}(\secpar)$}
\begin{algorithmic}
\State $b \getsr \bits$
\State $(s_0, \td) \gets \Gen(1^\secpar, \mathsf{inj})$; $s_1 \gets \Gen(1^\secpar, \mathsf{lossy})$
\Comment{the trapdoor is discarded}
\State $b' \gets \calA(1^\secpar, s_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

A collection $\Pi = (\Gen, \Eval, \Invert)$ is **mode-indistinguishable** if for all efficient $\calA$,

$$
\Adv^{\mathrm{ltdf}}_{\Pi,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{ltdf}}_{\Pi,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible.

As a node, a lossy trapdoor function is a mode-indistinguishable collection of $(n, k)$-lossy trapdoor functions with $k = \omega(\log \secpar)$. Without a lower bound on $k$ the notion is empty: every injective trapdoor function is an $(n, 0)$-lossy one, with the same index in both modes — standard.

# Variations

## Highly lossy trapdoor functions

An $(n, k)$-lossy trapdoor function is _highly lossy_ if its residual leakage is $r \le \rho n$ for a constant $\rho < 1/2$, the regime in which it yields collision-resistant hashing ([[lossy-trapdoor-function-to-crhf-pw08|Highly lossy TDF ⇒ CRHF]]) — [[PW08 - Lossy trapdoor functions and their applications|PW08]]. Every highly lossy trapdoor function is a lossy one with the same parameters ([[highly-lossy-trapdoor-function-to-lossy-trapdoor-function|Highly lossy TDF ⇒ Lossy TDF]]) — folklore.

# Other results

- [[decisional-diffie-hellman|DDH]] gives highly lossy trapdoor functions ([[ddh-to-lossy-trapdoor-function-pw08|DDH ⇒ Highly lossy TDF]]) and [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE with polynomial modulus-to-noise ratio]] gives lossy trapdoor functions ([[lwe-to-lossy-trapdoor-function-pw08|LWE ⇒ Lossy TDF]]) — [[PW08 - Lossy trapdoor functions and their applications|PW08]].
- [[quadratic-residuosity|QR]] gives lossy trapdoor functions and [[decisional-composite-residuosity|DCR]] gives highly lossy ones ([[qr-to-lossy-trapdoor-function-fgkrs10|QR ⇒ Lossy TDF]], [[dcr-to-highly-lossy-trapdoor-function-fgkrs10|DCR ⇒ Highly lossy TDF]]) — [[FGKRS10 - More Constructions of Lossy and Correlation-Secure Trapdoor Functions|FGKRS10]].
- Under the [[rsa-assumption#φ-hiding|Φ-hiding assumption]], RSA is a lossy trapdoor permutation on $\ZZ_N$ ([[phi-hiding-to-lossy-trapdoor-function-kos10|Φ-Hiding ⇒ Lossy TDF]]) — [[KOS10 - Instantiability of RSA-OAEP under Chosen-Plaintext Attack|KOS10]].
- Lossy trapdoor functions give [[trapdoor-permutation#injective-trapdoor-functions|injective trapdoor functions]] ([[lossy-trapdoor-function-to-injective-trapdoor-function-pw08|Lossy TDF ⇒ Injective TDF]]) and semi-honest [[oblivious-transfer|OT]] ([[lossy-trapdoor-function-to-ot-pw08|Lossy TDF ⇒ OT]]) — [[PW08 - Lossy trapdoor functions and their applications|PW08]], and [[public-key-encryption#cca-security|IND-CCA-secure PKE]] ([[lossy-trapdoor-functions-to-pke|Lossy trapdoor functions ⇒ IND-CCA PKE]]) — [[PW08 - Lossy trapdoor functions and their applications|PW08]], [[MY10 - Chosen-Ciphertext Security from Slightly Lossy Trapdoor Functions|MY10]].

<!-- BEGIN GENERATED participates-in 99fa50be3872 -->

## Participates in

**Builds on Lossy trapdoor function**

- [[highly-lossy-trapdoor-function-to-lossy-trapdoor-function|Highly lossy TDF ⇒ Lossy TDF]] (via [[lossy-trapdoor-function#highly-lossy-trapdoor-functions|Highly lossy trapdoor functions]])
- [[lossy-trapdoor-function-to-crhf-pw08|Highly lossy TDF ⇒ CRHF]] (via [[lossy-trapdoor-function#highly-lossy-trapdoor-functions|Highly lossy trapdoor functions]])
- [[lossy-trapdoor-function-to-injective-trapdoor-function-pw08|Lossy TDF ⇒ Injective TDF]]
- [[lossy-trapdoor-function-to-ot-pw08|Lossy TDF ⇒ OT]]
- [[lossy-trapdoor-functions-to-pke|Lossy trapdoor functions ⇒ IND-CCA PKE]]

**Produces Lossy trapdoor function**

- [[dcr-to-highly-lossy-trapdoor-function-fgkrs10|DCR ⇒ Highly lossy TDF (Freeman–Goldreich–Kiltz–Rosen–Segev)]] (via [[lossy-trapdoor-function#highly-lossy-trapdoor-functions|Highly lossy trapdoor functions]])
- [[ddh-to-lossy-trapdoor-function-pw08|DDH ⇒ Highly lossy TDF (Peikert–Waters)]] (via [[lossy-trapdoor-function#highly-lossy-trapdoor-functions|Highly lossy trapdoor functions]])
- [[highly-lossy-trapdoor-function-to-lossy-trapdoor-function|Highly lossy TDF ⇒ Lossy TDF]]
- [[lwe-to-lossy-trapdoor-function-pw08|LWE ⇒ Lossy TDF (Peikert–Waters)]]
- [[phi-hiding-to-lossy-trapdoor-function-kos10|Φ-Hiding ⇒ Lossy TDF (Kiltz–O'Neill–Smith)]]
- [[qr-to-lossy-trapdoor-function-fgkrs10|QR ⇒ Lossy TDF (Freeman–Goldreich–Kiltz–Rosen–Segev)]]
- [[subexponential-io-and-owf-and-szk-worst-case-hardness-to-lossy-trapdoor-function-cla26q|Sub-exponential iO + OWF + worst-case-hard SZK ⇒ Lossy TDF]]

<!-- END GENERATED participates-in -->
