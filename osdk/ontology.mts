import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGenkoManuscript = defineObject({
  apiName: "GenkoManuscript",
  displayName: "Genko Manuscript",
  pluralDisplayName: "Genko Manuscripts",
  description: "Top-level manga manuscript document containing ordered pages and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    pageCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoPage = defineObject({
  apiName: "GenkoPage",
  displayName: "Genko Page",
  pluralDisplayName: "Genko Pages",
  description: "A single page within a manuscript containing ordered nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageIndex: int(),
    nodeCount: int(),
    isVisible: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoNode = defineObject({
  apiName: "GenkoNode",
  displayName: "Genko Node",
  pluralDisplayName: "Genko Nodes",
  description: "A tree node within a page representing a drawing element, panel, or speech bubble.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeType: str(),
    depth: int(),
    isVisible: bool(),
    renderOrder: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoStoryboard = defineObject({
  apiName: "GenkoStoryboard",
  displayName: "Genko Storyboard",
  pluralDisplayName: "Genko Storyboards",
  description: "Narrative storyboard derived from page content via page-to-storyboard transformation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    narrativeText: str(),
    expressionCount: int(),
    generatedAt: ts(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoTheme = defineObject({
  apiName: "GenkoTheme",
  displayName: "Genko Theme",
  pluralDisplayName: "Genko Themes",
  description: "Visual theme configuration for manuscript rendering and styling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    themeName: str(),
    paletteSize: int(),
    isActive: bool(),
    activatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoOplogEntry = defineObject({
  apiName: "GenkoOplogEntry",
  displayName: "Genko Oplog Entry",
  pluralDisplayName: "Genko Oplog Entrys",
  description: "Event-sourcing log entry recording a mutation operation on the document model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    opType: str(),
    sequenceNumber: int(),
    recordedAt: ts(),
    isReplayed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkManuscriptContainsPage = defineLink({
  apiName: "manuscriptContainsPage",
  one: {
    object: objGenkoManuscript,
    metadata: {
      apiName: "pages",
      displayName: "pages",
      pluralDisplayName: "pages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoPage,
    metadata: {
      apiName: "manuscript",
      displayName: "manuscript",
      pluralDisplayName: "manuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageContainsNode = defineLink({
  apiName: "pageContainsNode",
  one: {
    object: objGenkoPage,
    metadata: {
      apiName: "nodes",
      displayName: "nodes",
      pluralDisplayName: "nodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoNode,
    metadata: {
      apiName: "page",
      displayName: "page",
      pluralDisplayName: "page",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageYieldsStoryboard = defineLink({
  apiName: "pageYieldsStoryboard",
  one: {
    object: objGenkoPage,
    metadata: {
      apiName: "storyboards",
      displayName: "storyboards",
      pluralDisplayName: "storyboards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoStoryboard,
    metadata: {
      apiName: "sourcePage",
      displayName: "sourcePage",
      pluralDisplayName: "sourcePage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManuscriptUsesTheme = defineLink({
  apiName: "manuscriptUsesTheme",
  one: {
    object: objGenkoManuscript,
    metadata: {
      apiName: "themes",
      displayName: "themes",
      pluralDisplayName: "themes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoTheme,
    metadata: {
      apiName: "manuscript",
      displayName: "manuscript",
      pluralDisplayName: "manuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManuscriptRecordsOplog = defineLink({
  apiName: "manuscriptRecordsOplog",
  one: {
    object: objGenkoManuscript,
    metadata: {
      apiName: "oplogEntries",
      displayName: "oplogEntries",
      pluralDisplayName: "oplogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoOplogEntry,
    metadata: {
      apiName: "manuscript",
      displayName: "manuscript",
      pluralDisplayName: "manuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "genkoMangaEditorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "genkoMangaEditorGovernedRecords",
      displayName: "genkoMangaEditorGovernedRecords",
      pluralDisplayName: "genkoMangaEditorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoManuscript,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "genkoMangaEditorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "genkoMangaEditorDomainItems",
      displayName: "genkoMangaEditorDomainItems",
      pluralDisplayName: "genkoMangaEditorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenkoManuscript,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateGenkoManuscript = defineCreateObjectAction({
  objectType: objGenkoManuscript,
  apiName: "create-genko-manuscript",
  displayName: "Create Genko Manuscript",
  description: "Create a new manga manuscript document with initial metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    pageCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateGenkoStoryboard = defineCreateObjectAction({
  objectType: objGenkoStoryboard,
  apiName: "generate-genko-storyboard",
  displayName: "Generate Genko Storyboard",
  description: "Derive a storyboard from page content using page-to-storyboard transformation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    narrativeText: reqStr(),
    expressionCount: reqInt(),
    generatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReorderGenkoNodes = defineCreateObjectAction({
  objectType: objGenkoNode,
  apiName: "reorder-genko-nodes",
  displayName: "Reorder Genko Nodes",
  description: "Reorder sibling nodes within a page tree, respecting cycle-detection constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeType: reqStr(),
    depth: reqInt(),
    isVisible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGenkoTheme = defineCreateObjectAction({
  objectType: objGenkoTheme,
  apiName: "activate-genko-theme",
  displayName: "Activate Genko Theme",
  description: "Set a theme as the active visual theme for a manuscript.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    themeName: reqStr(),
    paletteSize: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReplayGenkoOplog = defineCreateObjectAction({
  objectType: objGenkoOplogEntry,
  apiName: "replay-genko-oplog",
  displayName: "Replay Genko Oplog",
  description: "Replay event-sourced oplog entries to reconstruct document state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    opType: reqStr(),
    sequenceNumber: reqInt(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
