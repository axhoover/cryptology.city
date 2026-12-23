---
type: complexity-class
status: draft
aliases:
  - SZK
  - Statistical zero-knowledge
title: Statistical zero-knowledge
id: szk
variants:
  honest-verifier-szk: "#honest-verifier-szk"
  coszk: "#coszk"
  statistical-difference: "#statistical-difference"
  szk-hardness: "#average-case-hardness"
  szk-worst-case-hardness: "#worst-case-hardness"
---

# Statistical zero-knowledge

The class of decision problems for which a "yes" answer can be verified by a *statistical zero-knowledge proof protocol*. In such an interactive proof (see [[interactive-proof-systems|IP]]), we have a probabilistic polynomial-time verifier, and a prover who has unbounded computational resources. By exchanging messages with the prover, the verifier must become convinced (with high probability) that the answer is "yes," *without learning anything else about the problem* (statistically).

A promise problem $\Pi = (\Pi_Y, \Pi_N)$ is in $\classSZK$ if it has an interactive proof $(P, V)$, with $V$ probabilistic polynomial-time and $P$ unbounded, such that: $V$, interacting with $P$, accepts every $x \in \Pi_Y$ with probability at least $2/3$; for every prover $P^*$, $V$ accepts every $x \in \Pi_N$ with probability at most $1/3$; and for every non-uniform probabilistic polynomial-time verifier $V^*$, with an advice string of polynomial length that absorbs any auxiliary input, there is a non-uniform expected-polynomial-time simulator $S$ with $\|S(x) - \View_{V^*}(x)\|_{\mathrm{TV}} \le \mu(|x|)$ for a negligible $\mu$ and every $x \in \Pi_Y$. Here $\View_{V^*}(x)$ consists of the coins of $V^*$ and the messages it receives from $P$ on input $x$ — standard.

See the complexity zoo entry [here](https://complexityzoo.net/Complexity_Zoo:S#szk).

## Known relationships

- Graph non-isomorphism has a perfect zero-knowledge proof, so it lies in SZK — [[GMW91 - Proofs that yield nothing but their validity or all languages in NP have zero-knowledge proof systems|GMW91]]
- SZK is closed under complement ([[coszk-to-szk-oka96|SZK = coSZK]]) — [[Oka96 - On Relationships between Statistical Zero-Knowledge Proofs|Oka96]] for honest verifiers, [[GSV98 - Honest-Verifier Statistical Zero-Knowledge Equals General Statistical Zero-Knowledge|GSV98]]; simpler proof in [[SV03 - A Complete Problem for Statistical Zero Knowledge|SV03]]
- SZK ⊆ [[arthur-merlin|AM]] ∩ [[co-arthur-merlin|coAM]] — [[AH91 - Statistical zero-knowledge languages can be recognized in two rounds|AH91]] (AM), [[For87 - The Complexity of Perfect Zero-Knowledge|For87]] (coAM); in particular SZK does not contain NP-complete problems unless PH collapses — [[BHZ87 - Does co-NP Have Short Interactive Proofs|BHZ87]]
- [[szk-hardness-to-owf-ost91|Average-case-hard SZK implies OWFs]]: if some problem in SZK is hard on average over an efficiently samplable distribution, then [[hash-function#preimage-resistance-one-wayness|one-way functions]] exist — [[Ost91 - One-way functions, hard on average problems, and statistical zero-knowledge proofs|Ost91]]
  - From worst-case hardness alone (SZK ⊄ BPP), auxiliary-input one-way functions exist — [[OW93 - One-way functions are essential for non-trivial zero-knowledge|OW93]]
- [[statistical-difference-to-szk-sv03|Statistical Difference is SZK-complete]] — [[SV03 - A Complete Problem for Statistical Zero Knowledge|SV03]], [[GSV98 - Honest-Verifier Statistical Zero-Knowledge Equals General Statistical Zero-Knowledge|GSV98]]

## Honest-verifier SZK

$\mathbf{HVSZK}$ is the class of problems with an interactive proof that is statistically zero-knowledge against the honest verifier only: the simulator need only reproduce the view of the verifier that follows the protocol — [[GSV98 - Honest-Verifier Statistical Zero-Knowledge Equals General Statistical Zero-Knowledge|GSV98]]. $\mathbf{HVSZK}$ is defined as $\classSZK$ with $V^* = V$ only.

## coSZK

$\mathbf{coSZK}$ is the class of complements of problems in SZK — [[Oka96 - On Relationships between Statistical Zero-Knowledge Proofs|Oka96]].

## Statistical Difference

$\mathrm{SD}^{\alpha,\beta}$ is the promise problem whose instances are pairs of circuits $(C_0, C_1)$ sampling distributions $D_0, D_1$, with yes-instances $\|D_0 - D_1\|_{\mathrm{TV}} \ge \alpha$ and no-instances $\|D_0 - D_1\|_{\mathrm{TV}} \le \beta$. _Statistical Difference_ $\mathrm{SD}$ is $\mathrm{SD}^{2/3,1/3}$. For constants $\alpha^2 > \beta$, polarization reduces $\mathrm{SD}^{\alpha,\beta}$ to it — [[SV03 - A Complete Problem for Statistical Zero Knowledge|SV03]].

## Average-case hardness

$\classSZK$ is **hard on average** if there are a promise problem $\Pi = (\Pi_Y, \Pi_N) \in \classSZK$ and a PPT sampler $D$ with $D(1^n) \in \Pi_Y \cup \Pi_N$ such that for all efficient $\calA$,

$$
\Pr_{x \gets D(1^n)}\!\left[\calA(x) = \Pi(x)\right] \le \frac{1}{2} + \negl(n),
$$

where $\Pi(x) = 1$ if $x \in \Pi_Y$ and $\Pi(x) = 0$ if $x \in \Pi_N$, and the probability is also over the coins of $\calA$ — standard.

## Worst-case hardness

$\classSZK$ is **hard in the worst case** if some promise problem $\Pi \in \classSZK$ has the following property: for every polynomial $q$ and all sufficiently large $s$, no circuit of size $q(s)$ decides $\Pi$ on all its instances of size at most $s$ — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]], Definition 6.1. Excluding circuits that succeed for infinitely many $s$ makes this almost-everywhere hardness. Since [[#Statistical Difference|Statistical Difference]] is complete for $\classSZK$ under reductions that enlarge instances polynomially, $\classSZK$ is hard in the worst case exactly when Statistical Difference is — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]]. With sub-exponentially secure perfectly correct iO and one-way functions it gives [[lossy-trapdoor-function|lossy trapdoor functions]] ([[subexponential-io-and-owf-and-szk-worst-case-hardness-to-lossy-trapdoor-function-cla26q|Sub-exponential iO + OWF + worst-case-hard SZK ⇒ Lossy TDF]]) — [[Cla26q - Lossy Trapdoor Functions from Obfuscation and Worst-Case Hardness|Cla26q]].

<!-- BEGIN GENERATED participates-in 8e84fca9f368 -->

## Participates in

**Builds on Statistical zero-knowledge**

- [[coszk-to-szk-oka96|SZK = coSZK]] (via [[statistical-zero-knowledge#coszk|coSZK]])
- [[honest-verifier-szk-to-szk-gsv98|HVSZK = SZK]] (via [[statistical-zero-knowledge#honest-verifier-szk|Honest-verifier SZK]])
- [[statistical-difference-to-szk-sv03|Statistical Difference is SZK-complete]] (via [[statistical-zero-knowledge#statistical-difference|Statistical Difference]])
- [[subexponential-io-and-owf-and-szk-worst-case-hardness-to-lossy-trapdoor-function-cla26q|Sub-exponential iO + OWF + worst-case-hard SZK ⇒ Lossy TDF]] (via [[statistical-zero-knowledge#worst-case-hardness|Worst-case hardness]])
- [[szk-hardness-to-owf-ost91|Average-case-hard SZK ⇒ OWF]] (via [[statistical-zero-knowledge#average-case-hardness|Average-case hardness]])
- [[szk-to-am|SZK ⊆ AM]]
- [[szk-to-coam|SZK ⊆ coAM]]
- [[szk-to-czk|SZK ⊆ CZK]]
- [[szk-to-ip|SZK ⊆ IP]]
- [[szk-to-qszk|SZK ⊆ QSZK]]

**Produces Statistical zero-knowledge**

- [[coszk-to-szk-oka96|SZK = coSZK]]
- [[dlog-to-szk-gk93|DLOG ∈ SZK]]
- [[gapsvp-to-szk-mv03|GapSVP ∈ SZK for γ ≥ √(n/log n)]]
- [[honest-verifier-szk-to-szk-gsv98|HVSZK = SZK]]
- [[qr-to-szk-gmr85|QR ∈ SZK]]
- [[statistical-difference-to-szk-sv03|Statistical Difference is SZK-complete]]

**Barriers**

- [[no-crhf-to-szk-hardness-bd19|No fully-black-box reduction from CRHF to average-case-hard SZK]] (via [[statistical-zero-knowledge#average-case-hardness|Average-case hardness]])
- [[no-io-and-owp-to-szk-hardness-bdv17|No fully-black-box reduction from iO + OWP to average-case-hard SZK]] (via [[statistical-zero-knowledge#average-case-hardness|Average-case hardness]])

<!-- END GENERATED participates-in -->
