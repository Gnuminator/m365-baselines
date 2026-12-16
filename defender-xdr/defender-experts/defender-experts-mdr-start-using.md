---
source: https://learn.microsoft.com/defender-xdr/defender-experts/defender-experts-mdr-start-using
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "q8wyRxXyw82SpsuM6fBrkec2Qk0="
last_modified: Sat, 05 Dec 2026 09:23:46 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-mdr-start-using
sha256: b76f53d021a552d3d96dcc043d64877a571e7aebbaac60e1edd52f2367a9a618
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to use the Microsoft Defender Experts service - Microsoft Defender XDR

**Applies to:**

- [Microsoft Defender Experts MDR](defender-experts-mdr-overview)
- [Microsoft Defender Experts for Servers](defender-experts-servers-overview)

After you complete the [onboarding steps and readiness checks](defender-experts-mdr-get-started) for the Microsoft Defender Experts service and the experts start performing comprehensive response work on your behalf, you receive notifications about incidents that require remediation steps and targeted recommendations on critical incidents. You can also start chatting with the experts or your security delivery experts (SDXs) and view reports on the number of incidents they investigated and resolved.

This article describes the different in-portal experiences in Microsoft Defender where you can view and perform the previously mentioned Defender Experts notifications and activities, among others. These experiences provide you visibility into the experts' activities and clear entry points into tasks that require your attention.

## Where to find Microsoft Defender Experts in Microsoft Defender portal

You can view and monitor Defender Experts activities in the following sections of the Microsoft Defender portal:

- As a status card in the portal home page
- In the portal navigation menu

[![Screenshot of the Microsoft Defender portal with the Defender Experts experiences highlighted.](media/start-using-mdex-xdr/defender-experts-experiences.png)](media/start-using-mdex-xdr/defender-experts-experiences.png#lightbox)

### Find Defender Experts from the home page card

The Defender Experts status card in the Defender portal home page is located in the upper portion. You see a summary of the experts' activities and items requiring your attention immediately when you open the portal.

By default, this status card is located in the top row immediately after the home page banner. It surfaces the following information, depending on the state of your environment:

- Onboarding and readiness calls to action
- Managed response incidents that require customer action
- Messages that might be awaiting your response
- Incidents that Defender Experts handled in the last month
- A call to action to open Defender Experts overview page for more details

### Navigation menu

When you subscribe to the Defender Experts service, you see **Defender Experts** as a distinct entry in the Defender portal navigation menu. This feature provides you with consistent and predictable access to the service across the portal.

From this navigation menu, you can go directly to the Defender Experts overview page or check your communications with the experts.

#### Open the Overview page

The **Defender Experts Overview** page provides a consolidated view of Defender Experts activity, status, and outcomes. It helps you easily understand what Defender Experts needs you to do and observe the value of the service without navigating to multiple areas of the portal.

[![Screenshot of Defender Experts overview page.](media/start-using-mdex-xdr/defender-experts-overview-page.png)](media/start-using-mdex-xdr/defender-experts-overview-page.png#lightbox)

The information on the Defender Experts Overview page helps you answer the following questions:

- What does Defender Experts need me to do right now?
- What did Defender Experts recently investigate or hunt for?

The page brings together high-signal information in a single place, including:

- **Items that require your action:** A summary of incidents or findings where customer input or acknowledgment is needed.
- **XDR highlights:** Recent Defender Experts investigations, detections, or completed work along with their outcomes.
- **Hunting highlights:** A snapshot of notable hunting activity and results.

#### View Defender Experts messages

The Defender Experts messages page lets you track your managed response chat conversations and inquiries you submitted through Ask Defender Experts.

[![Screenshot of Defender Experts messages page.](media/start-using-mdex-xdr/defender-experts-messages.png)](media/start-using-mdex-xdr/defender-experts-messages.png#lightbox)

Select a message topic to open a side panel where you can read through the conversation and reply. You can also perform several actions to manage your messages, including:

- Export the list of messages into a .CSV file
- Mark messages as unread or read
- Group messages according to status, submitter, and reference (for example, incident ID)
- Display messages from a given time period

## How Defender Experts in-portal experiences work together

The home page card, navigation menu, and overview page work together to give you a cohesive user experience flow:

1. You discover Defender Experts from the portal homepage left navigation menu.
2. To open the Defender Experts overview page, select **Defender Experts** &gt; **Overview** from the navigation menu.
3. From the overview page, drill down into specific incidents, investigations, or hunting-related experiences.

This flow reduces friction, improves visibility into managed hunting activity, and helps you more easily understand the scope and impact of Defender Experts.
