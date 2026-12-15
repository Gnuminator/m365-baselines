---
source: https://learn.microsoft.com/microsoftteams/phones/common-area-mobile-phones
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WQxriYvzR2LyFsXq6qgIirjH220="
last_modified: Fri, 04 Dec 2026 08:59:19 GMT
learn_updated_at: 2025-02-20T23:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/phones/common-area-mobile-phones
sha256: 547bcfccd5f1c7915fc7eb1db2777e1f2577057cf5fe5af1c9d3d3a1338b9373
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up an Android mobile phone as a common area phone - Microsoft Teams

A Teams Android mobile app signed in with an account tied to **Microsoft Teams Shared Device** license is used as a shared device by frontline workers to make and receive calls as part of their daily work using Teams.

Important

To use this feature you must have version 1.0.0.2023143401 (2023143401) or later installed on the Android mobile phone.

## Step 1 - Buy the licenses

First, you need to purchase a **Teams Shared Devices** license.

Note

Chat is not supported with a **Teams Shared Devices** license.

To purchase the license:

1. Sign in to [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), and select **Billing &gt; Purchase services**.
2. If the **View by category** section isn't already displayed, go to **Purchase from Microsoft** and select **View products**, and then select **Collaboration and communication**.
3. In the product list, find **Microsoft Teams Shared Devices**, and select **Details**.
4. Enter the number of licenses you need, and select **Buy**.

    Note

    Teams-shared devices can be impacted by conditional access rules and other identity configurations, such as Multi-Factor Authentication. For more information, see [Authentication best practices for Teams phones](authentication-best-practices-phones).

## Step 2 - Create a new user account and assign licenses

### Using the Microsoft 365 admin center

Note

If you're deploying more than one phone at a time, you can use only [PowerShell](../set-up-common-area-phones) to create accounts and assign licenses. You can use Microsoft 365 admin center to create accounts and assign licenses only if you're deploying one device at a time.

1. Sign in to [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), and select **Users &gt; Active Users &gt; Add a user**.
2. Enter a username like **Main** for the first name and **Reception** for the second name.
3. Enter a display name if it doesn't autogenerate one, for example, **Main Reception**.
4. Enter a username like **BakeryPhone** or **DutyManager**.
5. Manually set the password for your common area phone. To set the password, clear the **Automatically create a password and require this user to change their password when they first sign in** checkbox.

    Important

    Manually setting a password for common area phones is recommended to prevent sign-in issues for your end users.
6. Select the usage location of the device and assign the **Teams Shared Devices** license to the account. If any other licenses are needed, such as **Callings Plans**, assign those licenses too to the account.

    Note

    When you assign a **Teams Shared Device** license to a device, you don't need to assign an additional Phone System license to get other features. To get inbound and outbound calling minutes with Microsoft Phone System you must add a Calling Plan and set up billing. However, if you are using Operator Connect or Direct Routing, you don't need a Calling Plan. For more information on licenses, see [Microsoft Teams add-on licensing](../teams-add-on-licensing/microsoft-teams-add-on-licensing).

### Using PowerShell

Use PowerShell when you want to create and assign licenses for more than one user account at a time. For more information, see [Create Microsoft 365 user accounts with PowerShell](/en-us/microsoft-365/enterprise/create-user-accounts-with-microsoft-365-powershell) and [Assign Microsoft 365 licenses to user accounts with PowerShell](/en-us/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell).

## Step 3 - Set policies

To set up different policies as required, see:

1. [Calling policies in Teams](../teams-calling-policy)
2. [Configure Call park and retrieve](../call-park-and-retrieve)

## Step 4 - Acquire and assign phone numbers

To acquire and assign phone numbers based on your PSTN connectivity option, see [Manage telephone numbers for your organization](../manage-phone-numbers-landing-page).

## Step 5 - Sign in

Once you create and configure the account, you can sign in to the Teams app on the Android mobile phone using the account tied to **Teams Shared Device** license.

[![Screenshot showing the Teams app on an Android mobile device.](../media/teamsshareddevicelicenseonandroidmobile.png)](../media/teamsshareddevicelicenseonandroidmobile.png#lightbox)
