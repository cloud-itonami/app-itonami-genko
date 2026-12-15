import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reorderGenkoNodes {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    depth: {
      displayName: 'Depth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVisible: {
      displayName: 'IsVisible';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    nodeData: {
      displayName: 'NodeData';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nodeType: {
      displayName: 'NodeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageId: {
      displayName: 'PageId';
      multiplicity: false;
      nullable: true;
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
   * Reorder sibling nodes within a page, recording the operation in the oplog.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depth: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVisible: ActionParam.PrimitiveType<'boolean'>;

    readonly nodeData?: ActionParam.PrimitiveType<'string'> | null;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly nodeType: ActionParam.PrimitiveType<'string'>;

    readonly pageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reorder sibling nodes within a page, recording the operation in the oplog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reorderGenkoNodes.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reorderGenkoNodes.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reorder sibling nodes within a page, recording the operation in the oplog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} depth
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVisible
 * @param {ActionParam.PrimitiveType<"string">} [nodeData]
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} nodeType
 * @param {ActionParam.PrimitiveType<"string">} [pageId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reorderGenkoNodes extends ActionDefinition<reorderGenkoNodes.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reorderGenkoNodes';
    description: 'Reorder sibling nodes within a page, recording the operation in the oplog.';
    displayName: 'Reorder Genko Nodes';
    modifiedEntities: {
      GenkoNode: {
        created: true;
        modified: false;
      };
    };
    parameters: reorderGenkoNodes.ParamsDefinition;
    rid: 'ri.action.reorder-genko-nodes';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reorder-genko-nodes';

    signatures: reorderGenkoNodes.Signatures;
  };
  apiName: 'reorderGenkoNodes';
  type: 'action';
  unsanitizedApiName: 'reorder-genko-nodes';
  osdkMetadata: typeof $osdkMetadata;
}

export const reorderGenkoNodes: reorderGenkoNodes = {
  apiName: 'reorderGenkoNodes',
  type: 'action',
  unsanitizedApiName: 'reorder-genko-nodes',
  osdkMetadata: $osdkMetadata,
};
