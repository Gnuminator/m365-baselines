---
source: https://learn.microsoft.com/copilot/manage/researcher-agent-computer-use
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YzgC1dXkwsu5KlQUWFDNeP8uB5M="
last_modified: Fri, 04 Dec 2026 04:15:38 GMT
learn_updated_at: 2026-11-19T17:27:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/researcher-agent-computer-use
sha256: e91b1c1792c663167e0193d27970f549f35c4e33998e07ea5ab5a554b794ec17
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Researcher with Computer Use admin configuration

## Overview

For onboarding instructions, check out this short video:

Researcher with Computer Use is a powerful extension that builds on the capabilities of the Researcher agent. With Computer Use, Researcher agent can securely interact with public, gated, and interactive web content through virtual computer-enabling users to uncover deeper insights, take action, and generate richer reports grounded in both their work data and the web. For more details, see [Use Researcher with Computer use in Microsoft Copilot](https://support.microsoft.com/topic/1f274537-6648-46e8-8264-052a49b92af4).

[![Screenshot showing the computer use option active in Researcher agent.](media/researcher-agent/computer-use-active-option.png)](media/researcher-agent/computer-use-active-option.png#lightbox)

## Configure admin settings for Researcher agent with Computer Use

Follow these instructions to configure admin settings for Researcher agent with **Computer Use** by following the setup instructions.

1. Navigate to [Microsoft Admin Controls (MAC) Agents](https://admin.cloud.microsoft/?#/copilot/agents) page.

    [![Screenshot showing the Microsoft Admin Controls Agents page.](media/researcher-agent/microsoft-admin-control-agents-page.png)](media/researcher-agent/microsoft-admin-control-agents-page.png#lightbox)
2. In the left navigation pane, select **Researcher** under **Agents**, and check if there's another tab for **Computer use**.

    [![Screenshot showing the option to allow Researcher to access work data.](media/researcher-agent/computer-use-researcher-agent.png)](media/researcher-agent/computer-use-researcher-agent.png#lightbox)
3. Customize users that have access to Researcher with Computer Use.

    a. There are three options for configuring who has access to the experience-

    - Allow all users in your organization
    - Allow specific users or groups only
    - No users in your organization

    b. For users that have it disabled, the **Computer Use** option will appear grayed out.

    [![Screenshot showing the Computer Use option enabled in Researcher Agent.](media/researcher-agent/computer-use-enabled.png)](media/researcher-agent/computer-use-enabled.png#lightbox)

    [![Screenshot showing the Computer Use option disabled in Researcher Agent.](media/researcher-agent/computer-use-disabled.png)](media/researcher-agent/computer-use-disabled.png#lightbox)
4. Configure **Work access** for Researcher with Computer Use

    a. The work option allows users to toggle on **Work** in the Sources menu, allowing Researcher agent to leverage a user's work content, for example, emails, chats, files, with Computer Use.

    b. When enabled by admins, users must still manually toggle on Work access.

    c. When disabled, the **Work** source will appear grayed out and not selectable.

    [![Screenshot showing the Work option enabled in Researcher agent.](media/researcher-agent/work-toggle-enabled.png)](media/researcher-agent/work-toggle-enabled.png#lightbox)

    [![Screenshot showing the Work option disabled in Researcher agent.](media/researcher-agent/work-toggle-disabled.png)](media/researcher-agent/work-toggle-disabled.png#lightbox)
5. Select which websites are allowed for Computer Use.

    a. There are three options for configuring websites the virtual device can access:

    - All websites
    - Allow specific URLs or domains only
    - Exclude specific URLs or domains

    b. You can allow "All websites", block some with the "Exclude specified" option, or only allow certain sites with the "Allow specified" option.

### Learn more about Researcher with Computer Use

- [Introducing Researcher with Computer Use in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft365copilotblog/introducing-researcher-with-computer-use-in-microsoft-365-copilot/4464766)
- [Get started using Researcher with Computer Use](https://support.microsoft.com/topic/1f274537-6648-46e8-8264-052a49b92af4)
- [Frequently asked questions for Researcher with Computer Use](researcher-agent-computer-use-faq)
