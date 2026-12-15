import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CutRunPlan } from './CutRunPlan.js';
import type { OperatorProfile } from './OperatorProfile.js';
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

export namespace WoodworkingMachine {
  export type PropertyKeys =
    | 'bladeSpeedRpm'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'feedRateMmPerMin'
    | 'governanceStatus'
    | 'isOperational'
    | 'lastCalibration'
    | 'machineId'
    | 'machineName'
    | 'machineType'
    | 'operatorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operatedPlans: CutRunPlan.ObjectSet;
    readonly operatingOperator: $SingleLinkAccessor<OperatorProfile>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BladeSpeedRpm'
     */
    readonly bladeSpeedRpm: $PropType['integer'] | undefined;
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
     *   display name: 'FeedRateMmPerMin'
     */
    readonly feedRateMmPerMin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCalibration'
     */
    readonly lastCalibration: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineId'
     */
    readonly machineId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MachineName'
     */
    readonly machineName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MachineType'
     */
    readonly machineType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<WoodworkingMachine, WoodworkingMachine.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WoodworkingMachine.Props = keyof WoodworkingMachine.Props,
  > = $Osdk.Instance<WoodworkingMachine, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WoodworkingMachine.Props = keyof WoodworkingMachine.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WoodworkingMachine extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WoodworkingMachine';
  primaryKeyApiName: 'machineId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WoodworkingMachine.ObjectSet;
    props: WoodworkingMachine.Props;
    linksType: WoodworkingMachine.Links;
    strictProps: WoodworkingMachine.StrictProps;
    requiredProps: 'machineId';
    apiName: 'WoodworkingMachine';
    description: 'A CNC or manual woodworking machine tool registered in the shop floor, identified by ISCO-08 7523 operational scope.';
    displayName: 'Woodworking Machine';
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
      operatedPlans: $ObjectMetadata.Link<CutRunPlan, true>;
      operatingOperator: $ObjectMetadata.Link<OperatorProfile, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'machineId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BladeSpeedRpm'
       */
      bladeSpeedRpm: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'FeedRateMmPerMin'
       */
      feedRateMmPerMin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCalibration'
       */
      lastCalibration: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineId'
       */
      machineId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineName'
       */
      machineName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MachineType'
       */
      machineType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.WoodworkingMachine';
    status: 'ACTIVE';
    titleProperty: 'machineId';
    type: 'object';
    visibility: undefined;
  };
}

export const WoodworkingMachine = {
  type: 'object',
  apiName: 'WoodworkingMachine',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'machineId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WoodworkingMachine',
  },
} satisfies WoodworkingMachine & { internalDoNotUseMetadata: { rid: string } } as WoodworkingMachine;
