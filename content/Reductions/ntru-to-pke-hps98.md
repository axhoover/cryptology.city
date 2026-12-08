---
type: reduction
status: draft
title: "NTRU ⇒ PKE"
aliases: []
id: red-ntru-to-pke-hps98
kind: implication
hypotheses: [ntru]
conclusion: pke
class: unstated
model: standard
heuristic: true
source:
  - "[[HPS98 - NTRU a ring-based public key cryptosystem|HPS98]]"
security-loss: ""
rationale:
  heuristic: "HPS98 give no security reduction for the scheme, from the NTRU problem or from any other assumption."
  formal: "Only correctness is formalized, over $\\ZZ[x]/(x^N - 1)$, for $h = g f^{-1} \\bmod q$ and $c = p r h + m \\bmod q$: if $\\|p\\,r g + f m\\|_\\infty < q/2$, decryption returns $m \\bmod p$, and the centred lift returns $m$ when its coefficients are centred modulo $p$. For ternary $g$ and coefficients of $m$ in $[-p/2, p/2]$, the Lean sufficient condition is $p(2\\|r\\|_1 + \\|f\\|_1) < q$ with $\\|\\cdot\\|_1$ the sum of absolute values of the coefficients; for $r \\in \\calL(d_r, d_r)$ and $f \\in \\calL(d_f, d_f - 1)$ this reads $p(4d_r + 2d_f - 1) < q$."
formal:
  - theorem: CityNTRU.ntru_correct
    prove2me: efb1a838-58c5-570e-ba81-ca7622b29911
    covers: part
  - theorem: CityNTRU.ntru_correct_params
    prove2me: 230302e3-4679-5d54-b788-840006625b54
  - theorem: CityNTRU.conv_norm
    prove2me: 3b454376-026f-5746-9a92-2451a41dabbb
  - theorem: CityNTRU.conv_ring
    prove2me: 7bb9d747-bf96-5b1e-8f4a-50c39fb68bbd
---

# NTRU ⇒ PKE

## Statement

[[HPS98 - NTRU a ring-based public key cryptosystem|HPS98]] build [[public-key-encryption|PKE]] over $R = \ZZ[x]/(x^n - 1)$: the public key is $h = g \cdot f^{-1} \bmod q$ for short secret $f, g$, and $m$ encrypts to $c = p \cdot r \cdot h + m \bmod q$ for short random $r$. HPS98 give no security reduction: key recovery from $h$ is the [[ntru|NTRU]] problem, and message recovery is a separate closest-vector problem.

## Sketch

Decryption computes $f \cdot c = p \cdot r \cdot g + f \cdot m \bmod q$, which holds exactly over $R$ when every coefficient of $p \cdot r \cdot g + f \cdot m$ has absolute value below $q/2$; reducing modulo $p$ then leaves $f \cdot m$, and multiplying by $f^{-1} \bmod p$ recovers $m$.

## Notes

- The unpadded scheme is not IND-CPA: HPS98 sample $g$ with equally many coefficients $+1$ and $-1$, so $g(1) = 0$ forces $h(1) = 0$, hence $c(1) \equiv m(1) \pmod q$ — folklore.
- With discrete-Gaussian secret keys over $\ZZ[x]/(x^n+1)$ the public key is statistically close to uniform, and the modified NTRUEncrypt is IND-CPA under [[learning-with-errors#ring-lwe|Ring LWE]] — [[SS11 - Making NTRU as secure as worst-case problems over ideal lattices|SS11]] ([[ring-lwe-to-ntru-ss11|Ring LWE ⇒ PKE (NTRUEncrypt with Gaussian keys)]]).
