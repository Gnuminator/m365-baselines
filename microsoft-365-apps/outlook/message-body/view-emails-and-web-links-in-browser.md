---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/message-body/view-emails-and-web-links-in-browser
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "2iR2nQTzoqFxeFd932TDfl4GXJ4="
last_modified: Fri, 04 Dec 2026 02:43:24 GMT
learn_updated_at: 2025-05-07T19:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/message-body/view-emails-and-web-links-in-browser
sha256: 7b198ee93bbc9484d522935adaaf253f454edd213d25f29f57df8a109aaa7de3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Web links from Outlook and Teams open in Microsoft Edge in side-by-side view

When you select a web link in a Microsoft Outlook for Windows email or in a Microsoft Teams for Windows chat, it will open in Microsoft Edge. When the link opens in Edge, the associated email or chat will open next to it in the Edge sidebar. This side-by-side feature experience is designed to minimize switching between windows so that you can continue to stay in the flow of your work when referencing web links.

This feature requires Outlook Build 16.0.16227.20280 or later. It was previously announced in the blog post [Discover new ways to multitask with Microsoft 365 and Microsoft Edge](https://www.microsoft.com/microsoft-365/blog/2023/02/16/discover-new-ways-to-multitask-with-microsoft-365-and-edge/).)

You can manage the choice of browser that's used to open web links from Outlook and Teams. You can also allow individual users to manage this feature by using each app's settings.

## Manage the new feature for Outlook and Teams by configuring a policy

To manage this change in your organization for both Outlook and Teams, you need to configure the following policy:

**Name:** *Choose Which Browser Opens Web Links*

**Description:** *This policy controls which browser will open web links from within supported Microsoft 365 apps. By default, web links will open in Microsoft Edge.*

*Note: This policy doesn't override any user settings or policies that specify that document links should open in the desktop apps instead of their web app counterparts.*

*If you enable this policy, you can choose either "System default browser" or a specific browser, such as "Microsoft Edge." "System default browser" refers to the browser setting specified on the user's Windows device.*

*If you disable or don't configure this policy, web links will open in Microsoft Edge. The user can set their preferred browser from the settings for the specific Microsoft 365 app.*

If you want Outlook or Teams to open web links using the system default browser, you need to enable this policy and select **System default browser**.

Notes:

- This policy applies to the desktop clients for Outlook for Windows and Teams for Windows only and doesn't affect the system default browser for Windows.
- Configuring this policy enables the feature experience for both Outlook and Teams. You can't use this policy to enable the feature experience for these apps individually.

You have two options where you can manage this policy:

### Option 1: Cloud Policy service for Microsoft 365

Follow these steps to manage the policy in the [Cloud Policy service for Microsoft 365](/en-us/deployoffice/admincenter/overview-cloud-policy):

1. Navigate to the [Microsoft 365 Apps admin center](https://config.office.com/), and then select **Sign in**.
2. Under **Office policies**, select **Go to Microsoft 365 Cloud Policy**.
3. Under **Policy configurations**, select **Create**.
4. Provide a name and description for your policy, and then select **Next**.
5. Select the appropriate scope, such as creating a group or adding to an existing group.
6. Select **Next**.
7. Under **Configure Settings**, search for "Choose which browser opens web links".

    ![Screenshot of a settings page in the Cloud Policy service for Microsoft 365.](../media/view-emails-and-web-links-in-browser/microsoft365-policy-settings.png)
8. Select the **Choose which browser opens web links** policy.
9. Adjust **Configuration setting** to the desired configuration, and then select **Apply**.
10. Select **Next**.
11. Review your policy, then select **Create**.
12. Select **Done**.

### Option 2: Administrative Templates for Microsoft 365

1. Download the latest [Administrative Templates for Microsoft 365](https://www.microsoft.com/download/details.aspx?id=49030) (ADMX files).
2. Open them in the Group Policy Management Editor.
3. Locate the policy: **Policies** &gt; **Administrative Templates: Policy definitions (ADMX files)** &gt; **Microsoft Office 2016** &gt; **Links** &gt; **Choose which browser opens web links**.
4. Configure the policy.
5. Select **Apply**.

    ![Screenshot of the 'Choose which browser opens web links' policy in the Group Policy Management Editor.](../media/view-emails-and-web-links-in-browser/administrative-templates-group-policy.png)

Note

If your organization uses the **Microsoft 365 for business** plan, then you can use the *Choose Which Browser Opens Web Links* policy to manage the feature for Teams. However, the policy is unavailable for Outlook with this plan. Your users will need to manage the feature by using Outlook settings as described in the following section.

## Allow users to manage the new feature

If you prefer to let your users manage this feature, then either leave the *Choose Which Browser Opens Web Links* policy unconfigured or disable the policy. Microsoft Edge will open as the new default experience when users open a web link from either Outlook or Teams for the first time, and then they can manage this behavior by using the appropriate app's settings or through a banner notification:

- New Outlook for Windows: **Settings** &gt; **General** &gt; **Files and links** &gt; **Open hyperlinks from Outlook in**.
- Classic Outlook for Windows: **File** &gt; **Options** &gt; **Advanced** &gt; **File and browser preferences**.
- Teams: **Settings** &gt; **Files and links** &gt; **Link open preference**.
- Banner notification: A banner notification is shown when users first see the experience. They can either select the **Try Edge** option to keep using the feature or select **Manage my settings** to revert to their system's default browser experience.

    ![Screenshot of the Microsoft Edge banner that asks users to select how to open email links.](../media/view-emails-and-web-links-in-browser/microsoft-edge-banner.png)

The choices that a user makes in Outlook settings or Teams settings will apply across both apps.

**Note**: If you confirm this experience by enabling the policy and selecting **Microsoft Edge**, users will still receive this banner, but the **Manage my settings** option will be grayed out and unavailable to use.

For more information about how users can individually control this experience, see [Web links from Outlook and Teams open in Microsoft Edge](https://support.microsoft.com/topic/stay-in-your-flow-with-microsoft-365-on-microsoft-edge-b0e1a1c1-bd62-462c-9ed5-5938b9c649f0).
