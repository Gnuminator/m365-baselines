---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-universalappuninstall
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cE14XhE4iJomFRtfmgRb12t23Xk="
last_modified: Fri, 04 Dec 2026 05:42:19 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-universalappuninstall
sha256: e9cb727abd7521bcd2e646ab7d347628c95c151b21a60afcd3959a5ecd2b6356
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# UniversalAppUninstall

Use UniversalAppUninstall settings to uninstall or remove Windows apps.

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| RemoveProvisionedApp | ✅ |  |  |  |
| Uninstall | ✅ | ✅ |  | ✅ |

## RemoveProvisionedApp

Universal apps can be *provisioned*. Provisioned means that they're available on the device for installation in user context. When a user runs the provisioned app, the app is then installed for that user.

Use **RemoveProvisionedApp** to remove app packages that are available on the device. Any instances of the app that have already been installed by a user aren't uninstalled. To uninstall provisioned apps that have been installed by a user, use the Uninstall setting.

1. Enter the PackageFamilyName for the app package, and then select **Add**.
2. Select the PackageFamilyName in the Available Customizations pane, and then select **RemoveProvisionedApp**.

## Uninstall

Use **Uninstall** to remove provisioned apps that have been installed by a user.

1. Enter the PackageFamilyName for the app package, and then select **Add**.
2. Select the PackageFamilyName in the Available Customizations pane, and then select **Uninstall**.
