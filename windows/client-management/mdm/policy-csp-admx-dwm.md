---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-dwm
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "mNcOY/zuLme2r+0HnT71IfUmzrY="
last_modified: Fri, 04 Dec 2026 05:47:08 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-dwm
sha256: 54b62396f9f710daa8de8c70884a602b3a04b74df2bca5c218d3f199dcdc6934
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_DWM Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## DwmDefaultColorizationColor\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_DWM/DwmDefaultColorizationColor_1
```

This policy setting controls the default color for window frames when the user doesn't specify a color.

- If you enable this policy setting and specify a default color, this color is used in glass window frames, if the user doesn't specify a color.
- If you disable or don't configure this policy setting, the default internal color is used, if the user doesn't specify a color.

Note

This policy setting can be used in conjunction with the "Prevent color changes of window frames" setting, to enforce a specific color for window frames that can't be changed by users.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DwmDefaultColorizationColor\_1 |
| Friendly Name | Specify a default color |
| Location | User Configuration |
| Path | Windows Components &gt; Desktop Window Manager &gt; Window Frame Coloring |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\DWM |
| Registry Value Name | DefaultColorizationColorState |
| ADMX File Name | DWM.admx |

## DwmDefaultColorizationColor\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_DWM/DwmDefaultColorizationColor_2
```

This policy setting controls the default color for window frames when the user doesn't specify a color.

- If you enable this policy setting and specify a default color, this color is used in glass window frames, if the user doesn't specify a color.
- If you disable or don't configure this policy setting, the default internal color is used, if the user doesn't specify a color.

Note

This policy setting can be used in conjunction with the "Prevent color changes of window frames" setting, to enforce a specific color for window frames that can't be changed by users.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DwmDefaultColorizationColor\_2 |
| Friendly Name | Specify a default color |
| Location | Computer Configuration |
| Path | Windows Components &gt; Desktop Window Manager &gt; Window Frame Coloring |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\DWM |
| Registry Value Name | DefaultColorizationColorState |
| ADMX File Name | DWM.admx |

## DwmDisallowAnimations\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_DWM/DwmDisallowAnimations_1
```

This policy setting controls the appearance of window animations such as those found when restoring, minimizing, and maximizing windows.

- If you enable this policy setting, window animations are turned off.
- If you disable or don't configure this policy setting, window animations are turned on.

Changing this policy setting requires a logoff for it to be applied.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DwmDisallowAnimations\_1 |
| Friendly Name | Do not allow window animations |
| Location | User Configuration |
| Path | Windows Components &gt; Desktop Window Manager |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\DWM |
| Registry Value Name | DisallowAnimations |
| ADMX File Name | DWM.admx |

## DwmDisallowAnimations\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_DWM/DwmDisallowAnimations_2
```

This policy setting controls the appearance of window animations such as those found when restoring, minimizing, and maximizing windows.

- If you enable this policy setting, window animations are turned off.
- If you disable or don't configure this policy setting, window animations are turned on.

Changing this policy setting requires a logoff for it to be applied.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DwmDisallowAnimations\_2 |
| Friendly Name | Do not allow window animations |
| Location | Computer Configuration |
| Path | Windows Components &gt; Desktop Window Manager |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\DWM |
| Registry Value Name | DisallowAnimations |
| ADMX File Name | DWM.admx |

## DwmDisallowColorizationColorChanges\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_DWM/DwmDisallowColorizationColorChanges_1
```

This policy setting controls the ability to change the color of window frames.

- If you enable this policy setting, you prevent users from changing the default window frame color.
- If you disable or don't configure this policy setting, you allow users to change the default window frame color.

Note

This policy setting can be used in conjunction with the "Specify a default color for window frames" policy setting, to enforce a specific color for window frames that can't be changed by users.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DwmDisallowColorizationColorChanges\_1 |
| Friendly Name | Do not allow color changes |
| Location | User Configuration |
| Path | Windows Components &gt; Desktop Window Manager &gt; Window Frame Coloring |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\DWM |
| Registry Value Name | DisallowColorizationColorChanges |
| ADMX File Name | DWM.admx |

## DwmDisallowColorizationColorChanges\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_DWM/DwmDisallowColorizationColorChanges_2
```

This policy setting controls the ability to change the color of window frames.

- If you enable this policy setting, you prevent users from changing the default window frame color.
- If you disable or don't configure this policy setting, you allow users to change the default window frame color.

Note

This policy setting can be used in conjunction with the "Specify a default color for window frames" policy setting, to enforce a specific color for window frames that can't be changed by users.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | DwmDisallowColorizationColorChanges\_2 |
| Friendly Name | Do not allow color changes |
| Location | Computer Configuration |
| Path | Windows Components &gt; Desktop Window Manager &gt; Window Frame Coloring |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Windows\DWM |
| Registry Value Name | DisallowColorizationColorChanges |
| ADMX File Name | DWM.admx |
