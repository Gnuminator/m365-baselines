---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-newsandinterests
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "be+q4ECgOT0OX93LDTrq3tZQ524="
last_modified: Fri, 04 Dec 2026 04:30:43 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-newsandinterests
sha256: d65d2bb30261dc95680e66555061db2efcb4388f5a91fc4b022933265724cb6a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# NewsAndInterests Policy CSP

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

## AllowNewsAndInterests

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/NewsAndInterests/AllowNewsAndInterests
```

This policy specifies whether the widgets feature is allowed on the device.

Widgets will be turned on by default unless you change this in your settings.

If you turned this feature on before, it will stay on automatically unless you turn it off.

This policy applies to the entire widgets experience, including content on the taskbar.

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

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowNewsAndInterests |
| Friendly Name | Allow widgets |
| Location | Computer Configuration |
| Path | Windows Components &gt; Widgets |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Dsh |
| Registry Value Name | AllowNewsAndInterests |
| ADMX File Name | NewsAndInterests.admx |

## DisableWidgetsBoard

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/Policy/Config/NewsAndInterests/DisableWidgetsBoard
```

This policy specifies whether to disable the Widgets Board experience.

- If you disable or don't configure this policy setting, you'll be able to invoke the Widgets Board and see its entry point on the taskbar. The Widgets Board experience can be managed in Widgets Settings whose entry-point is located on the Widgets Board.
- If you enable this policy setting, you won't be able to invoke the Widgets board and its entry point will no longer appear on the taskbar.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Enabled. |
| 1 | Disabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | DisableWidgetsBoard |
| Friendly Name | Disable Widgets Board |
| Location | Computer Configuration |
| Path | Windows Components &gt; Widgets |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Dsh |
| Registry Value Name | DisableWidgetsBoard |
| ADMX File Name | NewsAndInterests.admx |

## DisableWidgetsOnLockScreen

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/Policy/Config/NewsAndInterests/DisableWidgetsOnLockScreen
```

This policy specifies whether to disable the Widgets feature on the lock screen.

- If you disable or don't configure this policy setting, widgets will appear on the lock screen and can be managed in the Windows Settings app.
- If you enable this policy setting, widgets won't appear on the lock screen.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 0 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 (Default) | Enabled. |
| 1 | Disabled. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | DisableWidgetsOnLockScreen |
| Friendly Name | Disable Widgets On Lock Screen |
| Location | Computer Configuration |
| Path | Windows Components &gt; Widgets |
| Registry Key Name | SOFTWARE\Policies\Microsoft\Dsh |
| Registry Value Name | DisableWidgetsOnLockScreen |
| ADMX File Name | NewsAndInterests.admx |
