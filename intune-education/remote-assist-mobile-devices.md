---
source: https://learn.microsoft.com/intune-education/remote-assist-mobile-devices
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "46tDl3q2P1F6ADVR5av2BocjQMw="
last_modified: Sat, 05 Dec 2026 20:45:12 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/remote-assist-mobile-devices
sha256: 9155078f70d73eab8a7d5788d99661e651eb0ebdff127abc849dcf87905155d3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote assistance for managed devices - Intune for Education

Use the following tools to remotely help students and teachers with their managed devices:

- [Remote Help](/en-us/intune/remote-help/) is a cloud-based solution for secure help desk connections with role-based access controls.
- [Microsoft Teams](https://www.microsoft.com/microsoft-teams/) is the hub for teamwork where you can chat, meet, and collaborate no matter where you are.
- [Quick Assist](/en-us/windows/client-management/client-tools/quick-assist) is a Windows application that lets two people share a device over a remote connection.
- [TeamViewer](https://www.teamviewer.com/) is a third-party program that you purchase separately. It provides a comprehensive set of remote access and support capabilities. The Intune and [TeamViewer integration](/en-us/intune/device-management/tools/teamviewer-legacy) enables remote support using TeamViewer, and the connector is managed directly in Intune.
- [Remote control](/en-us/intune/configmgr/core/clients/manage/remote-control/introduction-to-remote-control) is a feature of Microsoft Endpoint Configuration Manager (ConfigMgr) for remotely administering and viewing workgroup and domain-joined computers.

## Supported features and scenarios

The following table shows the features and scenarios supported by each remote assistance option. A check mark (✅) indicates that the feature or scenario is supported, and a cross mark (❌) indicates that it's not supported.

| Features, platforms, licensing | Remote Help | Teams | Quick Assist | TeamViewer (Intune) | Remote control (ConfigMgr) |
| --- | --- | --- | --- | --- | --- |
| Remote view and control | ✅ | ✅ | ✅ | ✅ | ✅ |
| Elevated admin access | ✅ | ❌ | ❌ | ✅ | ✅ |
| Chat | ✅ | ✅ | ✅ | ✅ | ❌ |
| File transfer | ❌ | ✅ | ❌ | ✅ | ✅ |
| Unattended access | ❌ | ❌ | ❌ | ✅ | ✅ |
| Simultaneous remote control | ✅ | ✅ | ✅ | ❌ | ❌ |
| Multi-user support | ❌ | ❌ | ❌ | ✅ | ✅ |
| Remote actions | ❌ | ❌ | ❌ | ✅ | ✅ |
| Over-the-internet support | ✅ | ✅ | ✅ | ✅ | ❌ |
| RBAC | ✅ | ✅ | ❌ | ✅ | ✅ |
| Audit reporting | ✅ | ✅ | ❌ | ✅ | ✅ |
| Support for Windows | ✅ | ✅ | ✅ | ✅ | ✅ |
| Support for Android, macOS | ✅ | ✅ | ❌ | ✅ | ❌ |
| Support for iOS | ❌ | ✅ | ❌ | ✅ | ❌ |
| Integrated with Windows – no extra app required | ❌ | ❌ | ✅ | ❌ | ❌ |
| Requires device to be [co-managed](/en-us/intune/configmgr/comanage/overview) | ❌ | ❌ | ❌ | ❌ | ✅ |
| Requires licensing | ✅ | ✅ | ❌ | ✅ | ✅ |

## Licensing requirements

- Remote Help is available as a standalone add-on to Intune or as part of the Intune Suite. Microsoft Intune and Remote Help are included in the following [Microsoft 365 Education](/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-education) plans:
    - Microsoft 365 A1 for devices
    - Microsoft 365 Education A3 Faculty and Student Use Benefit
    - Microsoft 365 Education A5 Faculty and Student Use Benefit
- Teams requires Microsoft 365 licensing.
- Use of TeamViewer and Intune requires licensing from both TeamViewer and Intune.
- Remote control is a feature of Configuration Manager and requires Configuration Manager licensing.
