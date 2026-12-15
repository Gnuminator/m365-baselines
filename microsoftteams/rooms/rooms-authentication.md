---
source: https://learn.microsoft.com/microsoftteams/rooms/rooms-authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "K244p+li6xAZ2TxzcdpeOrmwk7E="
last_modified: Fri, 04 Dec 2026 08:59:34 GMT
learn_updated_at: 2026-01-22T21:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/rooms-authentication
sha256: dd6c8b7701b9d8861d233a47969c53cd962636983502bb13b137093e404072d4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Authentication in Microsoft Teams Rooms on Windows - Microsoft Teams

Microsoft Teams Rooms on Windows shares authentication component with Teams desktop client and uses the same underlying authentication libraries to connect to Teams and other Microsoft 365 services. As such, Teams rooms requirements for authentication are based on Microsoft Teams requirements. Learn more about [Identity models and authentication for Microsoft Teams](/en-us/microsoftteams/identify-models-authentication).

However, Teams Rooms on Windows have some key differences compared to an end user personal computer where Teams desktop runs. These differences may impact authentication configurations for Teams rooms.

## Key differences from the Teams Desktop application

1. Microsoft Teams Rooms resource accounts are centrally managed by IT administrators in an organization. End users don't have ability to sign in / out of Teams Rooms devices.
2. Microsoft Teams Rooms use Microsoft Entra accounts that are configured with resources mailbox in Microsoft Exchange.
3. Microsoft Teams Rooms on Windows application run under least privileged local user that has been further locked down using Windows [Shell Launcher V2](/en-us/windows/iot/iot-enterprise/customize/shell-launcher) to remove Windows shell components (Start menu, taskbar, settings etc.), such that only Teams Rooms application is aware of resource account used to sign in to Microsoft Teams. This mechanism also prevents other applications to get account information from Windows Account Manager as Windows has no information about resource account used by Teams rooms application.
4. Authentication in Microsoft Teams Rooms on Windows doesn’t require any user intervention and doesn’t support user interactive second-factor authentication. The modern authentication mechanism uses the [resource owner password credentials](/en-us/azure/active-directory/develop/v2-oauth-ropc) (ROPC) authorization grant type in OAuth 2.0.

It’s important to note that Microsoft Teams Rooms resource accounts shouldn't be configured to use user interactive multifactor authentication (MFA), smart card authentication, or client certificate-based authentication. Leverage other secondary factors to secure the Teams Rooms resource accounts such as: compliant device & known network location.

## Conditional Access Considerations

Teams Rooms resource account access to Microsoft 365 service can be limited using Conditional Access policies. Since Windows has no knowledge of resource account that is used by Teams room application, to apply device-level conditional access policies, you must enroll Teams Rooms on Windows devices with Microsoft Intune. Learn more about [Enrolling Microsoft Teams Rooms on Windows devices with Intune](https://techcommunity.microsoft.com/t5/intune-customer-success/enrolling-microsoft-teams-rooms-on-windows-devices-with/ba-p/3246986). When the device is enrolled in Intune, the Teams Rooms application uses Windows enrolled account using Web access management (WAM) to send device compliance status for conditional access evaluation. To learn more about Conditional Access and Intune compliance policies, see [Conditional Access and Intune compliance for Microsoft Teams Rooms](/en-us/microsoftteams/rooms/conditional-access-and-compliance-for-devices) and [Supported Conditional Access and Intune device compliance policies for Microsoft Teams Rooms](/en-us/microsoftteams/rooms/supported-ca-and-compliance-policies?tabs=mtr-w)
