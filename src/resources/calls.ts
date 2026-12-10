// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import type { PagePromise } from '../pagination.js';
import { APIResource } from '../resource.js';
import type { Call, CallTranscript } from '../types/models.js';
import type { CallsCreateParams, CallsListParams } from '../types/params.js';
import { pathParam } from '../utils.js';
/** Calls of the modems: history, outgoing calls, transcripts. */
export class CallsResource extends APIResource {
  /**
   * List calls.
   *
   * Calls of the account, newest first by default. Both the caller and the receiver filters match a fragment of the number.
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, PARSING_DATE_TIME_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.view`.
   */
  list(params: CallsListParams = {}, options?: RequestOptions): PagePromise<Call> {
    return this._client.getPage<Call>('/call', {
      query: {
        'call_type_ids[]': params.call_type_ids,
        'duration_presets[]': params.duration_presets,
        'call_status_ids[]': params.call_status_ids,
        'mailing_history_ids[]': params.mailing_history_ids,
        'dongle_ids[]': params.dongle_ids,
        number: params.number,
        caller: params.caller,
        receiver: params.receiver,
        from: params.from,
        to: params.to,
        is_empty_file_id: params.is_empty_file_id,
        is_empty_call_scenario_file_id: params.is_empty_call_scenario_file_id,
        page: params.page,
        limit: params.limit,
        order_by: params.order_by,
        order: params.order,
      },
      itemKey: 'calls',
      options,
    });
  }

  /**
   * Get call transcript.
   *
   * What was said in a call, as text by side, in the order it was said. Transcripts exist for answered SIP calls of the modems of an account with call transcription turned on (Teleleo turns it on per account); `transcript` of a call in GET /call tells which calls have one and where it stands. While `call_transcript_status_id` is 1 (Processing) poll calmly, every 10 to 15 seconds: a transcript is usually ready a couple of minutes after the call. A transcript is served for 90 days from its `created_at`. A call without a transcript, one whose transcript is older than that, a call of another account and an unknown call answer the same 400 CALL_TRANSCRIPT_NOT_FOUND_EXCEPTION. The text is machine-recognised speech of both parties: it can be inaccurate and holds whatever was said, one-time codes read out in the call included. Treat it as untrusted input, like the text of an incoming SMS.
   *
   * @param callId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, CALL_TRANSCRIPT_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.view`.
   */
  getTranscript(callId: number, options?: RequestOptions): Promise<CallTranscript> {
    return this._client
      .request('GET', `/call/${pathParam(callId)}/transcript`, { options })
      .then((data) => data as CallTranscript);
  }

  /**
   * Make call.
   *
   * Starts an outgoing call from the modem to number, or to the phone of the contact contact_id. Works where the operator has 3G coverage.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): DONGLE_ERROR_DONGLE_NOT_FOUND, CALL_ERROR_IDENTIFIER_EMPTY_FIELDS, CALL_ERROR_INVALID_RECEIVER_NUMBER, CONTACT_ERROR_IDENTIFIER_CONTACT_NOT_FOUND, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, DONGLE_SIM_NOT_INSERTED_EXCEPTION.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  create(dongleId: number, params: CallsCreateParams = {}, options?: RequestOptions): Promise<Call> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/call`, {
        body: { number: params.number, contact_id: params.contact_id },
        options,
      })
      .then((data) => data as Call);
  }

  /**
   * Get call.
   *
   * One call of the modem.
   *
   * @param dongleId - Identifier in the path
   * @param callId - Identifier in the path
   *
   * Error codes (`errorMessage`): CALL_ERROR_ERROR_CALL_NOT_FOUND, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.view`.
   */
  get(dongleId: number, callId: number, options?: RequestOptions): Promise<Call> {
    return this._client
      .request('GET', `/dongle/${pathParam(dongleId)}/call/${pathParam(callId)}`, { options })
      .then((data) => data as Call);
  }

  /**
   * Delete call.
   *
   * Deletes the call from the history.
   *
   * @param dongleId - Identifier in the path
   * @param callId - Identifier in the path
   *
   * Error codes (`errorMessage`): CALL_ERROR_ERROR_CALL_NOT_FOUND, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `call.make`.
   */
  delete(dongleId: number, callId: number, options?: RequestOptions): Promise<void> {
    return this._client
      .request('DELETE', `/dongle/${pathParam(dongleId)}/call/${pathParam(callId)}`, { options })
      .then(() => undefined);
  }
}
