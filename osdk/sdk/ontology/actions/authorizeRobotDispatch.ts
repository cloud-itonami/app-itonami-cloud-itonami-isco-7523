import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeRobotDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentLoadKg: {
      displayName: 'CurrentLoadKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    feedCapacityKg: {
      displayName: 'FeedCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDispatch: {
      displayName: 'LastDispatch';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotName: {
      displayName: 'RobotName';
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
   * Grant the material feed robot authorization to execute a governor-approved cut run plan.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentLoadKg: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedCapacityKg: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDispatch?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grant the material feed robot authorization to execute a governor-approved cut run plan.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeRobotDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeRobotDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grant the material feed robot authorization to execute a governor-approved cut run plan.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentLoadKg
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} feedCapacityKg
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDispatch]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeRobotDispatch extends ActionDefinition<authorizeRobotDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeRobotDispatch';
    description: 'Grant the material feed robot authorization to execute a governor-approved cut run plan.';
    displayName: 'Authorize Robot Dispatch';
    modifiedEntities: {
      MaterialFeedRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeRobotDispatch.ParamsDefinition;
    rid: 'ri.action.authorize-robot-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-robot-dispatch';

    signatures: authorizeRobotDispatch.Signatures;
  };
  apiName: 'authorizeRobotDispatch';
  type: 'action';
  unsanitizedApiName: 'authorize-robot-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeRobotDispatch: authorizeRobotDispatch = {
  apiName: 'authorizeRobotDispatch',
  type: 'action',
  unsanitizedApiName: 'authorize-robot-dispatch',
  osdkMetadata: $osdkMetadata,
};
