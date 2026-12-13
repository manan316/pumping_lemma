# Pumping Lemma for Context-Free Languages

An interactive web app that explains one idea from the Theory of Computation: **a machine with a single stack can compare two groups of letters, but not three.**

**Live app: https://manan316.github.io/pumping_lemma/**

![The opening screen of Pumping Lemma Lab](screenshots/app_home.png)

## Contents

- [The lemma](#the-lemma)
- [The app](#the-app)
- [Run it on your computer](#run-it-on-your-computer)
- [Project files](#project-files)
- [Tests](#tests)
- [Limits](#limits)
- [References](#references)
- [Author](#author)

## The lemma

If a language `L` is context-free, there is a number `p` (the pumping length) such that every string `s` in `L` with `|s| ≥ p` can be split as `s = uvxyz`, where:

| Condition | Meaning |
|---|---|
| `\|vy\| ≥ 1` | `v` and `y` are not both empty |
| `\|vxy\| ≤ p` | the middle part is at most `p` letters long |
| `uvⁱxyⁱz ∈ L` for every `i ≥ 0` | copying or removing `v` and `y` together keeps the string in `L` |

**Why it is true.** A context-free grammar in Chomsky Normal Form has a limited number of variables. A long enough string needs a tall parse tree, so some variable appears twice on one path. The part of the tree between the two appearances can be repeated or cut out, and that repeats or removes `v` and `y`.

**How it is used.** The lemma shows that a language is **not** context-free: find one long string that breaks under pumping for every allowed split. It can never show that a language *is* context-free.

**Example: `aⁿbⁿcⁿ`.** Take `s = aᵖbᵖcᵖ`. Since `|vxy| ≤ p`, the pieces `v` and `y` cannot touch both the `a`s and the `c`s. Pumping therefore changes at most two of the three counts, the counts stop matching, and the string leaves the language.

## The app

The app is one self-contained HTML file with no libraries and no server.

| Page | What you can do |
|---|---|
| **Overview** | See the stack at work and start a three-step tour |
| **Stack machine** | Run a pushdown automaton one step at a time for `aⁿbⁿ`, `aⁿbⁿcⁿ` and the mirror language `wwᴿ`, with its rule table |
| **Pump it** | Split a string into `u v x y z` for `aⁿbⁿ`, `aⁿbⁿcⁿ` or `ww`, choose `i`, and see whether the result is still in the language |
| **Parse tree** | Watch a parse tree grow as `v` and `y` are repeated |

Things to try:

1. **Stack machine → `aⁿbⁿcⁿ`.** The machine accepts `aabbccc`, which is wrong: it has nothing left to count the `c`s with. This shows that one attempt fails; the lemma shows that every attempt must.
2. **Pump it → `aⁿbⁿcⁿ`.** Every square on the map is red, so no split survives.
3. **Pump it → `aⁿbⁿ`.** Some squares turn green, because this language is context-free.

![The stack machine page](screenshots/app_machine.png)

![The pumping page](screenshots/app_pump.png)

![The map of every possible window](screenshots/app_map.png)

![The parse tree page](screenshots/app_tree.png)

## Run it on your computer

```bash
git clone https://github.com/manan316/pumping_lemma.git
cd pumping_lemma
```

Then open `app.html` in a web browser. Nothing needs to be installed, and it works offline.

## Project files

| Path | Contents |
|---|---|
| `app.html` | The whole app: page, styles and logic |
| `index.html` | Sends visitors of the live site to `app.html` |
| `tests/app.test.js` | Tests for the app's logic |
| `screenshots/` | Images used on this page |

## Tests

The tests need [Node.js](https://nodejs.org/) 18 or later and no packages.

```bash
node --test tests/app.test.js
```

They check that the machines accept what they should, that the `aⁿbⁿcⁿ` attempt fails in the expected way, that pumping follows the definition and that the window map is all red for a language that is not context-free.

## Limits

- The window map checks `i = 0` and `i = 2` for small `p` (up to 6 in the app). It illustrates the proof but does not replace it, because the lemma's argument must hold for every `p`.
- The app covers only the example languages listed above. It does not accept your own grammar.

## References

1. M. Sipser, *Introduction to the Theory of Computation*, Cengage Learning.
2. J. E. Hopcroft, R. Motwani and J. D. Ullman, *Introduction to Automata Theory, Languages, and Computation*, Pearson.
3. P. Linz, *An Introduction to Formal Languages and Automata*, Jones & Bartlett Learning.
4. Y. Bar-Hillel, M. Perles and E. Shamir, "On formal properties of simple phrase structure grammars", 1961.

## Author

**Manan Sharma** (DYD-24-20), B.Tech Information Technology & Mathematical Innovation, Semester V.

Minor project for UMJDTT-512, The Logic Behind Machines: Theory of Computation, at SIIEDC, University of Jammu.

Mentor: Dr. Ayushi Kotwal, Assistant Professor.
