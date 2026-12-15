import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberChamber {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chamberName: {
      displayName: 'ChamberName';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorCode: {
      displayName: 'SectorCode';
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
   * Registers a new business chamber or association as a UCCAEP member.
   */
  export interface Params {
    readonly chamberName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly sectorCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new business chamber or association as a UCCAEP member.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberChamber.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberChamber.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new business chamber or association as a UCCAEP member.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chamberName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedDate]
 * @param {ActionParam.PrimitiveType<"integer">} [memberCount]
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} sectorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberChamber extends ActionDefinition<registerMemberChamber.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberChamber';
    description: 'Registers a new business chamber or association as a UCCAEP member.';
    displayName: 'Register Member Chamber';
    modifiedEntities: {
      MemberChamber: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberChamber.ParamsDefinition;
    rid: 'ri.action.register-member-chamber';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-chamber';

    signatures: registerMemberChamber.Signatures;
  };
  apiName: 'registerMemberChamber';
  type: 'action';
  unsanitizedApiName: 'register-member-chamber';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberChamber: registerMemberChamber = {
  apiName: 'registerMemberChamber',
  type: 'action',
  unsanitizedApiName: 'register-member-chamber',
  osdkMetadata: $osdkMetadata,
};
