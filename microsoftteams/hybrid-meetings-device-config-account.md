---
source: https://learn.microsoft.com/microsoftteams/hybrid-meetings-device-config-account
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5fvg6M1GJrn07rYdGpEBDm5HpD8="
last_modified: Sat, 05 Dec 2026 03:44:26 GMT
learn_updated_at: 2025-02-21T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/hybrid-meetings-device-config-account
sha256: 001e0fbd941dfa9a55e87b5d5ca059790f9f31bd4ec8447dadf4052191ec1da5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 2 - Create a resource account - Microsoft Teams

![IT Pro audience](media/hybrid-audience-itpro-small.png)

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
