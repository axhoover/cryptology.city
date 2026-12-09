---
type: reduction
status: draft
title: "Length-preserving PRF ⇒ nonce-based MAC (Wegman–Carter)"
aliases: []
id: red-prf-to-nonce-based-mac
kind: implication
hypotheses: [length-preserving-prf]
conclusion: nonce-based-mac
class: fully-black-box
model: standard
source: folklore
security-loss: "for a forger making $q$ tag queries, $\\Adv^{\\ufcma}_{\\MAC,\\calA}(\\secpar) \\le \\Adv^{\\mathrm{prf}}_{\\PRF,\\calB}(\\secpar) + \\varepsilon$ with $\\calB$ making $q+1$ queries"
rationale:
  class: "The MAC calls the PRF only as an oracle, the reduction runs the forger once as an oracle with a hash function it samples itself, and the random-function case is bounded information-theoretically."
---

# Length-preserving PRF ⇒ nonce-based MAC (Wegman–Carter)

## Statement

Let $\PRF = (\KeyGen, \Eval)$ be a [[pseudorandom-function#length-preserving-prfs|length-preserving PRF]], with domain and range $\bits^\tau$ for a polynomially bounded $\tau = \tau(\secpar) = \omega(\log \secpar)$ computable from $1^\secpar$ in polynomial time, so that its domain $\calN := \bits^\tau$ has size superpolynomial in $\secpar$, as the nonce space of a [[message-authentication-code#nonce-based-macs|nonce-based MAC]] does. Write $F_k := \Eval(k, \cdot)$, and let $\calH$ be an efficiently sampleable and computable $\varepsilon$-[[universal-hash-function#almost-xor-universal|almost XOR-universal]] family of functions $\calM \to \bits^\tau$. The Wegman–Carter MAC has key $(k, h)$ with $k \gets \KeyGen(1^\secpar)$ and $h \getsr \calH$, nonce space $\calN$, and

$$
\Tag((k, h), n, m) := F_k(n) \oplus h(m), \qquad \Vrfy((k, h), n, m, t) := [t = F_k(n) \oplus h(m)].
$$

For every efficient $\calA$ making $q$ queries in the UF-CMA game for [[message-authentication-code#nonce-based-macs|nonce-based MACs]] there is an efficient $\calB$ making $q + 1$ queries with

$$
\Adv^{\ufcma}_{\MAC,\calA}(\secpar) \le \Adv^{\mathrm{prf}}_{\PRF,\calB}(\secpar) + \varepsilon,
$$

so for negligible $\varepsilon$ the Wegman–Carter MAC is a UF-CMA-secure nonce-based MAC — folklore.

## Sketch

$\calB$ samples $h \getsr \calH$, answers each query $(n_i, m_i)$ of $\calA$ with $\calO(n_i) \oplus h(m_i)$, and outputs $1$ iff $\calA$'s output $(\hat n, \hat m, \hat t)$ has $(\hat n, \hat m)$ unqueried and $\hat t = \calO(\hat n) \oplus h(\hat m)$. With a uniformly random function as $\calO$, the tags under distinct nonces are independent uniform values that carry no information about $h$. A forgery under an unused nonce $\hat n$ succeeds with probability $2^{-\tau}$, since $\calO(\hat n)$ is uniform given $\calA$'s view, and $2^{-\tau} \le \varepsilon$ for every $\varepsilon$-almost XOR-universal family into $\bits^\tau$. One under a used nonce $n_i$ needs $h(\hat m) \oplus h(m_i) = \hat t \oplus t_i$ for $\hat m \ne m_i$, which has probability at most $\varepsilon$.

## Notes

- The argument uses only that the nonce space is superpolynomial and that the range is $\bits^\tau$: for a [[pseudorandom-function|PRF]] with any domain $\calN$ of superpolynomial size and range $\bits^\tau$, the same MAC with nonce space $\calN$ has the same bound — folklore. A PRF with range $\bits$ has $\tau = 1$, and every $\varepsilon$-almost XOR-universal family into $\bits$ has $\varepsilon \ge 1/2$, so the bound is never negligible for it — standard.
- In the counter-based form of the [[message-authentication-code#nonce-based-macs|Wegman–Carter MAC]], with a PRF $F_k : \bits^l \to \bits^\tau$, the tagger uses the nonces $0, 1, 2, \ldots$ in order and sends each with its tag. A forger that runs in time $t$, makes $q$ queries totalling $\mu$ bits and outputs a valid tag on a message it never queried succeeds with probability at most $\varepsilon + \varepsilon'(t + \Delta t, q + 1)$, where $\varepsilon'(t', q')$ bounds the advantage of every PRF distinguisher running in time $t'$ with at most $q'$ queries, and $\Delta t = O(T_h(q, \mu) + T_\calH + q(l + \tau))$ for $T_\calH$ the time to sample $h$ and $T_h(q, \mu)$ the time to hash the $q$ messages — [[Rog99 - Bucket Hashing and Its Application to Fast Message Authentication|Rog99]] (Proposition 14). The argument of the Sketch, run with nonce space $\bits^l$, covers this form: a nonce-based forger submits its $j$th message with nonce $j - 1$, and a message never queried makes the forged nonce–message pair fresh.
- With a block cipher, a [[pseudorandom-permutation#prps-on-bit-strings|PRP]] $E_k$ on $\calN = \bits^\tau$ in place of $F_k$, the [[switching-lemma|switching lemma]] applied to $\calB$'s $q + 1$ queries adds at most $(q+1)q/2^{\tau+1}$ to the bound — standard.
