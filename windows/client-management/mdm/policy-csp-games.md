---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-games
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ZiEfEeyjb5T/D2P5x+tVRUE2/9w="
last_modified: Fri, 04 Dec 2026 05:48:27 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-games
sha256: 946969f458ae97f2eda095aacac4db09953e60e6e127544e31d94b09d8be9b6c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Games Policy CSP

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

## AllowAdvancedGamingServices

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Games/AllowAdvancedGamingServices
```

Specifies whether advanced gaming services can be used. These services may send data to Microsoft or publishers of games that use these services.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allowed. |

## DisableGamingFullScreenExperience

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/Policy/Config/Games/DisableGamingFullScreenExperience
```

Specifies whether the gaming full screen experience can be used.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Gaming full screen experience allowed. |
| 1 | Gaming full screen experience disabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | DisableGamingFullScreenExperience |
| Path | Games &gt; AT &gt; WindowsComponents &gt; Games |
