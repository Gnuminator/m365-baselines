---
source: https://learn.microsoft.com/microsoftteams/manage-the-usage-of-a-phone-number
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vQl/Y9RGcDWGvvU7VgIdF3VFw5A="
last_modified: Fri, 04 Dec 2026 08:59:10 GMT
learn_updated_at: 2025-08-11T21:27:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-the-usage-of-a-phone-number
sha256: 5f95e759079c992e36b1d20311714d6311b72d3178ab3dc5c1513e5955c236ca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage the usage of a phone number - Microsoft Teams

Microsoft Teams supports using telephone numbers for different purposes. A telephone number's purpose in Teams can be to support a single end user or shared device, or to support services that support your organization.

The purpose of the telephone number is indicated as it's *usage*.

There are three types of number usages in Teams:

- **User** for phone numbers assigned directly to a user or a person.
- **Voice app** for phone numbers assigned to an Auto attendant or Call queue.
- **Conference** for phone numbers assigned to an Audio conferencing bridge.

For more information about types of phone numbers, see [Manage phone numbers for your organization](manage-phone-numbers-landing-page).

You might want to change the usage of a phone number, when you want to assign it to a different purpose.

Before changing the usage of a number:

- Be sure you have the right licenses for the target type of number usage.
- You can only assign toll-free numbers to voice apps (Auto attendants and Call queues) and Audio conferencing bridges.

## How to manage the usage of a phone number

You can change the usage of your organization phone numbers by using the Teams admin center.

To change the usage of a phone number by using the Teams admin center:

1. Open the Microsoft Teams admin center and log in with a Teams Telephony Administrator or higher account.
2. In the left navigation, select **Voice** &gt; **Phone numbers**.
3. On the **Phone numbers** page, choose an unassigned number in the list, and then select **Change usage**.

    If you don't see a **Change usage** option, check the following:

    - Make sure you're selecting an unassigned number before trying to change its usage. The value of the **Assignment status** column should be **Unassigned.** Otherwise, the option isn't available.
    - If the number is currently assigned, you need to [remove the phone number from a user](/en-us/MicrosoftTeams/assign-change-or-remove-a-phone-number-for-a-user#remove-a-phone-number-from-a-user) or resource account first. To unassign a number from a conference bridge, see [Change numbers on your Audio Conferencing bridge](change-the-phone-numbers-on-your-audio-conferencing-bridge#steps-when-you-unassign-a-service-phone-number-for-a-conferencing-bridge).
    - Make sure you have more types of usage in the **Available usages** column than in the **Licensed usages** column. Otherwise, number usage change option isn't applicable.
4. In the **Change usage** pane, open the list of available usages for the phone number, and then select the intended option.
5. Select **Apply** to set the Licensed usage.

Note

The list of available usages for the telephone number might vary depending on its type (geographic, or toll-free), country or region, and provider. You can quickly review the available usages for each phone number by setting the **Available usages** column in the Phone numbers table to visible.

Important

Microsoft recommends that you use roles with the fewest permissions. Least privileged access practices help improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role. To learn more, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles) and [Teams administrator roles](using-admin-roles).

## Still need assistance?

If you still need assistance, contact the [Telephone Number Services - Service Desk](/en-us/MicrosoftTeams/manage-phone-numbers-for-your-organization/contact-tns-service-desk).
