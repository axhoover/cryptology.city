---
type: reduction
status: draft
title: LWE ⇒ IBE (Gentry–Peikert–Vaikuntanathan, random oracle model)
aliases:
  - GPV IBE
id: red-lwe-to-ibe-gpv08
kind: implication
hypotheses: [polynomial-ratio-lwe]
conclusion: ind-id-cpa
class: fully-black-box
model: rom
source:
  - "[[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]]"
security-loss: "a factor about the number of random-oracle queries, from guessing the challenge identity's query"
rationale:
  class: "The scheme is one fixed construction from LWE samples and a lattice trapdoor, and the reduction runs the IBE adversary only as an oracle on a public key built from its LWE challenge."
  model: "The reduction programs the hash from identities to syndromes, modelled as a random oracle, by sampling each preimage first."
  formal: "The Lean proves, for adaptive identities with at most $Q_H$ hashed identities, $\\Adv^{\\text{ind-id-cpa}} \\le 2Q_H \\cdot \\Adv^{\\text{lwe}}(\\calR) + 2\\varepsilon_{\\mathrm{TG}} + 2Q_H\\varepsilon_{\\mathrm{Pre}} + 4Q_H\\varepsilon_{\\mathrm{Img}}$ for one fixed reduction $\\calR$ using $m+1$ LWE samples, and correctness for every hash function whenever preimages satisfy $\\|\\mathbf{e}\\|_\\infty \\le \\beta$, noise is at most $B$ in absolute value and $4B(m\\beta+1)+2 \\le q$; that trapdoor generation is $\\varepsilon_{\\mathrm{TG}}$-close to uniform and preimage sampling is $\\varepsilon_{\\mathrm{Pre}}$-close to the ideal conditional distribution are hypotheses, not derived from GPV08's lattice algorithms, and the polynomial modulus-to-noise regime is not fixed."
formal:
  - theorem: CityLatIBE.gpv_secure
    prove2me: 9649595b-6b93-56c4-879d-0bf3cd641d08
    covers: part
  - theorem: CityLatIBE.gpv_correct
    prove2me: 888ac6ac-e6ad-518c-9c98-ef6c220af996
  - theorem: CityLatIBE.lhl_leak
    prove2me: 7a679190-0df5-5f82-bada-08009f3ae917
---

# LWE ⇒ IBE (Gentry–Peikert–Vaikuntanathan, random oracle model)

## Statement

If [[learning-with-errors#lwe-with-polynomial-modulus-to-noise-ratio|LWE is hard with polynomial modulus-to-noise ratio]], then in the [[random-oracle-model|random-oracle model]] there is an [[identity-based-encryption#ind-id-cpa-security|IND-ID-CPA-secure]] [[identity-based-encryption|IBE]] scheme: the master public key is an $\mathbf{A} \in \ZZ_q^{n \times m}$, statistically close to uniform, generated with a short basis of $\Lambda_q^{\perp}(\mathbf{A})$, the key for an identity $\mathit{id}$ is a short $\mathbf{e}$ with $\mathbf{A}\mathbf{e} = H(\mathit{id}) \bmod q$ sampled from a discrete Gaussian with that basis, and encryption is dual-Regev encryption under $(\mathbf{A}, H(\mathit{id}))$ — [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]]. With GPV08's parameters, the shortness of $\mathbf{e}$ bounds the decryption noise, so decryption errs with negligible probability — [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]].

## Sketch

Preimage sampling makes the key $\mathbf{e}$ a discrete Gaussian conditioned on $\mathbf{A}\mathbf{e} = H(\mathit{id})$, so the reduction can sample $\mathbf{e}$ first and program $H(\mathit{id}) := \mathbf{A}\mathbf{e}$, which is statistically close to uniform, for every identity except the guessed challenge identity, whose syndrome it takes from its LWE samples. Dual-Regev ciphertexts under that syndrome are then pseudorandom by LWE — [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]].

## Notes

- The scheme is anonymous: ciphertexts are pseudorandom, so they hide the identity as well as the message — [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]].
- Standard-model lattice IBE and HIBE follow from basis delegation: [[lwe-to-hibe-selective-security-chkp10|LWE ⇒ selectively secure HIBE]] — [[CHKP10 - Bonsai Trees, or How to Delegate a Lattice Basis|CHKP10]], [[ABB10 - Efficient Lattice (H)IBE in the Standard Model|ABB10]].
- The same preimage-sampleable functions give hash-and-sign signatures: [[sis-to-ds|SIS ⇒ SUF-CMA DS]] — [[GPV08 - Trapdoors for hard lattices and new cryptographic constructions|GPV08]].
