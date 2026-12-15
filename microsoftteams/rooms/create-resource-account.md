---
source: https://learn.microsoft.com/microsoftteams/rooms/create-resource-account
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VwB6KbkJrdPTmL6aAeoQzDJOfWY="
last_modified: Fri, 11 Dec 2026 21:16:24 GMT
learn_updated_at: 2026-12-05T00:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/rooms/create-resource-account
sha256: 7da304b220245272f764cfd5cc4a106c2ad36c7c5f0403bfb1128496a7a39df8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to create and configure resource accounts for Teams Rooms and panels - Microsoft Teams

This article provides steps to create resource accounts for shared spaces and devices, and it includes steps to configure resource accounts for Microsoft Teams Rooms on Windows, Teams Rooms on Android, & Teams panels.

Microsoft 365 resource accounts are mailbox and Teams accounts that are dedicated to specific resources, such as a room or projector. These resource accounts can automatically respond to meeting invites using rules you define when they're created. For example, if you have a common resource such as a conference room, you can set up a resource account for that conference room which automatically accepts or declines meeting invites depending on its calendar availability.

Every resource account is unique to a single Microsoft Teams Rooms installation or Teams device implementation.

Important

Microsoft 365 resource accounts used for Teams devices aren't the same as Teams resource accounts. Teams resource accounts can be used with call queues and auto attendants to accept phone calls from external phone numbers. Microsoft 365 resource accounts are tied to an Exchange Online mailbox and enable booking of shared resources, such as rooms, projectors, and so on.

If you want to know more about Teams resource accounts, see [Manage resources accounts in Microsoft Teams](../manage-resource-accounts).

Note

If using Microsoft Teams panels, the same Teams Rooms resource account signs in to the Teams Rooms device and any associated Teams panels.

## Plan the resource account

Before creating the account, record the room or space that it represents and the deployment settings that downstream teams need.

- Create a unique resource account for each Teams Rooms installation or device implementation.
- Choose a naming convention, usage location, Teams Rooms license, mailbox and booking behavior, time zone, calling requirement, and required group assignments.
- Decide whether a Teams panel associated with the room will use the same room resource account.
- Identify the groups used for deployment, management, enrollment, compliance, and Conditional Access, but apply only policies supported by the target platform.

## Before you begin

### Requirements

You may need one or more roles to create, license, and configure resource accounts.

| Environment | Required Roles |
| --- | --- |
| Microsoft Entra ID | Global admin or User admin |
| On-premises Active Directory | Active Directory Enterprise Admins, Domain Admins, or have delegated rights to create users |
| Exchange Online | Global Administrator or Exchange Administrator |
| Exchange Server | Exchange Organization Management or Recipient Management |
| Licensing | Global admin or Billing admin |
| Teams | Global admin or Teams admin |

Important

Microsoft recommends that you use roles with the fewest permissions. Using lower permissioned accounts helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

## Get the right license

In the next step, you'll create a resource account for each your Teams Rooms device. Before you do that, you need to purchase licenses, each resource account you want to associate with a Teams Rooms device needs a Teams Rooms license.

Follow these steps to purchase a Teams Rooms Basic or Teams Rooms Pro license that you can assign to a resource account in a later step. For a comparison between the Teams Rooms Basic and Teams Rooms Pro licenses, see [Teams Meeting Rooms Licenses](rooms-licensing).

1. Go to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) and log in with an account that has license admin permissions.
2. In the admin center, go to the **Billing** &gt; [Purchase services](https://go.microsoft.com/fwlink/p/?linkid=868433) page.
3. On the **Purchase services** page, type in **Teams Rooms** in the search box and press enter.
4. Select **Details** under either **Teams Rooms Basic** or **Teams Rooms Pro**.
5. Select the number of licenses you want to purchase in **Select license quantity**.
6. Select how often you want to be billed under **Select billing frequency** and then click **Buy**.

## Create resource account & assign the license

Note

Teams has two distinct resource account types, those for Teams devices and those to support call queues and auto attendants.

Resource accounts used for shared space devices with a Teams Room or Teams phone are created similarly to standard user accounts but with a different licensing and [security posture](/en-us/microsoftteams/rooms/conditional-access-and-compliance-for-devices) compared to a user identity.

For information on resource accounts for Phone System call queues and auto attendants: [Click Here](/en-us/microsoftteams/manage-resource-accounts)

Tip

We recommend that you create all resource accounts as cloud only using Microsoft Entra ID and Exchange Online. If using Exchange on-premise, you must be in hybrid for the Teams Rooms device to read the calendar.

Each Microsoft Teams Rooms device needs its own resource account. The Teams Rooms device uses the resource account to log into Microsoft 365 and it's what users in your organization invite in Exchange to book the room.

Tip

When naming your resource accounts, we recommend using a standard naming convention to the beginning of the e-mail address. This will help with creating dynamic groups to ease management. For example, you could use "mtr-" for all resource accounts that will be associated with Microsoft Teams Rooms.

Create a resource account using a method from one of the following tabs:

# [In Microsoft 365 admin center](#tab/m365-admin-center)
Use the following guided procedure to create a resource account, configure its sign-in credentials, and assign a Microsoft Teams Rooms license.

##### Step 1: Open Rooms & equipment

1. Sign in to the Microsoft 365 admin center with administrative credentials for your Microsoft 365 tenant.
2. In the left navigation pane, select **Show all** if the complete navigation menu isn't displayed.
3. Select **Resources**, and then select **Rooms & equipment**.

- **Complete:** The **Rooms & equipment** page appears and **Add resource** is available.

##### Step 2: Add the room resource

1. On the **Rooms & equipment** page, select **Add resource**.
2. Enter a recognizable room name, email address, and capacity.
3. Select **Save**.

Important

For a Teams Rooms resource account, the account's user principal name must match its SMTP email address.

- **Complete:** The new room appears on the **Rooms & equipment** page.

##### Step 3: Review the booking options

By default, a newly created room resource allows recurring meetings, automatically accepts eligible meeting requests, declines meetings outside the configured limits, uses a 180-day booking window, and allows a maximum meeting duration of 24 hours.

1. Select the newly created room resource.
2. Under **Booking options**, select **Edit**.
3. Review the available booking settings and make any required changes.
4. Select **Save**.

You can also review these settings immediately after creating the resource by selecting **Edit booking options** before closing the resource-creation pane.

- **Complete:** The room's booking options match the intended scheduling behavior for the physical space.

##### Step 4: Open the room account

1. In the Microsoft 365 admin center, select **Users**, and then select **Active users**.
2. Search for the room resource account you created.
3. Select the account to open its properties pane.

- **Complete:** The room resource account properties appear.

##### Step 5: Set the room account password

1. In the room account properties pane, select **Reset password**.
2. Create a password or allow the Microsoft 365 admin center to generate one.
3. Clear **Require this user to change their password when they first sign in**.
4. Select **Reset password**.
5. Store the password using your organization's approved credential-management process.

Important

Requiring a password change during the first sign-in causes sign-in problems on Teams Rooms devices. The resource account must be able to sign in without an interactive password-change prompt.

- **Complete:** The account has a known password and doesn't require a password change during its first sign-in.

##### Step 6: Assign the Teams Rooms license

1. In the room account properties pane, select **Licenses and apps**.
2. Confirm that the correct **Usage location** is assigned to the account.
3. Select **Microsoft Teams Rooms Basic** or **Microsoft Teams Rooms Pro**.
4. Select **Save changes**.

- **Complete:** The selected Teams Rooms license appears as assigned to the resource account.

##### Step 7: Confirm the account configuration

- The account represents the correct physical room.
- The display name and email address follow your naming convention.
- The user principal name matches the SMTP email address.
- The correct usage location and Teams Rooms license are assigned.
- The password is securely recorded and doesn't require a change at first sign-in.
- The account is assigned to the required deployment and management groups.

##### Next steps

After creating and licensing the resource account, configure its Exchange mailbox properties and time zone, turn off password expiration, apply the approved security configuration, and validate the account before using it to sign in to the Teams Rooms device.

# [With Exchange Online PowerShell](#tab/exchange-online)
1. Connect to [Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell).

    ```PowerShell
    Connect-ExchangeOnline
    ```
2. Room mailboxes don't have accounts associated by default. Add an account when you create a room mailbox so it can authenticate with Microsoft Teams.

    If you're creating a new resource mailbox:

    ```PowerShell
    New-Mailbox -MicrosoftOnlineServicesID <Office365 ID> -Name <String> -Alias <string> -Room -EnableRoomMailboxAccount $true  -RoomMailboxPassword (ConvertTo-SecureString -String '<Password>' -AsPlainText -Force)
    ```

    This example creates a new room mailbox with the following settings:

    - Account: ConferenceRoom01@contoso.com
    - Name: ConferenceRoom01
    - Alias: ConferenceRoom01
    - Account password:

    ```PowerShell
    New-Mailbox -MicrosoftOnlineServicesID ConferenceRoom01@contoso.com -Name "ConferenceRoom01" -Alias ConferenceRoom01 -Room -EnableRoomMailboxAccount $true  -RoomMailboxPassword (ConvertTo-SecureString -String 'P@$$W0rd5959' -AsPlainText -Force)
    ```
3. To assign the Teams Rooms license, purchased in the earlier step, sign in to the Microsoft 365 admin center with administrative credentials for your Microsoft 365 tenant.
4. Go to **Users** &gt; **Active users**, and select the room you created to open the properties panel. In the panel, select **Licenses and apps**.
5. Check the box next to **Microsoft Teams Rooms Pro** or **Microsoft Teams Rooms Basic**, and select **Save changes**

# [With Exchange Server](#tab/exchange-server)
1. Connect to Exchange Management Shell. [Open the Exchange Management Shell](/en-us/powershell/exchange/exchange-server/open-the-exchange-management-shell) or [connect to your Exchange server using remote PowerShell](/en-us/powershell/exchange/exchange-server/connect-to-exchange-servers-using-remote-powershell).
2. To create a new room mailbox:

    ```PowerShell
    New-Mailbox -UserPrincipalName <UPN> -Name <String> -Alias <String> -Room -EnableRoomMailboxAccount $true -RoomMailboxPassword (ConvertTo-SecureString -String '<Password>' -AsPlainText -Force)
    ```

    This example creates a new room mailbox with the following settings:

    - Account: ConferenceRoom01@contoso.com
    - Name: ConferenceRoom01
    - Alias: ConferenceRoom01
    - Account password:

    ```PowerShell
    New-Mailbox -UserPrincipalName ConferenceRoom01@contoso.com -Name "ConferenceRoom01" -Alias ConferenceRoom01 -Room -EnableRoomMailboxAccount $true -RoomMailboxPassword (ConvertTo-SecureString -String 'P@$$W0rd5959' -AsPlainText -Force)
    ```
3. To assign the Teams Rooms license, purchased in the earlier step, sign in to the Microsoft 365 admin center with administrative credentials for your Microsoft 365 tenant.
4. Go to **Users** &gt; **Active users**, and select the room you created to open the properties panel. In the panel, select **Licenses and apps**.
5. Check the box next to **Microsoft Teams Rooms Pro** or **Microsoft Teams Rooms Basic**, and select **Save changes**

Important

You must be in operating in an Exchange hybrid configuration for a Teams Rooms device to access the Exchange calendar. In hybrid, you'll also need to add an email address for your on-premises domain account. For more information, see [sync on-premises and Office 365 user accounts directories](https://support.microsoft.com/topic/how-to-use-smtp-matching-to-match-on-premises-user-accounts-to-office-365-user-accounts-for-directory-synchronization-75673b94-e1b8-8a9e-c413-ee5a2a1a6a78).

# [Modify an existing Exchange room mailbox](#tab/existing-account)
To modify an existing room mailbox to become a resource account, use the following syntax:

```PowerShell
Set-Mailbox -Identity <RoomMailboxIdentity> -EnableRoomMailboxAccount $true -RoomMailboxPassword (ConvertTo-SecureString -String '<Password>' -AsPlainText -Force)
```

This example enables the account for the existing room mailbox that has the alias value ConferenceRoom02.

```PowerShell
Set-Mailbox -Identity ConferenceRoom02 -EnableRoomMailboxAccount $true -RoomMailboxPassword (ConvertTo-SecureString -String '9898P@$$W0rd' -AsPlainText -Force)
```

For detailed syntax and parameter information, see [New-Mailbox](/en-us/powershell/module/exchange/mailboxes/new-mailbox) and [Set-Mailbox](/en-us/powershell/module/exchange/mailboxes/set-mailbox).

1. To assign the Teams Rooms license, purchased in the earlier step, sign in to the Microsoft 365 admin center with administrative credentials for your Microsoft 365 tenant.
2. Go to **Users** &gt; **Active users**, and select the room you created to open the properties panel. In the panel, select **Licenses and apps**.
3. Check the box next to **Microsoft Teams Rooms Pro** or **Microsoft Teams Rooms Basic**, and select **Save changes**

Important

You must be in operating in an Exchange hybrid configuration for a Teams Rooms device to access the Exchange calendar. In hybrid, you'll also need to add an email address for your on-premises domain account. For more information, see [Sync on-premises and Office 365 user accounts directories](https://support.microsoft.com/topic/how-to-use-smtp-matching-to-match-on-premises-user-accounts-to-office-365-user-accounts-for-directory-synchronization-75673b94-e1b8-8a9e-c413-ee5a2a1a6a78).

---

Important

- The default time zone for resource accounts is Pacific Standard Time. You must change the time zone setting of the resource account to match the time zone where the physical resource is located. Go to [Time zone settings are incorrect or missing for multiple mailboxes in Microsoft 365](/en-us/exchange/troubleshoot/user-and-shared-mailboxes/incorrect-missing-time-zone-settings) for more information on changing the time zone of resource accounts.
- If you're creating resource accounts for Teams Rooms, the resource account's UPN must match the SMTP address of the resource account.

### Security handoff

Protect room resource accounts with a device-specific Conditional Access design rather than controls that require interactive user action. Exclude the accounts from policies that require user-interactive MFA or registration prompts, and validate that the room can satisfy every selected control.

- Confirm that the selected license and enrollment design can produce a compliant device before requiring compliance.
- Use dedicated pilot groups, report-only mode, the What If tool, and sign-in logs before broad enforcement.
- Keep Windows and Android compliance and Conditional Access designs separate, and follow the current supported-policy article for the selected platform.

## Configure Exchange mailbox properties

Based on organizational requirements, you may wish to customize how the resource account responds to and processes meeting invitations. Using Exchange PowerShell, you can set many properties, review the [Set-CalendarProcessing](/en-us/powershell/module/exchange/mailboxes/set-calendarprocessing) cmdlet for all available configurations. The following are recommended for Teams Rooms:

- **AutomateProcessing: `AutoAccept`** Meeting organizers receive the room reservation decision directly without human intervention.
- **AddOrganizerToSubject: `$false`** The meeting organizer isn't added to the subject of the meeting request on the resource account calendar.
- **AllowRecurringMeetings: `$true`** Recurring meetings are accepted.
- **DeleteAttachments: `$true`** Teams Rooms devices can't access meeting attachments, deleting attachments ensures they're not stored on the resource account calendar.
- **DeleteComments: `$false`** Keep any text in the message body of incoming meeting requests which is required to create join buttons for meeting links included in the message body. This can include Teams meetings scheduled incorrectly (where hidden calendar attributes don't contain the meeting link) or [third-party meetings](/en-us/microsoftteams/rooms/third-party-join) on a Teams Rooms device.
- **DeleteSubject: `$false`** Keep the subject of incoming meeting requests on the resource accounts calendar.
- **ProcessExternalMeetingMessages: `$true`** Specifies whether to process meeting requests organized outside your Exchange environment. This option is required for meeting invites sent directly by an external organizer as well external organized meetings forwarded by an internal user.
- **RemovePrivateProperty: `$false`** Ensures the private flag that sent by the meeting organizer in the original meeting request remains as specified.
- **AddAdditionalResponse: `$true`** The text specified by the AdditionalResponse parameter is added to meeting requests.
- **AdditionalResponse: "This is a Microsoft Teams Meeting room!"** The text to add to the meeting acceptance body. You can also format HTML content in the automatic reply if you wish.

To configure these properties, you need to connect to Exchange Online PowerShell. For more information, see [Connect to Exchange Online PowerShell](/en-us/powershell/exchange/connect-to-exchange-online-powershell?view=exchange-ps&amp;preserve-view=true).

The following example sets the properties for the `ConferenceRoom01` resource account:

```PowerShell
Set-CalendarProcessing -Identity "ConferenceRoom01" -AutomateProcessing AutoAccept -AddOrganizerToSubject $false -AllowRecurringMeetings $true -DeleteAttachments $true -DeleteComments $false -DeleteSubject $false -ProcessExternalMeetingMessages $true -RemovePrivateProperty $false -AddAdditionalResponse $true -AdditionalResponse "This is a Microsoft Teams Meeting room!"
```

## Turn off password expiration

Based on organization policies, resource account passwords may be set to expire automatically after a period of time. If the resource account password expires, the Teams Rooms device with sign out and can't sign in again without manual intervention.

Note

Setting **Password never expires** is a requirement for shared Microsoft Teams devices. If your organization prohibits passwords that don't expire, you'll need to create an exception for Teams device resource accounts.

To turn off password expiration, follow the steps in one of the following tabs:

# [Microsoft Graph PowerShell](#tab/graph-powershell-password)
1. Connect to [Microsoft Graph PowerShell](/en-us/microsoft-365/enterprise/connect-to-microsoft-365-powershell):

    ```PowerShell
       Connect-MgGraph -Scopes "User.ReadWrite.All"
    ```
2. Set the password to never expire, this example sets the password for the account ConferenceRoom01@contoso.com to never expire.

    ```PowerShell
    Update-MgUser -UserId ConferenceRoom01@contoso.com -PasswordPolicies DisablePasswordExpiration
    ```

# [Active Directory (On-premises)](#tab/active-directory1-password)
1. Connect to [Active Directory PowerShell](/en-us/powershell/module/activedirectory):

    ```PowerShell
       Import-Module ActiveDirectory
    ```
2. Set the password to never expire, this example sets the password for the account ConferenceRoom01@contoso.com to never expire.

    ```PowerShell
    Set-ADUser -Identity ConferenceRoom01@contoso.com -PasswordNeverExpires $true
    ```

---

## Validate the account before device setup

- Confirm the account has the intended license, usage location, sign-in state, and password configuration.
- Confirm mailbox booking behavior, calendar processing, time zone, room list membership, and location metadata match the physical room design.
- Confirm the account is in the correct groups for deployment, enrollment, management, compliance, and Conditional Access.
- Send a test booking and verify that it is processed as intended and appears on the room calendar.
- Run the Teams Rooms sign-in connectivity test and resolve identity, licensing, Exchange, network, or policy failures before installing the device.
- If the scenario includes PSTN calling, validate the phone number, calling policy, inbound calling, outbound calling, and emergency location.
