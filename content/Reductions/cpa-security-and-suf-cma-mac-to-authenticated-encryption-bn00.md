---
type: reduction
status: draft
title: "CPA-secure SKE + arbitrary-length SUF-CMA MAC ⇒ AE (Encrypt-then-MAC)"
aliases: []
id: red-cpa-security-and-suf-cma-mac-to-authenticated-encryption-bn00
kind: implication
hypotheses: [cpa-security, arbitrary-length-suf-cma-mac]
conclusion: authenticated-encryption
class: fully-black-box
model: standard
source:
  - "[[BN00 - Authenticated Encryption Relations among Notions and Analysis of the Generic Composition Paradigm|BN00]]"
security-loss: "none in the privacy term; factor $q_V$ in the integrity term: an INT-CTXT adversary making $q_E$ encryption and $q_V$ verification queries has advantage at most $q_V$ times the SUF-CMA advantage of a forger making $q_E$ tag queries"
rationale:
  class: "Encrypt-then-MAC calls the SKE and MAC algorithms only as oracles; the CPA reduction runs any adversary as an oracle and tags ciphertexts under a key it samples, and the forger runs it as an oracle and outputs a uniformly chosen one of its verification queries."
  security-loss: "The SUF-CMA game takes one final forgery and has no verification oracle, so the forger answers verification queries on outputs of the encryption oracle by decrypting under the SKE key it samples and all others with 0, and guesses which query is the first valid one the encryption oracle did not output."
  formal: "Proved for a perfectly correct $\\SKE$ and a deterministic $\\MAC$ whose honest tags verify, with query budgets enforced by the challenger and fixed black-box reductions: the CPA advantage against Encrypt-then-MAC equals the CPA advantage of a reduction against $\\SKE$, the INT-CTXT advantage with $q_V$ verification queries is at most $q_V$ times the single-forgery SUF-CMA advantage of a reduction, and composing with CPA + INT-CTXT ⇒ CCA gives $\\Adv^{\\mathrm{cca}} \\le \\Adv^{\\mathrm{cpa}}_{\\SKE} + 2 q_D \\cdot \\Adv^{\\mathrm{suf\\text{-}cma}}_{\\MAC}$. Schemes with correctness error are not covered."
formal:
  - theorem: CityEtM.etm_cpa
    prove2me: 3cdb3c6c-2c77-5774-96d7-1e85fdb602ab
    covers: part
  - theorem: CityEtM.etm_int
    prove2me: 99e2f24d-121f-5e47-a6ce-5fc0cc42686d
  - theorem: CityEtM.etm_cca
    prove2me: 364b54de-7fc7-5a3d-a9b9-2522eb5e3b52
---

# CPA-secure SKE + arbitrary-length SUF-CMA MAC ⇒ AE (Encrypt-then-MAC)

## Statement

Let $\SKE = (\KeyGen, \Enc, \Dec)$ be a [[symmetric-key-encryption#cpa-security|CPA-secure]] [[symmetric-key-encryption|SKE]] scheme and $\MAC = (\KeyGen, \Tag, \Vrfy)$ a [[message-authentication-code#strong-unforgeability|SUF-CMA-secure]] [[message-authentication-code|MAC]] for [[message-authentication-code#strongly-unforgeable-macs-for-arbitrary-length-messages|arbitrary-length messages]], so that it tags every ciphertext of $\SKE$. Encrypt-then-MAC under an $\SKE$ key $k_e$ and an independent $\MAC$ key $k_m$, which encrypts $m$ to $(c, \Tag(k_m, c))$ for $c \gets \Enc(k_e, m)$ and decrypts $(c, t)$ to $\Dec(k_e, c)$ if $\Vrfy(k_m, c, t) = 1$ and to $\bot$ otherwise, is an [[authenticated-encryption|authenticated encryption]] scheme: it is [[authenticated-encryption#privacy|CPA-secure]] and [[authenticated-encryption#integrity-of-ciphertexts|INT-CTXT-secure]] — [[BN00 - Authenticated Encryption Relations among Notions and Analysis of the Generic Composition Paradigm|BN00]]. Encrypt-then-MAC is $(1-\varepsilon_{\SKE}-\varepsilon_{\MAC})$-correct for a $(1-\varepsilon_{\SKE})$-correct $\SKE$ and a $(1-\varepsilon_{\MAC})$-correct $\MAC$, by a union bound, with the message space of $\SKE$ — standard.

## Sketch

A CPA adversary against $\SKE$ samples $k_m$ and tags the ciphertexts it receives. A pair $(c, t)$ that verifies and was not output by the encryption oracle is a message–tag pair that the tag oracle never returned, which is a strong forgery.

## Notes

- With strong unforgeability defined through a verification oracle, the forger forwards every verification query, and the INT-CTXT advantage is at most the SUF-CMA advantage at $q_V$ verification queries — [[BN00 - Authenticated Encryption Relations among Notions and Analysis of the Generic Composition Paradigm|BN00]]; passing from that notion to the single-forgery one costs the factor $q_V$ — [[BGM04 - The Power of Verification Queries in Message Authentication and Authenticated Encryption|BGM04]].
- With a MAC that is only [[message-authentication-code#unforgeability|UF-CMA-secure]], Encrypt-then-MAC can fail INT-CTXT security and CCA security — [[BN00 - Authenticated Encryption Relations among Notions and Analysis of the Generic Composition Paradigm|BN00]].
