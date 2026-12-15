import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductEquipmentSafetyWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistTitle: {
      displayName: 'ChecklistTitle';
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
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCompletedAt: {
      displayName: 'LastCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    passStatus: {
      displayName: 'PassStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiredEquipmentCount: {
      displayName: 'RequiredEquipmentCount';
      multiplicity: false;
      nullable: false;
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
   * Initiates a safety checklist walkthrough performed by the workshop-support robot, requiring governor approval if the equipment safety level is high or safety-critical.
   */
  export interface Params {
    readonly checklistTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly passStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiredEquipmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a safety checklist walkthrough performed by the workshop-support robot, requiring governor approval if the equipment safety level is high or safety-critical.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductEquipmentSafetyWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductEquipmentSafetyWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a safety checklist walkthrough performed by the workshop-support robot, requiring governor approval if the equipment safety level is high or safety-critical.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApprovalRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCompletedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [passStatus]
 * @param {ActionParam.PrimitiveType<"integer">} requiredEquipmentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductEquipmentSafetyWalkthrough extends ActionDefinition<conductEquipmentSafetyWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductEquipmentSafetyWalkthrough';
    description: 'Initiates a safety checklist walkthrough performed by the workshop-support robot, requiring governor approval if the equipment safety level is high or safety-critical.';
    displayName: 'Conduct Equipment Safety Walkthrough';
    modifiedEntities: {
      SafetyChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: conductEquipmentSafetyWalkthrough.ParamsDefinition;
    rid: 'ri.action.conduct-equipment-safety-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-equipment-safety-walkthrough';

    signatures: conductEquipmentSafetyWalkthrough.Signatures;
  };
  apiName: 'conductEquipmentSafetyWalkthrough';
  type: 'action';
  unsanitizedApiName: 'conduct-equipment-safety-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductEquipmentSafetyWalkthrough: conductEquipmentSafetyWalkthrough = {
  apiName: 'conductEquipmentSafetyWalkthrough',
  type: 'action',
  unsanitizedApiName: 'conduct-equipment-safety-walkthrough',
  osdkMetadata: $osdkMetadata,
};
