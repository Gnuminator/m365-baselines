---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/how-to-setup-attack-simulation-training-for-automated-attacks-and-training
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "udmWOtKhPosGmfxrdGc52YpZgFk="
last_modified: Sat, 05 Dec 2026 09:23:12 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/how-to-setup-attack-simulation-training-for-automated-attacks-and-training
sha256: 923c8c69b539b0595812c15ab434c9ae30d4b00c207ff4a1f3438596f7c339e0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up automated attacks and training in Attack Simulation Training - Microsoft Defender for Office 365

Attack simulation training lets you run safe attack simulations to test your organization's phishing risk. It also helps teach users how to spot and avoid phishing attacks. This guide shows you how to set up automated flows with specific techniques and payloads that launch when your chosen conditions are met. Before you start, review the prerequisites to confirm you have the required licensing and permissions.

## Prerequisites

Before you begin, make sure you have:

- Microsoft Defender for Office 365 Plan 2 (included as part of E5).
- Sufficient permissions (Security Administrator role).
- 5-10 minutes to perform the following procedures.

## Send a payload to target users

Use the following steps to create a simulation automation and send a payload to target users:

1. Navigate to [Attack simulation training](https://security.microsoft.com/attacksimulator).
2. Choose **Simulation automations** from the top navigation bar.
3. Press **Create automation**.
4. Name the Simulation automation with something relevant and memorable. *Next*.
5. Pick the techniques you'd like to use from the flyout. *Next*.
6. Manually select up to 20 payloads you'd like to use for this automation, or alternatively select Randomize. *Next*.
7. If you picked OAuth as a Payload, you need to enter the name, logo, and scope (permissions) you'd like the app to have when it's used in a simulation. *Next*.
8. Choose who to target with the payload, if choosing the entire organization highlight the radio button. *Next*.
9. If you don't want to target the entire organization, select **Add Users**. Then search for or filter users in the wizard, and select **Add Users**. *Next*.
10. Customize the training if appropriate, otherwise leave Assign training for me (recommended) selected. *Next*.
11. Customize the landing page displayed when a user is phished if appropriate, otherwise leave as the Microsoft Default. *Next*.
12. Choose if you'd like end user notifications, if so select the delivery preferences and customize where appropriate. *Next*.
13. For Simulation schedule, you can either select **Randomized** or **Fixed**, the recommended option is Randomized, once selected, select *Next*.
14. Depending on your choice of Randomized or Fixed, the schedule details can differ, but select preferences for the selected schedule type, including the start and end dates of the automation. *Next*.
15. For **Launch Details**, select any final options you want, such as using unique payloads, or targeting repeat offenders and then select *Next*.
16. **Submit** and the Simulation automation is set up.
