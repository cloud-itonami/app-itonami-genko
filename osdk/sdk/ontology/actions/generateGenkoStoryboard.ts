import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateGenkoStoryboard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expressionCount: {
      displayName: 'ExpressionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasDialogue: {
      displayName: 'HasDialogue';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pageId: {
      displayName: 'PageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourcePageId: {
      displayName: 'SourcePageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storyboardId: {
      displayName: 'StoryboardId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Convert a GenkoPage into a storyboard via page->storyboard for expression analysis.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expressionCount: ActionParam.PrimitiveType<'integer'>;

    readonly generatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasDialogue?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourcePageId: ActionParam.PrimitiveType<'string'>;

    readonly storyboardId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Convert a GenkoPage into a storyboard via page->storyboard for expression analysis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateGenkoStoryboard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateGenkoStoryboard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Convert a GenkoPage into a storyboard via page->storyboard for expression analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} expressionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasDialogue]
 * @param {ActionParam.PrimitiveType<"string">} [pageId]
 * @param {ActionParam.PrimitiveType<"string">} sourcePageId
 * @param {ActionParam.PrimitiveType<"string">} storyboardId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateGenkoStoryboard extends ActionDefinition<generateGenkoStoryboard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateGenkoStoryboard';
    description: 'Convert a GenkoPage into a storyboard via page->storyboard for expression analysis.';
    displayName: 'Generate Genko Storyboard';
    modifiedEntities: {
      GenkoStoryboard: {
        created: true;
        modified: false;
      };
    };
    parameters: generateGenkoStoryboard.ParamsDefinition;
    rid: 'ri.action.generate-genko-storyboard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-genko-storyboard';

    signatures: generateGenkoStoryboard.Signatures;
  };
  apiName: 'generateGenkoStoryboard';
  type: 'action';
  unsanitizedApiName: 'generate-genko-storyboard';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateGenkoStoryboard: generateGenkoStoryboard = {
  apiName: 'generateGenkoStoryboard',
  type: 'action',
  unsanitizedApiName: 'generate-genko-storyboard',
  osdkMetadata: $osdkMetadata,
};
