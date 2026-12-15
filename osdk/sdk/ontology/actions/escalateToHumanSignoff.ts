import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateToHumanSignoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isHumanEscalation: {
      displayName: 'IsHumanEscalation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reasonCode: {
      displayName: 'ReasonCode';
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
   * Force escalation of a governor decision to human approval, required for unguarded blade operations and quality inspection failures.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHumanEscalation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reasonCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Force escalation of a governor decision to human approval, required for unguarded blade operations and quality inspection failures.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateToHumanSignoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateToHumanSignoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Force escalation of a governor decision to human approval, required for unguarded blade operations and quality inspection failures.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHumanEscalation]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} reasonCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateToHumanSignoff extends ActionDefinition<escalateToHumanSignoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateToHumanSignoff';
    description: 'Force escalation of a governor decision to human approval, required for unguarded blade operations and quality inspection failures.';
    displayName: 'Escalate to Human Sign-Off';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateToHumanSignoff.ParamsDefinition;
    rid: 'ri.action.escalate-to-human-signoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-to-human-signoff';

    signatures: escalateToHumanSignoff.Signatures;
  };
  apiName: 'escalateToHumanSignoff';
  type: 'action';
  unsanitizedApiName: 'escalate-to-human-signoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateToHumanSignoff: escalateToHumanSignoff = {
  apiName: 'escalateToHumanSignoff',
  type: 'action',
  unsanitizedApiName: 'escalate-to-human-signoff',
  osdkMetadata: $osdkMetadata,
};
