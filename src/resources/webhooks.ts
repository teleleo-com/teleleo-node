// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import { APIResource } from '../resource.js';
import type { OrganizationSigningSecret, OrganizationWebhook } from '../types/models.js';
import type { WebhooksSetParams } from '../types/params.js';
/**
 * The modem webhook of the organization and the signing secret of the requests Teleleo sends to the client.
 */
export class WebhooksResource extends APIResource {
  /**
   * Get the modem webhook.
   *
   * The webhook of the organization of the key: the URL that gets dongle.offline and dongle.online of its modems (see Webhooks and request signing). url is null when the webhook is off and when the role of the key has no automation.manage.
   *
   * Error codes (`errorMessage`): BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, ORGANIZATION_WEBHOOK_UNAVAILABLE.
   *
   * Capability the role of an organization API key needs: `automation.view`.
   */
  get(options?: RequestOptions): Promise<OrganizationWebhook> {
    return this._client
      .request('GET', '/organization/webhook', { options })
      .then((data) => data as OrganizationWebhook);
  }

  /**
   * Set the modem webhook.
   *
   * Sets the URL that gets dongle.offline and dongle.online of the modems of the organization, switching the webhook on (see Webhooks and request signing). url must be an http or https URL of a public host (no percent-encoding in the host), at most 2048 characters, otherwise 400 ORGANIZATION_WEBHOOK_URL_INVALID. A new URL cancels the deliveries still waiting for the old one.
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, ORGANIZATION_WEBHOOK_URL_INVALID, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, ORGANIZATION_WEBHOOK_UNAVAILABLE.
   *
   * Capability the role of an organization API key needs: `automation.manage`.
   */
  set(params: WebhooksSetParams, options?: RequestOptions): Promise<OrganizationWebhook> {
    return this._client
      .request('PUT', '/organization/webhook', { body: { url: params.url }, options })
      .then((data) => data as OrganizationWebhook);
  }

  /**
   * Switch the modem webhook off.
   *
   * Switches the webhook of the organization off and cancels the deliveries still waiting. The answer is the switched-off webhook.
   *
   * Error codes (`errorMessage`): BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, ORGANIZATION_WEBHOOK_UNAVAILABLE.
   *
   * Capability the role of an organization API key needs: `automation.manage`.
   */
  delete(options?: RequestOptions): Promise<OrganizationWebhook> {
    return this._client
      .request('DELETE', '/organization/webhook', { options })
      .then((data) => data as OrganizationWebhook);
  }

  /**
   * Get the signing secret.
   *
   * The secret the requests of the organization are signed with: the modem webhook, HTTP redirections and the SMS status callback (see Webhooks and request signing). is_enabled is false and secret null when the organization has none.
   *
   * Error codes (`errorMessage`): BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, ORGANIZATION_SIGNING_SECRET_UNAVAILABLE.
   *
   * Capability the role of an organization API key needs: `api_key.manage`.
   */
  getSigningSecret(options?: RequestOptions): Promise<OrganizationSigningSecret> {
    return this._client
      .request('GET', '/organization/signing-secret', { options })
      .then((data) => data as OrganizationSigningSecret);
  }

  /**
   * Issue or rotate the signing secret.
   *
   * Issues the signing secret of the organization, or replaces it with a new one. After a replacement the requests carry a second signature made with the previous secret for 24 hours (previous_secret_expires_at), so the receiver can switch to the new secret without losing requests. The answer carries the new secret.
   *
   * Error codes (`errorMessage`): BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, ORGANIZATION_SIGNING_SECRET_UNAVAILABLE.
   *
   * Capability the role of an organization API key needs: `api_key.manage`.
   */
  rotateSigningSecret(options?: RequestOptions): Promise<OrganizationSigningSecret> {
    return this._client
      .request('POST', '/organization/signing-secret', { options })
      .then((data) => data as OrganizationSigningSecret);
  }

  /**
   * Switch request signing off.
   *
   * Deletes every signing secret of the organization, the previous one included: requests go out without the signature headers, as before. The answer has is_enabled false.
   *
   * Error codes (`errorMessage`): BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, ORGANIZATION_SIGNING_SECRET_UNAVAILABLE.
   *
   * Capability the role of an organization API key needs: `api_key.manage`.
   */
  deleteSigningSecret(options?: RequestOptions): Promise<OrganizationSigningSecret> {
    return this._client
      .request('DELETE', '/organization/signing-secret', { options })
      .then((data) => data as OrganizationSigningSecret);
  }
}
