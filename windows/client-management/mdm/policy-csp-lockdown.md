---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-lockdown
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QmB3AkVrA6JYyzVWaY2Q+C7kIdM="
last_modified: Fri, 04 Dec 2026 05:48:33 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-lockdown
sha256: 4bbf834696974d9c161b5d500342ee3fc79d462cb02702784141d21852e20f82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# LockDown Policy CSP

## AllowEdgeSwipe

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/LockDown/AllowEdgeSwipe
```

- If you disable this policy setting, users won't be able to invoke any system UI by swiping in from any screen edge.
- If you enable or don't configure this policy setting, users will be able to invoke system UI by swiping in from the screen edges.

The easiest way to verify the policy is to restart the explorer process or to reboot after the policy is applied, and then try to swipe from the right edge of the screen. The desired result is for Action Center to not be invoked by the swipe. You can also enter tablet mode and attempt to swipe from the top of the screen to rearrange, that will also be disabled.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Disallow edge swipe. |
| 1 (Default) | Allow edge swipe. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowEdgeSwipe |
| Friendly Name | Allow edge swipe |
| Location | Computer and User Configuration |
| Path | Windows Components &gt; Edge UI |
| Registry Key Name | Software\Policies\Microsoft\Windows\EdgeUI |
| Registry Value Name | AllowEdgeSwipe |
| ADMX File Name | EdgeUI.admx |
