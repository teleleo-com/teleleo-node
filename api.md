# API reference

Every method of the `Teleleo` client, generated from [`spec/openapi.yaml`](spec/openapi.yaml) (Teleleo API 1.10.0). Types are exported from the package root.

Every method except `pricing.get()` needs the API key, sent in the `auth-key` header. Use an organization API key (`tlk_...`): create it in the Teleleo cabinet, in the team settings of the organization (API keys), with a role. The Capability column names what the role of the key needs for a method; a key without it gets `PermissionDeniedError` with `errorMessage` `ORGANIZATION_CAPABILITY_FORBIDDEN`. Roles and rate limits are described in the README: [Authentication](README.md#authentication), [Rate limits](README.md#rate-limits). The legacy user key (cabinet Settings → API key) has every capability, but it is deprecated and will be removed in API v2.

`pricing.get()` needs no key: a client made with `new Teleleo({ apiKey: null })` can call it, and any other method of such a client throws `TeleleoError` without sending the request. A key the client has is sent with it, and it must be valid.

The API works only for modems with an active subscription (a trial counts): a method that names a modem without one throws `BadRequestError` with `errorMessage` `BILLING_ERROR_IDENTIFIER_DONGLE_SUBSCRIPTION_NOT_ACTIVE`, and so does any method when no modem of the organization has one. `dongles.list()`, `dongles.get()` and the methods that need no key are not gated. See [Subscription](README.md#subscription).

## `client.dongles`

Modems of the account and their commands: reboot, Wi-Fi, Wi-Fi extender, number, network info.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /dongle` | `PagePromise<DongleListItem>` | `device.view` | List modems |
| `reboot(dongleId)` | `POST /dongle/{dongle_id}/reboot` | `Promise<boolean>` | `device.manage` | Reboot modem |
| `getWifiClients(dongleId)` | `GET /dongle/{dongle_id}/wifi/clients` | `Promise<DongleWifiClientList>` | `network.view` | List devices on modem Wi-Fi |
| `enableWifi(dongleId)` | `POST /dongle/{dongle_id}/wifi/enable` | `Promise<boolean>` | `device.manage` | Enable modem Wi-Fi |
| `disableWifi(dongleId)` | `POST /dongle/{dongle_id}/wifi/disable` | `Promise<boolean>` | `device.manage` | Disable modem Wi-Fi |
| `setWifiCredentials(dongleId, params)` | `POST /dongle/{dongle_id}/wifi/credentials` | `Promise<boolean>` | `device.manage` | Set modem Wi-Fi credentials |
| `enableWifiExtender(dongleId, params)` | `POST /dongle/{dongle_id}/wifi-extender/enable` | `Promise<boolean>` | `device.manage` | Enable Wi-Fi extender |
| `disableWifiExtender(dongleId)` | `POST /dongle/{dongle_id}/wifi-extender/disable` | `Promise<boolean>` | `device.manage` | Disable Wi-Fi extender |
| `scanWifiNetworks(dongleId)` | `POST /dongle/{dongle_id}/wifi-extender/networks` | `Promise<boolean>` | `device.manage` | Scan Wi-Fi networks |
| `updateOfflineNotification(dongleId, params)` | `PUT /dongle/{dongle_id}/setting/offline-notification` | `Promise<boolean>` | `device.manage` | Set offline notification |
| `updateWifiIsolation(dongleId, params)` | `PUT /dongle/{dongle_id}/setting/wifi-isolation` | `Promise<boolean>` | `device.manage` | Set Wi-Fi isolation |
| `updateUsbGateway(dongleId, params)` | `PUT /dongle/{dongle_id}/setting/usb-gateway` | `Promise<boolean>` | `device.manage` | Set USB gateway mode |
| `setNumber(dongleId, params)` | `PUT /dongle/{dongle_id}/number` | `Promise<boolean>` | `device.manage` | Set modem number |
| `get(dongleId)` | `GET /dongle/{dongle_id}` | `Promise<Dongle>` | `device.view` | Get modem |
| `update(dongleId, params?)` | `PUT /dongle/{dongle_id}` | `Promise<Dongle>` | `device.manage` | Update modem |
| `getNetworkInfo(dongleId)` | `POST /dongle/{dongle_id}/mobile-network-info` | `Promise<DongleNetworkInfo>` | `device.view` | Get modem network info |
| `getSimIdentifiers(dongleId)` | `POST /dongle/{dongle_id}/mobile-network-ids` | `Promise<DongleSimIdentifiers>` | `device.view` | Get modem SIM identifiers |
| `listStatistics(dongleId, params?)` | `GET /dongle/{dongle_id}/statistic` | `Promise<Array<DongleStatistic>>` | `device.view` | List modem traffic statistics |

## `client.sms`

SMS of the modems: history, sending, replies, threads.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `send(dongleId, params)` | `POST /dongle/{dongle_id}/outgoing-sms` | `Promise<Sms>` | `sms.send` | Send SMS |
| `sendToContact(dongleId, params)` | `POST /dongle/{dongle_id}/outgoing-contact-sms` | `Promise<Sms>` | `sms.send` | Send SMS to contact |
| `reply(dongleId, params)` | `POST /dongle/{dongle_id}/reply-sms` | `Promise<Sms>` | `sms.send` | Reply to SMS |
| `listThreads(params?)` | `GET /sms/thread` | `PagePromise<SmsThread>` | `sms.view` | List SMS threads |
| `list(params?)` | `GET /sms` | `PagePromise<Sms>` | `sms.view` | List SMS |
| `listForDongle(dongleId, params?)` | `GET /dongle/{dongle_id}/sms` | `PagePromise<Sms>` | `sms.view` | List modem SMS |
| `get(dongleId, smsId)` | `GET /dongle/{dongle_id}/sms/{sms_id}` | `Promise<Sms>` | `sms.view` | Get SMS |
| `update(dongleId, smsId, params?)` | `PUT /dongle/{dongle_id}/sms/{sms_id}` | `Promise<Sms>` | `sms.send` | Update SMS |
| `delete(dongleId, smsId)` | `DELETE /dongle/{dongle_id}/sms/{sms_id}` | `Promise<void>` | `sms.send` | Delete SMS |

## `client.calls`

Calls of the modems: history, outgoing calls, transcripts.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /call` | `PagePromise<Call>` | `call.view` | List calls |
| `getTranscript(callId)` | `GET /call/{call_id}/transcript` | `Promise<CallTranscript>` | `call.view` | Get call transcript |
| `create(dongleId, params?)` | `POST /dongle/{dongle_id}/call` | `Promise<Call>` | `call.make` | Make call |
| `get(dongleId, callId)` | `GET /dongle/{dongle_id}/call/{call_id}` | `Promise<Call>` | `call.view` | Get call |
| `delete(dongleId, callId)` | `DELETE /dongle/{dongle_id}/call/{call_id}` | `Promise<void>` | `call.make` | Delete call |

## `client.ussd`

USSD requests through a modem.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(dongleId, params?)` | `GET /dongle/{dongle_id}/ussd` | `PagePromise<Ussd>` | `device.manage` | List USSD requests |
| `send(dongleId, params)` | `POST /dongle/{dongle_id}/ussd` | `Promise<Ussd>` | `device.manage` | Send USSD |
| `get(dongleId, ussdId)` | `GET /dongle/{dongle_id}/ussd/{ussd_id}` | `Promise<Ussd>` | `device.manage` | Get USSD request |
| `delete(dongleId, ussdId)` | `DELETE /dongle/{dongle_id}/ussd/{ussd_id}` | `Promise<boolean>` | `device.manage` | Delete USSD request |
| `deleteAll(dongleId)` | `DELETE /dongle/{dongle_id}/ussds` | `Promise<boolean>` | `device.manage` | Delete USSD history |

## `client.contacts`

Address book of the account.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /contact` | `PagePromise<Contact>` | `contact.view` | List contacts |
| `create(params)` | `POST /contact` | `Promise<Contact>` | `contact.manage` | Create contact |
| `get(contactId)` | `GET /contact/{contact_id}` | `Promise<Contact>` | `contact.view` | Get contact |
| `update(contactId, params)` | `PUT /contact/{contact_id}` | `Promise<Contact>` | `contact.manage` | Update contact |
| `delete(contactId)` | `DELETE /contact/{contact_id}` | `Promise<boolean>` | `contact.manage` | Delete contact |
| `importContacts(params)` | `POST /contact/import` | `Promise<ContactImportResult>` | `contact.manage` | Import contacts |

## `client.contactGroups`

Groups of contacts, used by mailings, call scenarios and redirections.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /contact-group` | `PagePromise<ContactGroup>` | `contact.view` | List contact groups |
| `create(params)` | `POST /contact-group` | `Promise<ContactGroup>` | `contact.manage` | Create contact group |
| `get(contactGroupId)` | `GET /contact-group/{contact_group_id}` | `Promise<ContactGroup>` | `contact.view` | Get contact group |
| `update(contactGroupId, params)` | `PUT /contact-group/{contact_group_id}` | `Promise<ContactGroup>` | `contact.manage` | Update contact group |
| `delete(contactGroupId)` | `DELETE /contact-group/{contact_group_id}` | `Promise<boolean>` | `contact.manage` | Delete contact group |

## `client.mailings`

Bulk SMS and call campaigns.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /mailing` | `PagePromise<Mailing>` | `automation.view` | List mailings |
| `create(params)` | `POST /mailing` | `Promise<Mailing>` | `automation.manage` | **Deprecated.** Create mailing. Use `mailings.createSms()` or `mailings.createCall()`. |
| `createSms(params)` | `POST /mailing/sms` | `Promise<Mailing>` | `automation.manage` | Create SMS mailing |
| `createCall(params)` | `POST /mailing/call` | `Promise<Mailing>` | `automation.manage` | Create call mailing |
| `get(mailingId)` | `GET /mailing/{mailing_id}` | `Promise<Mailing>` | `automation.view` | Get mailing |
| `update(mailingId, params?)` | `PUT /mailing/{mailing_id}` | `Promise<Mailing>` | `automation.manage` | Update mailing |
| `delete(mailingId)` | `DELETE /mailing/{mailing_id}` | `Promise<boolean>` | `automation.manage` | Delete mailing |

## `client.redirections`

Rules for incoming SMS and calls: forwarding, auto reply, HTTP callback.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /redirection` | `PagePromise<Redirection>` | `automation.view` | List redirections |
| `create(params)` | `POST /redirection` | `Promise<Redirection>` | `automation.manage` | Create redirection |
| `get(redirectionId)` | `GET /redirection/{redirection_id}` | `Promise<Redirection>` | `automation.view` | Get redirection |
| `update(redirectionId, params)` | `PUT /redirection/{redirection_id}` | `Promise<Redirection>` | `automation.manage` | Update redirection |
| `delete(redirectionId)` | `DELETE /redirection/{redirection_id}` | `Promise<boolean>` | `automation.manage` | Delete redirection |

## `client.callScenarios`

What a modem plays to incoming callers.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /call-scenario` | `PagePromise<CallScenario>` | `automation.view` | List call scenarios |
| `create(params)` | `POST /call-scenario` | `Promise<CallScenario>` | `automation.manage` | Create call scenario |
| `get(callScenarioId)` | `GET /call-scenario/{call_scenario_id}` | `Promise<CallScenario>` | `automation.view` | Get call scenario |
| `update(callScenarioId, params?)` | `PUT /call-scenario/{call_scenario_id}` | `Promise<CallScenario>` | `automation.manage` | Update call scenario |
| `delete(callScenarioId)` | `DELETE /call-scenario/{call_scenario_id}` | `Promise<boolean>` | `automation.manage` | Delete call scenario |
| `retry(callScenarioId)` | `POST /call-scenario/{call_scenario_id}/retry` | `Promise<CallScenario>` | `automation.manage` | Retry call scenario delivery |

## `client.followUpSmsSettings`

SMS a modem sends to a caller after a call.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /follow-up-sms-setting` | `PagePromise<FollowUpSmsSetting>` | `automation.view` | List follow-up SMS settings |
| `create(params)` | `POST /follow-up-sms-setting` | `Promise<FollowUpSmsSetting>` | `automation.manage` | Create follow-up SMS setting |
| `get(followUpSmsSettingId)` | `GET /follow-up-sms-setting/{follow_up_sms_setting_id}` | `Promise<FollowUpSmsSetting>` | `automation.view` | Get follow-up SMS setting |
| `update(followUpSmsSettingId, params)` | `PUT /follow-up-sms-setting/{follow_up_sms_setting_id}` | `Promise<FollowUpSmsSetting>` | `automation.manage` | Update follow-up SMS setting |
| `delete(followUpSmsSettingId)` | `DELETE /follow-up-sms-setting/{follow_up_sms_setting_id}` | `Promise<boolean>` | `automation.manage` | Delete follow-up SMS setting |

## `client.publicVpn`

VPN access through a modem.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `enable(dongleId)` | `POST /dongle/{dongle_id}/public-vpn/enable` | `Promise<boolean>` | `network.manage` | Enable public VPN |
| `disable(dongleId)` | `POST /dongle/{dongle_id}/public-vpn/disable` | `Promise<boolean>` | `network.manage` | Disable public VPN |
| `refreshPassword(dongleId)` | `POST /dongle/{dongle_id}/public-vpn/refresh-password` | `Promise<boolean>` | `network.manage` | Refresh public VPN password |
| `listSessions()` | `GET /public-vpn/connect-session-list` | `Promise<Array<PublicVpnSession>>` | `network.view` | List public VPN sessions |

## `client.socksProxies`

SOCKS5 proxy through the mobile network of a modem.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /dongle-socks-proxy` | `PagePromise<DongleSocksProxy>` | `network.view` | List SOCKS proxies |
| `create(params)` | `POST /dongle-socks-proxy` | `Promise<DongleSocksProxy>` | `network.manage` | Create SOCKS proxy |
| `get(dongleSocksProxyId)` | `GET /dongle-socks-proxy/{dongle_socks_proxy_id}` | `Promise<DongleSocksProxy>` | `network.view` | Get SOCKS proxy |
| `update(dongleSocksProxyId, params)` | `PUT /dongle-socks-proxy/{dongle_socks_proxy_id}` | `Promise<DongleSocksProxy>` | `network.manage` | Update SOCKS proxy |
| `delete(dongleSocksProxyId)` | `DELETE /dongle-socks-proxy/{dongle_socks_proxy_id}` | `Promise<boolean>` | `network.manage` | Delete SOCKS proxy |

## `client.sipUsers`

SIP accounts of the modems.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list(params?)` | `GET /sip-user` | `Promise<Array<PbxSipUser>>` | `call.make` | List SIP users |
| `get(sipUserId)` | `GET /sip-user/{sip_user_id}` | `Promise<PbxSipUser>` | `call.make` | Get SIP user |

## `client.sipAccounts`

SIP accounts of an integration: people without a Teleleo account who call through chosen modems of the organization from a browser or a SIP client.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `list()` | `GET /sip-account` | `Promise<Array<SipAccount>>` | `call.make` | List SIP accounts |
| `create(params)` | `POST /sip-account` | `Promise<SipAccount>` | `call.make` | Create SIP account |
| `get(sipAccountId)` | `GET /sip-account/{sip_account_id}` | `Promise<SipAccount>` | `call.make` | Get SIP account |
| `update(sipAccountId, params?)` | `PUT /sip-account/{sip_account_id}` | `Promise<SipAccount>` | `call.make` | Update SIP account |
| `delete(sipAccountId)` | `DELETE /sip-account/{sip_account_id}` | `Promise<boolean>` | `call.make` | Delete SIP account |
| `regeneratePassword(sipAccountId)` | `POST /sip-account/{sip_account_id}/password` | `Promise<SipAccount>` | `call.make` | Issue a new SIP account password |

## `client.files`

Downloads, temporary audio uploads and text-to-speech.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `download(fileId)` | `GET /file/{file_id}` | `Promise<Uint8Array>` | `device.view` | Get file |
| `downloadTmp(fileId)` | `GET /file/tmp/{file_id}` | `Promise<Uint8Array>` | `automation.manage` | Get temporary file |
| `uploadTmp(params)` | `POST /file/upload-tmp` | `Promise<TmpFile>` | `automation.manage` | Upload temporary file |
| `generateSpeech(params)` | `POST /file/generate-speech` | `Promise<TmpFile>` | `automation.manage` | Generate speech |

## `client.pricing`

Prices and texts of a Teleleo site: the subscriptions, the products and the features, in the language of the site. Public, without a key.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `get(params?)` | `GET /pricing` | `Promise<Pricing>` | no key needed | Prices and texts of a Teleleo site |

## `client.webhooks`

The modem webhook of the organization and the signing secret of the requests Teleleo sends to the client.

| Method | HTTP | Returns | Capability | Description |
|---|---|---|---|---|
| `get()` | `GET /organization/webhook` | `Promise<OrganizationWebhook>` | `automation.view` | Get the modem webhook |
| `set(params)` | `PUT /organization/webhook` | `Promise<OrganizationWebhook>` | `automation.manage` | Set the modem webhook |
| `delete()` | `DELETE /organization/webhook` | `Promise<OrganizationWebhook>` | `automation.manage` | Switch the modem webhook off |
| `getSigningSecret()` | `GET /organization/signing-secret` | `Promise<OrganizationSigningSecret>` | `api_key.manage` | Get the signing secret |
| `rotateSigningSecret()` | `POST /organization/signing-secret` | `Promise<OrganizationSigningSecret>` | `api_key.manage` | Issue or rotate the signing secret |
| `deleteSigningSecret()` | `DELETE /organization/signing-secret` | `Promise<OrganizationSigningSecret>` | `api_key.manage` | Switch request signing off |
