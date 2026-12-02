---
type: reduction
status: draft
title: "cPIR with total communication below n ⇒ OT"
aliases: []
id: red-cpir-to-ot-dmo00
kind: implication
hypotheses: [total-nontrivial-cpir]
conclusion: ot
class: unstated
model: standard
source:
  - "[[DMO00 - Single Database Private Information Retrieval Implies Oblivious Transfer|DMO00]]"
security-loss: ""
rationale:
  formal: "Proved for a perfectly correct one-round PIR on $n$-bit databases whose answers have $\\ell < n$ bits, with no bound on the query length: the $k$-run construction is a perfectly correct bit OT, statistically sender-private against honest-but-curious receivers with advantage at most $e^{-k/(n-1)}$, and receiver-private with advantage at most the sum of the PIR privacy advantages of $k$ fixed reductions; security against malicious parties and the completeness of OT are not formalized."
formal:
  - theorem: CityDMO.main
    prove2me: c0b6baab-4961-5ac2-92a8-81df91309768
    covers: part
  - theorem: CityDMO.correct
    prove2me: c2ab9bd6-0b97-57ba-be9b-aecf018e0cdb
  - theorem: CityDMO.sender_private
    prove2me: 1c168ba5-2989-51e9-84ba-dd9568246acd
  - theorem: CityDMO.receiver_private
    prove2me: 813dc044-b044-537c-af3f-f960b7f8b2d7
  - theorem: CityDMO.guess_bound
    prove2me: 73ca17fb-9188-566f-8268-96dcfc91d2c7
  - theorem: CityDMO.no_statistical
    prove2me: 9255c633-adae-5230-8609-7b690c0ec6be
---

# cPIR with total communication below n ⇒ OT

## Statement

Any single-server [[single-server-private-information-retrieval|PIR]] [[single-server-private-information-retrieval#pir-with-total-communication-below-n|with total communication]] $c(n) < n$ on an $n$-bit database, non-trivial in DMO00's sense, implies [[oblivious-transfer|OT]] — [[DMO00 - Single Database Private Information Retrieval Implies Oblivious Transfer|DMO00]]. Such PIR is therefore complete for secure two-party and multi-party computation — [[DMO00 - Single Database Private Information Retrieval Implies Oblivious Transfer|DMO00]].

## Notes

- The result is strong evidence that one-way functions are necessary but not sufficient for PIR with total communication below $n$ (DMO00's non-trivial PIR), the latter by composition with [[IR89 - Limits on the provable consequences of one-way permutations|IR89]], which rules out relativizing constructions of key agreement from one-way permutations — [[DMO00 - Single Database Private Information Retrieval Implies Oblivious Transfer|DMO00]].
