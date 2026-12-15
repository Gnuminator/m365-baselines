---
source: https://learn.microsoft.com/microsoftteams/direct-routing-configure
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jizSkpZpOnsp34eZL66VoULu4ho="
last_modified: Fri, 04 Dec 2026 03:15:12 GMT
learn_updated_at: 2026-03-17T14:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/direct-routing-configure
sha256: 95d295debd0db3075cb4f06288682398c2f6db9c7705796eef7fa9293959dbff
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Direct Routing - Microsoft Teams

Direct Routing lets you connect your on-premises telephony infrastructure to Microsoft Teams Phone. This article lists the high-level steps required to connect a supported on-premises Session Border Controller (SBC) to Direct Routing, and to configure Teams users to use Direct Routing to connect to the Public Switched Telephone Network (PSTN). This article links to associated articles for details.

For information about whether Direct Routing is the right solution for your organization, see [PSTN connectivity options](pstn-connectivity). For information about prerequisites and planning your deployment, see [Plan Direct Routing](direct-routing-plan).

To complete the steps explained in this article, administrators need some familiarity with PowerShell cmdlets. For more information about using PowerShell, see [Set up your computer for Windows PowerShell](/en-us/SkypeForBusiness/set-up-your-computer-for-windows-powershell/set-up-your-computer-for-windows-powershell).

Before you perform the steps in these articles, Microsoft recommends that you confirm that your SBC has already been configured as recommended by your SBC vendor. For a complete list of supported SBCs, see [Session Border Controllers certified for Direct Routing](direct-routing-border-controllers).

To configure Teams Phone and enable users to use Direct Routing, follow these steps:

- **Step 1.** [Connect the SBC with Teams Phone and validate the connection](direct-routing-connect-the-sbc)
- **Step 2.** [Enable users for Direct Routing, voice, and voicemail](direct-routing-enable-users)
- **Step 3.** [Configure call routing](direct-routing-voice-routing)
- **Step 4.** [Translate numbers to an alternate format](direct-routing-translate-numbers)

If you're configuring an SBC for multiple tenants, you'll also want to read [Configure an SBC for multiple tenants](direct-routing-sbc-multiple-tenants).

## Support Boundaries

Microsoft supports Teams Phone with Direct Routing only when used with certified devices. If there are issues, you must contact your SBC vendor's customer support first. If needed, the SBC vendor will escalate the issue to Microsoft through internal channels. Microsoft reserves the right to reject support cases where a noncertified device is connected to Teams Phone through Direct Routing. If Microsoft determines that a customer's Direct Routing issue is with a vendor's SBC device, the customer will need to re-engage the SBC vendor for support.
