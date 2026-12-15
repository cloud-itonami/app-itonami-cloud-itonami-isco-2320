import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEquipmentForInspection {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentCategory: {
      displayName: 'EquipmentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentName: {
      displayName: 'EquipmentName';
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
    lastInspectedAt: {
      displayName: 'LastInspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    safetyLevel: {
      displayName: 'SafetyLevel';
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
   * Marks a piece of workshop equipment as requiring a safety inspection, updating its operational status and inspection timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentCategory: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly safetyLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a piece of workshop equipment as requiring a safety inspection, updating its operational status and inspection timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEquipmentForInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEquipmentForInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a piece of workshop equipment as requiring a safety inspection, updating its operational status and inspection timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentCategory
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"string">} safetyLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEquipmentForInspection extends ActionDefinition<flagEquipmentForInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEquipmentForInspection';
    description: 'Marks a piece of workshop equipment as requiring a safety inspection, updating its operational status and inspection timestamp.';
    displayName: 'Flag Equipment for Inspection';
    modifiedEntities: {
      WorkshopEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEquipmentForInspection.ParamsDefinition;
    rid: 'ri.action.flag-equipment-for-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-equipment-for-inspection';

    signatures: flagEquipmentForInspection.Signatures;
  };
  apiName: 'flagEquipmentForInspection';
  type: 'action';
  unsanitizedApiName: 'flag-equipment-for-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEquipmentForInspection: flagEquipmentForInspection = {
  apiName: 'flagEquipmentForInspection',
  type: 'action',
  unsanitizedApiName: 'flag-equipment-for-inspection',
  osdkMetadata: $osdkMetadata,
};
