# Atlas of Ricci Solitons

*by [Wen-Qi Li](https://wqlie.github.io/)*

[Browse the atlas](https://wqlie.github.io/ricci-soliton-atlas/)

## Scope

The first edition contains twelve examples and families of complete gradient Ricci solitons. It is a growing selection. Each entry describes the normalization, geometry, stability results or related rigidity statements, and sources. English and Chinese are available throughout.

Choose **Compare** on up to three entries. Open an entry for its formulas, references and any available interactive computations. The catalogue and individual computations can be downloaded as JSON.

Filter by Ricci curvature, geometry at infinity and type of stability result. These filters can overlap. Read each statement for its operator, perturbation space and hypotheses. Numbered references are local to the entry or column. A missing property means the atlas makes no assertion about it.

- [FIK and BCCD, spectrum and stability](https://wqlie.github.io/ricci-soliton-atlas/#compare/fik,bccd/stability)
- [Weighted mean scalar curvature on BCCD](https://wqlie.github.io/ricci-soliton-atlas/#bccd/mean)
- [Function spectrum on a round cylinder](https://wqlie.github.io/ricci-soliton-atlas/#round-cylinder/spectrum)

## Local use

Open `index.html` in a browser. The site uses relative paths and bundled KaTeX 0.16.22 with embedded fonts. This file contains all scripts, styles, data and math fonts. No network access or server is needed for browsing and computation. Reference links open externally.

## Scientific conventions

The soliton equation is $\mathrm{Ric}+\nabla^2 f=\lambda g$ with $\lambda=1/2,0,-1/2$ in the shrinking, steady and expanding cases. Each steady model specifies its own scale. Dimensions are real unless otherwise stated.

The text distinguishes linear stability, dynamical stability, rigidity and information about individual modes. Illustrations appear on individual pages. Captions distinguish schematic drawings from plots and models. Numerical values are floating-point approximations.

## Source files

Run `node build.cjs` after changing any source file. Commit the updated source and the regenerated `index.html` together. GitHub Pages serves the project from the main branch.

- `shrink.js` and `solitons.js` hold the bilingual records. Each localized field is an English–Chinese pair. Keep IDs and URL slugs stable when editing.
- `properties.js` contains the geometric results and references indexed by entry ID. Each field has English text, Chinese text and a list of one-based indices into the local sources. Inline mathematics is delimited by dollar signs.
- `invariants.js` computes shrinker densities, weighted means and dimensions of selected function eigenspaces. The comparison table and catalogue export use the sphere dimension k = 3 for the round cylinder.
- `atlas.js` and `atlas.css` drive navigation, search, filtering, comparisons and export.
- `figures.js` draws the parametric illustrations.
- `calculator.js` and `calculator.css` handle the interactive computations.
- `toric.js` computes the weighted moments of the two compact toric surfaces. Run `node toric.js` to reproduce the default results without a browser. The discrete barycentre residual is not an error bound.
- `katex.min.js`, `katex.css` and `KATEX-LICENSE.txt` provide the local math renderer and its license.

