---
source: https://learn.microsoft.com/microsoft-copilot-studio/configure-privacy-statement-link
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tKxwnvHaZZwY95mxPts8MO7s26c="
last_modified: Sat, 05 Dec 2026 02:18:31 GMT
learn_updated_at: 2026-10-17T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-privacy-statement-link
sha256: 83247f2cadf37b384aa3aebc894319e783480b0eb36d105f48f5075e7f8d0a94
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure a privacy statement link for Microsoft Copilot Studio agents (preview) - Microsoft Copilot Studio

[This article is prerelease documentation and is subject to change.]

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

You can show a link to your organization's privacy policy at the start of Microsoft Copilot Studio agent conversations. A Power Platform administrator configures the privacy statement link at the environment level. You can configure the privacy policy URL, but you can't customize the privacy message shown to users.

Important

If an agent is accessible to external users, make sure the privacy policy URL is also accessible to those users.

Important

This article contains Microsoft Copilot Studio preview documentation and is subject to change.

Preview features aren't meant for production use and might have restricted functionality. These features are available before an official release so that you can get early access and [provide feedback](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553).

If you're building a production-ready agent, see [Copilot Studio overview](fundamentals-what-is-copilot-studio).

## Prerequisites

To configure a privacy statement link, you need:

- A Power Platform administrator account with access to the environment.
- A conversational (text) agent in the environment.
- A valid privacy policy URL that your intended users can access.

## Configure a privacy statement link

Configure a privacy statement link either for managed environments or by using rules in environment groups.

### Configure a privacy statement link for managed environments

To configure a privacy statement link for a managed environment:

1. Sign in to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the sidebar, select **Manage**, and then select **Environments**. A list of environments appears.
3. Select the environment where you want to configure the privacy statement link.
4. On the top menu, select **Edit managed environments**. The **Edit Management Environment** panel opens.
5. Scroll to **Privacy statement link (preview)**, and select **Show privacy link to end users**.
6. In **Privacy policy URL**, enter the URL of your organization's existing privacy policy file or webpage.
7. Review the message that appears to users.

    Note

    The privacy message is predefined and can't be edited.
8. Save your changes.

    [![Screenshot of configuring the privacy statement link in Power Platform admin center.](media/configure-privacy-statement-link/configure-privacy-statement-link.png)](media/configure-privacy-statement-link/configure-privacy-statement-link.png#lightbox)

After you save your changes, open an agent in the configured environment and start a new test conversation. Verify that:

- The privacy message appears.
- The privacy policy link is clickable.
- The link opens the intended privacy policy.

### Configure a privacy statement link by using rules in environment groups

To configure a privacy statement link by using rules in environment groups:

1. Sign in to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the sidebar, select **Manage**, and then select **Environment groups**. A list of environment groups appears.
3. Select the environment group where you want to configure the privacy statement link.
4. On the top menu, select **Edit group**. The environment group opens.
5. Select the **Rules** tab. A list of existing rules appears.
6. If the **Privacy statement link** rule is already added, select it. If it isn't added, then on the top menu, select **Add rules** and add the **Privacy statement link** rule from the rules gallery.
7. In the **Privacy statement link (preview)** panel, select **Show privacy link to end users**.
8. In **Privacy policy URL**, enter the URL of your organization's existing privacy policy file or webpage.
9. Review the message that appears to users.

    Note

    The privacy message is predefined and can't be edited.
10. Save your changes.

## What to expect

Here's what you can expect when you configure a privacy statement link.

### For makers

Makers see the configured privacy message and a clickable privacy policy link in test web chat.

An administrator manages the privacy statement link at the environment level. Makers don't configure a separate privacy statement link for each agent.

### For end users

In supported conversational experiences, the privacy message and a clickable link to the privacy policy appear at the start of a conversation.

The following message displays:

>
> *For details about how your data is handled, please review our privacy policy here:*

The behavior can vary depending on the conversational experience:

- **Group chats:** The privacy message appears when the agent is added to the chat. Mentioning the agent later in the same chat doesn't display the message again.
- **Connected agents:** The privacy message appears once at the start of the conversation. It doesn't appear again when a child or connected agent is invoked later in the conversation.

Conversation session duration can vary by channel.

## Update the privacy statement link

Depending on where you configure the privacy statement link, you can update it either for managed environments or by using rules in environment groups.

### Update the privacy statement link for managed environments

To change the privacy policy URL for a managed environment:

1. Sign in to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the sidebar, select **Manage**, and then select **Environments**. A list of environments appears.
3. Select the environment where you configured the privacy statement link.
4. On the top menu, select **Edit managed environments**. The **Edit Management Environment** panel opens.
5. Scroll to **Privacy statement link (preview)**, and replace the URL in **Privacy policy URL**.
6. Save your changes.
7. Start a new test conversation and verify that the updated link opens the intended privacy policy.

### Update the privacy statement link by using rules in environment groups

To change the privacy policy URL by using rules in environment groups:

1. Sign in to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the sidebar, select **Manage**, and then select **Environment groups**. A list of environment groups appears.
3. Select the environment group where you configured the privacy statement link.
4. On the top menu, select **Edit group**. The environment group opens.
5. Select the **Rules** tab. A list of existing rules appears.
6. Select the **Privacy statement link** rule. The **Privacy statement link (preview)** panel opens.
7. Replace the URL in **Privacy policy URL**.
8. Save your changes.
9. Start a new test conversation and verify that the updated link opens the intended privacy policy.

## Turn off the privacy statement link

Depending on where you configured the privacy statement link, you can turn off the privacy statement link either for managed environments or by using rules in environment groups.

### Turn off the privacy statement link for managed environments

To stop displaying the privacy statement link for a managed environment:

1. Sign in to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the sidebar, select **Manage**, and then select **Environments**. A list of environments appears.
3. Select the environment where you configured the privacy statement link.
4. On the top menu, select **Edit managed environments**. The **Edit Management Environment** panel opens.
5. Scroll to **Privacy statement link (preview)**, and clear **Show privacy link to end users**.
6. Save your changes.

### Turn off the privacy statement link by using rules in environment groups

To stop displaying the privacy statement link by using rules in environment groups:

1. Sign in to the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. On the sidebar, select **Manage**, and then select **Environment groups**. A list of environment groups appears.
3. Select the environment group where you configured the privacy statement link.
4. On the top menu, select **Edit group**. The environment group opens.
5. Select the **Rules** tab. A list of existing rules appears.
6. Select the **Privacy statement link** rule. The **Privacy statement link (preview)** panel opens.
7. Clear **Show privacy link to end users**.
8. Save your changes.

## Limitations

The following limitations apply while the feature is in preview:

- You can't edit the privacy message displayed to users.
- The setting applies at the environment level. You can't configure it for an individual agent or across an entire tenant.
- Only conversational (text) agents are supported; voice agents aren't currently supported.
