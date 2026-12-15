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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2320 under ADR-2608130100 and ADR-0093.",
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

export const objVocationalTeacher = defineObject({
  apiName: "VocationalTeacher",
  displayName: "Vocational Education Teacher",
  pluralDisplayName: "Vocational Education Teachers",
  description: "An independent vocational education teacher who owns the practice and governs workshop activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    teacherName: str(),
    iscoCode: str(),
    licenseNumber: str(),
    practiceEstablishedAt: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopEquipment = defineObject({
  apiName: "WorkshopEquipment",
  displayName: "Workshop Equipment",
  pluralDisplayName: "Workshop Equipments",
  description: "Physical equipment and tools managed in the vocational education workshop, tracked for safety and setup status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    equipmentCategory: str(),
    safetyLevel: str(),
    lastInspectedAt: ts(),
    operationalStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnrollmentRecord = defineObject({
  apiName: "EnrollmentRecord",
  displayName: "Enrollment Record",
  pluralDisplayName: "Enrollment Records",
  description: "A student enrollment record within the vocational education practice, tracking registration and progress.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    studentName: str(),
    enrollmentDate: ts(),
    courseTrack: str(),
    completionPercentage: dbl(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyChecklist = defineObject({
  apiName: "SafetyChecklist",
  displayName: "Safety Checklist",
  pluralDisplayName: "Safety Checklists",
  description: "A safety checklist record for workshop equipment setup and walkthrough procedures, gated by the vocational education governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checklistTitle: str(),
    requiredEquipmentCount: int(),
    governorApprovalRequired: bool(),
    lastCompletedAt: ts(),
    passStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssessmentRecord = defineObject({
  apiName: "AssessmentRecord",
  displayName: "Assessment Record",
  pluralDisplayName: "Assessment Records",
  description: "An assessment or evaluation record for a student's vocational skills, produced during hands-on workshop training.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    skillArea: str(),
    scoreValue: dbl(),
    robotAssisted: bool(),
    governorReviewed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy record defining the vocational education governor's gating rules for actor-proposed actions, especially high-risk or safety-critical operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskThreshold: str(),
    autoApproveEnabled: bool(),
    lastUpdatedAt: ts(),
    enforcementActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTeacherOwnsEquipment = defineLink({
  apiName: "teacherOwnsEquipment",
  one: {
    object: objVocationalTeacher,
    metadata: {
      apiName: "ownedEquipment",
      displayName: "ownedEquipment",
      pluralDisplayName: "ownedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopEquipment,
    metadata: {
      apiName: "ownerTeacher",
      displayName: "ownerTeacher",
      pluralDisplayName: "ownerTeacher",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTeacherManagesEnrollment = defineLink({
  apiName: "teacherManagesEnrollment",
  one: {
    object: objVocationalTeacher,
    metadata: {
      apiName: "managedEnrollments",
      displayName: "managedEnrollments",
      pluralDisplayName: "managedEnrollments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnrollmentRecord,
    metadata: {
      apiName: "managingTeacher",
      displayName: "managingTeacher",
      pluralDisplayName: "managingTeacher",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnrollmentHasAssessment = defineLink({
  apiName: "enrollmentHasAssessment",
  one: {
    object: objEnrollmentRecord,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssessmentRecord,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentCoveredByChecklist = defineLink({
  apiName: "equipmentCoveredByChecklist",
  one: {
    object: objWorkshopEquipment,
    metadata: {
      apiName: "coveredChecklists",
      displayName: "coveredChecklists",
      pluralDisplayName: "coveredChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyChecklist,
    metadata: {
      apiName: "coveringEquipment",
      displayName: "coveringEquipment",
      pluralDisplayName: "coveringEquipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesChecklist = defineLink({
  apiName: "governorPolicyGatesChecklist",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedChecklists",
      displayName: "gatedChecklists",
      pluralDisplayName: "gatedChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyChecklist,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStudentEnrollment = defineCreateObjectAction({
  objectType: objEnrollmentRecord,
  apiName: "register-student-enrollment",
  displayName: "Register Student Enrollment",
  description: "Creates a new enrollment record for a student in the vocational education practice, linking them to the managing teacher.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    studentName: reqStr(),
    enrollmentDate: reqTs(),
    courseTrack: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductEquipmentSafetyWalkthrough = defineCreateObjectAction({
  objectType: objSafetyChecklist,
  apiName: "conduct-equipment-safety-walkthrough",
  displayName: "Conduct Equipment Safety Walkthrough",
  description: "Initiates a safety checklist walkthrough performed by the workshop-support robot, requiring governor approval if the equipment safety level is high or safety-critical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checklistTitle: reqStr(),
    requiredEquipmentCount: reqInt(),
    governorApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitStudentAssessment = defineCreateObjectAction({
  objectType: objAssessmentRecord,
  apiName: "submit-student-assessment",
  displayName: "Submit Student Assessment",
  description: "Records a vocational skills assessment for an enrolled student, optionally noting robot assistance and governor review status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    skillArea: reqStr(),
    scoreValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicyThreshold = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "update-governor-policy-threshold",
  displayName: "Update Governor Policy Threshold",
  description: "Modifies the risk threshold or enforcement settings of a governor policy to control which actor-proposed actions require governor gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    riskThreshold: reqStr(),
    autoApproveEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEquipmentForInspection = defineCreateObjectAction({
  objectType: objWorkshopEquipment,
  apiName: "flag-equipment-for-inspection",
  displayName: "Flag Equipment for Inspection",
  description: "Marks a piece of workshop equipment as requiring a safety inspection, updating its operational status and inspection timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    equipmentCategory: reqStr(),
    safetyLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
