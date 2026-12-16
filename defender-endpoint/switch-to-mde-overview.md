---
source: https://learn.microsoft.com/defender-endpoint/switch-to-mde-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "jsP/xP5jrqhxcaI87mvW5GDJ3ZE="
last_modified: Mon, 14 Dec 2026 13:25:44 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/switch-to-mde-overview
sha256: a9f0205f94d9136716967dc8f1501401e7f2c5fa4b8e1c991bfd62bfaa4f6a20
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrate to Microsoft Defender for Endpoint from non-Microsoft endpoint protection - Microsoft Defender for Endpoint

If you're ready to move from a non-Microsoft endpoint protection solution to [Microsoft Defender for Endpoint](microsoft-defender-endpoint), or you're interested in what all is involved in the process, use this article as a guide. This article describes the overall process of moving to [Defender for Endpoint Plan 1 or Plan 2](microsoft-defender-endpoint). The following image depicts the migration process at a high level:

[![Diagram depicting the process of migrating to Defender for Endpoint](media/nonms-mde-migration.png)](media/nonms-mde-migration.png#lightbox)

When you migrate to Defender for Endpoint, you begin with your non-Microsoft antivirus/antimalware protection in active mode. Then, you configure Microsoft Defender Antivirus in passive mode, and configure Defender for Endpoint features. Then, you onboard your organization's devices, and verify that everything is working correctly. Finally, you remove the non-Microsoft solution from your devices.

Important

If you want to run multiple security solutions side by side, see [Considerations for performance, configuration, and support](/en-us/defender-endpoint/mde-side-by-side).

You might have already configured mutual security exclusions for devices onboarded to Microsoft Defender for Endpoint. If you still need to set mutual exclusions to avoid conflicts, see [Add Microsoft Defender for Endpoint to the exclusion list for your existing solution](/en-us/defender-endpoint/switch-to-mde-phase-2#step-2-add-microsoft-defender-for-endpoint-to-the-exclusion-list-for-your-existing-solution).

## The migration process

[![The MDE migration process](media/phase-diagrams/migration-phases.png)](media/phase-diagrams/migration-phases.png#lightbox)

The process of migrating to Defender for Endpoint can be divided into three phases, as described in the following table:

| Phase | Description |
| --- | --- |
| [Prepare for your migration](switch-to-mde-phase-1) | During [the **Prepare** phase](switch-to-mde-phase-1): 1. Update your organization's devices. 2. Get Defender for Endpoint Plan 1 or Plan 2.3. Plan roles and permissions for your security team, and grant them access to the Microsoft Defender portal. 4. Configure your device proxy and internet settings to enable communication between your organization's devices and Defender for Endpoint. 5. Get baseline performance data for the devices that are onboarded to Defender for Endpoint. |
| [Set up Defender for Endpoint](switch-to-mde-phase-2) | During [the **Setup** phase](switch-to-mde-phase-2): 1. Enable/reinstall Microsoft Defender Antivirus, and make sure it's in passive mode on devices. 2. Configure your Defender for Endpoint Plan 1 or Plan 2 capabilities. 3. Add Defender for Endpoint to the exclusion list for your existing solution. 4. Add your existing solution to the exclusion list for Microsoft Defender Antivirus. 5. Set up your device groups, collections, and organizational units. |
| [Onboard to Defender for Endpoint](switch-to-mde-phase-3) | During [the **Onboard** phase](switch-to-mde-phase-3): 1. Onboard your devices to Defender for Endpoint. 2. Run a detection test to confirm that onboarding was successful. 3. Confirm that Microsoft Defender Antivirus is running in passive mode. 4. Get updates for Microsoft Defender Antivirus. 5. Uninstall your existing endpoint protection solution. 6. Make sure that Defender for Endpoint working correctly. |
