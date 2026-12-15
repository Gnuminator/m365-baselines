---
source: https://learn.microsoft.com/sharepoint/set-retention
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cyT9k5HE+gN4ZcGFyMrOTGaZmEc="
last_modified: Fri, 04 Dec 2026 19:28:11 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/set-retention
sha256: 29fb1ebadbd740c96090d67d842672a86114305e0ff7aab39bbd78ad7e0af73b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set the OneDrive retention for deleted users - SharePoint in Microsoft 365

If a user's Microsoft 365 account is deleted, their OneDrive files are preserved for a period of time. You can set this time period.

## Set the retention time for OneDrive accounts

1. Go to [**Settings** in the new SharePoint admin center](https://go.microsoft.com/fwlink/?linkid=2185072), and sign in with an account that has [admin permissions](/en-us/sharepoint/sharepoint-admin-role) for your organization.

    Note

    If you have Office 365 operated by 21Vianet (China), [sign in to the Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=850627), then browse to the SharePoint admin center and open the Sharing page.
2. Select the **Retention** setting.

    ![Retention setting in the SharePoint admin center](sharepointonline/media/sp-retention.png)
3. Enter a value from 30 through 3650 in the **Days to retain files a deleted user's OneDrive** box.

    The setting is activated for the next user that is deleted as well as any users that are in the process of being deleted. The count begins as soon as the user account was deleted in the Microsoft 365 admin center, even though the deletion process takes time.
4. Select **Save**.
