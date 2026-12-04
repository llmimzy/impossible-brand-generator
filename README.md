# The Impossible Brand Generator

> An entirely unnecessary creative agency for businesses that should never exist.

Good brands. Terrible ideas. An open-source creative studio that combines incompatible industries, audiences and objects into surprisingly coherent fictional brands.

![Example generated brand board](examples/sardine.svg)

## Run locally

No account, API key, payment or third-party service is required. Serve over HTTP rather than double-clicking `index.html` (ES modules require a server).

```sh
python3 -m http.server 4173
# Open http://localhost:4173
```

Optional: Node.js 18+ for tests and examples. No npm dependencies.

```sh
npm test
npm run examples
```

## Studio features

| Mode | What it does |
|---|---|
| Surprise me | Randomizes industry, audience and object |
| Controlled chaos | Lets you select any of the three ingredients |
| Pitch an impossible idea | Uses your own short concept in a template-based brand |
| Rebrand the ordinary | Starts from an everyday object, defaulting to receipts |
| Creative challenge | Generates a brief and deliverables for designers |

Set absurdity, luxury and commercial plausibility. Each brand includes positioning, founding story, target audience, problem, proposition, archetypes, personality, typography, five HEX colours, an SVG emblem, brand board, illustrative carton, three product concepts, a campaign, tone of voice, fictional competitors, a business model and a validation experiment. Scores are illustrative heuristics.

- Regenerate a name, tagline, identity, campaign or product direction independently. Linked copy may update when the name changes.
- Make a concept more ridiculous or commercially plausible.
- Save up to 100 brands in a private browser archive; compare two brands in Brand Wars.
- Get the same Daily Brief as everyone else using the UTC calendar date.
- Copy a reproducible share URL; export PNG, SVG, JSON or use browser Print / Save as PDF for a full brand presentation.

## Publish on GitHub Pages

1. Create an empty public repository called `impossible-brand-generator` on GitHub. Do not initialize it with a starter README or license.
2. Extract the ZIP and copy the contents of the inner `impossible-brand-generator` folder into the root of your local GitHub clone, including hidden `.github` and `.nojekyll` files.
3. In GitHub Desktop, review the files, commit to `main`, and push / publish the repository.
4. On GitHub, open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
5. The Pages settings will show your public URL when deployment succeeds. Usually it follows `https://YOUR-USERNAME.github.io/impossible-brand-generator/`.

The included GitHub Actions workflow runs engine tests on pushes and pull requests. It does not deploy; branch-based GitHub Pages serves the app directly.

## Project structure

```text
index.html                 Studio shell
src/
  app.js                   Interaction, archive, exports and navigation
  styles.css               Responsive editorial design and print layout
  data/catalog.js          Curated creative ingredients
  engine/generator.js      Seeded, deterministic brand generation
  engine/visual.js         SVG board, emblem and packaging renderer
examples/                  Four fictional studies, JSON and SVG
scripts/examples.js        Rebuild examples
tests/generator.test.js    Automated engine and safety tests
docs/methodology.md        System design and limitations
.github/workflows/test.yml Continuous integration
```

## How it works

12 industries × 12 audiences × 16 objects: 2,304 base combinations before aesthetic, seed and control variations. Curated associations and separate seeded random streams produce related strategy, design and campaign elements. This is procedural creativity rather than generative AI. The initial release uses native ES modules, SVG and CSS to avoid build or dependency requirements.

## Privacy and responsibility

No analytics or server-side storage are included. Archive data stays in the current browser and may disappear when browser data is cleared. Share links contain entered briefs: never enter confidential text. Images are original procedural illustrations, not photorealistic renders. All businesses and competitors are fictional and names are not trademark-cleared. Do not use hypothetical business metrics as evidence. Keyboard focus, responsive layouts and high-contrast board text are included; this is not a certified accessibility audit.

See [methodology](docs/methodology.md) and [contributing](CONTRIBUTING.md). MIT-licensed source code.

## Visual design

See [Visual system / Pearl edition](docs/design-system.md) for the palette, typography, layout, and compatibility notes.
