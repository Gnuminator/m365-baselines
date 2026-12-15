---
source: https://learn.microsoft.com/microsoftteams/teams-add-on-licensing/virtual-user
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Hs4dnyTRJV7f2FgpdLDTgcrAACI="
last_modified: Fri, 04 Dec 2026 06:40:32 GMT
learn_updated_at: 2026-04-27T22:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-add-on-licensing/virtual-user
sha256: d7c90525e40ecbf0d7d21eaf9ab7f840f9816e9693dc543f53c4413b0e758518
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Teams Phone Resource Account licenses - Microsoft Teams

Note

There is no longer any cost associated with acquiring Teams Phone Resource Account licenses.

In Microsoft Teams, auto attendants and call queues that directly answer calls require an associated resource account. Each resource account must be assigned a **Microsoft Teams Phone Resource Account** license to ensure they're correctly identified by the system and properly function, *regardless of whether the resource account will be assigned a telephone number*.

A Microsoft calling plan isn't required unless you want to be able to dial out using that resource account. For more information, see [Plan for Teams auto attendant and call queues](../plan-auto-attendant-call-queue).

The **Teams Phone Resource Account** license should never be assigned to users that aren't resource accounts.

Note

All resource accounts must be assigned a **Teams Phone Resource Account** license, regardless of whether they'll be assigned a phone number or not.

If you're currently using resource accounts that aren't assigned any license, you should revisit them to ensure they're assigned a **Teams Phone Resource Account** license.

Don't assign a **Teams Phone Standard** license to a resource account. If you currently have resource accounts configured with **Teams Phone Standard** licenses, you must switch to a **Teams Phone Resource Account** license as described below.

## How to obtain Microsoft Teams Phone Resource Account licenses

You obtain Teams Phone Resource Account licenses from the same purchasing channel you purchased the subscription containing Teams Phone. For example, if you purchased Resource Account licenses through an Enterprise Agreement (EA), you need to order through EA.

For Web Direct customers:

1. Sign in to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. Go to **Marketplace** &gt; **All products**.
3. Search for *Resource* and select **Microsoft Teams Phone Resource Account**.
4. Scroll to find the **Microsoft Teams Phone Resource Account** license.
5. Select the **Details** button.
6. Choose the number of licenses you wish to purchase, your subscription length and billing frequency.
7. Select the **Buy** button.
8. Fill in the purchasing details.
9. Select the **Place order** button.

    Note

    You must still **Buy** the license even though it has a cost of zero.

## Change an existing resource account to use a Microsoft Teams Phone Resource Account license

If you have existing resource accounts using a **Teams Phone Standard** license, you must switch to using to a **Teams Phone Resource Account** license:

1. Sign in to the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339).
2. Purchase the new **Teams Phone Resource Account** license.
3. Go to Users &gt; Active users &gt; Find the Existing resource account that you want to update licenses for &gt; Manage product licenses &gt; Licenses and apps &gt; Uncheck the "Teams phone standard" license to unassign it from this resource account and then Check the "Microsoft Teams Phone Resource Account Licenses" to assign this new license to the resource account.
4. Click Save changes
5. For more information refer [Assign or unassign licenses for users in the Microsoft 365 admin center](/en-us/microsoft-365/admin/manage/assign-licenses-to-users#move-users-to-a-different-subscription).

Warning

Always remove a **Teams Phone Standard** license and assign the **Teams Phone Resource Account** license in the same license activity. If you remove the old license, save the account changes, add the new license, and save the account settings again, the resource account may no longer function as expected, like your organization's auto attendants and call queues not working anymore.

If this happens, we recommend you create a new resource account using the **Teams Phone Resource Account** license and remove the broken resource account.
