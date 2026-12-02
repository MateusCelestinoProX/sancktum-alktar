# Graph Report - sancktum-alktar  (2026-12-01)

## Corpus Check
- 23 files · ~799,484 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 809 nodes · 2187 edges · 77 communities (47 shown, 23 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 111 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b63ba324`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ca
- ExampleInstrumentedTest.java
- tailwindcss.js
- gsap.min.js
- i
- push
- K
- ul
- insert
- decl
- Wa
- t
- MainActivity.java
- Tween
- BackgroundEngine
- mg
- SigilChargerEngine
- normalize
- Ht
- oldWebkit
- _deleteIfExpired
- wb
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
- Pa
- k2
- Ak
- remapArbitraryVariantOffsets
- async
- Sh
- ao
- gradlew
- Ba
- ja
- bo
- checkMissedSemicolon
- cm
- gk
- bk
- gR
- ro
- xe
- Ck
- ES
- Gy
- hk
- I2
- applyVariantOffset
- Ma
- mS
- Sg
- nS
- create
- OC
- Ph
- qa
- sS
- Vn
- zk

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

## Communities (77 total, 23 thin omitted)

### Community 1 - "ExampleInstrumentedTest.java"
Cohesion: 0.33
Nodes (5): ExampleInstrumentedTest, ExampleUnitTest, androidx.test.ext.junit.runners.AndroidJUnit4, org.junit.runner.RunWith, org.junit.Test

### Community 2 - "tailwindcss.js"
Cohesion: 0.02
Nodes (29): applyParallelOffset(), Bh(), c(), clear(), cloneAfter(), displayType(), E2(), Hf() (+21 more)

### Community 3 - "gsap.min.js"
Cohesion: 0.06
Nodes (16): ee(), Jd(), Kd(), la(), Ld(), ma(), Md(), na() (+8 more)

### Community 4 - "i"
Cohesion: 0.11
Nodes (30): clean(), cleanBrackets(), content(), css(), div(), dp(), i(), getAsyncError() (+22 more)

### Community 5 - "push"
Cohesion: 0.06
Nodes (102): _2(), _a(), add(), l(), o(), after(), already(), append() (+94 more)

### Community 6 - "K"
Cohesion: 0.08
Nodes (38): Ae(), ax(), Bf(), Dl(), dm(), eE(), every(), ex() (+30 more)

### Community 7 - "ul"
Cohesion: 0.09
Nodes (29): br(), comma(), cx(), dx(), ec(), Fh(), fx(), gx() (+21 more)

### Community 8 - "insert"
Cohesion: 0.21
Nodes (14): checkForWarning(), contain3d(), disabled(), disabledDecl(), disabledValue(), each(), getIterator(), gridStatus() (+6 more)

### Community 9 - "decl"
Cohesion: 0.05
Nodes (59): An(), atrule(), beforeAfter(), block(), body(), calcBefore(), check(), comment() (+51 more)

### Community 10 - "Wa"
Cohesion: 0.40
Nodes (5): hb(), lb(), oa(), ob(), Wa()

### Community 11 - "t"
Cohesion: 0.16
Nodes (15): Ab(), Bb(), cb(), Context(), Ec(), Ew(), fb(), Fc() (+7 more)

### Community 12 - "MainActivity.java"
Cohesion: 0.47
Nodes (4): MainActivity, android.os.Bundle, com.getcapacitor.BridgeActivity, Override

### Community 13 - "Tween"
Cohesion: 0.17
Nodes (20): _a(), ac(), _assertThisInitialized(), Bo(), db(), ea(), eb(), ga() (+12 more)

### Community 15 - "mg"
Cohesion: 0.40
Nodes (5): c2(), f2(), gg(), mg(), nm()

### Community 17 - "normalize"
Cohesion: 0.11
Nodes (23): Cc(), group(), index(), insertAfter(), insertBefore(), jC(), Ld(), markDirty() (+15 more)

### Community 18 - "Ht"
Cohesion: 0.67
Nodes (3): go(), Ht(), sr()

### Community 19 - "oldWebkit"
Cohesion: 0.67
Nodes (4): cloneDiv(), colorStops(), oldDirection(), oldWebkit()

### Community 20 - "_deleteIfExpired"
Cohesion: 0.22
Nodes (9): _deleteIfExpired(), _emitEvictions(), _entriesAscending(), entriesDescending(), _getItemValue(), _getOrDeleteIfExpired(), _peek(), resize() (+1 more)

### Community 21 - "wb"
Cohesion: 0.33
Nodes (6): qa(), ua(), wb(), x(), Qt(), Tg()

### Community 22 - "_d"
Cohesion: 0.29
Nodes (10): be(), _d(), fa(), ia(), ie(), je(), ke(), le() (+2 more)

### Community 23 - "replace"
Cohesion: 0.06
Nodes (51): addToError(), cy(), $d(), dr(), dy(), Eh(), error(), fromOffset() (+43 more)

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

### Community 35 - "Pa"
Cohesion: 0.67
Nodes (3): OA(), Pa(), wk()

### Community 36 - "k2"
Cohesion: 0.33
Nodes (6): Ig(), k2(), Ne(), qg(), Rl(), Y2()

### Community 38 - "remapArbitraryVariantOffsets"
Cohesion: 0.67
Nodes (3): qh(), recalculateVariantOffsets(), remapArbitraryVariantOffsets()

### Community 39 - "async"
Cohesion: 0.67
Nodes (4): async(), catch(), finally(), then()

### Community 40 - "Sh"
Cohesion: 0.70
Nodes (5): Ah(), g_(), jo(), Sh(), y_()

### Community 42 - "gradlew"
Cohesion: 0.83
Nodes (3): gradlew script, die(), warn()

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

### Community 58 - "applyVariantOffset"
Cohesion: 0.67
Nodes (3): applyVariantOffset(), compare(), Lh()

### Community 61 - "Sg"
Cohesion: 0.67
Nodes (3): b2(), Cl(), Sg()

### Community 64 - "create"
Cohesion: 0.40
Nodes (5): arbitraryProperty(), create(), forVariant(), recordVariant(), recordVariants()

## Knowledge Gaps
- **32 isolated node(s):** `name`, `version`, `description`, `dev`, `build` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 131 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `t()` connect `t` to `tailwindcss.js`, `gsap.min.js`, `i`, `push`, `K`, `ul`, `decl`, `zk`, `Tween`, `gk`, `normalize`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Why does `dr()` connect `replace` to `tailwindcss.js`, `gsap.min.js`, `i`, `push`, `insert`, `xe`, `_d`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `J()` connect `push` to `create`, `tailwindcss.js`, `gsap.min.js`, `K`, `replace`?**
  _High betweenness centrality (0.009) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `add()` (e.g. with `l()` and `i()`) actually correct?**
  _`add()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `tailwindcss.js` be split into smaller, more focused modules?**
  _Cohesion score 0.024691358024691357 - nodes in this community are weakly interconnected._
- **Should `gsap.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05647840531561462 - nodes in this community are weakly interconnected._