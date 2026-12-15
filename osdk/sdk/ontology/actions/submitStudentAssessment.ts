import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitStudentAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governorReviewed: {
      displayName: 'GovernorReviewed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotAssisted: {
      displayName: 'RobotAssisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scoreValue: {
      displayName: 'ScoreValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    skillArea: {
      displayName: 'SkillArea';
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
   * Records a vocational skills assessment for an enrolled student, optionally noting robot assistance and governor review status.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorReviewed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scoreValue: ActionParam.PrimitiveType<'double'>;

    readonly skillArea: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a vocational skills assessment for an enrolled student, optionally noting robot assistance and governor review status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitStudentAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitStudentAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a vocational skills assessment for an enrolled student, optionally noting robot assistance and governor review status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorReviewed]
 * @param {ActionParam.PrimitiveType<"boolean">} [robotAssisted]
 * @param {ActionParam.PrimitiveType<"double">} scoreValue
 * @param {ActionParam.PrimitiveType<"string">} skillArea
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitStudentAssessment extends ActionDefinition<submitStudentAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitStudentAssessment';
    description: 'Records a vocational skills assessment for an enrolled student, optionally noting robot assistance and governor review status.';
    displayName: 'Submit Student Assessment';
    modifiedEntities: {
      AssessmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitStudentAssessment.ParamsDefinition;
    rid: 'ri.action.submit-student-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-student-assessment';

    signatures: submitStudentAssessment.Signatures;
  };
  apiName: 'submitStudentAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-student-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitStudentAssessment: submitStudentAssessment = {
  apiName: 'submitStudentAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-student-assessment',
  osdkMetadata: $osdkMetadata,
};
