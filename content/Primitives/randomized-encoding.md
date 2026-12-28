---
type: primitive
status: draft
aliases:
  - Randomized encoding
  - Randomizing polynomials
title: Randomized encoding
id: randomized-encoding
variants:
  perfect-randomized-encoding: "#perfect-randomized-encodings"
---

# Randomized encoding

A randomized encoding of a function $f$ is a randomized function $\hat f(x; r)$, typically of much lower complexity than $f$, whose output determines $f(x)$ and reveals nothing else about $x$: it can be decoded to $f(x)$ and simulated from $f(x)$ alone — [[IK00 - Randomizing Polynomials A New Representation with Applications to Round-Efficient Secure Computation|IK00]], [[AIK06 - Cryptography in NC0|AIK06]].

## Syntax

A randomized encoding of $f : \bits^n \to \bits^\ell$ is a function $\hat f : \bits^n \times \bits^\rho \to \bits^{s}$ together with two efficient algorithms:

- a deterministic decoder $\Decode : \bits^{s} \to \bits^\ell$,
- a randomized simulator $\Sim$ that takes $f(x)$ and outputs a string in $\bits^{s}$.

For a family of functions $f = \{f_\secpar\}$, the encodings, decoders and simulators form families computable in time polynomial in $\secpar$. The complexity of an encoding is that of $\hat f$: its degree, its locality (the number of input bits, of $x$ and $r$ together, on which each output bit depends) or its depth — [[AIK06 - Cryptography in NC0|AIK06]]; for succinct encodings, its running time as a function of the time, space and output length of the encoded computation — [[BGLPT15 - Succinct Randomized Encodings and their Applications|BGLPT15]].

## Properties

### Correctness

The encoding is **perfectly correct** if for all $x \in \bits^n$ and $r \in \bits^\rho$,

$$
\Decode(\hat f(x; r)) = f(x).
$$

Randomized encodings are required to be perfectly correct.

### Privacy

```pseudocode
\begin{algorithm}
\algname{Game}
\caption{$\Game^{\mathrm{re}}_{\hat f,\Sim,\calA}(\secpar)$}
\begin{algorithmic}
\State $(x, \stA) \gets \calA(1^\secpar)$; $b \getsr \bits$
\State $r \getsr \bits^{\rho}$; $y_0 := \hat f_\secpar(x; r)$
\State $y_1 \gets \Sim(1^\secpar, f_\secpar(x))$
\State $b' \gets \calA(\stA, y_b)$
\Return $[b' = b]$
\end{algorithmic}
\end{algorithm}
```

The encoding is **private** if there is a simulator $\Sim$ such that for all efficient $\calA$,

$$
\Adv^{\mathrm{re}}_{\hat f,\Sim,\calA}(\secpar) := \left|2\Pr\!\left[\Game^{\mathrm{re}}_{\hat f,\Sim,\calA}(\secpar) = 1\right] - 1\right|
$$

is negligible. It is **statistically private** if the advantage is negligible for all, possibly unbounded, $\calA$, and **perfectly private** if $\hat f(x; U_\rho)$ and $\Sim(f(x))$ are identically distributed for every $x$ — [[AIK06 - Cryptography in NC0|AIK06]]. An encoding that is private is also called a **computational randomized encoding**; the [[garbled-circuit|garbled circuit]] of $C$ with the input labels of $x$ is one for $C(x)$ — [[AIK06b - Computationally Private Randomizing Polynomials and Their Applications|AIK06b]].

# Variations

## Perfect randomized encodings

A perfect randomized encoding is perfectly correct and perfectly private, and in addition **balanced**, $\Sim(U_\ell)$ is uniform on $\bits^{s}$, and **stretch-preserving**, $s - (n + \rho) = \ell - n$ — [[AIK06 - Cryptography in NC0|AIK06]]. Balance and stretch preservation let the encoding inherit pseudorandomness, so that a perfect randomized encoding of a [[pseudorandom-generator|PRG]] is a PRG ([[prg-in-nc1-to-low-complexity-prg-nc0-aik06|PRG in NC1 ⇒ PRG in NC0]]) — [[AIK06 - Cryptography in NC0|AIK06]].

## Succinct randomized encodings

A succinct randomized encoding, for a space bound $S$ and an output length $m$ fixed in advance, is a randomized encoding of the output of a program $M$ on an input $x$, given a time bound $T$ such that $M$ halts on $x$ within $T$ steps using space at most $S$ and outputs $m$ bits; it is computable in time $\poly(\secpar, |M|, |x|, S, m, \log T)$, and its privacy hides $M$ as well as $x$ — [[BGLPT15 - Succinct Randomized Encodings and their Applications|BGLPT15]]. Such encodings exist assuming [[indistinguishability-obfuscation|iO]] and [[hash-function#preimage-resistance-one-wayness|one-way functions]] — [[BGLPT15 - Succinct Randomized Encodings and their Applications|BGLPT15]]. One-time succinct garbling of RAM programs, with garbled programs of size proportional to the maximum space of the program up to polylogarithmic factors and a factor in $\secpar$, follows from iO and [[injective-one-way-function|injective one-way functions]] — [[CHJV15 - Succinct Garbling and Indistinguishability Obfuscation for RAM Programs|CHJV15]]. With a non-parallelizing language, succinct randomized encodings give [[time-lock-puzzle|time-lock puzzles]] — [[BGJ+16 - Time-Lock Puzzles from Randomized Encodings|BGJ+16]].

TODO: the syntax and privacy game of [[BGLPT15 - Succinct Randomized Encodings and their Applications|BGLPT15]], stated from the paper: whether the encoder takes $T$ as input; whether a single polynomial, independent of $T$, bounds the encoding time; the range of $T$; the running time of the decoder, which the base syntax requires to be $\poly(\secpar)$; and what the simulator receives ($M(x)$, and which of $|M|$, $|x|$, $S$, $m$ and $T$). Register the notion as a variant once the game is encoded.

# Other results

- Functions with polynomial-size branching programs, among them every function in $\mathrm{NC}^1$, have randomized encodings in which every output is a polynomial of degree $3$ in $(x, r)$ over a finite field — [[IK00 - Randomizing Polynomials A New Representation with Applications to Round-Efficient Secure Computation|IK00]].
- Every function in $\oplus\mathrm{L}/\mathrm{poly}$, which contains $\mathrm{NC}^1$, has a perfect randomized encoding of locality $4$ — [[AIK06 - Cryptography in NC0|AIK06]]. Hence one-way functions and PRGs computable in $\oplus\mathrm{L}/\mathrm{poly}$ have counterparts in $\mathrm{NC}^0$, where each output bit depends on at most four input bits ([[prg-in-nc1-to-low-complexity-prg-nc0-aik06|PRG in NC1 ⇒ PRG in NC0]]), and [[public-key-encryption|public-key encryption]] whose encryption algorithm is in $\oplus\mathrm{L}/\mathrm{poly}$ has a counterpart whose encryption algorithm is in $\mathrm{NC}^0$ — [[AIK06 - Cryptography in NC0|AIK06]].
- Assuming a pseudorandom generator in $\oplus\mathrm{L}/\mathrm{poly}$, every polynomial-time computable function has a computationally private randomized encoding of degree $3$, hence of locality $4$; the construction combines Yao's garbled circuits with the information-theoretic encodings above — [[AIK06b - Computationally Private Randomizing Polynomials and Their Applications|AIK06b]].
- Every finite function has a randomized encoding of degree $2$ and locality $3$ with correctness and privacy errors at most $2^{-\secpar}$, efficiently computable for functions in $\mathrm{NC}^1$ and several log-space classes; assuming one-way functions in $\mathrm{NC}^1$, every polynomial-time computable function has an efficient degree-$2$, $3$-local encoding with computational privacy. This answers the question of IK00 whether degree $2$ is universal once negligible statistical errors are allowed; with perfect privacy it is not. App26 derives cryptography of locality $3$ under standard assumptions, against the locality $4$ of AIK06 — [[App26 - Quadratic Statistical Randomized Encoding for All Functions|App26]].
- A randomized encoding of degree $d$ reduces [[secure-multi-party-computation|secure multiparty computation]] of $f$ to secure computation of degree-$d$ polynomials, which with degree $3$ gives constant-round protocols — [[IK00 - Randomizing Polynomials A New Representation with Applications to Round-Efficient Secure Computation|IK00]].
