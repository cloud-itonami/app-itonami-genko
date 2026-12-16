<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-genko — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-genko-v1`
- **Display Name**: Genko Manga Editor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `genkoMangaEditorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `genkoMangaEditorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GenkoManuscript` (PK: `entityId`) — Top-level manga manuscript document containing ordered pages and metadata.
- `GenkoPage` (PK: `entityId`) — A single page within a manuscript containing ordered nodes.
- `GenkoNode` (PK: `entityId`) — A tree node within a page representing a drawing element, panel, or speech bubble.
- `GenkoStoryboard` (PK: `entityId`) — Narrative storyboard derived from page content via page-to-storyboard transformation.
- `GenkoTheme` (PK: `entityId`) — Visual theme configuration for manuscript rendering and styling.
- `GenkoOplogEntry` (PK: `entityId`) — Event-sourcing log entry recording a mutation operation on the document model.
