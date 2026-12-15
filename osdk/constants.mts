export const REPO_FULL_NAME = "cloud-itonami/app-itonami-organizer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-organizer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiorganizer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOrganizer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Organizer Ontology" as const;
export const ONTOLOGY_SUMMARY = "A digital vault management ontology for registering, classifying, tagging, and organizing subscription items across collections with automated rule-based reclassification and social content lifecycle" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "request-cancellation": {
    "objectType": "VaultItem",
    "primaryKey": "entityId"
  },
  "create-collection": {
    "objectType": "Collection",
    "primaryKey": "entityId"
  },
  "suggest-rules": {
    "objectType": "ClassificationRule",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
