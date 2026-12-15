---
source: https://learn.microsoft.com/microsoftteams/set-up-communications-credits-for-your-organization
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "RKdo3luG6/WuA2a79WOctmZBEXs="
last_modified: Fri, 04 Dec 2026 08:59:41 GMT
learn_updated_at: 2026-03-12T22:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/set-up-communications-credits-for-your-organization
sha256: 11a818b1acd8c1279e292828fd4e6137a04b80a3c6f3d38b6a37e53b4401ce3b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Communication Credits for your organization - Microsoft Teams

Set up Communication Credits for your **Microsoft Teams Calling Plan** (Domestic, International, or Pay-As-You-Go) and **Audio Conferencing** users who need to dial out to **any destination**.

When you sign up for Calling Plans and/or Audio Conferencing, you get some minutes depending on your country/region. For more information, see [Country or region availability list for Audio Conferencing and Calling Plans](country-and-region-availability-for-audio-conferencing-and-calling-plans/country-and-region-availability-for-audio-conferencing-and-calling-plans#select-your-country-or-region-to-see-whats-available-for-your-organization).

If you don't set up Communication Credits, and your organization runs out of minutes, users won't be able to make calls or dial out from Audio Conferencing meetings. Learn more at [What are Communication Credits?](what-are-communications-credits)

For more information about plans and pricing, [see the rates here](https://go.microsoft.com/fwlink/p/?LinkId=799523).

Important

Microsoft Customer Agreement (MCA) customers don't need to purchase Communication Credits. Instead, MCA customers need to turn off Communication Credits automatic recharge. For instructions on how to turn off Communication Credits auto recharge, see [Turn off Communication Credits auto recharge for Microsoft MCA customers](turn-off-communication-credits-auto-recharge-mca-customers).

To set up Communication Credits for your organization, follow these steps:

1. Assign an Audio Conferencing and/or Teams Calling Plan license to your users.
2. Set up Communication Credits for your organization.
3. Assign Communication Credits licenses to users.

You can update your payment options at any time. On the **Billing** &gt; **Your products** page in the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339), select **Communication Credits** and make your updates.

## Step 1: Assign an Audio Conferencing and/or a Teams Calling Plan license to your users

Communication Credits are enabled for users who have either an **Audio Conferencing** license or **Teams Calling Plan** license.

- Assign an **Audio Conferencing** license to your users. See [Assign Microsoft Teams add-on licenses](teams-add-on-licensing/microsoft-teams-add-on-licensing).

    After you assign this license, you need to set up Audio Conferencing. For step-by-step instructions, see [Try or purchase Audio Conferencing in Microsoft 365 or Office 365](try-or-purchase-audio-conferencing-in-office-365-for-teams).
- Assign **Teams Phone** licenses and a **Domestic**, **International**, or **Pay-As-You-Go** Calling Plan license to your users. See [Assign Microsoft Teams add-on licenses](teams-add-on-licensing/microsoft-teams-add-on-licensing).

    After you assign these licenses, you need to get your phone numbers for your organization, and then assign those numbers to the people in your organization. For step-by-step instructions, see [Set up Calling Plans](set-up-calling-plans).

## Step 2: Set up Communication Credits for your organization

1. Sign in to [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) using your admin credentials.
2. In the left navigation menu, go to **Marketplace** &gt; **All products**.
3. Search for **Communication Credits**.
4. Select the **Details** button under **Communication Credits** to add funds.
    1. You can add funds manually at any time.
    2. Funding Communication Credits also adds **Communication Credits** licenses to your tenant to assign to users.
5. Fill in your billing details.
6. Select the **Apply auto-recharge** hyperlink.
7. On the **Auto-recharge settings** pane, check the **Auto-recharge settings** box.
8. Choose your auto-recharge options:
    - **Add this amount**: Enter the amount to add to your account when the auto-recharge happens.
    - **When balance is below**: Enter in the amount that *triggers* the auto recharge. Once your balance falls below this amount, the recharge amount is added automatically to your account.
9. Select the **Save** button.
10. Double check all of your billing information and subscription options.
11. Select the **Place order** button.

### Considerations when setting up Communication Credits

- Funds apply only to Communication Credits at Microsoft published rates when the services are used. Any funds not used within *12 months* of the purchase date expire and are forfeited.
- When using the auto-recharge function, invoicing for Communication Credits is generated when the trigger amount is reached and a recharge transaction is processed. Communication credit amounts are used in a first-in, first-out manner.

## Step 3: Assign Communication Credits licenses to users

If you don't assign **Communication Credits** licenses to your users, those users can't make calls or dial out from Audio conferencing meetings.

A large amount of **Communication Credits** licenses are automatically added to your tenant when funding your Communication Credits balance, which you can then assign to users.

Assign a Communication Credits license to each user by following these steps, even to users assigned an **Microsoft 365 E5** plan:

1. Sign into the [**Microsoft 365 admin center**](https://go.microsoft.com/fwlink/p/?linkid=2024339) using your admin credentials.
2. In the left navigation menu, select **Users** &gt; **Active Users**.
3. Select a user's name from the list.
4. Select the **Licenses and apps** tab.
5. Check the **Communication Credits** license checkbox.
6. Select the **Save changes** button.

Also, you can use [PowerShell](/en-us/powershell/module/teams/) to assign licenses to multiple users in bulk.
