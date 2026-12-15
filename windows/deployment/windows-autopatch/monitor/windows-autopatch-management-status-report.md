---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/windows-autopatch-management-status-report
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tqUYrhD4uoW8yPdmUc/xDLI7BWM="
last_modified: Fri, 04 Dec 2026 04:59:42 GMT
learn_updated_at: 2026-10-09T20:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-management-status-report
sha256: a35e443f1d569e85a3ef34b0c39c0a141c2acac001bd25383aea52c657fc9180
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopatch management status report

The Windows Autopatch management status report is a unified, device‑centric report that provides a tenant‑wide view of all Microsoft Intune‑managed Windows 10/11 devices. This report includes devices managed through cloud-based update policies, including standard update rings, as well as devices that aren't currently targeted by any update policy.

It helps you identify devices that may have fallen through the cracks. It helps ensure that no device is overlooked when assessing update readiness or compliance.

## To view this report

1. Go to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** from the left navigation menu.
3. Under the **Overview** or **Windows updates &gt; Monitor** sections, select **Autopatch management status**.

This version of the report includes:

- Device inventory of all Intune-managed Windows devices
- Content-type enrollment status for policies related to feature updates, quality updates, and driver and firmware updates
- Update management mechanism: Windows Autopatch cloud policies, update rings, or other
- Alert integration indicator for active update alerts
- Hotpatch readiness status

| Field name | Description |
| --- | --- |
| Quality update approval policies | Count of devices that are enrolled in Windows Autopatch quality update approval policy. *Note*: This doesn't include devices managed by the update rings or Windows Autopatch groups. |
| Feature update policies | Count of devices that are enrolled in Windows Autopatch feature update policy. |
| Driver updates policies | Count of devices that are enrolled in Windows Autopatch driver update policy. |
| Update rings | Count of devices that are part of update ring policies. |
| Other | Count of devices that are enrolled in Microsoft Intune but aren't part of either cloud policies or update ring policies. |
| Hotpatch enabled | Devices that are part of the Windows quality update policy and with **Allow rebootless updates** toggle set to enabled or have hotpatching enabled by default for the tenant. |
| Update types enrolled in cloud policies | Windows update types that are managed for the device through Windows Autopatch cloud policies. Values can include any combination of feature, quality, and driver updates, or none if no cloud update policies apply. |
| Assigned to update rings | Content types in which the devices are enrolled being part of the cloud approval policies. |
| Alerts | Active alerts associated with the device. |
