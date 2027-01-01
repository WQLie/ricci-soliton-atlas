# Atlas of Ricci Solitons

*by [Wen-Qi Li](https://wqlie.github.io/)*

**Version 1.0** · [Citation](CITATION.cff) · [Terms of use / 使用条款](LICENSE.txt) · [Corrections / 勘误](https://wqlie.github.io/ricci-soliton-atlas/#notes/terms)

Cite individual data for noncommercial research with the entry, property, revision and access date. Please also cite the original papers. Contact the maintainer for commercial use. No copying the framework, cloning or mirroring the site, or republishing the catalogue without permission. See the terms for third-party material and platform rights.

非商业研究可注明出处引用具体数据。请同时列出条目、性质、版本和访问日期，并引用原始文献。商业用途须事先联系并获书面许可。禁止未经许可照搬框架、克隆、镜像或搬运图谱。第三方材料及平台权利见使用条款。

The 1.0 evidence register covers 1,492 previously unclassified properties. An expandable note distinguishes derivation, calculation, definition, direct reference and unresolved verification. Inputs to a calculation do not establish its conclusion. In `evidence.json` each record is bound to its claim, model, supporting statements and references. When these change, `evidence.cjs` withholds the previous attribution. Review the revised claim against the source and regenerate its stamp using `fingerprint` before restoring it. The compact reader loads these notes with each entry.


[Browse the atlas](https://wqlie.github.io/ricci-soliton-atlas/) · [Coverage](https://wqlie.github.io/ricci-soliton-atlas/#notes/scope) · [Toric Fano tables](https://wqlie.github.io/ricci-soliton-atlas/#fano)

The directory has four sections covering [shrinking](https://wqlie.github.io/ricci-soliton-atlas/#atlas/shrinking), [steady](https://wqlie.github.io/ricci-soliton-atlas/#atlas/steady), [expanding](https://wqlie.github.io/ricci-soliton-atlas/#atlas/expanding) and [Einstein](https://wqlie.github.io/ricci-soliton-atlas/#atlas/einstein) entries. The Einstein section is reserved for constant potentials. Gaussian potentials and nonconstant affine potentials remain with their respective soliton types. Each entry appears once in the directory. Families can overlap. Unverified candidates are marked separately. See the [current counts and revision](https://wqlie.github.io/ricci-soliton-atlas/data/manifest.json).

主目录分为收缩、稳态、膨胀和常势 Einstein 四类。每条记录只列一次，例族之间可能有交集。候选例单独标记。[当前条目数与修订号](https://wqlie.github.io/ricci-soliton-atlas/data/manifest.json)随发布更新。

[Jianyu Ou](https://math.xmu.edu.cn/info/1082/41380.htm) (Xiamen University) supplied two unpublished constructions. Each entry groups extensions by Wen-Qi Li that use the same construction as the original. Similar curvature bounds alone do not determine membership. Both original PDFs are available with permission in the [manuscript archive](https://github.com/WQLie/ricci-soliton-manuscripts). Attribution here does not establish publication priority or peer review.

- [Ou’s family I](https://wqlie.github.io/ricci-soliton-atlas/#ou-circle-shrinker) starts with the seven-dimensional circle bundles. The [branch construction](https://wqlie.github.io/ricci-soliton-atlas/#ou-circle-shrinker/extensionBranches) includes unequal unitary splittings and several independently twisted factors.
- [Ou’s family II](https://wqlie.github.io/ricci-soliton-atlas/#ou-toric-shrinker) starts with the eighteen-dimensional toric example. The [new cut](https://wqlie.github.io/ricci-soliton-atlas/#ou-toric-shrinker/extensionLow) gives dimension 16 and every higher multiple of four. The [dimension check](https://wqlie.github.io/ricci-soliton-atlas/#ou-toric-shrinker/extensionCensus) concerns negative Ricci directions at torus fixed points under the strict scalar bound.

[Li Wen-Qi’s working draft](https://github.com/WQLie/ricci-soliton-manuscripts/blob/24d7f138a6c8d2d7969adbb5e8f2e0883f18aa0d/Ricci_Direct_Sums_v3.pdf) is indexed under [direct sums](https://wqlie.github.io/ricci-soliton-atlas/#li-direct-sums), with separate records in real dimensions [20](https://wqlie.github.io/ricci-soliton-atlas/#li-quadrics-20), [32](https://wqlie.github.io/ricci-soliton-atlas/#li-vertical-32) and [34](https://wqlie.github.io/ricci-soliton-atlas/#li-quadrics-34). The projective existence theorem and the manuscript's curvature calculations are cited separately. Run `python Ricci_Direct_Sums_Checks_v3.py` and `python check-quadrics20.py` for the finite checks. These do not verify the analytic proofs.

[未发表文稿公开库](https://github.com/WQLie/ricci-soliton-manuscripts)收录欧剑宇的两份原稿和 Li Wen-Qi 的直和丛工作稿。条目及中英文数据接口引用固定版本，原稿、后续推广与本站补算分别标注。等距类计数与目录条目数分开统计。

The [eight-dimensional nilsoliton table](https://wqlie.github.io/ricci-soliton-atlas/#nil8) lists 82 checked bracket supports from [Kadıoğlu, Tables 1–3](https://doi.org/10.35378/gujs.911475). The table gives 59 fixed orthonormal models, two parameter families and 21 nice-basis existence checks. Row numbers identify supports. Signs and curvature calculations are independent of the source. These rows are separate from the directory count.

The [seven-dimensional nilsoliton table](https://wqlie.github.io/ricci-soliton-atlas/#nil7) indexes 99 fixed brackets from Fernández Culma's Theorem 3.1 separately. The labels may overlap other constructions. For example [257A](https://wqlie.github.io/ricci-soliton-atlas/#nil7/257A) is the metric on [N₄](https://wqlie.github.io/ricci-soliton-atlas/#closed-g2-n4). The table records a normalization check at [1357R](https://wqlie.github.io/ricci-soliton-atlas/#nil7/1357R) using the brackets in version 1. The curvature operator inertia is ordered negative, zero, positive. Sectional data in the table are for the specified orthonormal basis.

The [toric Kähler–Einstein table](https://wqlie.github.io/ricci-soliton-atlas/#fano/ke) is indexed separately. In the editor, use the original equation type and select the corresponding constant-potential family to add a trivial soliton.

Search by name, geometry or author. Select up to three entries to compare. Numbered references belong to the individual entry or column. A missing value means no result is supplied here. It does not imply a vanishing invariant or an open problem.

- [FIK and BCCD, instability and kernel](https://wqlie.github.io/ricci-soliton-atlas/#compare/fik,bccd/deformation)
- [Projective space and products of spheres](https://wqlie.github.io/ricci-soliton-atlas/#compare/complex-projective,sphere-product/deformation)
- [Index conventions](https://wqlie.github.io/ricci-soliton-atlas/#notes/index)
- [A toric threefold](https://wqlie.github.io/ricci-soliton-atlas/#fano/MM-2.35)

## Submitted examples

To suggest an example, please email [Wen-Qi Li](mailto:51255500054@stu.ecnu.edu.cn) with the proposed credits and what may appear online.

[Credit policy](https://wqlie.github.io/ricci-soliton-atlas/#notes/credits) · [Entry editor](https://wqlie.github.io/ricci-soliton-atlas/#admin)

Use **Constructed by** for the agreed credit, including co-constructors in order. **Extension by** credits related constructions separately. Add their parameters, construction, proof, verification and topology in **Related constructions**. Under **Submission and attribution** the submitter, communication date and independent verification can be recorded separately. Choose **Unpublished construction** for a permitted communication without a paper. This allows an empty bibliography and adds a suggested citation. Confirm permission last. The form resets it on edits or draft restoration. Local drafts are stored in the browser. The repository and its history are public. Keep correspondence, permission records and confidential drafts out of the repository.

## Reading an entry

The [FIK entry](https://wqlie.github.io/ricci-soliton-atlas/#fik/section-spectrum) illustrates how to navigate the catalogue. General identities and the canonical shrinker limit are collected in [Conventions](https://wqlie.github.io/ricci-soliton-atlas/#notes/normalization). The contents list links only to sections with data. Select a result marked + for the full statement and its sources, or select **Expand all**. Selecting the property name opens a link to that result. Existing property links such as [the FIK Morse index](https://wqlie.github.io/ricci-soliton-atlas/#fik/index) still work.

**Stability** contains the Morse index. **Deformations and Rigidity** contains nullity and integrability. Where available, unreduced counts have their own rows. A missing row carries no mathematical conclusion. See the [conventions](https://wqlie.github.io/ricci-soliton-atlas/#notes/index) for the choice of slice.

## Curvature and limits

Each catalogue page separates Ricci, sectional and scalar curvature from the operator on real two-forms. Scalar ranges are distinguished from bounds. PIC, PIC1 and PIC2 each have a separate label. Conditions depending on a dimension or parameter are explained in the entry. The editor accepts bilingual formulas, qualifications and references for each field.

- [Curvature conventions and deductions](https://wqlie.github.io/ricci-soliton-atlas/#notes/curvature)
- [Geometry and limits at infinity](https://wqlie.github.io/ricci-soliton-atlas/#notes/limits)
- [Ray cones with different tangent flows](https://wqlie.github.io/ricci-soliton-atlas/#compare/bryant,hamilton-cigar,schafer-k3/limits)
- [Examples satisfying weak PIC1, including strict cases](https://wqlie.github.io/ricci-soliton-atlas/#atlas?pic1=atleast)

A spatial tangent cone, a backward tangent flow and a forward initial cone involve different limits. The measured-limit field includes conditional identifications and entropy restrictions as well as explicit models. Some are deductions made for this atlas. A search by field indicates that a discussion exists. It makes no assertion about uniqueness.

## Parameter ranges, references and citation · 参数、文献与引用

[Four-dimensional shrinkers with strict PIC](https://wqlie.github.io/ricci-soliton-atlas/#atlas/shrinking?dim=4&pic=strict&list=1) include matching members. Select *Whole family only* to restrict curvature labels to the entire family. All requested signs must hold on one and the same member. The catalogue counts an example family once. A conditional sign computation without a verified existence range is shown in the entry and excluded from member matches. The recorded ranges can be sufficient without being exhaustive. A missing hit is not a nonexistence theorem.

[四维严格 PIC 收缩子](https://wqlie.github.io/ricci-soliton-atlas/#atlas/shrinking?dim=4&pic=strict&list=1)默认包含已核实的符合条件的成员。选择“仅整族成立”可按整个例族的曲率标签筛选。多个符号必须在同一分支同时成立。每个例族只计一次。尚未核实存在性的判据以条件推论列出，不参与确定性检索。部分范围只给出了充分条件，未命中不代表不存在。

[Counterexamples](https://wqlie.github.io/ricci-soliton-atlas/#guide/counterexamples), [construction relations](https://wqlie.github.io/ricci-soliton-atlas/#guide/relations) and [classification](https://wqlie.github.io/ricci-soliton-atlas/#guide/classification) link individual questions to entries and properties. Keep the hypotheses and source status. A catalogue gap does not settle a mathematical question.

研究索引按反例、构造关系和分类组织。每条记录指向相应的例子或具体性质。请区分已知存在、已分类、已排除、未决和本站缺资料，并保留结论的适用条件及来源状态。

Use any positive integer for the real dimension. `nonnegative` and `nonpositive` include strict signs and zero. The suffix `_zero` requires an attained zero. `evidence=screened` omits candidates, unpublished work and records with flagged fields. Preprints may remain. For paged responses, read `items`, `next_page`, `total` and `partial`. A partial result at a very large dimension can omit undetermined cases.

实维数可输入任意正整数。非负和非正包含严格符号和恒零，加 `_zero` 表示还要求取到零。`screened` 排除候选、未发表及带待核验字段的条目，仍可包含预印本。按 `next_page` 翻页，极大维数下 `partial` 为真时可能遗漏尚未判定的情形。

[Browse the bibliography](https://wqlie.github.io/ricci-soliton-atlas/#references) by author, title, DOI or arXiv number. Each source links to the relevant properties. Distinct passages and versions retain their own locators. An input to a derivation may not contain its conclusion. Cite a property from the **Cite** control beside it. Save the revision and date of access. The stable ID uses the entry slug and field key, independent of language or position.

[参考文献](https://wqlie.github.io/ricci-soliton-atlas/#references)可按作者、标题、DOI 或 arXiv 编号检索。各处引用保留版本和页码，并区分文献陈述、计算依据和相关资料。性质旁的“引用”可复制直链、BibTeX 和 LaTeX 引用命令。建议保留修订号和访问日期。中英文共用同一编号。

```sh
python atlas_client.py guide counterexamples --lang zh
python atlas_client.py guide relations --slug round-cylinder
python atlas_client.py guide classification --kind excluded
python atlas_client.py members --dim 4 --kahler true --sectional nonnegative --page 1
python atlas_client.py members --dim 4 --pic strict --shelf shrinking --lang zh
python atlas_client.py get round-cylinder parameters --lang zh
python atlas_client.py references arxiv-2509.05470
python atlas_client.py get fik sectional
```

Edit `research-guide.json` to update the guide. The build checks bilingual labels and mathematical markup, resolves entry and property links and generates backlinks for the reader and data API.

For maintainers, edit `parameter-reviews.json` with a bilingual note, supporting field keys and individual cases. Document the existence assumption and include each case’s actual real dimensions or a progression with min and step. Set `conditional` for implications without an existence check. Keep `universal` for proved family-wide corrections. New references and property citations are generated at build time. Run `node export.cjs` from a clean checkout, then `node check-reader.cjs` and `node check-scholar.cjs`. Run `python check-parameter-signs.py` to check sample flag bundle moments with rational exponential bounds and the Heisenberg eigenvalue threshold. The independent A₂ curvature computation is in `check-a2-planes.py`.

维护时在 `parameter-reviews.json` 记录双语判据、依据字段及每个分支可实现的实维数。存在性待核实的判据标为 `conditional`。只有全族成立的更正才可写入 `universal`。文献反查和性质引用随构建自动更新。修改参数假设或度量后请同步复核相应分支。

## Data and AI

[Choose an example and property](https://wqlie.github.io/ricci-soliton-atlas/api.html) or [download the Python client and MCP server](https://wqlie.github.io/ricci-soliton-atlas/atlas-tools.zip). Public data can be retrieved without an account, credentials or JavaScript. The index and responses are generated from the same records and accepted editor revisions as the website.

- [Catalogue index](https://wqlie.github.io/ricci-soliton-atlas/data/index.json) lists slugs, bilingual names and selected filters. Filter it locally before sending results to a model.
- [Available FIK fields](https://wqlie.github.io/ricci-soliton-atlas/data/en/fik/fields.json) lists the case-sensitive field keys for this example. Change `en` to `zh` or omit the language segment for both.
- [Sectional curvature](https://wqlie.github.io/ricci-soliton-atlas/data/en/fik/sectional.json) includes the cited inputs and selected supporting calculations. [Full bilingual entry](https://wqlie.github.io/ricci-soliton-atlas/data/fik.json) includes the other properties.
- [Property coverage](https://wqlie.github.io/ricci-soliton-atlas/data/by-field/sectional.json) lists entries with a statement on this topic. Check the actual statement for hypotheses and signs.
- [Manifest](https://wqlie.github.io/ricci-soliton-atlas/data/manifest.json) gives the release commit and separate counts for the main catalogue, toric Fano data and both nilsoliton tables.

```sh
python atlas_client.py search FIK
python atlas_client.py get fik sectional --lang zh
python atlas_client.py ask fik sectional "What are the sharp bounds?" --model MODEL
```

The first two commands require Python 3.9+ with no third-party packages. The third expects a running Ollama instance and an installed model name in place of MODEL. To query the hosted DeepSeek API explicitly, set DEEPSEEK_API_KEY in your environment, use a supported model ID and add `--provider deepseek`. That sends your question and the selected data to the provider and can incur charges. For MCP, keep both Python files together and register `uv run /absolute/path/atlas_mcp.py` as a local stdio server.

Run `node export.cjs --check` to validate all records and regenerate the offline page. In a fresh checkout `node export.cjs` generates the website and the JSON routes in `_site`. The Pages workflow packages the two Python tools and publishes on pushes to main. Generated JSON files do not need to be committed.

## Entry editor

1. Open the [bilingual editor](https://wqlie.github.io/ricci-soliton-atlas/#admin). Select an existing entry or start a new one. The footer of each entry also has an edit link. The toric numerical tables are generated separately.
2. Supply the name, type, family, link name, real dimension, manifold, short description and a source. An authorized unpublished construction may omit the reference. One language suffices. Use dollar signs for inline mathematics and plain LaTeX in formula boxes. For a family use a dimension rule such as `4+`, `4+even` or `4,6`. Optional property fields accept comma-separated source numbers.
3. Open any property’s **Short result** to enter a bilingual summary. The detailed statement and source numbers belong to the same property. If you edit the statement, review the summary. An unchanged old summary is cleared to prevent a mismatch. Preview the result. Drafts are stored locally in the browser. Use **Review on GitHub** when ready. For long entries paste the prepared JSON if the GitHub editor is blank.
4. Verify the file and select **Commit changes** on GitHub. The site uses the existing repository permissions. It never asks for a token. GitHub Pages republishes after the change reaches main. Refresh the atlas after deployment.

The editor creates one JSON file per revision under `_data/atlas/`. The Pages build combines these files and any monthly batches into `changes.json` on each deployment. No manual HTML or JavaScript edits are needed for catalogue entries. A change must name the revision it edits. If two people edit an entry from the same revision, the build stops to prevent silent data loss. Rebase the conflicting edit on its predecessor before publishing. Check the [Pages workflow](https://github.com/WQLie/ricci-soliton-atlas/actions) if the change is missing.

### Recent updates

The homepage lists the five most recently added or substantially revised examples, once each. Dates use Beijing time (UTC+8). For editor submissions the timestamp comes from the revision filename. A skipped or conflicting revision cannot appear. New entries appear automatically.

When editing an existing entry, leave **Recent updates** on **Automatic** for routine work. The comparison checks mathematical fields, formulas, numerical results, selected terms and substantial changes in text length. Bibliography and attribution changes alone do not move an entry up the list. For a short but important correction choose **Show as a substantive update** (top-level `"highlight": true` in the revision JSON). Choose **Exclude this edit** (`"highlight": false`) for a large copy edit. This preserves the previous listing and date.

### Batch publishing · 合并发布

Group the day's verified records and any `subfamilies.json` edits in a single main-branch commit. With Git, stage the ordinary `_data/atlas/` revisions and the mapping together. For uploads through the GitHub website, append new entries to a root-level `atlas-batch-YYYYMM.json` (UTC) and select it and the mapping in one upload. Each monthly file is an object keyed by the original revision filename without `.json` (`r` + 17 timestamp digits + `-` + slug), and each value is the unchanged schema-1 revision. Keep prior keys, never put the same revision in both locations, and recheck the current branch before uploading. Run `node export.cjs` in a clean checkout and check the resulting `changes.json` and `reader/catalogue.json` before committing. No changes means no deployment.

将当日已核验的修订和分类变更一次提交到 main。用 Git 时可直接合并提交 `_data/atlas/` 与 `subfamilies.json`。用 GitHub 网页时可把修订追加到根目录的 `atlas-batch-YYYYMM.json`（按 UTC 月份），与分类文件一起上传。月文件以修订文件名去掉 `.json` 为键，以原格式修订对象为值。保留原键，勿在两处重复写入。提交前同步最新分支并在干净副本运行 `node export.cjs`，核对合并后的修订、分类和目录。无变动时无需部署。

For examples maintained in the JavaScript sources, run `node build.cjs` with the previous `index.html` in place. The build compares the current catalogue with the saved content fingerprints, timestamps new and changed entries and keeps earlier dates on unchanged entries. Commit the rebuilt page with the sources.

## Scientific conventions

We use $\mathrm{Ric}+\frac12\mathcal{L}_Xg=\lambda g$. For $X=\nabla f$ this is $\mathrm{Ric}+\nabla^2 f=\lambda g$ with $\lambda=1/2,0,-1/2$ for shrinking, steady and expanding solitons. Each steady model specifies its scale. The main catalogue uses real dimensions, the toric tables use complex dimensions.

For shrinkers the default index counts positive directions for $\Delta_f+2\mathrm{Rm}$ on symmetric tensors satisfying $\mathrm{div}_f h=0$ and weighted orthogonality to Ricci. Nullity counts the kernel on that slice. Full tensor counts, test-space lower bounds, integrability obstructions and nonlinear stability are distinct. In the noncompact case read the domain and hypotheses in the entry.

## Toric calculations

The compact toric table covers the following **isomorphism classes**, including products, under the [Wang–Zhu existence theorem](https://maths-people.anu.edu.au/~wang/publications/2-AdvMath2004.pdf).

| Complex dimension | All | Kähler–Einstein | Non-Einstein |
| --- | ---: | ---: | ---: |
| 2 | 5 | 3 | 2 |
| 3 | 18 | 5 | 13 |
| 4 | 124 | 12 | 112 |
| 5 | 866 | 23 | 843 |
| 6 | 7,622 | 51 | 7,571 |
| Total | 8,635 | 94 | 8,541 |

The five surfaces use the standard fans. Threefold identifiers follow [Fanography](https://fanography.info/toric/) and the [Graded Ring Database](https://www.grdb.co.uk/forms/toricsmooth). Fourfolds through sixfolds retain the identifiers from the [Øbro–Paffenholz archives](https://polymake.org/polytopes/paffenholz/www/fano.html), files `fano-v4d.tgz` through `fano-v6d.tgz`. See [Øbro's enumeration](https://arxiv.org/abs/0704.0049). Higher dimensions are covered by the general theorem without individual numerical tables.

The rows of $A$ are primitive inward normals of the anticanonical polytope $P=\{x:Ax\ge-\mathbf1\}$ for $g/2$. The code triangulates $P$, computes its degree and ordinary first moment, solves the weighted barycentre equation and evaluates the density, entropy and scalar curvature statistics. See [Hall](https://arxiv.org/abs/0902.2805) and [Hall–Murphy](https://arxiv.org/abs/1008.1023). The degree is $m!\mathrm{Vol}(P)$ in lattice measure. At each torus fixed point the primitive edge basis determines the Ricci eigenvalues. A sign test at vertices alone cannot establish global positivity.

Each packed row of `fano.js` consists of an ID, indices into the common list of normals, degree, Euler characteristic, KE flag, density, maximum scalar curvature, weighted mean scalar curvature, extreme Ricci eigenvalues at fixed points, even Betti numbers and a nullity lower bound where supplied. Values are rounded for the table. Each detail page recomputes from the normals at orders 55 and 72. The barycentre residual and order difference are diagnostics, not rigorous error bounds. JSON export is available both for a filtered table and for individual entries.

## Curvature from the ODE

[Browse the entries with ODE calculations](https://wqlie.github.io/ricci-soliton-atlas/#atlas?topic=odeSystem) or [compare three radial profiles](https://wqlie.github.io/ricci-soliton-atlas/#compare/fik,koiso-cao,cao-steady/ode). Some entries describe entire families or quotients. Individual records specify the normalizations and the scope of their results.

In the Curvature section the Literature row identifies inputs from the cited papers. Atlas derivation gives calculations in the displayed convention, including independent rederivations of known facts. This label makes no claim of priority. An estimate at an end, an exact range at a point and an extremum over the whole manifold have different meanings. In particular the extreme eigenvectors of the real curvature operator need not be simple two-forms.

Use the ODE subsection under Curvature in the editor to enter the same fields. The optional **Calculations entered by** field credits data entry separately from construction and submission. The bilingual records in the ode-*.js modules are registered by ode.js. The checks below use Python with SymPy and mpmath. They check identities, asymptotic coefficients and selected parameter values independently of the text. Global sign and remainder arguments are given in the entries.

- `python check-ou.py` checks the circle bundle variations, projected equations and branch determinants. It verifies the toric vertex and moment calculations for both cuts, including the finite cases and uniform polynomial bounds. The entries give the analytic arguments.
- To repeat the seven-dimensional census check, run `python ../ou7-data.py` then `node ../check-ou7.cjs` in a new empty subdirectory of this repository. The first script fetches the eight vertex archives from [Paffenholz](https://polymake.org/polytopes/paffenholz/www/fano.html) and checks their SHA-256 hashes. The second checks the oriented edges and certifies the integral inequalities using integer arithmetic. It assumes the completeness of the supplied list of 72,256 smooth toric Fano polytopes in complex dimension seven. Generated files are local verification inputs only.
- `python check-radial.py` covers rotational solitons, surfaces and the Ramos example.
- `python check-bolt.py` checks the angular bounds and the eigenvalue comparisons for the [FIK expanders](https://wqlie.github.io/ricci-soliton-atlas/#fik-expander/odeBounds), canonical bundle steady solitons and projective Koiso–Cao family.
- `python check-ricci-turns.py` checks the individual [Ricci derivative equations](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeTurns), the [collapsing sphere](https://wqlie.github.io/ricci-soliton-atlas/#ricci-flat-link-expander/odeSphere) comparison, the [radial minimum](https://wqlie.github.io/ricci-soliton-atlas/#negative-warped-expander/odeMinimum) and the small-radius limits. The [small-sphere count](https://wqlie.github.io/ricci-soliton-atlas/#s2-r2-expander/odeThree) uses the [intermediate expansion](https://wqlie.github.io/ricci-soliton-atlas/#s2-r2-expander/odeBridge) and a [comparison on the end](https://wqlie.github.io/ricci-soliton-atlas/#s2-r2-expander/odeOuter). The result is for fixed parameters and sufficiently small initial radius. The [oscillation argument](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeSpiral) varies the initial radius and allows the end cone to change. Calculator brackets represent finite sampling.
- `python check-roots.py` enumerates the coroot projections for the [G₂](https://wqlie.github.io/ricci-soliton-atlas/#g2-flag-compact/odeSystem) and [F₄](https://wqlie.github.io/ricci-soliton-atlas/#f4-flag-compact/odeSystem) flags and encloses their shrinking slopes using rational arithmetic. The flag entries are atlas specializations. Each groups both projections.
- `python check-warped-envelope.py` verifies the algebra behind the [global Ricci extrema](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeEnvelope) and the [two-dimensional comparison](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeTwo). The entries give the analytic first-contact and endpoint arguments.
- `python check-einstein.py` checks the Jacobi and curvature-operator traces of the symmetric spaces. The [symplectic](https://wqlie.github.io/ricci-soliton-atlas/#symplectic-flag-expander/odeThreshold) and [orthogonal](https://wqlie.github.io/ricci-soliton-atlas/#orthogonal-flag-expander/odeThreshold) bundle entries include rational tests for two Ricci sign changes.
- `python check-flag.py` checks the [Grassmann bundle](https://wqlie.github.io/ricci-soliton-atlas/#grassmann-incidence/odeSystem) profiles and the [multiply warped comparison](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeSmall). `python check-iwasawa.py` computes the Jacobi identity, Ricci tensor and curvature contractions for the Iwasawa models over the rationals.
- `python check-kahler.py` tests tensor contractions, the curvature operator, FIK shrinkers, Cao profiles and the Koiso–Cao crossing.
- `python check-profiles.py` tests the explicit steady and Schwarzschild metrics, warped product traces and further Kähler bundle profiles.

- `python check-warped.py` checks the coupled curvature equations, the radial sign argument, divergence identities and critical cone expansion.
- `python check-bundles.py`, `python check-hopf.py` and `python check-chi.py` test bundle and homogeneous orbit formulas.
- `python check-global.py` checks the steady bundle comparisons, four-dimensional curvature blocks, the two-radius Ricci bound and the expanding scalar identities. See the [degree-one bolt](https://wqlie.github.io/ricci-soliton-atlas/#steady-bolt-one/odeExtrema) and the [scalar bounds on conical ends](https://wqlie.github.io/ricci-soliton-atlas/#notes/radial).
- `python check-resolutions.py` tests cyclic fan data, fixed-point spectra and covering weights. `python check-kottler.py` checks the Einstein traces, boundary values and energy of the transverse traceless test tensor.
- `python check-zhang.py` and `python check-filiform.py` test the steady sector models, the twisted cigar quotient and the five filiform series.
- `python check-toric-fibres.py` computes numerical toric moments, fixed-component scalar values and densities. `python check-segre.py` checks rational enclosures for the Segre example.
- `python check-degree.py` checks the high-degree comparison and triaxial bolt identities. `python check-sharp.py` checks the scalar and Ricci comparison formulas for expanders. `python check-next.py` tests the new homogeneous examples by the Koszul formula.
- `python check-nuts.py` checks the Einstein equation, curvature eigenvalues and regularity parameters of the NUT and bolt metrics.
- `python check-rank.py` checks weighted moment signs for the five representative horospherical models and approximates the scalar extrema.
- `python check-critical.py` verifies the first variation of the [radial minimum](https://wqlie.github.io/ricci-soliton-atlas/#s2-r2-expander/odeCritical), rational bounds at the [upper threshold](https://wqlie.github.io/ricci-soliton-atlas/#s2-r2-expander/odeBoundary) and the [vanishing overlap coefficient](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeEquality). The [two lower thresholds](https://wqlie.github.io/ricci-soliton-atlas/#s2-r2-expander/odeLower) concern varying potential parameters. The [independent-factor comparison](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeOpen) is local in the initial Einstein constants. For a [collapsing circle and two unequal factors](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeUnequal) the limiting calculation gives [simultaneous oscillation](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeRadialWave) for an open set of ratios. The [lower bounds](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeRate) are logarithmic in the common scale and include several independently scaled factors. Some counts still depend on the cone. For equal initial curvatures at small radius, [the deeper minimum changes](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeSwitch) at least once. The [integral comparison](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeDepth) applies whenever the two descents are established. It does not imply uniqueness of the switching parameter.
- `python check-borderline.py` bounds the Fourier coefficients in the [critical-amplitude test](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeBorder) for a collapsing circle and two distinct initial Einstein curvatures, in total surviving dimensions four through eight. The test distinguishes the limit from [positive initial radii](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeTransfer). A further integral of the limiting orbit enters on the negative branch. For [several distinct curvatures](https://wqlie.github.io/ricci-soliton-atlas/#positive-warped-expander/odeMultiBorder), higher cancellations are described by an analytic contact criterion without a uniform finite-order cutoff.
- `python check-nil8.py` uses SymPy to check `nil8.json`. The data use λ = −1/2. For each bracket `[i,j,k,u]`, the coefficient is sign(u) √(|u|/c) except in rows marked `nice`, where u is an ordinary algebraic coefficient. In those rows q/c is a positive solution to YYᵀv = 1, not a set of metric coefficients. The Ricci spectrum is r/(2c). Rows 1.68 and 1.69 are sampled at t = 2 and t = 3 in the data and checked symbolically on the site’s stated intervals.
- `python check-nil7.py` verifies every record in `nil7.json` from signed squared structure constants using exact arithmetic. The input triples are in the scalar −1/4 scale. The other fields use λ = −1/2. Plane order is lexicographic. The polynomial factors are stored as powers and descending coefficients for the indicated multiple of the curvature operator. In these coefficients r denotes √10. Pass `--rebuild` after changing the input constants.
- `python check-nil-families.py` checks the Ricci tensors, full curvature norms and the two three-step curvature polynomials for [147E](https://wqlie.github.io/ricci-soliton-atlas/#gong-147e), [147E1](https://wqlie.github.io/ricci-soliton-atlas/#gong-147e1), [1357QRS1](https://wqlie.github.io/ricci-soliton-atlas/#nil-seven-qrs) and [1357S](https://wqlie.github.io/ricci-soliton-atlas/#gong-1357s). The two parameter families 147E1 and 1357S are presented in orthonormal frames computed in the atlas.
- `python check-closed-g2.py` verifies the closed forms, Ricci tensors, curvature spectra and sufficient linear stability inequalities on the three-step nilsolitons [N₄](https://wqlie.github.io/ricci-soliton-atlas/#closed-g2-n4) and [N₁₂](https://wqlie.github.io/ricci-soliton-atlas/#closed-g2-n12).
- `node check-two-step.cjs` tests all three [type (3,8) pencils](https://wqlie.github.io/ricci-soliton-atlas/#lo-quartic-square) against their stated Pfaffians on finite grids, normalizes the brackets and checks the curvature contractions from the Koszul formula. It also samples the radial thresholds. These numerical tests supplement the analytic arguments.
- `node check-warped.cjs` checks the multiple warping calculator against a closed profile and analytic bounds.

[Sharp bounds](https://wqlie.github.io/ricci-soliton-atlas/#s1-r3-expander/odeBounds) and the [profile calculator](https://wqlie.github.io/ricci-soliton-atlas/#s1-r3-expander/calculator) distinguish analytic global extrema from finite-radius samples. The ODE list includes reductions on covers, products and polar coordinates. Some lack a global cohomogeneity-one action. Coverage of the literature and the individual invariants is incomplete.

## Fano bases and moment bounds · Fano 底空间与矩积分

The guide links the KE inputs to their compact and noncompact soliton constructions. Its scope distinguishes smooth members, general members, and preprint results. Use `python atlas_client.py guide relations --slug fano-ke` and `python atlas_client.py get liu-wang-quintic-fourfold entropy --lang en` for examples.

Run `python check-fano.py` with Python 3.9 or later. It compares rational interval calculations with `fano-moments.json`, including a separate Plücker Hilbert series check of moments zero through five on the two linear sections. The output under `properties.entropy.computation` is conditional on the stated geometric inputs. It verifies no existence theorem. Keep parameter-specific bounds with their parameter labels.

研究索引列出 KE 底空间与孤立子构造之间的关系，区分全体光滑成员、一般成员和预印本结论。上述命令改用 `--lang zh` 可读中文。核验脚本检查矩积分、所得数值及两个线性截面的零至五阶矩。数值区间只用于所标明的参数，不代替存在性证明。

## Local use and verification

Open `index.html` in a browser. It includes a snapshot of the entries available at build time, scripts and KaTeX 0.16.22 with embedded fonts. External references need internet access. No package installation is required.

- `node build.cjs` regenerates the self-contained page. Commit it alongside source changes.
- `node export.cjs` builds the deployed site in `_site/`. Serve that directory over HTTP to test the lightweight homepage, search index, individual entries and auxiliary tables. The root `index.html` remains usable offline.
- `subfamilies.json` groups large families for browsing. Add each new slug to the appropriate subgroup when applicable. Unassigned entries remain visible in the directory. Search and pagination operate on the full set of matching entries.
- `node verify.cjs` reconstructs all 8,635 polytopes from the normals and checks the tabulated data with an order-40 calculation. To split the work, run `node verify.cjs i 4` for each integer i from 0 through 3.
- `node toric.js` evaluates the original independent surface integrations.
- `shrink.js`, `solitons.js` and `properties.js` hold the initial bilingual entries. `models.js` and the `census-*.js` files contain the extended catalogue. `registry.js` joins them and supplies deformation data. `steady-add.js`, `steady-more.js`, `expanding-add.js` and `expanding-more.js` contain the extended steady and expanding lists. `flow-limits.js` and `curvature.js` add curvature data, spatial limits, measured limits and the conventions used in the editor.
- `polytope.js`, `invariants.js`, `calculator.js` and `toric.js` contain numerical routines. `briefs.js` supplies short answers and the supplementary rows for unreduced counts and infinitesimal rigidity. `atlas.js` handles navigation, filtering, comparisons, numerical displays and export. `figures.js` draws the illustrations.
- `katex.min.js`, `katex.css` and `KATEX-LICENSE.txt` provide the local math renderer and license.
