---
source: https://learn.microsoft.com/microsoftteams/teams-outlook-email-integration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "YdjALS+eHCbf3MzdXlDcQSHUqLE="
last_modified: Wed, 09 Dec 2026 19:30:35 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-outlook-email-integration
sha256: 1959da994ecb1fa1d1f0522a33a998be7c62ac58b80b4ad7d86c1189aa00d7f8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage actionable activity emails - Microsoft Teams

Actionable activity emails are enabled by default and notify users in your organization of missed conversations on Microsoft Teams.

A missed activity email shows the latest replies to a conversation, including messages sent after the missed message. This feature lets users reply directly from Outlook by selecting **Reply**.

## Disable actionability in missed activity emails

While this feature is set to enable by default, you can turn off actionability in activity emails across your organization by running the following command:

```Powershell
Set-OrganizationConfig -SmtpActionableMessagesEnabled $false
```

Once the feature is disabled, the **Reply** option is replaced by **Reply in Teams** making the missed activity emails no longer considered actionable. Users will no longer be able to respond directly from Outlook and are directed to continue the conversation on Teams.

Note

This feature isn't supported in Outlook for Mac or some older versions of Outlook for Windows. For more information, see [Actionable messages in Outlook and Office 365 Groups](/en-us/outlook/actionable-messages/).
