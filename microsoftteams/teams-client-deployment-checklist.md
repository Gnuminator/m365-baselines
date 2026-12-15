---
source: https://learn.microsoft.com/microsoftteams/teams-client-deployment-checklist
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "89EvvIPC4Dor13mNYJX0v9uBKes="
last_modified: Fri, 04 Dec 2026 07:47:09 GMT
learn_updated_at: 2026-02-04T04:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/teams-client-deployment-checklist
sha256: 7317549aed3c8efacb2f7222ce8023db56ab401757f8c8b6fb2703cbccadfbe4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deployment checklist for the Teams client - Microsoft Teams

As part of the deployment for the Teams client, we have information on the executables, locations, and the installer package of the client. Organizations may have different settings in their environment, such as antivirus, network settings, QoS, and so on.

- Name and location: Teams client uses ms-teams.exe & ms-teamsupdate.exe for installation. These files are located in: "Program Files\WindowsApps\MSTeams\_[appversion]\_[cpu arch]\_\_8wekyb3d8bbwe".
- MSIX Installer technology stays current with the newest OS patches. Customers with installation problems in the past may resolve them with the latest OS updates.

Note

Make sure your third-party software is ready to function with the Teams client.

## Checklist

- **OS/WV2 prerequisites**: Make sure the device has an updated Operating System (OS) and WebView2 (WV2) version. see [Teams client system requirements](teams-client-system-requirements). **NOTE**: The Teams client doesn't work on lower OS versions.
- **Device policies restrictions**: [Policies](/en-us/microsoftteams/troubleshoot/teams-administration/fix-new-teams-installation-issues#policy-settings-prevent-download-and-installation) must not block the Teams installation (MSIX) and the Teams Meeting add-in (MSI) or the [Webview2 updater](/en-us/microsoft-edge/webview2/concepts/enterprise).
- **Network considerations**: For a good meeting experience, review any configuration to make sure the correct Teams file paths or binary name is being used. Some examples include configurations for:
    - **Local Firewalls:** If you use Windows Firewall policies to define inbound/outbound rules specific to the Teams application, you need to update them to reference the Teams executable name and path. With each update, the Teams executable path changes. One approach for creating rules that account for the path change is to use Windows Defender Application Control (WDAC) application tagging policies. For an example, refer to the following guidance: [WDAC Application Tagging for Teams](https://aka.ms/new-teams-WDAC).
    - **Split Tunneling/Proxy:** If you're referencing a [split tunneling](/en-us/microsoft-365/enterprise/microsoft-365-vpn-split-tunnel) and/or [proxy](/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles) configuration, ensure that any references include the Teams client executable and path.
    - **Quality of Service (QoS):** If your organization's set up QoS, refer to the following guidance related to Teams:
        - [Implement Quality of Service metrics in Microsoft Teams](qos-in-teams)
        - [Implement Quality of Service (QoS) in Microsoft Teams clients](qos-in-teams-clients)
        - [Configure QoS settings in the Teams admin center](meetings-real-time-media-traffic)
- **Software blocks**: Any management software including [Antivirus](/en-us/microsoftteams/troubleshoot/teams-administration/include-exclude-teams-from-antivirus-dlp) or [AppLocker](applocker-in-teams) should include the Teams client. For third-party products, refer to the manufacturer's documentation.
- **Machine-wide deployment or multi-user devices**: Use [Microsoft 365 apps](teams-client-deploy-with-m365apps) or [teamsbootstrapper](teams-client-bulk-install) to deploy Teams machine-wide.
- **Make sure all users have Teams installed**: As Teams is deployed, track usage to validate that intended users and systems are updated via the [usage report for Teams client](teams-client-usage-report).

## Learn more

- [Upgrade to new Microsoft Teams with Microsoft 365 Apps](teams-client-deploy-with-m365apps)
- [Teams client for Mac - Overview and prerequisites](teams-client-mac-install-prerequisites)
- [Upgrade to Teams for Virtualized Desktop Infrastructure (VDI)](teams-client-vdi-requirements-deploy)
