---
type: reduction
status: draft
title: "PRF ⇒ logarithmic-overhead ORAM (OptORAMa)"
aliases: []
id: red-prf-to-logarithmic-oram-akl-20
kind: implication
hypotheses: [prf]
conclusion: logarithmic-oram
class: fully-black-box
model: standard
source:
  - "[[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]]"
security-loss: ""
rationale:
  class: "The construction evaluates the PRF only as an oracle and its bandwidth does not depend on the PRF's implementation, and the proof replaces the PRF by a random function, so the reduction runs any access-pattern distinguisher only as an oracle."
  formal: "Proved in an IO model with $w$-bit words and an ORAM machine with $1024$ word registers, for every $N \\ge 1$ with $32N \\le 2^w$ and every $\\secpar \\ge 2^{16}$ with $\\log_2 \\log_2 \\secpar \\le 2^{16}$, writing $\\ell = \\lfloor \\log_2 \\secpar \\rfloor$ and $L = \\lceil \\log_2 N \\rceil$: every run of $T$ accesses makes at most $2^{1200} T (L + L^2/\\ell^2 + \\lfloor \\log_2 \\ell \\rfloor^9 + 1)$ memory accesses, all at addresses below $2^{1200}(N + \\ell^{12})$; with a random oracle, one simulator makes the real history $T(N+1)^2 \\ell^{-\\ell/2}$-close in statistical distance to the ideal one for every adaptive adversary and every $T \\le 2^w$; and replacing the oracle by a PRF adds at most the PRF advantage of a fixed reduction. The supporting theorems (tight compaction, perfectly secure ORAM, oblivious hash tables, interspersing, Cuckoo hashing with a stash) are proved with explicit constants. The step from these bounds to $O(\\log N)$ overhead and negligible error for $\\secpar \\le N \\le T \\le \\poly(\\secpar)$, and the efficiency of the local computation, are not formalized."
formal:
  - theorem: OptORAM.optorama_main
    prove2me: 03f9f5ba-0666-5518-8183-283cf3115fe2
    covers: part
  - theorem: OptCompact.tight_compaction
    prove2me: 22da7030-3d6c-542b-a9c7-0a0ae3969080
  - theorem: OptORAM.perfect_oram
    prove2me: 583e1f9e-a5e7-59a6-bb6c-2501741222ac
  - theorem: OptHT.comb_ht
    prove2me: f478f61a-660b-531b-af91-040fee4c2eb3
  - theorem: OptHT.small_ht
    prove2me: 817acff8-99aa-56d7-ad23-9d923e10e95a
  - theorem: OptHT.cuckoo_ht
    prove2me: 57c5eb2b-5ebc-58ba-88f3-2efa18ac5d8d
  - theorem: OptShuffle.perfect_orp
    prove2me: 496689ad-1ff0-5345-b851-372cf9911a11
  - theorem: OptShuffle.intersperse
    prove2me: 5f26be4b-644b-5349-a1eb-da82dbe3cd50
  - theorem: OptShuffle.intersperse_multi
    prove2me: 4de2156d-621d-59ba-b3c8-d7b6f76a5457
  - theorem: OptShuffle.intersperse_rd
    prove2me: c27b734b-4433-5e24-9db2-aa3b7d2f7b81
  - theorem: OptCompact.distribution
    prove2me: 03e44947-2434-55dc-a907-f27889dc896b
  - theorem: OptCompact.loose_compaction
    prove2me: 2aff735c-b150-5c4f-94b3-a0059044a3a9
  - theorem: OptCompact.expander_family
    prove2me: c3ca07bb-1e0b-5019-bccc-a1016ac9dfb6
  - theorem: OptCompact.compaction_of_expanders
    prove2me: 26e3e830-256b-520e-ae46-d01b3fe09b8f
  - theorem: OptCompact.oblivious_sort
    prove2me: 77144574-fc4f-520e-b659-c9e44c842b3c
  - theorem: OptBins.cuckoo_stash
    prove2me: b9748b79-edcf-5440-a6c2-1436abcbfc97
  - theorem: OptBins.chernoff_load
    prove2me: a3e95f84-d3a9-5a49-9be9-9f30c006c35e
  - theorem: OptBins.bin_split
    prove2me: 23350971-7c27-5987-9f75-fa5336c9bbe5
---

# PRF ⇒ logarithmic-overhead ORAM (OptORAMa)

## Statement

If a [[pseudorandom-function|PRF]] secure against every efficient adversary exists, then for all $\secpar \le N \le T \le \poly(\secpar)$ there is an [[oblivious-ram|ORAM]] over $N$ blocks of at least $\log N$ bits with $O(\log N)$ amortized bandwidth blowup over $T \ge N$ accesses, whose security failure probability is negligible in $\secpar$. It keeps $O(1)$ words of client state besides the PRF key and needs no large-word assumption, so it is a [[oblivious-ram#logarithmic-overhead-oram|logarithmic-overhead ORAM]] — [[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]]. One-way functions suffice, by [[owf-to-prg-hill99|OWF ⇒ PRG]], [[prg-to-prf-ggm86|PRG ⇒ Compression-function PRF (GGM)]] and [[compression-function-prf-to-prf|Compression-function PRF ⇒ PRF]] — [[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]]. The overhead matches the $\Omega(\log N)$ lower bound for online ORAM ([[no-oram-to-sublogarithmic-oram-ln18|No reduction from ORAM to sublogarithmic-overhead ORAM]]), so it is optimal — [[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]].

## Notes

- PanORAMa earlier reached $O(\log N \cdot \log\log N)$ amortized bandwidth blowup, with client storage of $O(1)$ blocks and blocks of $\Omega(\log N)$ bits — [[PPRY18 - PanORAMa Oblivious RAM with Logarithmic Overhead|PPRY18]]; OptORAMa builds on it — [[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]].
- One building block is a deterministic linear-time oblivious algorithm for tight compaction, improving the previously best deterministic and randomized algorithms, which run in time $O(n \log n)$ and $O(n \log\log n)$ — [[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]].
- With a private random oracle in place of the PRF, the construction is statistically secure — [[AKL+20 - OptORAMa Optimal Oblivious RAM|AKL+20]].
