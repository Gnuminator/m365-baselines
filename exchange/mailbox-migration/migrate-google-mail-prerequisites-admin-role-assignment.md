---
source: https://learn.microsoft.com/exchange/mailbox-migration/migrate-google-mail-prerequisites-admin-role-assignment
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "PyoLHnxRdk8ebe46RQuksyZP7Co="
last_modified: Sat, 05 Dec 2026 03:53:11 GMT
learn_updated_at: 2026-09-25T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/mailbox-migration/migrate-google-mail-prerequisites-admin-role-assignment
sha256: 1a7d09c7c91203d0240c1116cc94b552d2d8a4561fba412b8a57892e81414758
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisite Step 4 - Verify Google migration administrator role assignments

Note

This is the fourth and final required before migrating Google mail to Microsoft 365. Complete Steps 1-3 before continuing.

- [Step 1 - Create a subdomain in Google Workspace to route mail to Microsoft 365](migrate-google-mail-prerequisite-create-mail-routing-subdomain-m365)
- [Step 2 - Create a subdomain to route mail to Google Workspace](migrate-google-mail-prerequisite-create-mail-routing-subdomain-google-domain)
- [Step 3 - Provision mail users to migrate from Google Workspace to Microsoft 365](migrate-google-mail-prerequisite-provision-m365-users)

Check out our video on Google mail migration prerequisites:

## Assign roles to your Google migration administrator

Your Google migration administrator must be assigned the "Project Creator" role and "Service Accounts Creator" roles before performing mail migration from Google Workspace to Microsoft 365.

1. Sign into your [Google admin console](https://console.cloud.google.com/cloud-resource-manager) with your administrator credentials.
2. Navigate to **Manage Resources**.
3. Select your organization from the **Resources** list.
4. The **INFO PANEL** appears. Select **ADD PRINCIPAL**.
5. Enter the email address of the Google migration administrator in the **New principals** field.
6. In the **Select a role** drop-down, select **Resource Manager** and then select **Project Creator**.
7. Select **+ ADD ANOTHER ROLE**. Select **Service Accounts** from the drop-down and then select **Create Service Accounts**.

Now you're ready to perform your mail migration from Google Workspace to Microsoft 365.
