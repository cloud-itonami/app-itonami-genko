import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GenkoManuscript } from './GenkoManuscript.js';
import type { GenkoNode } from './GenkoNode.js';
import type { GenkoStoryboard } from './GenkoStoryboard.js';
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

export namespace GenkoPage {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModified'
    | 'layoutMode'
    | 'manuscriptId'
    | 'nodeCount'
    | 'pageId'
    | 'pageNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly manuscript: $SingleLinkAccessor<GenkoManuscript>;
    readonly nodes: GenkoNode.ObjectSet;
    readonly storyboards: GenkoStoryboard.ObjectSet;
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
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LayoutMode'
     */
    readonly layoutMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManuscriptId'
     */
    readonly manuscriptId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeCount'
     */
    readonly nodeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PageNumber'
     */
    readonly pageNumber: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GenkoPage, GenkoPage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoPage.Props = keyof GenkoPage.Props,
  > = $Osdk.Instance<GenkoPage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoPage.Props = keyof GenkoPage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GenkoPage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GenkoPage';
  primaryKeyApiName: 'pageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GenkoPage.ObjectSet;
    props: GenkoPage.Props;
    linksType: GenkoPage.Links;
    strictProps: GenkoPage.StrictProps;
    requiredProps: 'pageId';
    apiName: 'GenkoPage';
    description: 'A single page within a manuscript containing an ordered list of nodes.';
    displayName: 'Genko Page';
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
      manuscript: $ObjectMetadata.Link<GenkoManuscript, false>;
      nodes: $ObjectMetadata.Link<GenkoNode, true>;
      storyboards: $ObjectMetadata.Link<GenkoStoryboard, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pageId';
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
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LayoutMode'
       */
      layoutMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManuscriptId'
       */
      manuscriptId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeCount'
       */
      nodeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageNumber'
       */
      pageNumber: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.GenkoPage';
    status: 'ACTIVE';
    titleProperty: 'pageId';
    type: 'object';
    visibility: undefined;
  };
}

export const GenkoPage = {
  type: 'object',
  apiName: 'GenkoPage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GenkoPage',
  },
} satisfies GenkoPage & { internalDoNotUseMetadata: { rid: string } } as GenkoPage;
