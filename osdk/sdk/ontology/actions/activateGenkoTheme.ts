import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateGenkoTheme {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manuscriptId: {
      displayName: 'ManuscriptId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    paletteSize: {
      displayName: 'PaletteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    themeId: {
      displayName: 'ThemeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    themeName: {
      displayName: 'ThemeName';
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
   * Set a theme as the active rendering theme for the manuscript.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manuscriptId?: ActionParam.PrimitiveType<'string'> | null;

    readonly paletteSize: ActionParam.PrimitiveType<'integer'>;

    readonly themeId: ActionParam.PrimitiveType<'string'>;

    readonly themeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a theme as the active rendering theme for the manuscript.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateGenkoTheme.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateGenkoTheme.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a theme as the active rendering theme for the manuscript.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [manuscriptId]
 * @param {ActionParam.PrimitiveType<"integer">} paletteSize
 * @param {ActionParam.PrimitiveType<"string">} themeId
 * @param {ActionParam.PrimitiveType<"string">} themeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateGenkoTheme extends ActionDefinition<activateGenkoTheme.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateGenkoTheme';
    description: 'Set a theme as the active rendering theme for the manuscript.';
    displayName: 'Activate Genko Theme';
    modifiedEntities: {
      GenkoTheme: {
        created: true;
        modified: false;
      };
    };
    parameters: activateGenkoTheme.ParamsDefinition;
    rid: 'ri.action.activate-genko-theme';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-genko-theme';

    signatures: activateGenkoTheme.Signatures;
  };
  apiName: 'activateGenkoTheme';
  type: 'action';
  unsanitizedApiName: 'activate-genko-theme';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateGenkoTheme: activateGenkoTheme = {
  apiName: 'activateGenkoTheme',
  type: 'action',
  unsanitizedApiName: 'activate-genko-theme',
  osdkMetadata: $osdkMetadata,
};
