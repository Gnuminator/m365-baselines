---
source: https://learn.microsoft.com/microsoft-365/change-management/configure-release-options
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "0n3MUPmbd1DVFW3vGyOnq1RXlZk="
last_modified: Tue, 15 Dec 2026 18:52:03 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/change-management/configure-release-options?view=o365-worldwide
sha256: be640fcfa6c383eaa341d36780b31af859cffe9dc5058439878f90a83abb5821
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure new Standard and Deferred release options for Microsoft 365

Microsoft 365 delivers updates continuously, enabling organizations to adopt new capabilities without large, infrequent upgrades. To help IT admins manage this pace of change, Microsoft 365 offers a new three-tier, audience-based release model—**Frontier, Standard release, and Deferred release**—so organizations can balance early access with readiness and control.

Important

The Microsoft 365 updates described in this article apply to New Outlook for Windows, Outlook on the web, OneDrive, SharePoint Online, Office for the web, Microsoft Teams, and the Microsoft 365 admin center. They don't currently apply to services other than those listed previously. Check this article for updates to the list of applicable services.

These updates don't apply to Microsoft 365 Apps, which are managed separately via update channels, such as the Current Channel and Monthly Enterprise Channel. For information about release options for Microsoft 365 Apps, see [Overview of update channels for Microsoft 365 Apps](/en-us/deployoffice/overview-update-channels).

## Release options

Use these new release options to align feature delivery with your organization's readiness, governance requirements, and overall change management strategy.

Important

In November 2026, commercial clouds can no longer add users to, remove users from, or modify Targeted release enrollment. However, commercial clouds can view existing Targeted release users via the unified release experience and admins can configure Frontier, Standard release, and Deferred release all in one place. In January 2027, Targeted release will be retired and no longer available to use.

To prepare for the retirement of Targeted release, we recommend configuring Standard release and Deferred release options to manage when users in your organization receive generally available Microsoft 365 services as Microsoft delivers features through the new release model. If your organization has configured Targeted release in the Microsoft 365 admin center, you can continue using your existing configuration until its retired. Use the Message center to stay informed about these updates. For more information, see [Plan for retirement of Targeted release](targeted-release-retirement).

### Frontier program

For pre-GA availability, [Frontier](https://www.microsoft.com/microsoft-365-copilot/frontier-program) provides preview access to innovative and emerging AI and now non-AI capabilities in Microsoft 365 before those features reach general availability. You can opt in users to both Frontier preview *and* assign them to Standard release or Deferred release. Users who are opted in to Frontier receive eligible Microsoft 365 features before general availability. For features that aren't part of Frontier, the user's existing Standard release or Deferred release preference determines when they receive features at GA.

For more information about getting started with the Frontier preview, see [Get started with the Microsoft Frontier program](get-started-frontier).

### Standard release

With **Standard release**, your organization receives new features as soon as they're generally available (GA). Standard release should be the primary release channel for most customers. Microsoft thoroughly tests and validates all features and services before releasing them. For general availability updates, the default release preference for your organization is Standard release. You can update this setting to Deferred release if you need additional time for validation and change management.

If your organization is using Targeted release, you can continue with your existing configuration until Targeted release is retired. Features that aren't in Targeted release follow your configured Standard release or Deferred release preference.

### Deferred release

If you have additional validation requirements, consider using **Deferred release** for some or all users. Deferred release lets you delay deferred-eligible major updates for specific users for approximately 30 days after rollout to the Standard release audience begins. After the 30-day period, deferred-eligible features are released to users in the Deferred release audience. If you have configured Deferred release for your organization, updates that aren't eligible for Deferred release aren't delayed and these updates are released to Deferred release users on the same schedule as Standard release. In the Message center, features included in Deferred release are tagged as both **Major update** and **Deferred feature**.

## How release validation works

Microsoft feature teams validate each new release first, followed by the Microsoft 365 feature team. Then, the feature rolls out to all of Microsoft. At each release phase, Microsoft collects feedback and further validates quality by monitoring key usage metrics before it goes to the public. This series of progressive validations helps make sure the worldwide rollout to general availability (Standard release) is as robust as possible.

As shown in the following figure, you can now use a modern, audience-based release model that includes the Frontier program, Standard release, and Deferred release as release options.

[![Figure displaying audience-based release audiences for Microsoft 365.](media/configure-release-options/audience-based-release-model.png)](media/configure-release-options/audience-based-model-expanded.png#lightbox)

For a comparison of release options, see the following table:

| Release audience | Primary purpose | Feature readiness | Key considerations for IT admins |
| --- | --- | --- | --- |
| **Frontier program** | Early experimentation and feedback | Pre-GA, not fully supported | You must opt in to access Frontier. Frontier features are preview, subject to change, and not governed by GA SLAs. IT admins can control which users have access to which Frontier features and agents. |
| **Standard release (default)** | Default GA rollout | Fully supported GA features | Features are supported, communicated through Message center and release notes, and expected to remain available under standard lifecycle policies. Recommended for most organizations. |
| **Deferred release** | Delayed GA for additional preparation | Fully supported GA features (delayed) | Same functionality as Standard release, delayed 30 days after Standard release (GA) for major updates. Consider if your organization has additional validation requirements. |

For significant updates, Microsoft first notifies you through the [Microsoft Copilot Roadmap](https://www.microsoft.com/microsoft-365/roadmap), formerly known as the Microsoft 365 Roadmap and AI at Work Roadmap. Before rollout, Microsoft notifies you through the [Microsoft 365 Message center](https://go.microsoft.com/fwlink/p/?linkid=2070717).

### What qualifies as a major update

Major updates are communicated at least 30 days in advance when an action is required and might include:

- User impacting changes to daily productivity such as changing a user's inbox, meetings, delegations, sharing and access that might result in help desk calls, or organizational conformance concerns.
- Changes to the themes, web parts, deployed Copilot agents, and other components that might impact customer customizations.
- Increases or decreases to visible capacity such as storage, number of rules, Copilot agents and prompts, items, or durations.
- Rebranding that might cause end-user confusion or result in help desk changes, collateral changes, or URL changes if the new URL isn't \*.cloud.microsoft
- A new service or application deployed with default settings turned on.
- Changes to where data is stored or accessed.

In the Message center, major updates are tagged as **Major update**. For more information about the Message center, see [Message center in the Microsoft 365 admin center](message-center).

## Prerequisites

To configure Standard release and Deferred release options, you need one of the following roles in the Microsoft 365 admin center:

- Office Apps Admin
- Security Admin
- AI Admin

For more information, see [About administrator roles in the Microsoft 365 admin center](../admin-center/about-admin-roles).

### Security groups

To manage group-based exceptions, create or identify a dedicated Microsoft Entra ID security group to use for that release option. For more information about security groups, review the following articles:

- [Learn about groups](/en-us/entra/fundamentals/concept-learn-about-groups)
- [Manage groups with Microsoft Entra admin center](/en-us/entra/fundamentals/how-to-manage-groups)
- [Manage groups with Microsoft Graph PowerShell](/en-us/entra/identity/users/groups-settings-v2-cmdlets)

## Configure general availability release options in Microsoft 365 admin center

Important

For customers in GCC, GCC High, and DoD environments, Standard release (general availability) remains the supported release option following the [retirement of Targeted release](targeted-release-retirement). Currently, Deferred release and Frontier aren't available in government cloud environments. Check this article for future updates regarding availability.

By default, use Standard release for Microsoft 365 service updates. This option meets the needs of most customers. To better manage your organization's readiness and testing needs, you can change the default release selection to Deferred release at any time in the Microsoft 365 admin center. It can take up to 24 hours for the following changes to take effect in Microsoft 365.

Note

The unified release preferences experience is rolling out gradually in mid-November 2026, so it might not be available in your organization yet. Release preferences for Frontier, Standard release, and Deferred release can now be managed through the unified release preferences experience in the Microsoft 365 admin center. The previous experience for managing Standard release and Deferred release preferences will be retired for commercial clouds when the unified release preferences experience becomes available.

To assign users or [security groups](/en-us/entra/fundamentals/concept-learn-about-groups) to Standard release or Deferred release, follow these steps:

1. In the Microsoft 365 admin center, go to **Settings** &gt; **Org settings**.
2. Under the [**Organization profile** tab](https://go.microsoft.com/fwlink/p/?linkid=2067339), select **Release preferences**.
3. From the **Release preferences** panel, choose either **Standard release** or **Deferred release**.
4. Assign any user or security group exceptions. You can add up to 10,000 exceptions to Standard release or Deferred release. Each user in a security group and each user added individually count toward the 10,000-user limit.

    - If you want to assign only a specific user or security group to Deferred release, select **Standard release**, search for the user or group, and select their name.
    - If you want to assign only a specific user or security group to Standard release, select **Deferred release**, search for the user or group, and select their name.

        ![Screenshot of Deferred release in Microsoft 365 admin center.](media/configure-release-options/release-preferences-general-availability.png)
5. Select **Save**.

To opt in to Frontier preview, follow the instructions in [Configure Frontier preview for Microsoft 365 services](get-started-frontier).

Note

If you move users from Standard release to Deferred release, they might lose access to features that aren't available yet in Deferred release.

If the unified release preferences experience hasn't rolled out to your organization yet, you can still manage release options following these steps:

1. In the Microsoft 365 admin center, go to **Copilot** &gt; **Settings**.
2. Under the **View all** tab, select **Copilot Release Preferences: General Availability**.
3. Choose either **Standard release** or **Deferred release**.
4. Add any user or security group exceptions. You can add up to 10,000 exceptions to Standard release or Deferred release. Each user in a security group and each user added individually count toward the 10,000-user limit.
    - If you want to assign only a specific user or security group to Deferred release, select **Standard release**, search for the user or group, and select their name.
    - If you want to assign only a specific user or security group to Standard release, select **Deferred release**, search for the user or group, and select their name.
5. Select **Save**.

## Release option best practices

To balance early access with organizational readiness, use the release options in the following ways:

- Enroll your organization in Standard release to get the latest Microsoft 365 improvements as soon as they reach general availability. Optionally, assign business-critical users to Deferred release to give them more time to prepare for major changes.
- Use Deferred release if you need extra time to validate deferred-capable features before broad rollout. Assign a subset of IT pros or power users to Standard release to evaluate new features for privacy and compliance readiness.
- Plan release phases around user impact and readiness, not individual feature controls, to help manage risk and set clear expectations for users.
- Align your release configuration with your change management and support readiness, including documentation, training, and help desk preparation.
- Review and adjust audience assignments over time as your organization's readiness and change tolerance evolve.
