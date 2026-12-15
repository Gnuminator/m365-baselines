---
source: https://learn.microsoft.com/microsoftteams/external-meetings-skype-for-business-server-hybrid
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iTU+PPqB8pF1j7PAYUg2NumLIgE="
last_modified: Fri, 04 Dec 2026 08:58:52 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/external-meetings-skype-for-business-server-hybrid
sha256: 572795d7b42391114180ffab61c983a82f59f376446105a4f1d1a8bf0dbf09cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure external meetings and chat with Skype for Business Server - Microsoft Teams

If you're using Skype for Business Server by itself or in a hybrid configuration with Teams in Microsoft 365, you can configure chat and meetings with people in other Microsoft 365 organizations and chat and calling with Skype users.

Note

Chat with unmanaged Teams users (those not connected to an organization) is not supported for on-premises only organizations. To configure this for Teams in Microsoft 365, see [Manage external meetings and chat with people and organizations using Microsoft identities](trusted-organizations-external-meetings-chat).

## Configure external meetings and chat with other Microsoft 365 organizations

To allow chatting and meetings with other Microsoft 365 organizations, configure your Skype for Business Server environment as follows:

- Ensure federation is enabled in `CsAccessEdgeConfiguration`.
- Ensure federation for the user is enabled through `ExternalAccessPolicy` (either through the global policy, site policy, or user assigned policy).
- If you are not using open federation, ensure the target domain is listed in `AllowedDomains`.

If you are using Microsoft 365 with Skype for Business Server in a hybrid configuration, configure external meetings and chat in Microsoft 365 as described in [Manage external meetings and chat with people and organizations using Microsoft identities](trusted-organizations-external-meetings-chat). Note that organizations that you're communicating with must also trust your organization.

## Configure external chat and calling with Skype users

To allow chatting and calls with Skype users, configure your Skype for Business Server environment as follows:

- Ensure Skype is enabled as a federated partner.
- Ensure `EnablePublicCloudAccess=true` for the user through `ExternalAccessPolicy` (either via global policy, site policy, or user assigned policy).

If you are using Microsoft 365 with Skype for Business Server in a hybrid configuration, configure external chat and calling with Skype users in Microsoft 365 as described in [Manage external meetings and chat with people and organizations using Microsoft identities](/en-us/microsoftteams/trusted-organizations-external-meetings-chat#manage-chat-and-calls-with-skype-users).
