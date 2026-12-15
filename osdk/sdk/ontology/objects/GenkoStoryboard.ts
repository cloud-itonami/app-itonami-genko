import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GenkoPage } from './GenkoPage.js';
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

export namespace GenkoStoryboard {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expressionCount'
    | 'generatedAt'
    | 'governanceStatus'
    | 'hasDialogue'
    | 'pageId'
    | 'sourcePageId'
    | 'storyboardId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourcePage: $SingleLinkAccessor<GenkoPage>;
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
     *   display name: 'ExpressionCount'
     */
    readonly expressionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasDialogue'
     */
    readonly hasDialogue: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageId'
     */
    readonly pageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourcePageId'
     */
    readonly sourcePageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoryboardId'
     */
    readonly storyboardId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<GenkoStoryboard, GenkoStoryboard.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoStoryboard.Props = keyof GenkoStoryboard.Props,
  > = $Osdk.Instance<GenkoStoryboard, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenkoStoryboard.Props = keyof GenkoStoryboard.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GenkoStoryboard extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GenkoStoryboard';
  primaryKeyApiName: 'storyboardId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GenkoStoryboard.ObjectSet;
    props: GenkoStoryboard.Props;
    linksType: GenkoStoryboard.Links;
    strictProps: GenkoStoryboard.StrictProps;
    requiredProps: 'storyboardId';
    apiName: 'GenkoStoryboard';
    description: 'A storyboard representation derived from a page via page->storyboard, bridging to kami.mangaka.text analysis.';
    displayName: 'Genko Storyboard';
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
      sourcePage: $ObjectMetadata.Link<GenkoPage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'storyboardId';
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
       *   display name: 'ExpressionCount'
       */
      expressionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasDialogue'
       */
      hasDialogue: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageId'
       */
      pageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourcePageId'
       */
      sourcePageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoryboardId'
       */
      storyboardId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.GenkoStoryboard';
    status: 'ACTIVE';
    titleProperty: 'storyboardId';
    type: 'object';
    visibility: undefined;
  };
}

export const GenkoStoryboard = {
  type: 'object',
  apiName: 'GenkoStoryboard',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'storyboardId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GenkoStoryboard',
  },
} satisfies GenkoStoryboard & { internalDoNotUseMetadata: { rid: string } } as GenkoStoryboard;
