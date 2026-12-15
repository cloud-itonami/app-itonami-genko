import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GenkoManuscript } from './GenkoManuscript.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GenkoTheme {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastUpdated'
    | 'manuscriptId'
    | 'paletteSize'
    | 'themeId'
    | 'themeName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly appliedManuscript: $SingleLinkAccessor<GenkoManuscript>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManuscriptId'
     */
    readonly manuscriptId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PaletteSize'
     */
    readonly paletteSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThemeId'
     */
    readonly themeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ThemeName'
     */
    readonly themeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GenkoTheme, GenkoTheme.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoTheme.Props = keyof GenkoTheme.Props,
  > = $Osdk.Instance<GenkoTheme, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoTheme.Props = keyof GenkoTheme.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GenkoTheme extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GenkoTheme';
  primaryKeyApiName: 'themeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GenkoTheme.ObjectSet;
    props: GenkoTheme.Props;
    linksType: GenkoTheme.Links;
    strictProps: GenkoTheme.StrictProps;
    requiredProps: 'themeId';
    apiName: 'GenkoTheme';
    description: 'A visual theme configuration used by genko_theme for rendering styles and color palettes.';
    displayName: 'Genko Theme';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      appliedManuscript: $ObjectMetadata.Link<GenkoManuscript, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'themeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManuscriptId'
       */
      manuscriptId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PaletteSize'
       */
      paletteSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThemeId'
       */
      themeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThemeName'
       */
      themeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GenkoTheme';
    status: 'ACTIVE';
    titleProperty: 'themeId';
    type: 'object';
    visibility: undefined;
  };
}

export const GenkoTheme = {
  type: 'object',
  apiName: 'GenkoTheme',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'themeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GenkoTheme',
  },
} satisfies GenkoTheme & { internalDoNotUseMetadata: { rid: string } } as GenkoTheme;
