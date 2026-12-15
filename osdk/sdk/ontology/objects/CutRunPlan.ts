import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WoodworkingMachine } from './WoodworkingMachine.js';
import type { MaterialFeedRobot } from './MaterialFeedRobot.js';
import type { QualityInspection } from './QualityInspection.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace CutRunPlan {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'machineId'
    | 'materialGrade'
    | 'orderedQuantity'
    | 'planId'
    | 'status'
    | 'targetDimensionMm'
    | 'toleranceBandMm'
    | 'unitsProduced'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedRobots: MaterialFeedRobot.ObjectSet;
    readonly governedDecisions: GovernorDecision.ObjectSet;
    readonly inspections: QualityInspection.ObjectSet;
    readonly operatingMachine: $SingleLinkAccessor<WoodworkingMachine>;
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
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialGrade'
     */
    readonly materialGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderedQuantity'
     */
    readonly orderedQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDimensionMm'
     */
    readonly targetDimensionMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToleranceBandMm'
     */
    readonly toleranceBandMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitsProduced'
     */
    readonly unitsProduced: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CutRunPlan, CutRunPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CutRunPlan.Props = keyof CutRunPlan.Props,
  > = $Osdk.Instance<CutRunPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CutRunPlan.Props = keyof CutRunPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CutRunPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CutRunPlan';
  primaryKeyApiName: 'planId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CutRunPlan.ObjectSet;
    props: CutRunPlan.Props;
    linksType: CutRunPlan.Links;
    strictProps: CutRunPlan.StrictProps;
    requiredProps: 'planId';
    apiName: 'CutRunPlan';
    description: 'A proposed or approved cutting operation specifying dimensions, material, and quantity for a single production run.';
    displayName: 'Cut Run Plan';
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
      assignedRobots: $ObjectMetadata.Link<MaterialFeedRobot, true>;
      governedDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
      inspections: $ObjectMetadata.Link<QualityInspection, true>;
      operatingMachine: $ObjectMetadata.Link<WoodworkingMachine, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'planId';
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
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialGrade'
       */
      materialGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderedQuantity'
       */
      orderedQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDimensionMm'
       */
      targetDimensionMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToleranceBandMm'
       */
      toleranceBandMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitsProduced'
       */
      unitsProduced: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.CutRunPlan';
    status: 'ACTIVE';
    titleProperty: 'planId';
    type: 'object';
    visibility: undefined;
  };
}

export const CutRunPlan = {
  type: 'object',
  apiName: 'CutRunPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'planId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CutRunPlan',
  },
} satisfies CutRunPlan & { internalDoNotUseMetadata: { rid: string } } as CutRunPlan;
