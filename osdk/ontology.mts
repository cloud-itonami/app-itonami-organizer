import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-organizer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objVaultItem = defineObject({
  apiName: "VaultItem",
  displayName: "Vault Item",
  pluralDisplayName: "Vault Items",
  description: "A registered digital item or subscription tracked within the organizer vault, carrying classification metadata and lifecycle state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    category: str(),
    subscriptionStatus: str(),
    monthlyCost: dbl(),
    registeredAt: ts(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollection = defineObject({
  apiName: "Collection",
  displayName: "Collection",
  pluralDisplayName: "Collections",
  description: "A named grouping of vault items used to organize related subscriptions or content clusters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionName: str(),
    description: str(),
    itemCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassificationRule = defineObject({
  apiName: "ClassificationRule",
  displayName: "Classification Rule",
  pluralDisplayName: "Classification Rules",
  description: "A rule that automatically assigns categories or tags to vault items based on pattern matching or heuristics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    matchPattern: str(),
    targetCategory: str(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTag = defineObject({
  apiName: "Tag",
  displayName: "Tag",
  pluralDisplayName: "Tags",
  description: "A lightweight label applied to vault items for filtering, discovery, and recommendation scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tagLabel: str(),
    tagCategory: str(),
    usageCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social media content artifact managed through a state machine for drafting, review, and publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    postState: str(),
    linkedItemIds: str(),
    publishedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultStatsSnapshot = defineObject({
  apiName: "VaultStatsSnapshot",
  displayName: "Vault Statistics Snapshot",
  pluralDisplayName: "Vault Statistics Snapshots",
  description: "An immutable point-in-time aggregation of vault metrics including item counts, costs, and subscription health.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDate: ts(),
    totalItems: int(),
    totalMonthlyCost: dbl(),
    activeSubscriptions: int(),
    cancellationRequests: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCollectionContainsItem = defineLink({
  apiName: "collectionContainsItem",
  one: {
    object: objCollection,
    metadata: {
      apiName: "collectionMembers",
      displayName: "collectionMembers",
      pluralDisplayName: "collectionMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultItem,
    metadata: {
      apiName: "parentCollection",
      displayName: "parentCollection",
      pluralDisplayName: "parentCollection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkItemCarriesTag = defineLink({
  apiName: "itemCarriesTag",
  one: {
    object: objVaultItem,
    metadata: {
      apiName: "itemTags",
      displayName: "itemTags",
      pluralDisplayName: "itemTags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTag,
    metadata: {
      apiName: "taggedItems",
      displayName: "taggedItems",
      pluralDisplayName: "taggedItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleClassifiesItem = defineLink({
  apiName: "ruleClassifiesItem",
  one: {
    object: objClassificationRule,
    metadata: {
      apiName: "ruleMatches",
      displayName: "ruleMatches",
      pluralDisplayName: "ruleMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultItem,
    metadata: {
      apiName: "classifiedBy",
      displayName: "classifiedBy",
      pluralDisplayName: "classifiedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostReferencesItem = defineLink({
  apiName: "socialPostReferencesItem",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "postReferences",
      displayName: "postReferences",
      pluralDisplayName: "postReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultItem,
    metadata: {
      apiName: "referencedByPosts",
      displayName: "referencedByPosts",
      pluralDisplayName: "referencedByPosts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversVault = defineLink({
  apiName: "snapshotCoversVault",
  one: {
    object: objVaultStatsSnapshot,
    metadata: {
      apiName: "snapshotItems",
      displayName: "snapshotItems",
      pluralDisplayName: "snapshotItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultItem,
    metadata: {
      apiName: "coveredBySnapshots",
      displayName: "coveredBySnapshots",
      pluralDisplayName: "coveredBySnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterVaultItem = defineCreateObjectAction({
  objectType: objVaultItem,
  apiName: "register-vault-item",
  displayName: "Register Vault Item",
  description: "Registers a new digital item or subscription into the vault, triggering initial classification rule evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    category: reqStr(),
    subscriptionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReclassifyItem = defineCreateObjectAction({
  objectType: objVaultItem,
  apiName: "reclassify-item",
  displayName: "Reclassify Item",
  description: "Re-runs all active classification rules against a vault item to update its category and tag assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    category: reqStr(),
    subscriptionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestCancellation = defineCreateObjectAction({
  objectType: objVaultItem,
  apiName: "request-cancellation",
  displayName: "Request Cancellation",
  description: "Initiates a cancellation workflow for an active subscription, transitioning its status to pending-cancellation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    category: reqStr(),
    subscriptionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateCollection = defineCreateObjectAction({
  objectType: objCollection,
  apiName: "create-collection",
  displayName: "Create Collection",
  description: "Creates a new collection and optionally seeds it with items matching a search query.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    description: reqStr(),
    itemCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSuggestRules = defineCreateObjectAction({
  objectType: objClassificationRule,
  apiName: "suggest-rules",
  displayName: "Suggest Rules",
  description: "Analyzes existing vault items and proposes new classification rules based on observed patterns.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    matchPattern: reqStr(),
    targetCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Transitions a social post from review state to published, recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    postState: reqStr(),
    linkedItemIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
