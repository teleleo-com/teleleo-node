// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import { APIResource } from '../resource.js';
import type { SipAccount } from '../types/models.js';
import type { SipAccountsCreateParams, SipAccountsUpdateParams } from '../types/params.js';
import { asArray, asStatus, pathParam } from '../utils.js';
/**
 * SIP accounts of an integration: people without a Teleleo account who call through chosen modems of the organization from a browser or a SIP client.
 */
export class SipAccountsResource extends APIResource {
  /**
   * List SIP accounts.
   *
   * The SIP accounts this key created, oldest first (sip_account_id ascending), with their passwords. Accounts of other keys of the organization are not listed. Not paginated - an organization has at most 100 accounts. An organization API key only (see SIP accounts of an integration).
   *
   * Error codes (`errorMessage`): BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  list(options?: RequestOptions): Promise<Array<SipAccount>> {
    return this._client
      .request('GET', '/sip-account', { options })
      .then((data) => asArray(data, 'sip_accounts') as Array<SipAccount>);
  }

  /**
   * Create SIP account.
   *
   * Creates a SIP account for one person of the integration and binds it to modems of the organization; the server makes the login and the password. The answer carries everything needed to register and call (see SIP accounts of an integration). An organization API key only.
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, SIP_ACCOUNT_DONGLE_WITHOUT_SIP_LOGIN, SIP_ACCOUNT_LIMIT_REACHED, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  create(params: SipAccountsCreateParams, options?: RequestOptions): Promise<SipAccount> {
    return this._client
      .request('POST', '/sip-account', {
        body: { name: params.name, dongle_ids: params.dongle_ids },
        options,
      })
      .then((data) => data as SipAccount);
  }

  /**
   * Get SIP account.
   *
   * One SIP account of this key, with its password. An unknown id or an account of another key answers 400 SIP_ACCOUNT_NOT_FOUND_EXCEPTION. An organization API key only.
   *
   * @param sipAccountId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, SIP_ACCOUNT_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  get(sipAccountId: number, options?: RequestOptions): Promise<SipAccount> {
    return this._client
      .request('GET', `/sip-account/${pathParam(sipAccountId)}`, { options })
      .then((data) => data as SipAccount);
  }

  /**
   * Update SIP account.
   *
   * Renames the account, replaces its modems, or both; the password does not change. dongle_ids is the whole new set - a modem left out is unbound, a modem that stays keeps its place in the order the incoming calls of the modem ring, a new one goes after the others in the order given. An organization API key only.
   *
   * @param sipAccountId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, SIP_ACCOUNT_NOT_FOUND_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, SIP_ACCOUNT_DONGLE_WITHOUT_SIP_LOGIN, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  update(
    sipAccountId: number,
    params: SipAccountsUpdateParams = {},
    options?: RequestOptions,
  ): Promise<SipAccount> {
    return this._client
      .request('PUT', `/sip-account/${pathParam(sipAccountId)}`, {
        body: { name: params.name, dongle_ids: params.dongle_ids },
        options,
      })
      .then((data) => data as SipAccount);
  }

  /**
   * Delete SIP account.
   *
   * Deletes the account. Its calls and incoming calls stop at once; a device registered with it stays registered until its registration expires and cannot register again. The login is never issued again. An organization API key only.
   *
   * @param sipAccountId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, SIP_ACCOUNT_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  delete(sipAccountId: number, options?: RequestOptions): Promise<boolean> {
    return this._client
      .request('DELETE', `/sip-account/${pathParam(sipAccountId)}`, { options })
      .then(asStatus);
  }

  /**
   * Issue a new SIP account password.
   *
   * Issues a new password and answers the account with it. The old password no longer registers or calls; a device registered with it keeps getting incoming calls until its registration expires. Put the new password into the client right away - the PBX blocks for a while the IP address of a client that keeps registering with the old one. An organization API key only.
   *
   * @param sipAccountId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, SIP_ACCOUNT_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  regeneratePassword(sipAccountId: number, options?: RequestOptions): Promise<SipAccount> {
    return this._client
      .request('POST', `/sip-account/${pathParam(sipAccountId)}/password`, { options })
      .then((data) => data as SipAccount);
  }
}
