<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-organizer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-organizer-v1`
- **Display Name**: Itonami Organizer Vault
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiOrganizerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiOrganizerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `VaultItem` (PK: `entityId`) — A registered artifact stored in the Itonami vault, subject to classification and lifecycle management.
- `Collection` (PK: `entityId`) — A curated grouping of vault items organized under a named collection.
- `ClassificationRule` (PK: `entityId`) — A rule that determines how vault items are automatically classified.
- `Tag` (PK: `entityId`) — A lightweight label applied to vault items for discovery and filtering.
- `SocialPost` (PK: `entityId`) — A published social media post derived from vault content, governed by a state machine.
- `VaultStatsSnapshot` (PK: `entityId`) — An immutable point-in-time snapshot of vault aggregate statistics.
