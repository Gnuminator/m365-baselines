---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-remotedesktop
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "DZbq/ri4E5LrONH6c4sNF7rsMBM="
last_modified: Fri, 04 Dec 2026 05:48:41 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-remotedesktop
sha256: 2dc1eaf537e5e6f5d2b20a444d0d10d6951387f5989cf70e4d2a4cd8b12bc6e2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# RemoteDesktop Policy CSP

## AutoSubscription

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 [10.0.19041.1370] and later  ✅ Windows 10, version 20H2 [10.0.19042.1370] and later  ✅ Windows 10, version 21H1 [10.0.19043.1370] and later  ✅ Windows 10, version 21H2 [10.0.19044.1370] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/RemoteDesktop/AutoSubscription
```

Controls the list of URLs that the user should be auto-subscribed to.

This policy lets you enable automatic subscription for the Microsoft Remote Desktop client. If you define this policy, the client uses the specified URL to subscribe the signed-in user and retrieve the remote resources assigned to them.

To automatically subscribe to [Azure Virtual Desktop](/en-us/azure/virtual-desktop/overview) in the Azure public cloud, set the URL to `https://rdweb.wvd.microsoft.com/api/arm/feeddiscovery`.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
| Allowed Values | List (Delimiter: `|`) |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AutoSubscription |
| Friendly Name | Enable auto-subscription |
| Location | User Configuration |
| Path | AutoSubscription |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows NT\Terminal Services |
| Registry Value Name | AutoSubscription |
| ADMX File Name | TerminalServer.admx |

## LoadAadCredKeyFromProfile

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/RemoteDesktop/LoadAadCredKeyFromProfile
```

Allow encrypted DPAPI cred keys to be loaded from user profiles for Microsoft Entra accounts.

This policy allows the user to load the data protection API (DPAPI) cred key from their user profile, and decrypt any previously encrypted DPAPI data in the user profile or encrypt any new DPAPI data. This policy is needed when using [FSLogix user profiles](/en-us/fslogix/overview) from Microsoft Entra joined VMs.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Not allowed. |
| 1 | Allowed. |
