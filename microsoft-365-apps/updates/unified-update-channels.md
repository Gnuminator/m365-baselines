---
source: https://learn.microsoft.com/microsoft-365-apps/updates/unified-update-channels
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XaQBb/CTIzX1A9x1eqP8N9CCeLw="
last_modified: Fri, 04 Dec 2026 04:16:50 GMT
learn_updated_at: 2026-08-18T21:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/updates/unified-update-channels
sha256: a8144d69b1728f820e1d4159bd4aecf970a1e525bca4234389d05a428eb15476
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upcoming channel unification: Semi-Annual Enterprise Channel to Monthly Enterprise Channel - Microsoft 365 Apps

Important

The information in this article applies to: [MC1274325](https://admin.cloud.microsoft/?ref=MessageCenter/:/messages/MC1274325) **Upcoming change: Microsoft 365 Apps SAEC and MEC will unify**

Beginning with the Version 2606 update release in July 2026, Microsoft will unify Semi-Annual Enterprise Channel and Monthly Enterprise Channel into a single enterprise-focused channel for Microsoft 365 Apps. This change helps simplify update management while continuing to provide a predictable, enterprise-ready servicing experience.

This article explains what you can expect for devices that are currently configured for Semi-Annual Enterprise Channel. It also describes how the change appears in Microsoft 365 Apps and management tools, and which readiness checks you can do to prepare.

## What changes on devices

- Devices currently configured for Semi-Annual Enterprise Channel receive the same feature and security updates as devices on Monthly Enterprise Channel, beginning with the Version 2606 update release.
- After Version 2606 or later is installed, devices show as Monthly Enterprise Channel in Microsoft 365 Apps experiences, including the File &gt; Account [backstage](https://support.microsoft.com/Office/collab-files/start-backstage-with-the-file-tab) view.
- Users are not expected to experience workflow changes as a result of this change. Existing Microsoft 365 Apps continue to update through their configured management process.
- The first update will be larger than a typical monthly update, depending on the device’s current build. Updating from version 2508 to 2606 will be roughly 1.6 GB. After the transition, future updates are expected to follow the normal Monthly Enterprise Channel [cadence](/en-us/microsoft-365-apps/updates/overview-update-channels) and [size](/en-us/officeupdates/download-sizes-microsoft365-apps-updates).
- Devices with users that meet [Microsoft Copilot requirements](/en-us/microsoft-365/copilot/microsoft-365-copilot-requirements) will become eligible for Copilot after the update because they are on the Monthly Enterprise Channel experience.

## Preparing for the change

Use the following guidance to review your update management configuration, reporting dependencies, and operational readiness before the July update. These checks can help your organization understand how affected devices are managed and how the channel change appears across admin tools.

### What to expect with Cloud Update

[Cloud Update](/en-us/microsoft-365-apps/admin-center/cloud-update-enhancements) in the [Microsoft 365 Apps admin center](https://config.office.com/) is optimized for this change and is designed to support the transition through inventory, onboarding, and channel change.

- Cloud Update evaluates devices as Monthly Enterprise Channel after version 2606 is installed.
- If your tenant uses Cloud Update for Monthly Enterprise Channel, eligible devices will become available for Cloud Update management after the transition.
- Devices that onboard may receive a second update notification in July to complete the channel change to Monthly Enterprise Channel.
- Existing Cloud Update configuration continues to apply, including update profiles, rollout waves, exclusion windows, pause, rollback, and device exclusions.
- If specific devices should not be managed through Cloud Update, use existing controls in Cloud Update, such as [exclusion groups](/en-us/microsoft-365-apps/admin-center/cloud-update-exclusions) or update [profile configuration](/en-us/microsoft-365-apps/admin-center/cloud-update-profiles-channels) changes.

### What to expect with other management tools

Important

Cloud Update takes precedence over other management tools and will automatically onboard eligible devices after updating to version 2606. For more information, see What to expect with Cloud Update.

This section applies to organizations that use Microsoft Intune, Configuration Manager, Group Policy, or other deployment tools to manage Microsoft 365 Apps updates.

- Existing supported update policies continue to be respected. No policy migration or admin action is required for the July update to apply.
- Depending on the management tool, reporting for Microsoft 365 Apps may show as Semi-Annual Enterprise Channel or Monthly Enterprise Channel after Version 2606 is installed. Devices with build numbers higher than 20131.20000 have successfully installed Version 2606.
- Reporting, automation, dashboards, or compliance processes that reference Semi-Annual Enterprise Channel may need to account for devices reporting as Monthly Enterprise Channel after the update.

### Recommended admin actions

- Identify devices currently using Semi-Annual Enterprise Channel and confirm which business groups they support.
- Review how Microsoft 365 Apps updates are managed across your organization.
- Check whether reporting, automation, dashboards, or compliance processes rely on Semi-Annual Enterprise Channel naming and if they need to be updated. Note, reporting in the Microsoft 365 Apps admin center will be accurate.
- If your organization uses Cloud Update for Monthly Enterprise Channel, review Cloud Update profiles, exclusions, and rollout settings before the July update, as devices that are on Semi-Annual Enterprise Channel will begin onboarding automatically if no action is taken.
- Communicate the expected reporting change to service desk, endpoint management, change management, and application owner teams so they understand that affected devices may show as Monthly Enterprise Channel after the July update.

## Frequently asked questions

### Do admins need to take action for Semi-Annual Enterprise Channel devices to receive the July update?

No. Devices currently configured for Semi-Annual Enterprise Channel receive the Version 2606 update through the existing Microsoft 365 Apps update process. No channel migration, reinstallation, or policy migration is required for the July update to apply.

### Will users see a change in Microsoft 365 Apps after the update?

Users are not expected to experience workflow changes as a result of this change. Existing Microsoft 365 Apps desktop apps continue to update through the configured management process.

### Will existing update policies and deployment tools continue to work?

Yes. Existing supported update policies and configurations continue to be respected. Organizations can continue to use Microsoft Intune, Configuration Manager, Group Policy, the Office Deployment Tool, or other supported update solutions to manage updates for Microsoft 365 Apps.

### Can I start moving devices to Monthly Enterprise Channel now?

Yes. You can move devices to Monthly Enterprise Channel before the July update if your organization is ready. Use your existing supported update management process, such as Microsoft Intune, Configuration Manager, Group Policy, the Office Deployment Tool, or Cloud Update, to manage the channel change.

### Will the first update be larger than a typical monthly update?

It might be. The first update may be larger than a typical monthly update, depending on the device’s current build. After the transition, future updates are expected to follow the normal Monthly Enterprise Channel cadence.

### Does this change affect Microsoft Copilot eligibility?

Devices with users that meet Microsoft Copilot requirements may become eligible for Copilot after the update because they are on the Monthly Enterprise Channel experience. Eligibility still depends on the applicable Microsoft Copilot requirements.

### Why are the build numbers different for Semi-Annual Enterprise Channel and Monthly Enterprise Channel?

Starting with version 2606, Semi-Annual Enterprise Channel and Monthly Enterprise Channel will share the same version number but use different build numbers. This is intentional and doesn't mean the releases contain different features or security content. The minor offset in build numbers is necessary to ensure Click-to-Run (C2R) recognizes the build as a valid update when a device is moved from one channel to another.

### Can organizations keep using other update channels?

Yes. This change applies to devices that are currently configured for Semi-Annual Enterprise Channel. Organizations can continue to use other supported update channels for device groups that require a different update experience.

### Why does the app backstage show Monthly Enterprise Channel, but our management tools or reports still show Semi-Annual Enterprise Channel?

After version 2606 or later is installed, Microsoft 365 Apps experiences, including the File &gt; Account backstage view, show affected devices as Monthly Enterprise Channel. Some management tools, reports, dashboards, or automation may continue to show Semi-Annual Enterprise Channel depending on how they identify or refresh channel data. Devices with build numbers higher than 20131.20000 have successfully installed Version 2606.

### Will Cloud Update automatically manage affected devices after the transition?

If your tenant uses Cloud Update for Monthly Enterprise Channel, eligible devices will automatically start onboarding for Cloud Update management after the transition. Existing Cloud Update configuration continues to apply, including update profiles, rollout waves, exclusion windows, pause, rollback, and device exclusions.

### How do I prevent these devices from automatically onboarding with Cloud Update?

If your tenant uses Cloud Update for Monthly Enterprise Channel, eligible devices may start onboarding automatically after the transition. There are a few options to control this experience:

- Start moving devices to Monthly Enterprise Channel now.
- Use existing Cloud Update controls such as [exclusion groups](/en-us/microsoft-365-apps/admin-center/cloud-update-exclusions) or [profile configuration](/en-us/microsoft-365-apps/admin-center/cloud-update-profiles-channels) to exclude these devices from Cloud Update.
- Slow the rollout of Version 2606 to control onboarding.

### Can our organization stay on Semi-Annual Enterprise Channel until September?

Yes. If your organization needs more time to prepare, Semi-Annual Enterprise Channel Version 2508 is supported through September 8, 2026. To stay on Version 2508 after the July release, you must configure your update management tools to prevent devices from receiving Version 2606.

### Should I move devices to Monthly Enterprise Channel after the 2606 update?

Yes. Moving devices fully to Monthly Enterprise Channel after Version 2606 is installed is optional. Version 2606 enables devices configured for Semi-Annual Enterprise Channel to receive the Monthly Enterprise Channel experience. However, some management tools or reports may continue to show Semi-Annual Enterprise Channel until a future update. If your organization wants devices to be fully configured as Monthly Enterprise Channel, use a [supported channel change method](/en-us/microsoft-365-apps/updates/change-channel-for-copilot).
