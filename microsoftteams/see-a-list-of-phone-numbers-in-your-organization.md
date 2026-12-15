---
source: https://learn.microsoft.com/microsoftteams/see-a-list-of-phone-numbers-in-your-organization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "lbnMSYm95cNPWrzbgiAn0RvMxl4="
last_modified: Fri, 04 Dec 2026 08:59:40 GMT
learn_updated_at: 2026-05-30T03:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/see-a-list-of-phone-numbers-in-your-organization
sha256: 64293120a91e9f3f0fdcfc508ddc9b95c201097be972089b5c5ed31292cf35cf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# See a list of telephone numbers in your organization - Microsoft Teams

This article is for Teams admins who are managing telephone numbers for their organization's tenant.

In Teams, the numbers that you associate with your tenant are stored in Microsoft's telephone number management inventory, reserved only for your tenant's use. You can see these numbers at any time.

You can see telephone numbers acquired through any of the Public Switched Telephone Network [(PSTN) connectivity options](pstn-connectivity) that connected to your tenant. The numbers you can see include numbers assigned to users and unassigned numbers that are reserved for use in your tenant.

To have your unassigned Direct Routing telephone numbers included in this view, you must upload them to Microsoft's telephone number management inventory. For more information, see [Upload Direct Routing numbers to your tenant](direct-routing-enable-users#upload-direct-routing-numbers-to-your-tenant).

To see the telephone numbers in your organization:

1. Go to the **Microsoft Teams admin center**.
2. In the left navigation, go to **Voice** &gt; **Phone numbers**.

    - For you to see the **Voice** option in the left navigation in the Microsoft Teams admin center, you must first buy at least one **Enterprise E5 license (or One Teams Premium license)**, one **Teams Phone** add-on license, or one **Audio Conferencing** add-on license.
3. To view the assignment status of a number, see the **Assignment Status** column, which also shows what type of service the number is assigned to. You can click the filter icon to filter by:

    - **Assigned to user**
    - **Assigned to conference bridge**
    - **Assigned to Voice app (Auto Attendant/Call Queue)**
    - **Unassigned**
4. On the **Filter** pane, you can use the drop-down list to filter your view by several different categories, few examples include:

    - Phone number **activation state**.
    - Phone number **Assigned to**
    - Phone number **Assignment status**
    - Phone numbers with specific **emergency address**, or **location**
    - **Phone number -** where you can search by number range that you set. You can search by lowest number or highest number, or search for Numbers that start with a number that you specify.
    - Phone number **from a specific Partner or Reseller**
    - Phone Number **type**.

## To see the activation status for number assignments

After assigning numbers to users, you might want to see the activation status of the number assignments:

1. Go to the **Microsoft Teams admin center**.
2. In the left navigation, go to **Voice** &gt; **Phone numbers**.
3. Click the filter icon to filter your view by **Activation state**. You can filter by:

    - **Activated**
    - **Assignment pending**
    - **Assignment failed**
    - **Update pending**
    - **Update failed**

## Using the Teams PowerShell module

You can also use the Teams PowerShell module version 1.1.6 or later to see the phone numbers in your organization. For more information about PowerShell, see [Microsoft Teams PowerShell Overview](teams-powershell-overview).

To see a list of all telephone numbers that you have for your organization, use the [Get-CsPhoneNumberAssignment](/en-us/powershell/module/teams/get-csphonenumberassignment) cmdlet. For example, to see each telephone number, its type, and its state, run the following command:

```PowerShell
Get-CsPhoneNumberAssignment | ft TelephoneNumber,ActivationState,NumberType
```

By default, the [Get-CsPhoneNumberAssignment](/en-us/powershell/module/teams/get-csphonenumberassignment) cmdlet returns the first 500 results. Use the "-skip" and "-top" parameters to customize your output.

Another way to get a list of all telephone numbers in your organization is to use the [Export-CsAcquiredPhoneNumber](/en-us/powershell/module/teams/export-csacquiredphonenumber) PowerShell cmdlet.

To see all of the telephone numbers that are assigned to users, use the [Get-CsOnlineUser](/en-us/powershell/module/teams/get-csonlineuser) cmdlet. For example, to see all users with a telephone number assigned, run the following command:

```PowerShell
Get-CsOnlineUser | Where-Object  { $_.LineURI -notlike $null } | ft DisplayName,UserPrincipalName,LineURI
```
