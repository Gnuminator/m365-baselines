---
source: https://learn.microsoft.com/sharepoint/user-external-sharing-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "EiPHj1m9loYrGSy6ldctlOxrepo="
last_modified: Fri, 04 Dec 2026 06:38:15 GMT
learn_updated_at: 2026-05-07T18:06:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/user-external-sharing-settings
sha256: fcecc7ab78b0dbd51729e42ad19c34d89d87cad85377d78e592a237e9f240842
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change the external sharing setting for a user's OneDrive - SharePoint in Microsoft 365

After you set the organization-wide sharing settings for Microsoft SharePoint and Microsoft OneDrive, you can further restrict the external sharing for a specific OneDrive user.

Tip

Instead of changing the external sharing setting for an individual user's OneDrive, consider blocking external sharing of sensitive information by using [Microsoft Purview data loss prevention](/en-us/purview/dlp-learn-about-dlp).

## How do I change the external sharing setting?

1. Sign in to https://admin.microsoft.com.
2. In the left pane, select **Users** &gt; **Active users**.
3. Select the user.
4. Select the **OneDrive** tab. Under **Sharing**, select **Manage external sharing**.
5. Select a new external sharing level, and then select **Save**.

## How do I change the external sharing setting by using PowerShell?

You can also change the external sharing setting for a specific OneDrive user by using PowerShell. Use the [Set-SPOSite](/en-us/powershell/module/sharepoint-online/set-sposite) cmdlet with the `-SharingCapability` parameter.
