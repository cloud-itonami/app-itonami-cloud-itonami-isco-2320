export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2320" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-232-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vocationaleducationworkshop" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2320" as const;
export const ONTOLOGY_DISPLAY_NAME = "Vocational Education Workshop Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent vocational education practice where a workshop-support robot performs equipment setup and safety-checklist walkthroughs under a governor-gated actor, managing enrollment, a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vocational-education-workshop-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VocationalTeacher": "entityId",
  "WorkshopEquipment": "entityId",
  "EnrollmentRecord": "entityId",
  "SafetyChecklist": "entityId",
  "AssessmentRecord": "entityId",
  "GovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-student-enrollment": {
    "objectType": "EnrollmentRecord",
    "primaryKey": "entityId"
  },
  "conduct-equipment-safety-walkthrough": {
    "objectType": "SafetyChecklist",
    "primaryKey": "entityId"
  },
  "submit-student-assessment": {
    "objectType": "AssessmentRecord",
    "primaryKey": "entityId"
  },
  "update-governor-policy-threshold": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "flag-equipment-for-inspection": {
    "objectType": "WorkshopEquipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
