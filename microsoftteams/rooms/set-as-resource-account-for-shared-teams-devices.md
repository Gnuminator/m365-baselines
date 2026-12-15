---
source: https://learn.microsoft.com/microsoftteams/rooms/set-as-resource-account-for-shared-teams-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "KNqosapS01HA2dHU1HpxHFXKvKI="
last_modified: Fri, 04 Dec 2026 08:59:36 GMT
learn_updated_at: 2026-11-25T18:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/set-as-resource-account-for-shared-teams-devices
sha256: 6ec7e816cee30b91b61c1593311562b01d2c8c156a71d120efa46a1fdad33a1a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set as a Resource Accounts for Shared Devices in Teams Rooms Pro Management - Microsoft Teams

## Overview

Organizations commonly deploy shared Teams devices (Teams Rooms, Teams panels, and Teams phones) in meeting rooms, collaboration spaces, and common areas using accounts that are not tied to a single individual. These devices are deployed using Teams [resource accounts](/en-us/microsoftteams/rooms/create-resource-account) dedicated to the device which appear as user accounts within Entra ID. The "Set as Resource" capability within the Pro Management Portal enables IT administrators to specify that these accounts are dedicated to Teams Devices by marking them as a resource which sets an attribute in Entra ID on these accounts. Marking shared device accounts as a resource helps strengthen security, improve governance alignment, and reduce unintended access to Microsoft 365 resources that are intended for individual users.

## Key Benefits

Shared device accounts are fundamentally different from personal user accounts as they exist to support room experiences and shared collaboration scenarios not personal productivity workflows. By marking shared device accounts as Resource Accounts, organizations can use this to strengthen their security posture. This feature is part of [baseline security mode](/en-us/microsoft-365/baseline-security-mode/baseline-security-mode-settings) in Microsoft 365. Key benefits include:

- Microsoft 365 services are able to differentiate resource accounts from standard user accounts, enabling more secure, consistent, and resource aware behaviors across the ecosystem
- Removes resource accounts from meeting chats after the call ends
- Removes access to shared files and recordings
- Align shared device identities with Microsoft 365 governance and compliance models
- Prepare for future platform capabilities that enforce resource-specific access policies

Note

To restrict file and recording access, the `-RestrictResourceAccountAccess` parameter must be configured as `true` in SharePoint Online. See [Set-SPOTenant](/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-spotenant#-restrictresourceaccountaccess) for more details.

## How it Works & Recommendations

When an administrator marks an account as a Resource Account in PMP:

1. PMP updates the Entra ID account using Microsoft service APIs setting `isResourceAccount` to true.
2. The account is identified as a shared resource account within supported Microsoft 365 services
3. Shared device scenarios receive resource aware security handling
4. No user interaction is required on the Teams Rooms device as the operation is designed to be silent and non-disruptive for end users

Microsoft recommends:

- Using Resource Accounts for all Teams Rooms and shared collaboration devices
- Avoiding personal user accounts for shared meeting spaces
- Regularly reviewing shared device account inventory in PMP
- Applying governance and lifecycle management policies consistently across shared endpoints

Tip

**Set as a Resource** is configured automatically as part of the transition to [password-less resource accounts](/en-us/microsoftteams/rooms/passwordlessentraresourceaccounts). The steps in this guide allow you to configure **Set as a Resource** without transitioning to password-less if desired.

## Set a Resource Account as a Resource

1. Sign in to the [Teams Rooms Pro Management Portal](/en-us/microsoftteams/rooms/enrolling-mtrp-managed-service) using an account with [Teams Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#teams-administrator) privileges.
2. Select **Planning** &gt; **Resource Accounts** in the left navigation.
3. Select one or more shared device accounts
4. Select **Set as Resource**
5. Review the confirmation information
6. Select **Confirm**
7. PMP processes the request in the background
8. After the operation completes successfully, the account is marked as **Yes** in the Resource column.

## View Resource Account Status

The Resource Accounts page includes a **Resource** status column.

- Yes: The account is marked as a Resource Account and secured for shared-device usage
- No: The account has not yet been secured as a Resource Account

## Frequently Asked Questions

**What attribute is configured on Entra ID accounts when this is configured?**

>
> The `isResourceAccount` attribute in Entra ID is set to true during this process.

**How can I validate this configuration across my organization?**

>
> The easiest method is by viewing the **Resource** status column within the **Planning** &gt; **Resource Accounts** page within the Pro Management Portal. However, it can also be viewed using Microsoft Graph by checking resource account object for the `isResourceAccount` attribute value, view the [user resource type - Microsoft Graph](/en-us/graph/api/resources/user) documentation for more information.
