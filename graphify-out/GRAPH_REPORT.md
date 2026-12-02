# Graph Report - sancktum-alktar  (2026-12-01)

## Corpus Check
- 23 files · ~799,621 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 810 nodes · 2190 edges · 65 communities (50 shown, 8 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 111 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b467ce48`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- has
- ExampleInstrumentedTest.java
- tailwindcss.js
- gsap.min.js
- stringify
- push
- K
- r
- add
- decl
- J
- t
- MainActivity.java
- r
- BackgroundEngine
- mg
- SigilChargerEngine
- group
- Vh
- oldWebkit
- get
- cb
- _d
- replace
- aa
- package.json
- HypnoticStageEngine
- ja
- convertDirection
- qr
- $p
- SANCKTUM ALKTAR
- vercel.json
- AmbientSoundEngine
- AlchemicalColorEngine
- ke
- k2
- _set
- sort
- async
- Sh
- prefixQuery
- gradlew
- rangeBy
- ja
- bo
- checkMissedSemicolon
- cm
- gk
- Vb
- gR
- ro
- xe
- Rf
- mS
- v2
- v
- Ph

## God Nodes (most connected - your core abstractions)
1. `push()` - 67 edges
2. `add()` - 63 edges
3. `replace()` - 47 edges
4. `has()` - 40 edges
5. `remove()` - 40 edges
6. `get()` - 37 edges
7. `clone()` - 30 edges
8. `some()` - 28 edges
9. `i()` - 27 edges
10. `t()` - 25 edges

## Surprising Connections (you probably didn't know these)
- `append()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js
- `decl()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js
- `i()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js
- `E()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js
- `gk()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js

## Import Cycles
- None detected.

## Communities (65 total, 8 thin omitted)

### Community 0 - "has"
Cohesion: 0.22
Nodes (9): ca(), has(), Hf(), hk(), Mp(), pd(), Uf(), Vf() (+1 more)

### Community 1 - "ExampleInstrumentedTest.java"
Cohesion: 0.33
Nodes (5): ExampleInstrumentedTest, ExampleUnitTest, androidx.test.ext.junit.runners.AndroidJUnit4, org.junit.runner.RunWith, org.junit.Test

### Community 2 - "tailwindcss.js"
Cohesion: 0.03
Nodes (29): Ak(), ao(), Ba(), bk(), Bp(), Ck(), ES(), go() (+21 more)

### Community 3 - "gsap.min.js"
Cohesion: 0.06
Nodes (14): ee(), Kd(), la(), Ld(), ma(), Md(), na(), Od() (+6 more)

### Community 4 - "stringify"
Cohesion: 0.16
Nodes (21): content(), css(), dp(), getAsyncError(), getIterator(), getProxyProcessor(), handleError(), map() (+13 more)

### Community 5 - "push"
Cohesion: 0.05
Nodes (95): Jd(), _a(), after(), append(), applyParallelOffset(), as(), B(), BC() (+87 more)

### Community 6 - "K"
Cohesion: 0.09
Nodes (37): ax(), Bf(), br(), comma(), ea(), en(), every(), ex() (+29 more)

### Community 7 - "r"
Cohesion: 0.09
Nodes (33): _2(), Ae(), cx(), cy(), Dl(), dx(), dy(), ec() (+25 more)

### Community 8 - "add"
Cohesion: 0.06
Nodes (59): add(), l(), o(), already(), au(), c(), calcBefore(), checkForWarning() (+51 more)

### Community 9 - "decl"
Cohesion: 0.08
Nodes (39): An(), atrule(), check(), comment(), decl(), emptyRule(), end(), endFile() (+31 more)

### Community 10 - "J"
Cohesion: 0.17
Nodes (12): Bh(), cr(), Eh(), J(), a(), o(), jt(), $o() (+4 more)

### Community 11 - "t"
Cohesion: 0.15
Nodes (17): _assertThisInitialized(), Ec(), Fc(), gc(), ka(), qa(), t(), tb() (+9 more)

### Community 12 - "MainActivity.java"
Cohesion: 0.47
Nodes (4): MainActivity, android.os.Bundle, com.getcapacitor.BridgeActivity, Override

### Community 13 - "r"
Cohesion: 0.15
Nodes (20): _a(), ac(), Bo(), db(), ea(), eb(), ga(), gb() (+12 more)

### Community 15 - "mg"
Cohesion: 0.40
Nodes (5): c2(), f2(), gg(), mg(), nm()

### Community 17 - "group"
Cohesion: 0.33
Nodes (6): group(), otherPrefixes(), parentPrefix(), prefixes(), unprefixed(), withPrefix()

### Community 18 - "Vh"
Cohesion: 0.29
Nodes (8): cs(), El(), fy(), G2(), jh(), nl(), Vh(), w2()

### Community 19 - "oldWebkit"
Cohesion: 0.67
Nodes (4): cloneDiv(), colorStops(), oldDirection(), oldWebkit()

### Community 20 - "get"
Cohesion: 0.24
Nodes (10): DC(), _deleteIfExpired(), entriesDescending(), get(), _getItemValue(), _getOrDeleteIfExpired(), _peek(), [Symbol.iterator]() (+2 more)

### Community 21 - "cb"
Cohesion: 0.29
Nodes (7): Ab(), Bb(), cb(), Context(), Ew(), fb(), zb()

### Community 22 - "_d"
Cohesion: 0.29
Nodes (10): be(), _d(), fa(), ia(), ie(), je(), ke(), le() (+2 more)

### Community 23 - "replace"
Cohesion: 0.09
Nodes (31): addToError(), beforeAfter(), block(), body(), document(), Jn(), Md(), Nt() (+23 more)

### Community 24 - "aa"
Cohesion: 0.40
Nodes (5): aa(), ac(), bx(), sn(), wx()

### Community 25 - "package.json"
Cohesion: 0.08
Nodes (24): author, dependencies, @capacitor/android, @capacitor/app, @capacitor/cli, @capacitor/core, @capacitor/splash-screen, @capacitor/status-bar (+16 more)

### Community 26 - "HypnoticStageEngine"
Cohesion: 0.17
Nodes (3): AsciiSphereEngine, ChaosphereParticleEngine, HypnoticStageEngine

### Community 27 - "ja"
Cohesion: 0.28
Nodes (9): Aa(), Animation(), ha(), ja(), Jc(), Lc(), Ra(), Sa() (+1 more)

### Community 28 - "convertDirection"
Cohesion: 0.25
Nodes (8): convertDirection(), fixAngle(), fixDirection(), fixRadial(), isRadial(), newDirection(), revertDirection(), roundFloat()

### Community 29 - "qr"
Cohesion: 0.33
Nodes (6): blueGray(), coolGray(), lightBlue(), qr(), trueGray(), warmGray()

### Community 30 - "$p"
Cohesion: 0.33
Nodes (6): hh(), Kn(), $p(), V1(), Xn(), z1()

### Community 31 - "SANCKTUM ALKTAR"
Cohesion: 0.33
Nodes (5): Deploy na Vercel, Estrutura do Projeto, Estética Sagrada, SANCKTUM ALKTAR, Sigilo Central

### Community 32 - "vercel.json"
Cohesion: 0.29
Nodes (6): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash

### Community 35 - "ke"
Cohesion: 0.40
Nodes (6): Fh(), fS(), ke(), lr(), Qo(), Va()

### Community 36 - "k2"
Cohesion: 0.33
Nodes (6): Ig(), k2(), Ne(), qg(), Rl(), Y2()

### Community 37 - "_set"
Cohesion: 0.40
Nodes (5): _emitEvictions(), _entriesAscending(), _moveToRecent(), resize(), _set()

### Community 38 - "sort"
Cohesion: 0.14
Nodes (15): applyVariantOffset(), compare(), dm(), eE(), hm(), Lh(), qh(), QS() (+7 more)

### Community 39 - "async"
Cohesion: 0.67
Nodes (4): async(), catch(), finally(), then()

### Community 40 - "Sh"
Cohesion: 0.70
Nodes (5): Ah(), g_(), jo(), Sh(), y_()

### Community 41 - "prefixQuery"
Cohesion: 0.50
Nodes (4): clean(), div(), prefixName(), prefixQuery()

### Community 42 - "gradlew"
Cohesion: 0.83
Nodes (3): gradlew script, die(), warn()

### Community 43 - "rangeBy"
Cohesion: 0.83
Nodes (4): positionBy(), positionInside(), rangeBy(), Wr()

### Community 44 - "ja"
Cohesion: 0.67
Nodes (3): bd(), ja(), Jk()

### Community 45 - "bo"
Cohesion: 0.67
Nodes (3): bo(), TC(), Ue()

### Community 46 - "checkMissedSemicolon"
Cohesion: 0.67
Nodes (3): checkMissedSemicolon(), colon(), doubleColon()

### Community 47 - "cm"
Cohesion: 0.67
Nodes (3): cm(), mm(), rE()

### Community 48 - "gk"
Cohesion: 0.67
Nodes (3): gk(), Np(), yk()

### Community 50 - "gR"
Cohesion: 1.00
Nodes (3): gR(), M0(), Yu()

### Community 51 - "ro"
Cohesion: 0.67
Nodes (3): LS(), ro(), To()

### Community 52 - "xe"
Cohesion: 0.50
Nodes (4): Ud(), vd(), we(), xe()

### Community 61 - "v2"
Cohesion: 0.29
Nodes (7): b2(), Cl(), ol(), Sg(), v2(), Wi(), xg()

### Community 64 - "v"
Cohesion: 0.25
Nodes (9): arbitraryProperty(), create(), forVariant(), negative(), recordVariant(), recordVariants(), tl(), v() (+1 more)

## Knowledge Gaps
- **32 isolated node(s):** `name`, `version`, `description`, `dev`, `build` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 131 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `t` to `tailwindcss.js`, `gsap.min.js`, `stringify`, `push`, `K`, `r`, `add`, `decl`, `r`, `gk`, `cb`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Why does `dr()` connect `push` to `tailwindcss.js`, `gsap.min.js`, `add`, `xe`, `_d`, `replace`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `J()` connect `J` to `v`, `has`, `tailwindcss.js`, `gsap.min.js`, `push`, `K`, `r`, `add`, `get`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `add()` (e.g. with `l()` and `i()`) actually correct?**
  _`add()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `tailwindcss.js` be split into smaller, more focused modules?**
  _Cohesion score 0.029208069858476363 - nodes in this community are weakly interconnected._
- **Should `gsap.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06025641025641026 - nodes in this community are weakly interconnected._