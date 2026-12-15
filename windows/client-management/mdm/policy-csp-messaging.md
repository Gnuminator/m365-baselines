---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-messaging
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kP2bz6KmQcRJiZTfUpJWoXA84v8="
last_modified: Fri, 04 Dec 2026 05:48:34 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-messaging
sha256: 0f33e3db8b3240c3d190e904d8924a5307c552381563dba82a6e6b8e89bf7e86
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Messaging Policy CSP

## AllowMessageSync

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Messaging/AllowMessageSync
```

This policy setting allows backup and restore of cellular text messages to Microsoft's cloud services.

Disable this feature to avoid information being stored on servers outside of your organization's control.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Message sync isn't allowed and can't be changed by the user. |
| 1 (Default) | Message sync is allowed. The user can change this setting. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowMessageSync |
| Friendly Name | Allow Message Service Cloud Sync |
| Location | Computer Configuration |
| Path | Windows Components &gt; Messaging |
| Registry Key Name | Software\Policies\Microsoft\Windows\Messaging |
| Registry Value Name | AllowMessageSync |
| ADMX File Name | messaging.admx |

## AllowMMS

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Messaging/AllowMMS
```

This policy setting allows you to enable or disable the sending and receiving cellular MMS messages.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 (Default) | Allow. |
| 0 | Block. |

## AllowRCS

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ❌ Pro  ❌ Enterprise  ❌ Education  ❌ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Messaging/AllowRCS
```

This policy setting allows you to enable or disable the sending and receiving of cellular RCS (Rich Communication Services) messages.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 1 (Default) | Allow. |
| 0 | Block. |
