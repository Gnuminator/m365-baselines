---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-touchinput
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zkYdrNeG4y1gQX+fP3zF8PSBEaE="
last_modified: Fri, 04 Dec 2026 05:47:53 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-touchinput
sha256: 190c7d89543570493dca76cbf80e1bd3d1463022543286829dac16afce15a252
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_TouchInput Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## PanningEverywhereOff\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_TouchInput/PanningEverywhereOff_1
```

Turn off Panning.

Turns off touch panning, which allows users pan inside windows by touch. On a compatible PC with a touch digitizer, by default users are able to scroll or pan inside a scrolling area by dragging up or down directly on the scrolling content.

- If you enable this setting, the user won't be able to pan windows by touch.
- If you disable this setting, the user can pan windows by touch.
- If you don't configure this setting, Touch Panning is on by default.

Note

Changes to this setting won't take effect until the user logs off.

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
| Name | PanningEverywhereOff\_1 |
| Friendly Name | Turn off Touch Panning |
| Location | User Configuration |
| Path | WindowsComponents &gt; Tablet PC &gt; Touch Input |
| Registry Key Name | SOFTWARE\Policies\Microsoft\TabletPC |
| Registry Value Name | TurnOffPanning |
| ADMX File Name | TouchInput.admx |

## PanningEverywhereOff\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_TouchInput/PanningEverywhereOff_2
```

Turn off Panning.

Turns off touch panning, which allows users pan inside windows by touch. On a compatible PC with a touch digitizer, by default users are able to scroll or pan inside a scrolling area by dragging up or down directly on the scrolling content.

- If you enable this setting, the user won't be able to pan windows by touch.
- If you disable this setting, the user can pan windows by touch.
- If you don't configure this setting, Touch Panning is on by default.

Note

Changes to this setting won't take effect until the user logs off.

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
| Name | PanningEverywhereOff\_2 |
| Friendly Name | Turn off Touch Panning |
| Location | Computer Configuration |
| Path | WindowsComponents &gt; Tablet PC &gt; Touch Input |
| Registry Key Name | SOFTWARE\Policies\Microsoft\TabletPC |
| Registry Value Name | TurnOffPanning |
| ADMX File Name | TouchInput.admx |

## TouchInputOff\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_TouchInput/TouchInputOff_1
```

Turn off Tablet PC touch input.

Turns off touch input, which allows the user to interact with their computer using their finger.

- If you enable this setting, the user won't be able to produce input with touch. They won't be able to use touch input or touch gestures such as tap and double tap, the touch pointer, and other touch-specific features.
- If you disable this setting, the user can produce input with touch, by using gestures, the touch pointer, and other-touch specific features.
- If you don't configure this setting, touch input is on by default.

Note

Changes to this setting won't take effect until the user logs off.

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
| Name | TouchInputOff\_1 |
| Friendly Name | Turn off Tablet PC touch input |
| Location | User Configuration |
| Path | WindowsComponents &gt; Tablet PC &gt; Touch Input |
| Registry Key Name | SOFTWARE\Policies\Microsoft\TabletPC |
| Registry Value Name | TurnOffTouchInput |
| ADMX File Name | TouchInput.admx |

## TouchInputOff\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_TouchInput/TouchInputOff_2
```

Turn off Tablet PC touch input.

Turns off touch input, which allows the user to interact with their computer using their finger.

- If you enable this setting, the user won't be able to produce input with touch. They won't be able to use touch input or touch gestures such as tap and double tap, the touch pointer, and other touch-specific features.
- If you disable this setting, the user can produce input with touch, by using gestures, the touch pointer, and other-touch specific features.
- If you don't configure this setting, touch input is on by default.

Note

Changes to this setting won't take effect until the user logs off.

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
| Name | TouchInputOff\_2 |
| Friendly Name | Turn off Tablet PC touch input |
| Location | Computer Configuration |
| Path | WindowsComponents &gt; Tablet PC &gt; Touch Input |
| Registry Key Name | SOFTWARE\Policies\Microsoft\TabletPC |
| Registry Value Name | TurnOffTouchInput |
| ADMX File Name | TouchInput.admx |
