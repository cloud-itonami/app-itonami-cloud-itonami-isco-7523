export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7523" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-752-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.woodworkingmachineoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7523" as const;
export const ONTOLOGY_DISPLAY_NAME = "Woodworking Machine Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 7523 domain ontology governing woodworking machine tool setters and operators, their cut-run plans, material-feed robots, quality inspections, and human-approval gates." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/woodworking-machine-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WoodworkingMachine": "machineId",
  "CutRunPlan": "planId",
  "MaterialFeedRobot": "robotId",
  "QualityInspection": "inspectionId",
  "OperatorProfile": "operatorId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "propose-cut-run": {
    "objectType": "CutRunPlan",
    "primaryKey": "planId"
  },
  "approve-cut-run": {
    "objectType": "CutRunPlan",
    "primaryKey": "planId"
  },
  "record-quality-inspection": {
    "objectType": "QualityInspection",
    "primaryKey": "inspectionId"
  },
  "escalate-to-human-signoff": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "authorize-robot-dispatch": {
    "objectType": "MaterialFeedRobot",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
