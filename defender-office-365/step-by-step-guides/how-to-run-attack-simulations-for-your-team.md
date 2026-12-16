---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/how-to-run-attack-simulations-for-your-team
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jXjxNof7p7WJnzKv70BlqqM+0sI="
last_modified: Sat, 05 Dec 2026 09:23:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/how-to-run-attack-simulations-for-your-team
sha256: 175e72171e9c8626b0cc2f6586fcbf7a04cf7f772654de34592c4b94cdb45a9e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to run attack simulations for your team - Microsoft Defender for Office 365

## Overview

Attack simulation training lets you run safe, realistic cyber attack scenarios in your organization. These simulations help you find vulnerable users, policies, and practices before a real attack hits. You can use built-in or custom training to reduce risk and help end users learn about threats. This article walks you through creating and launching a simulated phishing attack, choosing target users, and configuring training assignments. Before you start, you need Microsoft Defender for Office 365 Plan 2 and the Security Administrator role.

## Prerequisites

Before you begin, make sure you have the following prerequisites:

- Microsoft Defender for Office 365 Plan 2 (included as part of E5)
- Sufficient permissions (Security Administrator role)
- 5-10 minutes to perform the following procedures.

## Send a payload to target users

Perform the following steps to send a simulation payload to your target users:

1. Navigate to [Attack Simulation Training](https://security.microsoft.com/attacksimulator) in your subscription.
2. Choose **Simulations** from the top navigation bar.
3. Select **Launch a simulation**.
4. Pick the technique you'd like to use from the flyout, and select **Next**.
5. Name the Simulation with something relevant / memorable and select **Next**.
6. Pick a relevant payload from the wizard, review the details and customize if appropriate, when you're happy with the choice, select **Next**.
7. Choose who to target with the payload. If you're choosing the entire organization, select that option and then select **Next**.
8. Otherwise, select **Add Users** and then search or filter the users with the wizard. Select Add Users and then **Next**.
9. Under **Select training content preference**, leave the default *Microsoft training experience (Recommended)* or select *Redirect to a custom URL* if you want to use the custom URL. If you don't want to assign any training, then select *No training*.
    - You can either let Microsoft assign training courses by selecting *Assign training for me* or you can choose specific modules with *Select training courses and modules myself*
    - Select a Due Date (30, 15, or 7 days) from the drop-down menu.
    - Select **Next** to continue.
10. Customize the landing page displayed when a user is phished if appropriate, or otherwise leave the Microsoft Default.
    1. Under **Payload indicators**, check the box to add payload indicators to email. Adding payloads helps users to learn how to identify the phishing email. Select *Open preview panel* to view the message.
    2. Select **Next** to continue.
11. Choose if you'd like end user notifications, and if so, select the delivery preferences and customize where needed.
    1. Notice that you can also select *default language* for the notification under the **Select default language** drop-down menu.
12. Select when to launch the simulation, and how long it should be valid for. You can also enable *region aware time zone delivery*. This option delivers simulated attack messages to your employees during *their working hours* based on their region. Select **Next**.
13. Send a test if you're ready. Review the summary of choices. Select **Submit**.

### Further reading

To learn how attack simulation training works, see [Simulate a phishing attack with Attack simulation training](../attack-simulation-training-simulations).
