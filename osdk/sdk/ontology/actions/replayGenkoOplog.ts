import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace replayGenkoOplog {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReplayable: {
      displayName: 'IsReplayable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    oplogEntryId: {
      displayName: 'OplogEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    opType: {
      displayName: 'OpType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetNodeId: {
      displayName: 'TargetNodeId';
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
   * Replay all replayable oplog entries to reconstruct current document state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReplayable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly oplogEntryId: ActionParam.PrimitiveType<'string'>;

    readonly opType: ActionParam.PrimitiveType<'string'>;

    readonly targetNodeId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Replay all replayable oplog entries to reconstruct current document state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: replayGenkoOplog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<replayGenkoOplog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Replay all replayable oplog entries to reconstruct current document state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReplayable]
 * @param {ActionParam.PrimitiveType<"string">} [nodeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"string">} oplogEntryId
 * @param {ActionParam.PrimitiveType<"string">} opType
 * @param {ActionParam.PrimitiveType<"string">} targetNodeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface replayGenkoOplog extends ActionDefinition<replayGenkoOplog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'replayGenkoOplog';
    description: 'Replay all replayable oplog entries to reconstruct current document state.';
    displayName: 'Replay Genko Oplog';
    modifiedEntities: {
      GenkoOplogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: replayGenkoOplog.ParamsDefinition;
    rid: 'ri.action.replay-genko-oplog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'replay-genko-oplog';

    signatures: replayGenkoOplog.Signatures;
  };
  apiName: 'replayGenkoOplog';
  type: 'action';
  unsanitizedApiName: 'replay-genko-oplog';
  osdkMetadata: typeof $osdkMetadata;
}

export const replayGenkoOplog: replayGenkoOplog = {
  apiName: 'replayGenkoOplog',
  type: 'action',
  unsanitizedApiName: 'replay-genko-oplog',
  osdkMetadata: $osdkMetadata,
};
