import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7523 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWoodworkingMachine = defineObject({
  apiName: "WoodworkingMachine",
  displayName: "Woodworking Machine",
  pluralDisplayName: "Woodworking Machines",
  description: "A CNC or manual woodworking machine tool registered in the shop floor, identified by ISCO-08 7523 operational scope.",
  primaryKeyPropertyApiName: "machineId",
  titlePropertyApiName: "machineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    machineId: str(),
    machineName: str(),
    machineType: str(),
    bladeSpeedRpm: int(),
    feedRateMmPerMin: dbl(),
    lastCalibration: ts(),
    isOperational: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCutRunPlan = defineObject({
  apiName: "CutRunPlan",
  displayName: "Cut Run Plan",
  pluralDisplayName: "Cut Run Plans",
  description: "A proposed or approved cutting operation specifying dimensions, material, and quantity for a single production run.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    targetDimensionMm: dbl(),
    toleranceBandMm: dbl(),
    orderedQuantity: int(),
    unitsProduced: int(),
    materialGrade: str(),
    status: str(),
    machineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialFeedRobot = defineObject({
  apiName: "MaterialFeedRobot",
  displayName: "Material Feed Robot",
  pluralDisplayName: "Material Feed Robots",
  description: "An autonomous robot responsible for feeding raw stock into the woodworking machine; gated by the governor, never dispatches hardware directly.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotName: str(),
    feedCapacityKg: dbl(),
    currentLoadKg: dbl(),
    isAuthorized: bool(),
    lastDispatch: ts(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityInspection = defineObject({
  apiName: "QualityInspection",
  displayName: "Quality Inspection",
  pluralDisplayName: "Quality Inspections",
  description: "A recorded inspection event verifying dimensional tolerance and finish quality against the cut run plan.",
  primaryKeyPropertyApiName: "inspectionId",
  titlePropertyApiName: "inspectionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    inspectionId: str(),
    measuredDimensionMm: dbl(),
    toleranceResult: str(),
    defectDescription: str(),
    inspectedAt: ts(),
    requiresHumanSignOff: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A registered woodworking machine tool setter and operator (ISCO-08 7523) with certification and safety credentials.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    iscoCode: str(),
    certificationLevel: str(),
    safetyTrainingDate: ts(),
    isCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger entry recording the woodworking machine governor's decision (approve, hold, or escalate) for a cut run plan.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    reasonCode: str(),
    decidedAt: ts(),
    isHumanEscalation: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMachineOperatesPlan = defineLink({
  apiName: "machineOperatesPlan",
  one: {
    object: objWoodworkingMachine,
    metadata: {
      apiName: "operatedPlans",
      displayName: "operatedPlans",
      pluralDisplayName: "operatedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCutRunPlan,
    metadata: {
      apiName: "operatingMachine",
      displayName: "operatingMachine",
      pluralDisplayName: "operatingMachine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "machineId",
});

export const linkPlanAssignedRobot = defineLink({
  apiName: "planAssignedRobot",
  one: {
    object: objCutRunPlan,
    metadata: {
      apiName: "assignedRobots",
      displayName: "assignedRobots",
      pluralDisplayName: "assignedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialFeedRobot,
    metadata: {
      apiName: "assignedPlan",
      displayName: "assignedPlan",
      pluralDisplayName: "assignedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkPlanInspectedBy = defineLink({
  apiName: "planInspectedBy",
  one: {
    object: objCutRunPlan,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityInspection,
    metadata: {
      apiName: "inspectedPlan",
      displayName: "inspectedPlan",
      pluralDisplayName: "inspectedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkOperatorOperatesMachine = defineLink({
  apiName: "operatorOperatesMachine",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "operatedMachines",
      displayName: "operatedMachines",
      pluralDisplayName: "operatedMachines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWoodworkingMachine,
    metadata: {
      apiName: "operatingOperator",
      displayName: "operatingOperator",
      pluralDisplayName: "operatingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkPlanGovernedByDecision = defineLink({
  apiName: "planGovernedByDecision",
  one: {
    object: objCutRunPlan,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingPlan",
      displayName: "governingPlan",
      pluralDisplayName: "governingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const actionProposeCutRun = defineCreateObjectAction({
  objectType: objCutRunPlan,
  apiName: "propose-cut-run",
  displayName: "Propose Cut Run",
  description: "Create a new cut run plan with target dimensions, tolerance band, and ordered quantity for governor review.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    targetDimensionMm: reqDbl(),
    toleranceBandMm: reqDbl(),
    orderedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCutRun = defineCreateObjectAction({
  objectType: objCutRunPlan,
  apiName: "approve-cut-run",
  displayName: "Approve Cut Run",
  description: "Approve a proposed cut run plan after dimensional tolerance and production ceiling invariants are verified.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    targetDimensionMm: reqDbl(),
    toleranceBandMm: reqDbl(),
    orderedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordQualityInspection = defineCreateObjectAction({
  objectType: objQualityInspection,
  apiName: "record-quality-inspection",
  displayName: "Record Quality Inspection",
  description: "Log a quality inspection result including measured dimension and tolerance pass/fail determination.",
  status: "active",
  parameterConfiguration: {
    inspectionId: reqStr(),
    measuredDimensionMm: reqDbl(),
    toleranceResult: reqStr(),
    defectDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateToHumanSignoff = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-to-human-signoff",
  displayName: "Escalate to Human Sign-Off",
  description: "Force escalation of a governor decision to human approval, required for unguarded blade operations and quality inspection failures.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    reasonCode: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeRobotDispatch = defineCreateObjectAction({
  objectType: objMaterialFeedRobot,
  apiName: "authorize-robot-dispatch",
  displayName: "Authorize Robot Dispatch",
  description: "Grant the material feed robot authorization to execute a governor-approved cut run plan.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotName: reqStr(),
    feedCapacityKg: reqDbl(),
    currentLoadKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
