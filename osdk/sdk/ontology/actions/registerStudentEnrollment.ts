import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerStudentEnrollment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    completionPercentage: {
      displayName: 'CompletionPercentage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    courseTrack: {
      displayName: 'CourseTrack';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    enrollmentDate: {
      displayName: 'EnrollmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    studentName: {
      displayName: 'StudentName';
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
   * Creates a new enrollment record for a student in the vocational education practice, linking them to the managing teacher.
   */
  export interface Params {
    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly completionPercentage?: ActionParam.PrimitiveType<'double'> | null;

    readonly courseTrack: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly studentName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new enrollment record for a student in the vocational education practice, linking them to the managing teacher.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerStudentEnrollment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerStudentEnrollment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new enrollment record for a student in the vocational education practice, linking them to the managing teacher.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"double">} [completionPercentage]
 * @param {ActionParam.PrimitiveType<"string">} courseTrack
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} studentName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerStudentEnrollment extends ActionDefinition<registerStudentEnrollment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerStudentEnrollment';
    description: 'Creates a new enrollment record for a student in the vocational education practice, linking them to the managing teacher.';
    displayName: 'Register Student Enrollment';
    modifiedEntities: {
      EnrollmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerStudentEnrollment.ParamsDefinition;
    rid: 'ri.action.register-student-enrollment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-student-enrollment';

    signatures: registerStudentEnrollment.Signatures;
  };
  apiName: 'registerStudentEnrollment';
  type: 'action';
  unsanitizedApiName: 'register-student-enrollment';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerStudentEnrollment: registerStudentEnrollment = {
  apiName: 'registerStudentEnrollment',
  type: 'action',
  unsanitizedApiName: 'register-student-enrollment',
  osdkMetadata: $osdkMetadata,
};
