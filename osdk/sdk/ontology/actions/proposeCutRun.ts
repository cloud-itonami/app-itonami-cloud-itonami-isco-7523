import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeCutRun {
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
    machineId: {
      displayName: 'MachineId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    materialGrade: {
      displayName: 'MaterialGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    orderedQuantity: {
      displayName: 'OrderedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetDimensionMm: {
      displayName: 'TargetDimensionMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    toleranceBandMm: {
      displayName: 'ToleranceBandMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unitsProduced: {
      displayName: 'UnitsProduced';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a new cut run plan with target dimensions, tolerance band, and ordered quantity for governor review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly machineId?: ActionParam.PrimitiveType<'string'> | null;

    readonly materialGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly orderedQuantity: ActionParam.PrimitiveType<'integer'>;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetDimensionMm: ActionParam.PrimitiveType<'double'>;

    readonly toleranceBandMm: ActionParam.PrimitiveType<'double'>;

    readonly unitsProduced?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new cut run plan with target dimensions, tolerance band, and ordered quantity for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeCutRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeCutRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new cut run plan with target dimensions, tolerance band, and ordered quantity for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [machineId]
 * @param {ActionParam.PrimitiveType<"string">} [materialGrade]
 * @param {ActionParam.PrimitiveType<"integer">} orderedQuantity
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"double">} targetDimensionMm
 * @param {ActionParam.PrimitiveType<"double">} toleranceBandMm
 * @param {ActionParam.PrimitiveType<"integer">} [unitsProduced]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeCutRun extends ActionDefinition<proposeCutRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeCutRun';
    description: 'Create a new cut run plan with target dimensions, tolerance band, and ordered quantity for governor review.';
    displayName: 'Propose Cut Run';
    modifiedEntities: {
      CutRunPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeCutRun.ParamsDefinition;
    rid: 'ri.action.propose-cut-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-cut-run';

    signatures: proposeCutRun.Signatures;
  };
  apiName: 'proposeCutRun';
  type: 'action';
  unsanitizedApiName: 'propose-cut-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeCutRun: proposeCutRun = {
  apiName: 'proposeCutRun',
  type: 'action',
  unsanitizedApiName: 'propose-cut-run',
  osdkMetadata: $osdkMetadata,
};
