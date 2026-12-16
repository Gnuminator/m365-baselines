---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/manage/enable-new-outlook-if-outlook-web-is-blocked
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Bbt/gWiJr6Q2/uB0hQFFYM226IE="
last_modified: Sat, 05 Dec 2026 21:20:01 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/manage/enable-new-outlook-if-outlook-web-is-blocked
sha256: b5393350dd2d90cbf78b4b3cc0000625949fb203881bd62578e5b6fd8704b655
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enable new Outlook for Windows if Outlook for web access is blocked

Admins can use the [OwaEnabled CASMailbox](/en-us/powershell/module/exchange/set-casmailbox#example-1) policy to prevent users within their organization from accessing Outlook for web (formerly known as Outlook on the web, Outlook Web App, or OWA), but this configuration can affect many of the features in new Outlook for Windows. To prevent users from accessing Outlook for web while allowing access to new Outlook for Windows, admins should use Conditional Access policies. This approach doesn't affect user access to new Outlook for Windows.

**Details on the OwaEnabled CASMailbox Policy**:

The OWAEnabled parameter enables or disables access to the mailbox using Outlook for web and new Outlook for Windows. Valid values are:

- $true: Users can open their mailboxes in Outlook for web and new Outlook for Windows (assuming there aren't other policies that block access to new Outlook for Windows). This value is the default.
- $false: Users can't open their mailboxes in Outlook for web or new Outlook for Windows. Other settings that apply to Outlook for web or new Outlook for Windows in the **Set-CasMailbox** cmdlet are ignored.

For more information, see [Enable or disable Outlook for web for a mailbox in Exchange Online](/en-us/Exchange/recipients-in-exchange-online/manage-user-mailboxes/managing-email-apps-for-user-mailboxes), or [Enable or disable Outlook for web access to mailboxes in Exchange Server](/en-us/exchange/clients/outlook-on-the-web/mailbox-access).

## Use Conditional Access to block mailbox access in Outlook for web only

Note

To create Conditional Access policies, you need Microsoft Entra ID P1.

This Conditional Access policy also blocks user access to Microsoft Teams in a web browser. Access using the Microsoft Teams desktop app isn't affected.

1. In the Microsoft Entra admin center, go to the **Conditional Access | Policies** page at [https://entra.microsoft.com/#view/Microsoft_AAD_ConditionalAccess/ConditionalAccessBlade/~/Policies](https://entra.microsoft.com/#view/Microsoft_AAD_ConditionalAccess/ConditionalAccessBlade/%7E/Policies).
2. On the **Conditional Access | Policies** page, select **New policy**.
3. On the **New** page that opens, configure the following settings (leave all other settings at the default values):

    - **Name**: Give your policy a unique name. For example, **Block Outlook for web On All Devices**.
    - **Assignments** section:

        - **Users**: Select **0 users and groups selected**. On the **Include** tab of the flyout that opens, select one of the following values:

            - **All users**
            - **Select users and groups**: Select **Directory roles** and/or **Users and groups** to specify the users who shouldn't access their mailboxes in Outlook for web.

            ![Screenshot showing the creation of the Conditional Access policy with specific users and group select as the inclusion method.](../media/conditional-access-block-owa-select-users.png)
        - **Targeted resources**: Select **No targeted resources selected**. On the **Include** tab of the flyout that opens, configure the following settings:

            1. Select **Selected resources**.
            2. In the **Select** section, select **None**.
            3. In the **Select** flyout that opens, start typing **Office 365 Exchange Online**, and then select that value from the results.
            4. Select **Select** at the bottom of the flyout.
        - **Conditions**: Select **0 conditions selected**. In the flyout that opens, configure the following options:

            - **Device platforms**: Select **Not configured**, and then configure the following settings in the **Device platforms** flyout that opens:
                - **Configure**: Slide the toggle to **Yes**.
                - **Include** tab: Leave **Any device** selected and then select **Done**.
            - **Client apps**: Select **Not configured**, and then configure the following settings in the **Client apps** flyout that opens:
                - **Configure**: Slide the toggle to **Yes**.
                - Uncheck all settings except **Browser**. Leave **Browser** selected, and then select **Done**.
    - **Access controls** section:

        - **Grant**: Select **0 users and groups selected**. In the **Grant** flyout that opens, select **Block access**, and then select **Select** at the bottom of the flyout.
    - **Enable policy**: Select **On**.
4. When you're finished on the **New** page, select **Create**

All users included in the **Users** tab are blocked from accessing their mailboxes in Outlook for web within one hour of saving the policy. Access to their mailboxes in new Outlook for Windows isn't affected.

## Enable access to new Outlook for Windows

Now that you blocked Outlook for web using Conditional Access, you can update the OwaEnabled CASMailbox policy to $true so that users can access new Outlook for Windows. Follow the instructions in [this article](/en-us/exchange/clients/outlook-on-the-web/mailbox-access#use-the-exchange-management-shell-to-enable-or-disable-outlook-on-the-web-access-to-a-mailbox) to update the OWAEnabled CASMailbox policy using PowerShell or the Exchange admin center.

To see how else you can control Outlook for web with Conditional Access see our blog post on the topic: [Conditional Access in Outlook for web for Exchange Online](https://techcommunity.microsoft.com/blog/outlook/conditional-access-in-outlook-on-the-web-for-exchange-online/267069).

For instructions in PowerShell or the Exchange admin center (EAC), see the following articles:

- **Exchange Online**: [Enable or disable Outlook for web for a mailbox in Exchange Online](/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/enable-or-disable-outlook-web-app)
- **Exchange Server**: [Enable or disable Outlook for web access to mailboxes](/en-us/exchange/clients/outlook-on-the-web/mailbox-access).
