---
source: https://learn.microsoft.com/intune/app-management/deployment/add-company-portal-autopilot
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "WxHVDokB8TJgrlO6+lmZEoxLMd0="
last_modified: Fri, 04 Dec 2026 08:44:28 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/deployment/add-company-portal-autopilot
sha256: 01df396a00f6fa696b2c252b401821e5c1115fe1531b5138e6cfe1d884bde6c4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add and assign the Windows Company Portal app for Intune managed devices - Microsoft Intune

To manage devices and install apps, your users can optionally use the Company Portal app. You can assign the Windows Company Portal app directly from Intune using [Microsoft Store app (new)](add-microsoft-store) apps.

## Prerequisites

You can choose to install the **Company Portal** app using the steps below. The Company Portal app will be installed in device context (also known as system-context) when assigned to the Windows Autopilot group and will be installed on the device before the user logs in.

## Create and Assign the Company Portal app

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) with your admin account.
2. Select **Apps** &gt; **All Apps** &gt; **Create**.
3. In **Select app type** pane, select **Microsoft Store app (new)** under the **Store app** section.
4. Choose **Select** at the bottom of the page to begin creating an app from the Microsoft Store.
5. Select **Search the Microsoft Store app (new)**.
6. Enter the text **Company Portal**, select **Company Portal**, then choose **Select** at the bottom of the page.
7. Change **Install behavior** to **System**, then select **Next**.
8. Select scope tags as necessary, then select **Next**.
9. To [Assign](assign-groups) the Company Portal app as a required app to your selected device groups, select &gt; **Add Group** (below **Required**) and then select a device group to assign the app. After you've created all the necessary assignments, select **Next**.
10. Review your settings and select **Create**.
