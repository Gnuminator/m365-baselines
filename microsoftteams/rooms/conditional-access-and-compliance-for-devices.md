---
source: https://learn.microsoft.com/microsoftteams/rooms/conditional-access-and-compliance-for-devices
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ukbx2Igs1fRhCVzfNq90oPeoFDY="
last_modified: Fri, 04 Dec 2026 08:59:29 GMT
learn_updated_at: 2026-10-19T20:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/conditional-access-and-compliance-for-devices
sha256: 162b727ae464f60a4eaed3329d007f861e8220af2a64cb2e42d00979dca72d13
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Conditional Access and compliance best practices for Microsoft Teams Rooms - Microsoft Teams

This article provides requirements and best practices for Conditional Access and Intune device compliance policies for Microsoft Teams Rooms on Windows, Teams Rooms on Android, and Teams panel devices.

Note

To use this feature with a Teams Rooms device, you need to assign a Microsoft Teams Rooms Pro license to the device. For more information, see [Microsoft Teams Rooms licenses](rooms-licensing).

## Requirements

- Teams Rooms resource accounts created, for more information, see [Create resource accounts for rooms and shared Teams devices](create-resource-account).
- A Microsoft Entra ID P1 Service Plan is required to use Conditional Access which is included in the Microsoft Teams Rooms Pro and Shared Device licenses.

## Teams Rooms Conditional Access best practices

Conditional Access policies can secure the sign in process on devices that are in shared spaces. For an overview of Conditional Access in Microsoft Entra ID, see [What is Conditional Access in Microsoft Entra ID?](/en-us/azure/active-directory/conditional-access/overview).

When using Conditional Access to secure Teams Rooms, consider the following best practices:

- Include all Microsoft 365 room resources accounts associated with Teams Rooms in one Microsoft Entra ID user group.
- Use a naming standard for all Teams Rooms resource accounts. For example, the account names 'mtr-room1@contoso.com' and 'mtr-room2@contoso.com' both start with the prefix 'mtr-'. When account names are standardized, you can use dynamic groups in Microsoft Entra ID to automatically apply Conditional Access policies to all of these accounts at once. For more information on dynamic groups, see [Rules for dynamically populated groups membership](/en-us/azure/active-directory/enterprise-users/groups-dynamic-membership).
- Exclude your Teams Rooms resource accounts from all existing Conditional Access policies and create a new policy specific to the resource accounts.
- Don't require user interactive multifactor authentication (MFA). User interactive MFA isn't supported for Teams Rooms resource accounts since the resource accounts don't have a second device to approve the MFA request. Alternative methods to achieve multifactor authentication for userless devices should be used which satisfy at least two of these factors: something you are, something you know, and something you have.
- Teams device resource accounts should be excluded from any policies requiring action to be taken during the sign in flow such as user interactive MFA or adding authentication methods with self-service password reset, the prompt for registration isn't supported on Teams devices and will block sign in.
- For end-user personal accounts signing into a Teams device, ensure that the other authentication methods are configured on a workstation or mobile device prior to attempting sign in on a Teams device.
- For Teams Android devices, the manufacturer name and device model are passed to conditional access within the **Display Name** field at initial login. This can be used to filter and allow or deny sign in for specific device makes and models.

For a list of supported Conditional Access assignments for Teams Rooms, see [Supported Conditional Access policies](supported-ca-and-compliance-policies#supported-conditional-access-policies).

### Example Conditional Access policy

In this example, the Conditional Access policy works as follows:

1. The account signing in must be a member of a specific user group, in this example, the "Shared devices" group.
2. The account signing in must only be trying to access specific resources (required resources can be found here: [Supported Conditional Access policies](/en-us/microsoftteams/rooms/supported-ca-and-compliance-policies)). Attempts to sign into any other client app are rejected.
3. The authentication method must be modern authentication. Legacy authentication mechanisms should be blocked.
4. The resource account must be signing in on the Windows or Android device platform.
5. The resource account must also sign in from a known, trusted location.
6. The resource account must be signing in from a compliant device.

If these conditions are met successfully, and the device has the correct username and password, then the resource account signs into Teams.

## Intune compliance for Teams Rooms

Compliance requirements are defined rules that devices must meet to be marked as compliant, such as minimum operating system version. Device compliance can be used as a condition in conditional access before the resource account can sign in.

For a list of supported Intune compliance policies for Teams Rooms, see [Supported device compliance policies](supported-ca-and-compliance-policies#supported-device-compliance-policies).

### Example Intune compliance policy for Teams Rooms on Windows

1. Require that a firewall is running on Teams Rooms on Windows.
2. Require a minimum operating system version.
3. Require that Microsoft Defender is running on Teams Rooms.

This compliance policy should be assigned to the Teams Rooms devices and the Teams Rooms resource accounts. If the device doesn't meet these requirements, it will be marked non-compliant.

### Example Intune compliance policy for Teams Rooms on Android and Teams panels

1. Minimum operating system version is greater than Android 10.
2. Block rooted devices.
3. Require encryption of data storage on device

This compliance policy should be assigned to the Teams Rooms devices and the Teams Rooms resource accounts. If the device doesn't meet these requirements, it will be marked non-compliant.
