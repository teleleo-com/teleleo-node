// File generated from spec/openapi.yaml by scripts/generate.mjs. Do not edit by hand.
// One request per operation of the spec: method, path, auth header, required body fields and the result shape.
// A client without a key (apiKey: null) calls the operations that need none and refuses the others unsent.

import assert from 'node:assert/strict';
import { test } from 'node:test';

import Teleleo, { Page, TeleleoError } from '../dist/index.js';

const BASE_URL = 'https://api.example.test/react_api';

const CASES = [
  {
    resource: 'calls',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/call',
    response: {
      data: {
        calls: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'calls',
    method: 'getTranscript',
    args: [1001],
    http: 'GET',
    path: '/call/1001/transcript',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contacts',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/contact',
    response: {
      data: {
        contacts: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contacts',
    method: 'create',
    args: [
      {
        phone: 'x',
        name: 'x',
        contact_group_ids: [1],
      },
    ],
    http: 'POST',
    path: '/contact',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['phone', 'name', 'contact_group_ids'],
    keyless: false,
  },
  {
    resource: 'contacts',
    method: 'get',
    args: [1004],
    http: 'GET',
    path: '/contact/1004',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contacts',
    method: 'update',
    args: [
      1005,
      {
        phone: 'x',
        name: 'x',
        contact_group_ids: [1],
      },
    ],
    http: 'PUT',
    path: '/contact/1005',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['phone', 'name', 'contact_group_ids'],
    keyless: false,
  },
  {
    resource: 'contacts',
    method: 'delete',
    args: [1006],
    http: 'DELETE',
    path: '/contact/1006',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contactGroups',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/contact-group',
    response: {
      data: {
        contact_groups: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contactGroups',
    method: 'create',
    args: [
      {
        name: 'x',
        contact_ids: [1],
      },
    ],
    http: 'POST',
    path: '/contact-group',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'contact_ids'],
    keyless: false,
  },
  {
    resource: 'contactGroups',
    method: 'get',
    args: [1009],
    http: 'GET',
    path: '/contact-group/1009',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contactGroups',
    method: 'update',
    args: [
      1010,
      {
        name: 'x',
        contact_ids: [1],
      },
    ],
    http: 'PUT',
    path: '/contact-group/1010',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'contact_ids'],
    keyless: false,
  },
  {
    resource: 'contactGroups',
    method: 'delete',
    args: [1011],
    http: 'DELETE',
    path: '/contact-group/1011',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/dongle',
    response: {
      data: {
        dongles: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'reboot',
    args: [1013],
    http: 'POST',
    path: '/dongle/1013/reboot',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/mailing',
    response: {
      data: {
        mailings: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'create',
    args: [
      {
        name: 'x',
        mailing_type_id: 1,
        mailing_entity_type_id: 1,
        dongle_id: 1,
      },
    ],
    http: 'POST',
    path: '/mailing',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'mailing_type_id', 'mailing_entity_type_id', 'dongle_id'],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'createSms',
    args: [
      {
        name: 'x',
        text: 'x',
        mailing_type_id: 1,
        dongle_id: 1,
      },
    ],
    http: 'POST',
    path: '/mailing/sms',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'text', 'mailing_type_id', 'dongle_id'],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'createCall',
    args: [
      {
        name: 'x',
        mailing_type_id: 1,
        dongle_id: 1,
      },
    ],
    http: 'POST',
    path: '/mailing/call',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'mailing_type_id', 'dongle_id'],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'get',
    args: [1018],
    http: 'GET',
    path: '/mailing/1018',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'update',
    args: [1019],
    http: 'PUT',
    path: '/mailing/1019',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'mailings',
    method: 'delete',
    args: [1020],
    http: 'DELETE',
    path: '/mailing/1020',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'redirections',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/redirection',
    response: {
      data: {
        redirections: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'redirections',
    method: 'create',
    args: [
      {
        condition: {},
        name: 'x',
        params: {},
        redirection_type_id: 1,
      },
    ],
    http: 'POST',
    path: '/redirection',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['condition', 'name', 'params', 'redirection_type_id'],
    keyless: false,
  },
  {
    resource: 'redirections',
    method: 'get',
    args: [1023],
    http: 'GET',
    path: '/redirection/1023',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'redirections',
    method: 'update',
    args: [
      1024,
      {
        condition: {},
        name: 'x',
        params: {},
        redirection_type_id: 1,
      },
    ],
    http: 'PUT',
    path: '/redirection/1024',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['condition', 'name', 'params', 'redirection_type_id'],
    keyless: false,
  },
  {
    resource: 'redirections',
    method: 'delete',
    args: [1025],
    http: 'DELETE',
    path: '/redirection/1025',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'ussd',
    method: 'list',
    args: [1026],
    http: 'GET',
    path: '/dongle/1026/ussd',
    response: {
      data: {
        ussds: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'ussd',
    method: 'send',
    args: [
      1027,
      {
        command: 'x',
      },
    ],
    http: 'POST',
    path: '/dongle/1027/ussd',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['command'],
    keyless: false,
  },
  {
    resource: 'ussd',
    method: 'get',
    args: [1028, 1028],
    http: 'GET',
    path: '/dongle/1028/ussd/1028',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'ussd',
    method: 'delete',
    args: [1029, 1029],
    http: 'DELETE',
    path: '/dongle/1029/ussd/1029',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'send',
    args: [
      1030,
      {
        number: 'x',
        message: 'x',
      },
    ],
    http: 'POST',
    path: '/dongle/1030/outgoing-sms',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['number', 'message'],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'sendToContact',
    args: [
      1031,
      {
        contact_id: 1,
        message: 'x',
      },
    ],
    http: 'POST',
    path: '/dongle/1031/outgoing-contact-sms',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['contact_id', 'message'],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'reply',
    args: [
      1032,
      {
        replied_to_sms_id: 1,
        message: 'x',
      },
    ],
    http: 'POST',
    path: '/dongle/1032/reply-sms',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['replied_to_sms_id', 'message'],
    keyless: false,
  },
  {
    resource: 'ussd',
    method: 'deleteAll',
    args: [1033],
    http: 'DELETE',
    path: '/dongle/1033/ussds',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'listThreads',
    args: [],
    http: 'GET',
    path: '/sms/thread',
    response: {
      data: {
        sms_threads: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'contacts',
    method: 'importContacts',
    args: [
      {
        data: [{}],
      },
    ],
    http: 'POST',
    path: '/contact/import',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['data'],
    keyless: false,
  },
  {
    resource: 'callScenarios',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/call-scenario',
    response: {
      data: {
        call_scenarios: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'callScenarios',
    method: 'create',
    args: [
      {
        name: 'x',
        is_call_record: true,
        dongle_id: 1,
        call_scenario_type_id: 1,
        tmp_file_id: 'x',
      },
    ],
    http: 'POST',
    path: '/call-scenario',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'is_call_record', 'dongle_id', 'call_scenario_type_id', 'tmp_file_id'],
    keyless: false,
  },
  {
    resource: 'callScenarios',
    method: 'get',
    args: [1038],
    http: 'GET',
    path: '/call-scenario/1038',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'callScenarios',
    method: 'update',
    args: [1039],
    http: 'PUT',
    path: '/call-scenario/1039',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'callScenarios',
    method: 'delete',
    args: [1040],
    http: 'DELETE',
    path: '/call-scenario/1040',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'callScenarios',
    method: 'retry',
    args: [1041],
    http: 'POST',
    path: '/call-scenario/1041/retry',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'followUpSmsSettings',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/follow-up-sms-setting',
    response: {
      data: {
        follow_up_sms_settings: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'followUpSmsSettings',
    method: 'create',
    args: [
      {
        dongle_id: 1,
        name: 'x',
        text: 'x',
      },
    ],
    http: 'POST',
    path: '/follow-up-sms-setting',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['dongle_id', 'name', 'text'],
    keyless: false,
  },
  {
    resource: 'followUpSmsSettings',
    method: 'get',
    args: [1044],
    http: 'GET',
    path: '/follow-up-sms-setting/1044',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'followUpSmsSettings',
    method: 'update',
    args: [
      1045,
      {
        dongle_id: 1,
        name: 'x',
        text: 'x',
      },
    ],
    http: 'PUT',
    path: '/follow-up-sms-setting/1045',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['dongle_id', 'name', 'text'],
    keyless: false,
  },
  {
    resource: 'followUpSmsSettings',
    method: 'delete',
    args: [1046],
    http: 'DELETE',
    path: '/follow-up-sms-setting/1046',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'getWifiClients',
    args: [1047],
    http: 'GET',
    path: '/dongle/1047/wifi/clients',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'enableWifi',
    args: [1048],
    http: 'POST',
    path: '/dongle/1048/wifi/enable',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'disableWifi',
    args: [1049],
    http: 'POST',
    path: '/dongle/1049/wifi/disable',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'setWifiCredentials',
    args: [
      1050,
      {
        hotspot_name: 'x',
        hotspot_password: 'x',
      },
    ],
    http: 'POST',
    path: '/dongle/1050/wifi/credentials',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: ['hotspot_name', 'hotspot_password'],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'enableWifiExtender',
    args: [
      1051,
      {
        ssid: 'x',
        password: 'x',
        wifi_extender_mode: 1,
      },
    ],
    http: 'POST',
    path: '/dongle/1051/wifi-extender/enable',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: ['ssid', 'password', 'wifi_extender_mode'],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'disableWifiExtender',
    args: [1052],
    http: 'POST',
    path: '/dongle/1052/wifi-extender/disable',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'scanWifiNetworks',
    args: [1053],
    http: 'POST',
    path: '/dongle/1053/wifi-extender/networks',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'updateOfflineNotification',
    args: [
      1054,
      {
        is_enabled: true,
      },
    ],
    http: 'PUT',
    path: '/dongle/1054/setting/offline-notification',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: ['is_enabled'],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'updateWifiIsolation',
    args: [
      1055,
      {
        is_enabled: true,
      },
    ],
    http: 'PUT',
    path: '/dongle/1055/setting/wifi-isolation',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: ['is_enabled'],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'updateUsbGateway',
    args: [
      1056,
      {
        is_enabled: true,
      },
    ],
    http: 'PUT',
    path: '/dongle/1056/setting/usb-gateway',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: ['is_enabled'],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'setNumber',
    args: [
      1057,
      {
        number: 'x',
      },
    ],
    http: 'PUT',
    path: '/dongle/1057/number',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: ['number'],
    keyless: false,
  },
  {
    resource: 'publicVpn',
    method: 'enable',
    args: [1058],
    http: 'POST',
    path: '/dongle/1058/public-vpn/enable',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'publicVpn',
    method: 'disable',
    args: [1059],
    http: 'POST',
    path: '/dongle/1059/public-vpn/disable',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'publicVpn',
    method: 'refreshPassword',
    args: [1060],
    http: 'POST',
    path: '/dongle/1060/public-vpn/refresh-password',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'publicVpn',
    method: 'listSessions',
    args: [],
    http: 'GET',
    path: '/public-vpn/connect-session-list',
    response: {
      data: {
        connect_sessions: [{}],
      },
    },
    kind: 'listKey',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'socksProxies',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/dongle-socks-proxy',
    response: {
      data: {
        dongle_socks_proxies: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'socksProxies',
    method: 'create',
    args: [
      {
        dongle_id: 1,
        password: 'x',
        allowed_ips: ['x'],
      },
    ],
    http: 'POST',
    path: '/dongle-socks-proxy',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['dongle_id', 'password', 'allowed_ips'],
    keyless: false,
  },
  {
    resource: 'socksProxies',
    method: 'get',
    args: [1064],
    http: 'GET',
    path: '/dongle-socks-proxy/1064',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'socksProxies',
    method: 'update',
    args: [
      1065,
      {
        password: 'x',
        allowed_ips: ['x'],
      },
    ],
    http: 'PUT',
    path: '/dongle-socks-proxy/1065',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['password', 'allowed_ips'],
    keyless: false,
  },
  {
    resource: 'socksProxies',
    method: 'delete',
    args: [1066],
    http: 'DELETE',
    path: '/dongle-socks-proxy/1066',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'files',
    method: 'download',
    args: [1067],
    http: 'GET',
    path: '/file/1067',
    response: null,
    kind: 'bytes',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'files',
    method: 'downloadTmp',
    args: ['ab/0123456789abcdef0123456789abcdef/greeting.wav'],
    http: 'GET',
    path: '/file/tmp/ab/0123456789abcdef0123456789abcdef/greeting.wav',
    response: null,
    kind: 'bytes',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/sms',
    response: {
      data: {
        smses: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'get',
    args: [1070],
    http: 'GET',
    path: '/dongle/1070',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'update',
    args: [1071],
    http: 'PUT',
    path: '/dongle/1071',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'listForDongle',
    args: [1072],
    http: 'GET',
    path: '/dongle/1072/sms',
    response: {
      data: {
        smses: [{}],
        total_count: 1,
      },
    },
    kind: 'page',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'get',
    args: [1073, 1073],
    http: 'GET',
    path: '/dongle/1073/sms/1073',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'update',
    args: [1074, 1074],
    http: 'PUT',
    path: '/dongle/1074/sms/1074',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sms',
    method: 'delete',
    args: [1075, 1075],
    http: 'DELETE',
    path: '/dongle/1075/sms/1075',
    response: {
      data: null,
    },
    kind: 'none',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'calls',
    method: 'create',
    args: [1076],
    http: 'POST',
    path: '/dongle/1076/call',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'calls',
    method: 'get',
    args: [1077, 1077],
    http: 'GET',
    path: '/dongle/1077/call/1077',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'calls',
    method: 'delete',
    args: [1078, 1078],
    http: 'DELETE',
    path: '/dongle/1078/call/1078',
    response: {
      data: null,
    },
    kind: 'none',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'getNetworkInfo',
    args: [1079],
    http: 'POST',
    path: '/dongle/1079/mobile-network-info',
    response: {
      data: {
        result: {
          ok: 1,
        },
      },
    },
    kind: 'result',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'getSimIdentifiers',
    args: [1080],
    http: 'POST',
    path: '/dongle/1080/mobile-network-ids',
    response: {
      data: {
        result: {
          ok: 1,
        },
      },
    },
    kind: 'result',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipUsers',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/sip-user',
    response: {
      data: {
        pbx_sip_users: [{}],
      },
    },
    kind: 'listKey',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipUsers',
    method: 'get',
    args: [1082],
    http: 'GET',
    path: '/sip-user/1082',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipAccounts',
    method: 'list',
    args: [],
    http: 'GET',
    path: '/sip-account',
    response: {
      data: {
        sip_accounts: [{}],
      },
    },
    kind: 'listKey',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipAccounts',
    method: 'create',
    args: [
      {
        name: 'x',
        dongle_ids: [1],
      },
    ],
    http: 'POST',
    path: '/sip-account',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['name', 'dongle_ids'],
    keyless: false,
  },
  {
    resource: 'sipAccounts',
    method: 'get',
    args: [1085],
    http: 'GET',
    path: '/sip-account/1085',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipAccounts',
    method: 'update',
    args: [1086],
    http: 'PUT',
    path: '/sip-account/1086',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipAccounts',
    method: 'delete',
    args: [1087],
    http: 'DELETE',
    path: '/sip-account/1087',
    response: {
      data: {
        status: true,
      },
    },
    kind: 'status',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'sipAccounts',
    method: 'regeneratePassword',
    args: [1088],
    http: 'POST',
    path: '/sip-account/1088/password',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'dongles',
    method: 'listStatistics',
    args: [1089],
    http: 'GET',
    path: '/dongle/1089/statistic',
    response: {
      data: [{}],
    },
    kind: 'list',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'files',
    method: 'uploadTmp',
    args: [
      {
        file_base64: 'x',
        file_name: 'x',
      },
    ],
    http: 'POST',
    path: '/file/upload-tmp',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['file_base64', 'file_name', 'scenario'],
    keyless: false,
  },
  {
    resource: 'files',
    method: 'generateSpeech',
    args: [
      {
        text: 'x',
        voice: 'onyx',
        language: 'en-GB',
      },
    ],
    http: 'POST',
    path: '/file/generate-speech',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['text', 'voice', 'language'],
    keyless: false,
  },
  {
    resource: 'pricing',
    method: 'get',
    args: [],
    http: 'GET',
    path: '/pricing',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: true,
  },
  {
    resource: 'webhooks',
    method: 'get',
    args: [],
    http: 'GET',
    path: '/organization/webhook',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'webhooks',
    method: 'set',
    args: [
      {
        url: 'x',
      },
    ],
    http: 'PUT',
    path: '/organization/webhook',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: ['url'],
    keyless: false,
  },
  {
    resource: 'webhooks',
    method: 'delete',
    args: [],
    http: 'DELETE',
    path: '/organization/webhook',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'webhooks',
    method: 'getSigningSecret',
    args: [],
    http: 'GET',
    path: '/organization/signing-secret',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'webhooks',
    method: 'rotateSigningSecret',
    args: [],
    http: 'POST',
    path: '/organization/signing-secret',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
  {
    resource: 'webhooks',
    method: 'deleteSigningSecret',
    args: [],
    http: 'DELETE',
    path: '/organization/signing-secret',
    response: {
      data: {
        ok: 1,
      },
    },
    kind: 'model',
    bodyKeys: [],
    keyless: false,
  },
];

function fakeFetch(response, calls) {
  return async (url, init) => {
    calls.push({ url: new URL(url), init });
    if (response === null) return new Response(new Uint8Array([0, 1]), { status: 200 });
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
}

for (const c of CASES) {
  test(`${c.resource}.${c.method}`, async () => {
    const calls = [];
    const client = new Teleleo({
      apiKey: 'test-key',
      baseURL: BASE_URL,
      maxRetries: 0,
      fetch: fakeFetch(c.response, calls),
    });
    const result = await client[c.resource][c.method](...c.args);
    assert.equal(calls.length, 1);
    const { url, init } = calls[0];
    assert.equal(init.method, c.http);
    assert.equal(decodeURIComponent(url.pathname), '/react_api' + c.path);
    assert.equal(init.headers['auth-key'], 'test-key');
    if (c.bodyKeys.length) {
      const sent = JSON.parse(init.body);
      for (const key of c.bodyKeys) assert.ok(key in sent, `body has ${key}`);
    }
    switch (c.kind) {
      case 'page':
        assert.ok(result instanceof Page);
        assert.equal(result.items.length, 1);
        assert.equal(result.totalCount, 1);
        break;
      case 'list':
      case 'listKey':
        assert.ok(Array.isArray(result) && result.length === 1);
        break;
      case 'status':
        assert.equal(result, true);
        break;
      case 'none':
        assert.equal(result, undefined);
        break;
      case 'bytes':
        assert.deepEqual([...result], [0, 1]);
        break;
      default:
        assert.deepEqual(result, { ok: 1 });
    }

    const keylessCalls = [];
    const keyless = new Teleleo({
      apiKey: null,
      baseURL: BASE_URL,
      maxRetries: 0,
      fetch: fakeFetch(c.response, keylessCalls),
    });
    if (c.keyless) {
      await keyless[c.resource][c.method](...c.args);
      assert.equal(keylessCalls.length, 1);
      assert.equal('auth-key' in keylessCalls[0].init.headers, false);
    } else {
      await assert.rejects(async () => keyless[c.resource][c.method](...c.args), TeleleoError);
      assert.equal(keylessCalls.length, 0);
    }
  });
}

test('every operation is covered', () => {
  assert.equal(CASES.length, 99);
});
