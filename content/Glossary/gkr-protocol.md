---
type: glossary
status: draft
aliases:
  - GKR
  - GKR protocol
title: GKR protocol
id: gkr-protocol
formal:
  - theorem: CityGKR.gkr_sound
    prove2me: f1f886c6-a20c-51da-82c4-7299ee53b8aa
  - theorem: CityGKR.gkr_rbr
    prove2me: 7ce71c85-7959-5887-8d51-d52f48dec256
  - theorem: CityGKR.gkr_identity
    prove2me: 318fe9b2-6c82-5b17-b1f1-884e9bab9c8b
  - theorem: CityGKR.gkr_enum
    prove2me: eb44733c-82a2-526f-92db-74bab1bf1a71
  - theorem: CityGKR.sumcheck_sound
    prove2me: cbc495a5-ca76-58d2-bce5-1414203a8d12
  - theorem: CityGKR.sound_to_rbr
    prove2me: 82c39dbd-3e67-5eb8-9e56-76b77e2255ea
  - theorem: CityGKR.rbr_sound
    prove2me: 6679be9c-2e53-5576-b245-1ebcffe6093e
  - theorem: CityGKR.arg_sound
    prove2me: b3d3988d-2abc-519a-94c3-da5056d3080f
  - theorem: CityGKR.arg_sound_sis
    prove2me: 457782e1-f373-5871-a803-8d378e115f12
  - theorem: CityGKR.arg_complete
    prove2me: 85baa1e3-48d9-59ff-b8b4-3e37afee0e97
  - theorem: CityGKR.gkr_complete
    prove2me: 7a899cdd-d499-5f5c-be5e-8b47e8142f2c
  - theorem: CityGKR.sumcheck_complete
    prove2me: 2da3a420-1d12-5e8b-951f-e66e19c6e4c9
  - theorem: CityGKR.mle_bool
    prove2me: 4a1204b5-2c82-5499-94cb-4c00a789b094
  - theorem: CityGKR.fs_complete
    prove2me: 24933e07-227d-54f0-a1f7-f4af8fa60ade
---

# GKR protocol

The GKR protocol is a public-coin [[interactive-proof-systems|interactive proof]] for every language computable by a log-space-uniform Boolean circuit of depth $d$ on inputs of length $n$, with a prover running in time $\poly(n)$, a verifier running in time $n \cdot \poly(d, \log n)$ and space $O(\log n)$, and $\poly(d, \log n)$ communication — [[GKR15 - Delegating Computation Interactive Proofs for Muggles|GKR15]].

## Protocol

Let $C$ be a layered arithmetic circuit over a finite field $\FF$ with layers $0, \ldots, d$, layer $0$ the output and layer $d$ the input, and $S_i = 2^{s_i}$ gates in layer $i$, each gate of layer $i < d$ an addition or multiplication of two gates of layer $i + 1$. Write $V_i : \bits^{s_i} \to \FF$ for the gate values of layer $i$ on input $x$, $\tilde V_i$ for its multilinear extension, and $\widetilde{\mathrm{add}}_i, \widetilde{\mathrm{mult}}_i$ for the multilinear extensions of the wiring predicates, which on $(a, b, c)$ indicate that gate $a$ of layer $i$ adds, respectively multiplies, gates $b$ and $c$ of layer $i + 1$. Write $\beta_s(z, a) = \prod_{j=1}^{s}\left((1 - z_j)(1 - a_j) + z_j a_j\right)$ for the multilinear extension of the equality predicate on $\bits^s$. Then for every $i < d$ and $z \in \FF^{s_i}$

$$
\tilde V_i(z) = \sum_{a \in \bits^{s_i}} \sum_{b, c \in \bits^{s_{i+1}}} \beta_{s_i}(z, a) \left[\widetilde{\mathrm{add}}_i(a, b, c)\left(\tilde V_{i+1}(b) + \tilde V_{i+1}(c)\right) + \widetilde{\mathrm{mult}}_i(a, b, c)\, \tilde V_{i+1}(b)\, \tilde V_{i+1}(c)\right]
$$

— [[Tha13 - Time-Optimal Interactive Proofs for Circuit Evaluation|Tha13]]. The verifier starts from a claim about $\tilde V_0$ at a random point, determined by the claimed output. For each layer, the sum-check protocol — [[LFKN90 - Algebraic Methods for Interactive Proof Systems|LFKN90]] — reduces the claim about $\tilde V_i(z)$ to claims about $\tilde V_{i+1}$ at two random points $b^*, c^*$, which the verifier combines into one claim at a random point of the line through them, after the prover sends the restriction of $\tilde V_{i+1}$ to that line — [[GKR15 - Delegating Computation Interactive Proofs for Muggles|GKR15]]. After layer $d - 1$ the verifier checks the last claim against $\tilde V_d$, the multilinear extension of the input, which it evaluates itself — [[GKR15 - Delegating Computation Interactive Proofs for Muggles|GKR15]]. The verifier also needs low-degree extensions of the wiring predicates at single points; for log-space-uniform circuits it obtains them within its overall time bound, which is what the uniformity assumption buys — [[GKR15 - Delegating Computation Interactive Proofs for Muggles|GKR15]].

The summand is a polynomial of degree at most $2$ in each of its $s_i + 2 s_{i+1}$ variables — [[Tha13 - Time-Optimal Interactive Proofs for Circuit Evaluation|Tha13]], so by the [[schwartz-zippel-lemma|Schwartz–Zippel lemma]] a cheating prover survives each layer's sum-check with probability $O((s_i + s_{i+1})/|\FF|)$ and the line step with probability $O(s_{i+1}/|\FF|)$, for a total soundness error $O(d \log \max_i S_i / |\FF|)$ — standard.

## GKR-based succinct arguments

The standard interactive succinct argument based on the GKR protocol verifies a non-deterministic bounded-depth computation and, unlike the interactive proof above, relies on underlying cryptographic primitives — [[KRS25 - How to Prove False Statements Practical Attacks on Fiat-Shamir|KRS25]]. For every hash function, a corresponding instantiation of this argument is not adaptively sound after the [[fiat-shamir-heuristic|Fiat–Shamir]] transform: there is an explicit circuit, depending on the hash function, for which an efficient prover produces an accepting non-interactive proof of a false statement — [[KRS25 - How to Prove False Statements Practical Attacks on Fiat-Shamir|KRS25]]. More generally, for every circuit $C$ and output $y$ there is a functionally equivalent circuit $C^*$ for which an accepting proof that $C^*$ outputs $y$ can be produced, whether or not it does — [[KRS25 - How to Prove False Statements Practical Attacks on Fiat-Shamir|KRS25]]. Versions of the attack also break non-adaptive soundness, with an attacking circuit independent of the underlying cryptographic objects, but either the circuit has very large depth or the attack makes additional assumptions on the underlying primitives — [[KRS25 - How to Prove False Statements Practical Attacks on Fiat-Shamir|KRS25]]. The attacked argument is a standard protocol, unlike earlier counterexamples to Fiat–Shamir, which are protocols built to fail ([[GK03 - On the (In)security of the Fiat-Shamir Paradigm|GK03]]) — [[KRS25 - How to Prove False Statements Practical Attacks on Fiat-Shamir|KRS25]].

TODO: before this argument is registered as a variant and the KRS25 barrier against Fiat–Shamir applied to it is restored, state from KRS25's body how the witness is committed and by which commitment, how the verifier checks the final input-layer claim on the witness part, and what binding or soundness the commitment has, so that the protocol is a sound interactive argument, and which instantiation the attack breaks.

# Other results

For log-space-uniform $\mathrm{NC}$ the verifier runs in time $n \cdot \polylog(n)$ with $\polylog(n)$ communication, and all of $\classP$ has public-coin interactive proofs with log-space, polynomial-time verifiers — [[GKR15 - Delegating Computation Interactive Proofs for Muggles|GKR15]]. With the Kalai–Raz transformation from public-coin interactive proofs to 1-round arguments, log-space-uniform $\mathrm{NC}$ has designated-verifier non-interactive [[succinct-argument|arguments]] in the public-key model with polylogarithmic communication and quasi-linear verification, sound if [[single-server-private-information-retrieval#pir-with-polylogarithmic-communication|PIR with polylogarithmic communication]] exists — [[GKR15 - Delegating Computation Interactive Proofs for Muggles|GKR15]], [[KR09 - Probabilistically Checkable Arguments|KR09]]. Every language decidable in polynomial time and bounded polynomial space has an interactive proof with a polynomial-time prover, an almost-linear-time verifier and a constant number of rounds — [[RRR16 - Constant-round interactive proofs for delegating computation|RRR16]].
