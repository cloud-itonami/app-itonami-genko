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
  description: "Common governed interface for cloud-itonami/app-itonami-genko under ADR-2608130100 and ADR-0093.",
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

export const objGenkoManuscript = defineObject({
  apiName: "GenkoManuscript",
  displayName: "Genko Manuscript",
  pluralDisplayName: "Genko Manuscripts",
  description: "Top-level manga manuscript document containing pages and metadata, serialized via read-doc/write-doc.",
  primaryKeyPropertyApiName: "manuscriptId",
  titlePropertyApiName: "manuscriptId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manuscriptId: str(),
    title: str(),
    pageCount: int(),
    isNormalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoPage = defineObject({
  apiName: "GenkoPage",
  displayName: "Genko Page",
  pluralDisplayName: "Genko Pages",
  description: "A single page within a manuscript containing an ordered list of nodes.",
  primaryKeyPropertyApiName: "pageId",
  titlePropertyApiName: "pageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    pageId: str(),
    pageNumber: int(),
    nodeCount: int(),
    layoutMode: str(),
    lastModified: ts(),
    manuscriptId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoNode = defineObject({
  apiName: "GenkoNode",
  displayName: "Genko Node",
  pluralDisplayName: "Genko Nodes",
  description: "A node in the page node-tree representing a visual element (panel, speech bubble, tone line, etc.).",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    nodeType: str(),
    isVisible: bool(),
    depth: int(),
    nodeData: str(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoOplogEntry = defineObject({
  apiName: "GenkoOplogEntry",
  displayName: "Genko Oplog Entry",
  pluralDisplayName: "Genko Oplog Entrys",
  description: "A single event-sourcing entry in the operation log recording a mutation to the document model.",
  primaryKeyPropertyApiName: "oplogEntryId",
  titlePropertyApiName: "oplogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    oplogEntryId: str(),
    opType: str(),
    targetNodeId: str(),
    occurredAt: ts(),
    isReplayable: bool(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoStoryboard = defineObject({
  apiName: "GenkoStoryboard",
  displayName: "Genko Storyboard",
  pluralDisplayName: "Genko Storyboards",
  description: "A storyboard representation derived from a page via page->storyboard, bridging to kami.mangaka.text analysis.",
  primaryKeyPropertyApiName: "storyboardId",
  titlePropertyApiName: "storyboardId",
  implementsInterfaces: interfaceMapping,
  properties: {
    storyboardId: str(),
    sourcePageId: str(),
    expressionCount: int(),
    generatedAt: ts(),
    hasDialogue: bool(),
    pageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenkoTheme = defineObject({
  apiName: "GenkoTheme",
  displayName: "Genko Theme",
  pluralDisplayName: "Genko Themes",
  description: "A visual theme configuration used by genko_theme for rendering styles and color palettes.",
  primaryKeyPropertyApiName: "themeId",
  titlePropertyApiName: "themeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    themeId: str(),
    themeName: str(),
    paletteSize: int(),
    isActive: bool(),
    lastUpdated: ts(),
    manuscriptId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
  manyForeignKeyProperty: "manuscriptId",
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
  manyForeignKeyProperty: "pageId",
});

export const linkNodeAffectedByOplog = defineLink({
  apiName: "nodeAffectedByOplog",
  one: {
    object: objGenkoNode,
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
      apiName: "affectedNode",
      displayName: "affectedNode",
      pluralDisplayName: "affectedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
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
  manyForeignKeyProperty: "pageId",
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
      apiName: "appliedManuscript",
      displayName: "appliedManuscript",
      pluralDisplayName: "appliedManuscript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manuscriptId",
});

export const actionCreateGenkoManuscript = defineCreateObjectAction({
  objectType: objGenkoManuscript,
  apiName: "create-genko-manuscript",
  displayName: "Create Genko Manuscript",
  description: "Initialize a new manga manuscript document with normalized empty page structure.",
  status: "active",
  parameterConfiguration: {
    manuscriptId: reqStr(),
    title: reqStr(),
    pageCount: reqInt(),
    isNormalized: reqBool(),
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
  description: "Reorder sibling nodes within a page, recording the operation in the oplog.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    nodeType: reqStr(),
    isVisible: reqBool(),
    depth: reqInt(),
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
  description: "Replay all replayable oplog entries to reconstruct current document state.",
  status: "active",
  parameterConfiguration: {
    oplogEntryId: reqStr(),
    opType: reqStr(),
    targetNodeId: reqStr(),
    occurredAt: reqTs(),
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
  description: "Convert a GenkoPage into a storyboard via page->storyboard for expression analysis.",
  status: "active",
  parameterConfiguration: {
    storyboardId: reqStr(),
    sourcePageId: reqStr(),
    expressionCount: reqInt(),
    generatedAt: reqTs(),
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
  description: "Set a theme as the active rendering theme for the manuscript.",
  status: "active",
  parameterConfiguration: {
    themeId: reqStr(),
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
