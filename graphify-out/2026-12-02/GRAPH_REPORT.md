# Graph Report - sancktum-alktar  (2026-12-02)

## Corpus Check
- 23 files · ~799,903 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 818 nodes · 2219 edges · 60 communities (46 shown, 7 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 111 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `81808738`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- has
- ExampleInstrumentedTest.java
- tailwindcss.js
- gsap.min.js
- sync
- J
- i
- remove
- add
- decl
- ul
- Tween
- MainActivity.java
- r
- BackgroundEngine
- push
- SigilChargerEngine
- Ht
- Ub
- some
- v2
- cb
- _d
- replace
- aa
- package.json
- HypnoticStageEngine
- ja
- convertDirection
- qr
- walkRules
- SANCKTUM ALKTAR
- vercel.json
- AmbientSoundEngine
- AlchemicalColorEngine
- hx
- k2
- $p
- sort
- async
- Sh
- delete
- gradlew
- ka
- ja
- bo
- cm
- Vb
- gk
- Ck
- gR
- ro
- xe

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
- `gk()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js
- `prepend()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js
- `$r()` --indirect_call--> `t()`  [INFERRED]
  assets/js/vendor/tailwindcss.js → assets/js/vendor/gsap.min.js

## Import Cycles
- None detected.

## Communities (60 total, 7 thin omitted)

### Community 0 - "has"
Cohesion: 0.13
Nodes (24): as(), ca(), cs(), DC(), _deleteIfExpired(), entriesDescending(), get(), _getItemValue() (+16 more)

### Community 1 - "ExampleInstrumentedTest.java"
Cohesion: 0.33
Nodes (5): ExampleInstrumentedTest, ExampleUnitTest, androidx.test.ext.junit.runners.AndroidJUnit4, org.junit.runner.RunWith, org.junit.Test

### Community 2 - "tailwindcss.js"
Cohesion: 0.03
Nodes (33): Ak(), ao(), Ba(), bk(), Bp(), checkMissedSemicolon(), colon(), doubleColon() (+25 more)

### Community 3 - "gsap.min.js"
Cohesion: 0.06
Nodes (16): Ec(), ee(), Fc(), Jd(), Kd(), la(), Ld(), ma() (+8 more)

### Community 4 - "sync"
Cohesion: 0.21
Nodes (17): dp(), getAsyncError(), getProxyProcessor(), handleError(), messages(), pp(), prepareVisitors(), ri() (+9 more)

### Community 5 - "J"
Cohesion: 0.05
Nodes (62): l(), o(), arbitraryProperty(), Bh(), c(), comma(), cr(), create() (+54 more)

### Community 6 - "i"
Cohesion: 0.08
Nodes (40): t(), y(), B(), Cc(), check(), cleanBrackets(), content(), css() (+32 more)

### Community 7 - "remove"
Cohesion: 0.15
Nodes (19): _2(), before(), clean(), E2(), Hl(), isNot(), isOr(), isProp() (+11 more)

### Community 8 - "add"
Cohesion: 0.14
Nodes (24): add(), already(), checkForWarning(), cleanFromUnprefixed(), cleanOtherPrefixes(), cloneBefore(), contain3d(), convert() (+16 more)

### Community 9 - "decl"
Cohesion: 0.07
Nodes (42): An(), atrule(), beforeAfter(), block(), body(), calcBefore(), comment(), decl() (+34 more)

### Community 10 - "ul"
Cohesion: 0.40
Nodes (6): br(), ly(), pm(), ul(), uy(), zl()

### Community 11 - "Tween"
Cohesion: 0.27
Nodes (10): _assertThisInitialized(), gc(), qa(), Timeline(), Tween(), ua(), va(), w() (+2 more)

### Community 12 - "MainActivity.java"
Cohesion: 0.47
Nodes (4): MainActivity, android.os.Bundle, com.getcapacitor.BridgeActivity, Override

### Community 13 - "r"
Cohesion: 0.16
Nodes (19): _a(), ac(), Bo(), db(), ea(), eb(), ga(), gb() (+11 more)

### Community 15 - "push"
Cohesion: 0.07
Nodes (57): _a(), after(), append(), applyParallelOffset(), ax(), BC(), Bf(), c2() (+49 more)

### Community 17 - "Ht"
Cohesion: 0.67
Nodes (3): go(), Ht(), sr()

### Community 19 - "some"
Cohesion: 0.17
Nodes (16): au(), clear(), Fg(), jg(), Ko(), L2(), Mo(), no() (+8 more)

### Community 20 - "v2"
Cohesion: 0.20
Nodes (10): b2(), Cl(), El(), nl(), ol(), Sg(), v2(), Wi() (+2 more)

### Community 21 - "cb"
Cohesion: 0.29
Nodes (7): Ab(), Bb(), cb(), Context(), Ew(), fb(), zb()

### Community 22 - "_d"
Cohesion: 0.29
Nodes (10): be(), _d(), fa(), ia(), ie(), je(), ke(), le() (+2 more)

### Community 23 - "replace"
Cohesion: 0.06
Nodes (54): addToError(), Ae(), cy(), $d(), Dl(), dy(), error(), fromOffset() (+46 more)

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

### Community 30 - "walkRules"
Cohesion: 0.33
Nodes (7): F_(), fS(), Gl(), Va(), values(), walkRules(), Xs()

### Community 31 - "SANCKTUM ALKTAR"
Cohesion: 0.33
Nodes (5): Deploy na Vercel, Estrutura do Projeto, Estética Sagrada, SANCKTUM ALKTAR, Sigilo Central

### Community 32 - "vercel.json"
Cohesion: 0.29
Nodes (6): cleanUrls, headers, outputDirectory, rewrites, $schema, trailingSlash

### Community 35 - "hx"
Cohesion: 0.12
Nodes (21): cx(), dx(), ec(), Fh(), fx(), gx(), hx(), jr() (+13 more)

### Community 36 - "k2"
Cohesion: 0.40
Nodes (5): Ig(), k2(), Ne(), Rl(), Y2()

### Community 37 - "$p"
Cohesion: 0.33
Nodes (6): hh(), Kn(), $p(), V1(), Xn(), z1()

### Community 38 - "sort"
Cohesion: 0.12
Nodes (17): applyVariantOffset(), compare(), dm(), eE(), hm(), Lh(), otherPrefixes(), parentPrefix() (+9 more)

### Community 39 - "async"
Cohesion: 0.67
Nodes (4): async(), catch(), finally(), then()

### Community 40 - "Sh"
Cohesion: 0.70
Nodes (5): Ah(), g_(), jo(), Sh(), y_()

### Community 41 - "delete"
Cohesion: 0.50
Nodes (5): delete(), h_(), Hn(), prev(), Uh()

### Community 42 - "gradlew"
Cohesion: 0.83
Nodes (3): gradlew script, die(), warn()

### Community 43 - "ka"
Cohesion: 0.50
Nodes (4): ka(), tb(), xa(), za()

### Community 44 - "ja"
Cohesion: 0.67
Nodes (3): bd(), ja(), Jk()

### Community 45 - "bo"
Cohesion: 0.67
Nodes (3): bo(), TC(), Ue()

### Community 46 - "cm"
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

## Knowledge Gaps
- **32 isolated node(s):** `name`, `version`, `description`, `dev`, `build` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 130 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `i` to `tailwindcss.js`, `gsap.min.js`, `sync`, `J`, `decl`, `Tween`, `ka`, `r`, `push`, `gk`, `cb`, `replace`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Why does `dr()` connect `J` to `tailwindcss.js`, `gsap.min.js`, `i`, `add`, `push`, `some`, `xe`, `_d`, `replace`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `J()` connect `J` to `has`, `tailwindcss.js`, `gsap.min.js`, `hx`, `add`, `push`, `some`, `replace`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `add()` (e.g. with `l()` and `i()`) actually correct?**
  _`add()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `has` be split into smaller, more focused modules?**
  _Cohesion score 0.12681159420289856 - nodes in this community are weakly interconnected._
- **Should `tailwindcss.js` be split into smaller, more focused modules?**
  _Cohesion score 0.028180574555403556 - nodes in this community are weakly interconnected._