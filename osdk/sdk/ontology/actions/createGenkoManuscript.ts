import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createGenkoManuscript {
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
    isNormalized: {
      displayName: 'IsNormalized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    manuscriptId: {
      displayName: 'ManuscriptId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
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
   * Initialize a new manga manuscript document with normalized empty page structure.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNormalized: ActionParam.PrimitiveType<'boolean'>;

    readonly manuscriptId: ActionParam.PrimitiveType<'string'>;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initialize a new manga manuscript document with normalized empty page structure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createGenkoManuscript.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createGenkoManuscript.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initialize a new manga manuscript document with normalized empty page structure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isNormalized
 * @param {ActionParam.PrimitiveType<"string">} manuscriptId
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createGenkoManuscript extends ActionDefinition<createGenkoManuscript.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createGenkoManuscript';
    description: 'Initialize a new manga manuscript document with normalized empty page structure.';
    displayName: 'Create Genko Manuscript';
    modifiedEntities: {
      GenkoManuscript: {
        created: true;
        modified: false;
      };
    };
    parameters: createGenkoManuscript.ParamsDefinition;
    rid: 'ri.action.create-genko-manuscript';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-genko-manuscript';

    signatures: createGenkoManuscript.Signatures;
  };
  apiName: 'createGenkoManuscript';
  type: 'action';
  unsanitizedApiName: 'create-genko-manuscript';
  osdkMetadata: typeof $osdkMetadata;
}

export const createGenkoManuscript: createGenkoManuscript = {
  apiName: 'createGenkoManuscript',
  type: 'action',
  unsanitizedApiName: 'create-genko-manuscript',
  osdkMetadata: $osdkMetadata,
};
