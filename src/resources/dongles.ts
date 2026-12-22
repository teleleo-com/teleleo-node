// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.

import type { RequestOptions } from '../core.js';
import type { PagePromise } from '../pagination.js';
import { APIResource } from '../resource.js';
import type {
  Dongle,
  DongleListItem,
  DongleNetworkInfo,
  DongleSimIdentifiers,
  DongleStatistic,
  DongleWifiClientList,
} from '../types/models.js';
import type {
  DonglesEnableWifiExtenderParams,
  DonglesListParams,
  DonglesListStatisticsParams,
  DonglesSetNumberParams,
  DonglesSetWifiCredentialsParams,
  DonglesUpdateOfflineNotificationParams,
  DonglesUpdateParams,
  DonglesUpdateUsbGatewayParams,
  DonglesUpdateWifiIsolationParams,
} from '../types/params.js';
import { asArray, asResult, asStatus, pathParam } from '../utils.js';
/** Modems of the account and their commands: reboot, Wi-Fi, Wi-Fi extender, number, network info. */
export class DonglesResource extends APIResource {
  /**
   * List modems.
   *
   * Modems of the account. In full mode every field of the Dongle schema that the list serves is returned; dongle_setting and public_vpn_server are present in full mode only. The cheapest call is GET /dongle?is_short=1&limit=1: use it to check that an API key works. Newest first by default (created_at descending, then the id descending).
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION.
   *
   * Capability the role of an organization API key needs: `device.view`.
   */
  list(params: DonglesListParams = {}, options?: RequestOptions): PagePromise<DongleListItem> {
    return this._client.getPage<DongleListItem>('/dongle', {
      query: {
        page: params.page,
        limit: params.limit,
        'dongle_ids[]': params.dongle_ids,
        order_by: params.order_by,
        order: params.order,
        is_active: params.is_active,
        is_short: params.is_short,
        is_tariff_package_active: params.is_tariff_package_active,
        is_tariff_package_enabled: params.is_tariff_package_enabled,
        'dongle_call_type_ids[]': params.dongle_call_type_ids,
        name: params.name,
        number: params.number,
      },
      itemKey: 'dongles',
      options,
    });
  }

  /**
   * Reboot modem.
   *
   * 200 means the reboot is accepted, not done: dongle_online_status becomes 7 (REBOOTING) at once and goes back to an online or offline status when the modem returns. A repeated call while a reboot is in progress (about 180 s for the API stage, then the SMS stage) is a no-op that also answers 200. The reboot is accepted regardless of the online state (the subscription is needed, see Subscription); track progress through dongle_online_status in GET /dongle or GET /dongle/{dongle_id}.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  reboot(dongleId: number, options?: RequestOptions): Promise<boolean> {
    return this._client.request('POST', `/dongle/${pathParam(dongleId)}/reboot`, { options }).then(asStatus);
  }

  /**
   * List devices on modem Wi-Fi.
   *
   * Devices connected to the Wi-Fi hotspot of the modem. The modem is asked only when this is called; its answer, a failure included, is kept for 20 seconds: a call within that time gets it without asking the modem again, and updated_at tells when the modem answered. Turning Wi-Fi on or off and new Wi-Fi credentials drop the kept answer. The computer on USB is not in the list. Available from modem firmware 4.5.8; older firmware answers 409 DONGLE_WIFI_CLIENT_LIST_NOT_SUPPORTED_EXCEPTION.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_WIFI_CLIENT_LIST_DONGLE_OFFLINE_EXCEPTION, DONGLE_WIFI_CLIENT_LIST_DONGLE_BUSY_EXCEPTION, DONGLE_WIFI_CLIENT_LIST_NOT_SUPPORTED_EXCEPTION, DONGLE_WIFI_CLIENT_LIST_DONGLE_UNAVAILABLE_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `network.view`.
   *
   * Needs modem firmware 4.5.8 or later.
   */
  getWifiClients(dongleId: number, options?: RequestOptions): Promise<DongleWifiClientList> {
    return this._client
      .request('GET', `/dongle/${pathParam(dongleId)}/wifi/clients`, { options })
      .then((data) => data as DongleWifiClientList);
  }

  /**
   * Enable modem Wi-Fi.
   *
   * Turns the Wi-Fi hotspot of the modem on; the modem must be online. Answers {"status": true} when the command is accepted; is_hotspot_enable in GET /dongle/{dongle_id} follows once the modem applied it.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_WIFI_ALREADY_IN_THE_SAME_STATUS_EXCEPTION, DONGLE_API_CONNECTION_EXCEPTION, DONGLE_API_HTTP_RESPONSE_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  enableWifi(dongleId: number, options?: RequestOptions): Promise<boolean> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/wifi/enable`, { options })
      .then(asStatus);
  }

  /**
   * Disable modem Wi-Fi.
   *
   * Turns the Wi-Fi hotspot of the modem off; the modem must be online. Answers {"status": true} when the command is accepted.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_WIFI_ALREADY_IN_THE_SAME_STATUS_EXCEPTION, DONGLE_API_CONNECTION_EXCEPTION, DONGLE_API_HTTP_RESPONSE_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  disableWifi(dongleId: number, options?: RequestOptions): Promise<boolean> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/wifi/disable`, { options })
      .then(asStatus);
  }

  /**
   * Set modem Wi-Fi credentials.
   *
   * Sets the name and the password of the Wi-Fi hotspot of the modem.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_WIFI_INVALID_SSID_EXCEPTION, DONGLE_WIFI_INVALID_PASSWORD_EXCEPTION, DONGLE_WIFI_API_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  setWifiCredentials(
    dongleId: number,
    params: DonglesSetWifiCredentialsParams,
    options?: RequestOptions,
  ): Promise<boolean> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/wifi/credentials`, {
        body: { hotspot_name: params.hotspot_name, hotspot_password: params.hotspot_password },
        options,
      })
      .then(asStatus);
  }

  /**
   * Enable Wi-Fi extender.
   *
   * Connects the modem to an external Wi-Fi network as a client (extender mode); the modem must be online. is_wifi_extender_processing is true in GET /dongle while the modem applies the command. A 200 response means the modem accepted the command, not that it has been applied, because the modem switches its network after answering, so the result arrives asynchronously as the push event dongle_wifi_extender_processing_success or dongle_wifi_extender_processing_error. If the command was written to the modem but the modem did not answer in time, the response is still 200 and the outcome is reported the same way, by the modem's status webhook or, if none arrives, within about 3 minutes from the modem state saved on the server. If the command could not be sent at all, the response is 400 DONGLE_API_CONNECTION_EXCEPTION.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, DONGLE_WIFI_EXTENDER_LOCKED_EXCEPTION, DONGLE_API_CONNECTION_EXCEPTION, DONGLE_API_HTTP_RESPONSE_EXCEPTION.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  enableWifiExtender(
    dongleId: number,
    params: DonglesEnableWifiExtenderParams,
    options?: RequestOptions,
  ): Promise<boolean> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/wifi-extender/enable`, {
        body: { ssid: params.ssid, password: params.password, wifi_extender_mode: params.wifi_extender_mode },
        options,
      })
      .then(asStatus);
  }

  /**
   * Disable Wi-Fi extender.
   *
   * Disconnects the modem from the external Wi-Fi network; the modem must be online. is_wifi_extender_processing is true in GET /dongle while the modem applies the command. A 200 response means the modem accepted the command, not that it has been applied, because the modem switches its network after answering, so the result arrives asynchronously as the push event dongle_wifi_extender_processing_success or dongle_wifi_extender_processing_error. If the command was written to the modem but the modem did not answer in time, the response is still 200 and the outcome is reported the same way, by the modem's status webhook or, if none arrives, within about 3 minutes from the modem state saved on the server. If the command could not be sent at all, the response is 400 DONGLE_API_CONNECTION_EXCEPTION.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_WIFI_EXTENDER_LOCKED_EXCEPTION, DONGLE_API_CONNECTION_EXCEPTION, DONGLE_API_HTTP_RESPONSE_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  disableWifiExtender(dongleId: number, options?: RequestOptions): Promise<boolean> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/wifi-extender/disable`, { options })
      .then(asStatus);
  }

  /**
   * Scan Wi-Fi networks.
   *
   * Asks the modem to scan the Wi-Fi networks around it; the modem must be online.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, DONGLE_API_CONNECTION_EXCEPTION, DONGLE_API_HTTP_RESPONSE_EXCEPTION.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  scanWifiNetworks(dongleId: number, options?: RequestOptions): Promise<boolean> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/wifi-extender/networks`, { options })
      .then(asStatus);
  }

  /**
   * Set offline notification.
   *
   * Turns the e-mail to the owner about the modem going offline on or off; shown as dongle_setting.is_offline_notification_enabled in GET /dongle.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_SETTING_NOT_FOUND, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  updateOfflineNotification(
    dongleId: number,
    params: DonglesUpdateOfflineNotificationParams,
    options?: RequestOptions,
  ): Promise<boolean> {
    return this._client
      .request('PUT', `/dongle/${pathParam(dongleId)}/setting/offline-notification`, {
        body: { is_enabled: params.is_enabled },
        options,
      })
      .then(asStatus);
  }

  /**
   * Set Wi-Fi isolation.
   *
   * Turns the Wi-Fi isolation of the modem on or off: devices on its Wi-Fi do not see each other or the computer on USB. The modem is asked for its mode first, and the mode is sent to it in the same request only when it reports another one. When the modem cannot be reached, answers an error, or loses the answer and then does not report the new mode, the mode stays as it was and the answer is 400 DONGLE_WIFI_API_EXCEPTION. When the connection drops while the modem runs its isolation script, the modem is asked again until 25 seconds after the mode was sent. One change of the mode at a time per modem: a request waits up to 10 seconds for another change of it (or its check after a connection of the modem), then answers 400 DONGLE_WIFI_API_EXCEPTION. On a loaded modem the request takes up to 45 seconds, up to 55 with that wait. Shown as dongle_setting.is_wifi_isolation_enabled in GET /dongle. Available from modem firmware 5.1.0; with older firmware the mode is only saved and the answer is 200: the modem gets it when it connects with 5.1.0 or newer.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, DONGLE_SETTING_NOT_FOUND, DONGLE_WIFI_API_EXCEPTION.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   *
   * Needs modem firmware 5.1.0 or later.
   */
  updateWifiIsolation(
    dongleId: number,
    params: DonglesUpdateWifiIsolationParams,
    options?: RequestOptions,
  ): Promise<boolean> {
    return this._client
      .request('PUT', `/dongle/${pathParam(dongleId)}/setting/wifi-isolation`, {
        body: { is_enabled: params.is_enabled },
        options,
      })
      .then(asStatus);
  }

  /**
   * Set USB gateway mode.
   *
   * Makes the modem the gateway of the computer plugged into it over USB, or not; off by default; shown as dongle_setting.is_usb_gateway_enabled in GET /dongle. The value is sent to the modem at once: if the modem cannot be reached or rejects the command, the saved value is put back (400 DONGLE_SETTING_API_EXCEPTION); if the firmware of the modem cannot turn the gateway off, it is put back too (400 DONGLE_SETTING_USB_GATEWAY_NOT_SUPPORTED). When the answer of the modem is lost, the modem is asked again for up to 25 seconds after the value was sent: a modem that reports the new value has taken it. The modem takes the setting with a reboot: after a change it reboots to apply it, even while a reboot is already in progress (dongle_online_status 7 while it reboots). A value equal to the saved one is checked with the modem; it is sent, and applied by a reboot, only when the modem reports another one. When the modem cannot be reached for that check, the answer is 400 DONGLE_SETTING_API_EXCEPTION as well. The modem reports the mode it has saved, not the one in effect: to apply a mode it has saved, reboot it (POST /dongle/{dongle_id}/reboot). A modem that has lost the saved mode (a reset, a reflash) gets it back after it connects and reboots to apply it, at most once a day. One change of the mode at a time per modem: a request waits up to 10 seconds for another change of it (or its check after a connection of the modem), then answers 400 DONGLE_SETTING_API_EXCEPTION. Available from modem firmware 5.1.0; older firmware answers 400 DONGLE_SETTING_API_EXCEPTION.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, DONGLE_SETTING_NOT_FOUND, DONGLE_SETTING_API_EXCEPTION, DONGLE_SETTING_USB_GATEWAY_NOT_SUPPORTED.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   *
   * Needs modem firmware 5.1.0 or later.
   */
  updateUsbGateway(
    dongleId: number,
    params: DonglesUpdateUsbGatewayParams,
    options?: RequestOptions,
  ): Promise<boolean> {
    return this._client
      .request('PUT', `/dongle/${pathParam(dongleId)}/setting/usb-gateway`, {
        body: { is_enabled: params.is_enabled },
        options,
      })
      .then(asStatus);
  }

  /**
   * Set modem number.
   *
   * Accepted asynchronously: the number is verified through the dongle and stored on success; 200 means queued. The number is normalised to E.164: `+7 (993) 611-51-89` is checked, gets the verification SMS and is stored as `+79936115189`. A number stored before 1.10.0 may keep its formatting.
   *
   * @param dongleId - ID of the dongle
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_NOT_FOUND_EXCEPTION, DONGLE_MANUAL_PHONE_DETERMINATION_NUMBER_EXCEPTION, DONGLE_MANUAL_PHONE_DETERMINATION_ALREADY_IN_PROGRESS_EXCEPTION, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE, DONGLE_SIM_NOT_INSERTED_EXCEPTION.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  setNumber(dongleId: number, params: DonglesSetNumberParams, options?: RequestOptions): Promise<boolean> {
    return this._client
      .request('PUT', `/dongle/${pathParam(dongleId)}/number`, { body: { number: params.number }, options })
      .then(asStatus);
  }

  /**
   * Get modem.
   *
   * One modem of the account with its counters and hardware identity.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): DONGLE_ERROR_DONGLE_NOT_FOUND.
   *
   * Capability the role of an organization API key needs: `device.view`.
   */
  get(dongleId: number, options?: RequestOptions): Promise<Dongle> {
    return this._client
      .request('GET', `/dongle/${pathParam(dongleId)}`, { options })
      .then((data) => data as Dongle);
  }

  /**
   * Update modem.
   *
   * Only the listed body fields are read; unknown fields are ignored. An omitted field keeps its value. The billing fields tariff_package_id, is_tariff_package_enabled, order_dongle_id, is_deleted and is_active and the field imei_fake are outside the public API: a body with any of them is refused as a whole with 403 PUBLIC_API_FIELD_FORBIDDEN, whatever the role of the key. Switching dongle_call_type_id to 1 (SIP) takes the call scenario off the modem first: a modem that does not take it off answers 400 DONGLE_ERROR_CALL_SCENARIO_NOT_REMOVED, and nothing is changed.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): REQUEST_VALIDATION_EXCEPTION, DONGLE_ERROR_DONGLE_NOT_FOUND, DONGLE_ERROR_CALL_SCENARIO_NOT_REMOVED, PUBLIC_API_FIELD_FORBIDDEN, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.manage`.
   */
  update(dongleId: number, params: DonglesUpdateParams = {}, options?: RequestOptions): Promise<Dongle> {
    return this._client
      .request('PUT', `/dongle/${pathParam(dongleId)}`, {
        body: {
          name: params.name,
          number: params.number,
          is_mute_incoming_call: params.is_mute_incoming_call,
          dongle_call_type_id: params.dongle_call_type_id,
        },
        options,
      })
      .then((data) => data as Dongle);
  }

  /**
   * Get modem network info.
   *
   * Asks the online modem for its radio state and returns it in the answer: networks, roaming, network type and signal. DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_HTTP_RESPONSE and DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_INVALID_CONTENT mean the modem did not answer or answered malformed data: a temporary state, the request can be repeated.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): DONGLE_ERROR_DONGLE_NOT_FOUND, DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_HTTP_RESPONSE, DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_INVALID_CONTENT, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.view`.
   */
  getNetworkInfo(dongleId: number, options?: RequestOptions): Promise<DongleNetworkInfo> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/mobile-network-info`, { options })
      .then((data) => asResult(data) as DongleNetworkInfo);
  }

  /**
   * Get modem SIM identifiers.
   *
   * Asks the online modem for the identifiers of its SIM card and returns them in the answer. DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_HTTP_RESPONSE and DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_INVALID_CONTENT mean the modem did not answer or answered malformed data: a temporary state, the request can be repeated.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): DONGLE_ERROR_DONGLE_NOT_FOUND, DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_HTTP_RESPONSE, DONGLE_MANAGEMENT_API_ERROR_IDENTIFIER_INVALID_CONTENT, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.view`.
   */
  getSimIdentifiers(dongleId: number, options?: RequestOptions): Promise<DongleSimIdentifiers> {
    return this._client
      .request('POST', `/dongle/${pathParam(dongleId)}/mobile-network-ids`, { options })
      .then((data) => asResult(data) as DongleSimIdentifiers);
  }

  /**
   * List modem traffic statistics.
   *
   * Traffic samples of the modem: read and write are the byte counters reported for the sample taken at time. Oldest first: sorted by time ascending. Without from and to the whole history is returned.
   *
   * @param dongleId - Identifier in the path
   *
   * Error codes (`errorMessage`): PARSING_DATE_TIME_EXCEPTION, DONGLE_ERROR_DONGLE_NOT_FOUND, BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE.
   *
   * Capability the role of an organization API key needs: `device.view`.
   */
  listStatistics(
    dongleId: number,
    params: DonglesListStatisticsParams = {},
    options?: RequestOptions,
  ): Promise<Array<DongleStatistic>> {
    return this._client
      .request('GET', `/dongle/${pathParam(dongleId)}/statistic`, {
        query: { from: params.from, to: params.to },
        options,
      })
      .then((data) => asArray(data) as Array<DongleStatistic>);
  }
}
