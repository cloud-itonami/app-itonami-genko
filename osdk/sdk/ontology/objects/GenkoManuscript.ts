import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GenkoPage } from './GenkoPage.js';
import type { GenkoTheme } from './GenkoTheme.js';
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

export namespace GenkoManuscript {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isNormalized'
    | 'manuscriptId'
    | 'pageCount'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly pages: GenkoPage.ObjectSet;
    readonly themes: GenkoTheme.ObjectSet;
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
     *   display name: 'IsNormalized'
     */
    readonly isNormalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManuscriptId'
     */
    readonly manuscriptId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageCount'
     */
    readonly pageCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GenkoManuscript, GenkoManuscript.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoManuscript.Props = keyof GenkoManuscript.Props,
  > = $Osdk.Instance<GenkoManuscript, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoManuscript.Props = keyof GenkoManuscript.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GenkoManuscript extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GenkoManuscript';
  primaryKeyApiName: 'manuscriptId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GenkoManuscript.ObjectSet;
    props: GenkoManuscript.Props;
    linksType: GenkoManuscript.Links;
    strictProps: GenkoManuscript.StrictProps;
    requiredProps: 'manuscriptId';
    apiName: 'GenkoManuscript';
    description: 'Top-level manga manuscript document containing pages and metadata, serialized via read-doc/write-doc.';
    displayName: 'Genko Manuscript';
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
      pages: $ObjectMetadata.Link<GenkoPage, true>;
      themes: $ObjectMetadata.Link<GenkoTheme, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'manuscriptId';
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
       *   display name: 'IsNormalized'
       */
      isNormalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManuscriptId'
       */
      manuscriptId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageCount'
       */
      pageCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.GenkoManuscript';
    status: 'ACTIVE';
    titleProperty: 'manuscriptId';
    type: 'object';
    visibility: undefined;
  };
}

export const GenkoManuscript = {
  type: 'object',
  apiName: 'GenkoManuscript',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'manuscriptId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GenkoManuscript',
  },
} satisfies GenkoManuscript & { internalDoNotUseMetadata: { rid: string } } as GenkoManuscript;
