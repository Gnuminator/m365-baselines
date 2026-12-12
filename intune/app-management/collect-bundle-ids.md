---
source: https://learn.microsoft.com/intune/app-management/collect-bundle-ids
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "z9oR028+QdKik4K8AMFDFnragPo="
last_modified: Fri, 04 Dec 2026 08:23:20 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/collect-bundle-ids
sha256: 7d790a70193953a4fa04805bff60db9ba8ef099a1e7030240d5c8c279d26c957
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Get App Bundle ID - Microsoft Intune

When you add an app to Intune or use the built-in apps, the bundle ID of the app is also added. This bundle ID identifies the app, and you can use the bundle ID in your policies.

For example, you can use the bundle ID in an Intune device configuration profile to allow or block specific apps.

Applies to:

- Android
- iOS/iPadOS
- macOS
- Windows

This article lists the steps to get the app bundle IDs using the Intune admin center.

## Get the app bundle ID

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **All Apps**.
3. Select **Columns**.

    ![Screenshot that shows how to select the Columns option in All Apps in Microsoft Intune and the Intune admin center.](media/collect-bundle-ids/all-apps-column.png)
4. In the list, select **App identifier** &gt; **Apply**.

    ![Screenshot that shows how to select the App Bundle ID column in All Apps in Microsoft Intune and the Intune admin center.](media/collect-bundle-ids/columns-select-app-identifier.png)
5. The **App identifier** column shows the bundle ID of the app.
