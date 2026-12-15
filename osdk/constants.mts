export const REPO_FULL_NAME = "cloud-itonami/app-itonami-genko" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-genko-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamigenkomangaeditor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGenko" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Genko Manga Editor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the genko manga-editor document model covering manuscript pages, node trees, oplog event-sourcing, storyboard conversion, and theme rendering." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-genko-manga-editor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GenkoManuscript": "manuscriptId",
  "GenkoPage": "pageId",
  "GenkoNode": "nodeId",
  "GenkoOplogEntry": "oplogEntryId",
  "GenkoStoryboard": "storyboardId",
  "GenkoTheme": "themeId"
} as const;
export const ACTION_BINDINGS = {
  "create-genko-manuscript": {
    "objectType": "GenkoManuscript",
    "primaryKey": "manuscriptId"
  },
  "reorder-genko-nodes": {
    "objectType": "GenkoNode",
    "primaryKey": "nodeId"
  },
  "replay-genko-oplog": {
    "objectType": "GenkoOplogEntry",
    "primaryKey": "oplogEntryId"
  },
  "generate-genko-storyboard": {
    "objectType": "GenkoStoryboard",
    "primaryKey": "storyboardId"
  },
  "activate-genko-theme": {
    "objectType": "GenkoTheme",
    "primaryKey": "themeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
