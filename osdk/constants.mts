export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organizer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organizer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiorganizer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganizer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Organizer Vault" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a digital vault that registers, classifies, tags, and curates items into collections with subscription-aware social publishing." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiOrganizerToRepositoryAnchor",
    "fromObject": "VaultItem",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiOrganizerToCanonicalParent",
    "fromObject": "VaultItem",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-organizer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VaultItem": "entityId",
  "Collection": "entityId",
  "ClassificationRule": "entityId",
  "Tag": "entityId",
  "SocialPost": "entityId",
  "VaultStatsSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-vault-item": {
    "objectType": "VaultItem",
    "primaryKey": "entityId"
  },
  "reclassify-item": {
    "objectType": "VaultItem",
    "primaryKey": "entityId"
  },
  "create-collection": {
    "objectType": "Collection",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "request-cancellation": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  },
  "suggest-rules": {
    "objectType": "ClassificationRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
