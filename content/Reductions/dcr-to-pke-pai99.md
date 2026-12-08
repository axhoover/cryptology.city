---
type: reduction
status: draft
title: "DCR ⇒ PKE"
aliases: []
id: red-dcr-to-pke-pai99
kind: implication
hypotheses: [dcr]
conclusion: pke
class: fully-black-box
model: standard
source:
  - "[[Pai99 - Public-key cryptosystems based on composite degree residuosity classes|Pai99]]"
security-loss: "tight: one call to the CPA adversary"
rationale:
  class: "The Paillier construction uses only the modulus generator, and the fixed reduction embeds the DCR challenge in the challenge ciphertext and runs any CPA adversary once as an oracle."
  formal: "Proved for a fixed modulus $n = pq$ with distinct primes $p, q$ and $\\gcd(n, \\varphi(n)) = 1$ and every unit base $g$: every CPA adversary has advantage exactly twice the DCR advantage of a fixed reduction, encryption $(m, r) \\mapsto g^m r^n$ is a bijection $\\ZZ_n \\times \\ZZ_n^* \\to \\ZZ_{n^2}^*$ iff $g$ is admissible, and for admissible $g$, such as $1 + n$, decryption inverts encryption. The converse, that CPA security implies DCR, is not formalized."
formal:
  - theorem: CityPaillier.dcr_cpa
    prove2me: a7c6d5bf-8cab-5174-bc25-90b434f378ed
    covers: part
  - theorem: CityPaillier.correct
    prove2me: 80c444fd-3537-5489-8a78-4d3831882a04
  - theorem: CityPaillier.enc_bijective_iff
    prove2me: 30f924f3-1b1e-5b2f-a8b3-adb184b04618
  - theorem: CityPaillier.one_add_n
    prove2me: ae17b791-4631-520b-8a5f-a1bbbd571e88
---

# DCR ⇒ PKE

## Statement

[[decisional-composite-residuosity|DCR]] implies [[public-key-encryption#cpa-security|CPA-secure]] [[public-key-encryption|PKE]]: the Paillier cryptosystem has public key $(n, g)$ with $n = pq$ an RSA modulus and $g \in \ZZ_{n^2}^*$ of order a nonzero multiple of $n$ ($g = 1+n$ suffices), and encrypts $m \in \ZZ_n$ as $c = g^m r^n \bmod n^2$ for $r \getsr \ZZ_n^*$; the scheme is semantically secure iff DCR is hard — [[Pai99 - Public-key cryptosystems based on composite degree residuosity classes|Pai99]].

## Sketch

The reduction sets the challenge ciphertext to $c^* = g^{m_b} \cdot z \bmod n^2$ for DCR challenge $z$: if $z$ is an $n$-th residue this is a correctly distributed encryption of $m_b$, and if $z$ is uniform in $\ZZ_{n^2}^*$ the ciphertext is uniform and independent of $b$.

```pseudocode
\begin{algorithm}
\algname{Algorithm}
\caption{$\KeyGen(1^\secpar)$}
\begin{algorithmic}
\State sample distinct $\secpar$-bit primes $p, q$; $n \gets pq$; $\varphi \gets (p-1)(q-1)$
\Comment{Equal length gives $\gcd(n, \varphi) = 1$}
\Return $(\sk, \pk) \gets ((n, \varphi), n)$
\end{algorithmic}
\end{algorithm}

\begin{algorithm}
\algname{Algorithm}
\caption{$\Enc(\pk, m)$}
\begin{algorithmic}
\State $r \getsr \ZZ_n^*$
\Comment{$m \in \ZZ_n$; $g = 1+n$ has order $n$ in $\ZZ_{n^2}^*$}
\Return $c \gets (1+n)^m \cdot r^n \bmod n^2$
\end{algorithmic}
\end{algorithm}

\begin{algorithm}
\algname{Algorithm}
\caption{$\Dec(\sk, c)$}
\begin{algorithmic}
\State $u \gets c^{\varphi} \bmod n^2$
\Return $m \gets \frac{u - 1}{n} \cdot \varphi^{-1} \bmod n$
\Comment{$u = 1 + m \varphi n \bmod n^2$}
\end{algorithmic}
\end{algorithm}
```

## Notes

- The simplification $g = 1+n$ and the generalisation to modulus $n^{s+1}$ are from [[DJ01 - A Generalisation, a Simplification and Some Applications of Paillier's Probabilistic Public-Key System|DJ01]].
- Efficiency: a ciphertext is one element of $\ZZ_{n^2}^*$, twice the length of a plaintext in $\ZZ_n$. With $g = 1 + n$, $g^m \equiv 1 + mn \pmod{n^2}$, so encryption costs one exponentiation $r^n \bmod n^2$ and decryption one exponentiation by $\varphi$ — standard. Working modulo $n^{s+1}$ with plaintexts in $\ZZ_{n^s}$ lowers the expansion to $(s+1)/s$ — [[DJ01 - A Generalisation, a Simplification and Some Applications of Paillier's Probabilistic Public-Key System|DJ01]].
