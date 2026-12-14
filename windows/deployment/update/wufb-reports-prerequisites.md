---
source: https://learn.microsoft.com/windows/deployment/update/wufb-reports-prerequisites
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "9Huem2D9CimzVTUalGSvPIsXun0="
last_modified: Fri, 04 Dec 2026 15:34:23 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-prerequisites
sha256: 5395aff9ad1f4940f34519d06b180d09cc5e256b417c1a00f1c0950ffcad97fa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites for Windows Update for Business reports - Windows Update for Business reports

Before you begin the process of adding Windows Update for Business reports to your Azure subscription, ensure you meet the prerequisites.

## Azure and Microsoft Entra ID

- An Azure subscription with [Microsoft Entra ID](/en-us/azure/active-directory/).
- Devices must be Microsoft Entra joined and meet the below OS, diagnostic, and endpoint access requirements.
    - Devices can be [Microsoft Entra joined](/en-us/azure/active-directory/devices/concept-azure-ad-join) or [Microsoft Entra hybrid joined](/en-us/azure/active-directory/devices/concept-azure-ad-join-hybrid).
- Devices that are [Microsoft Entra registered](/en-us/azure/active-directory/devices/concept-azure-ad-register) only (workplace joined) aren't supported with Windows Update for Business reports.
- The Log Analytics workspace must be in a supported region.
- Data in the **Driver update** tab of the [workbook](wufb-reports-workbook) is only available for devices that receive driver and firmware updates from [Windows Autopatch](/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview).

## Permissions

Accessing Windows Update for Business reports typically requires permissions from multiple sources including:

- [Microsoft Entra ID](/en-us/azure/active-directory/roles/custom-overview) or [Intune](/en-us/mem/intune/fundamentals/role-based-access-control): Used for managing Windows Update client policies through Microsoft Graph API, such as enrolling into reports
- [Azure](/en-us/azure/role-based-access-control/overview): Used for controlling access to Azure resources through Azure Resource Management, such as access to the Log Analytics workspace
- [Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles): Manages access to the Microsoft 365 admin center, which allows only users with certain Microsoft Entra roles access to sign in

**Roles that can enroll into Windows Update for Business reports**

To [enroll](wufb-reports-enable#bkmk_enroll) into Windows Update for Business reports from the [Azure portal](https://portal.azure.com) or the [Microsoft 365 admin center](https://admin.microsoft.com) requires one of the following roles:

- [Intune Administrator](/en-us/azure/active-directory/roles/permissions-reference#intune-administrator) Microsoft Entra role
- [Windows Update deployment administrator](/en-us/azure/active-directory/roles/permissions-reference#windows-update-deployment-administrator) Microsoft Entra role
- [Policy and profile manager](/en-us/mem/intune/fundamentals/role-based-access-control#built-in-roles) Microsoft Intune role
    - Microsoft Intune RBAC roles don't allow access to the Microsoft 365 admin center

**Azure roles that allow access to the Log Analytics workspace**

The data for Windows Update for Business reports is routed to a Log Analytics workspace for querying and analysis. To display or query any of Windows Update for Business reports data, users must have the following roles, or the equivalent permissions for the workspace:

- [Log Analytics Reader](/en-us/azure/role-based-access-control/built-in-roles#log-analytics-reader) role can be used to read data
- [Log Analytics Contributor](/en-us/azure/role-based-access-control/built-in-roles#log-analytics-contributor) role can be used if creating a new workspace or write access is needed

Examples of commonly assigned roles for Windows Update for Business reports users:

| Roles | Enroll through the workbook | Enroll through Microsoft 365 admin center | Display the workbook | Microsoft 365 admin center access | Create Log Analytics workspace |
| --- | --- | --- | --- | --- | --- |
| Intune Administrator + Log Analytics Contributor | Yes | Yes | Yes | Yes | Yes |
| Windows Update deployment administrator + Log Analytics reader | Yes | Yes | Yes | Yes | No |
| Policy and profile manager (Intune role)+ Log Analytics reader | Yes | No | Yes | No | No |
| Log Analytics reader | No | No | Yes | No | No |
| [Global reader](/en-us/azure/active-directory/roles/permissions-reference#global-reader) + Log Analytics reader | No | No | Yes | Yes | No |

Note

The Microsoft Entra roles discussed in this article for the Microsoft 365 admin center access apply specifically to the **Windows** tab of the **Software Updates** page. For more information about the **Microsoft 365 Apps** tab, see [Microsoft 365 Apps updates in the admin center](/en-us/DeployOffice/updates/software-update-status).

Note

If users with **Intune Administrator** or **Windows Update deployment administrator roles** receive a 403 error when accessing WUfB reports, verify that Assignment required is set to **No** for the Windows Update Deployment Schedule Service app (app ID: 61ae9cd9-7bca-458c-affc-861e2f24ba3b) in your tenant's Enterprise applications. Keeping it at No does not affect Windows Update Deployment Schedule Service functionality.

## Operating systems and editions

- Windows 11 Professional, Education, Enterprise, and Enterprise multi-session editions
- Windows 10 Professional, Education, Enterprise, and Enterprise multi-session editions

Windows Update for Business reports only provides data for the standard desktop Windows client version and isn't currently compatible with Windows Server, Surface Hub, IoT, or other versions.

Important

Currently there is a known issue where Windows Update for Business reports doesn't display data for Enterprise multi-session edition devices.

## Windows client servicing channels

Windows Update for Business reports supports Windows client devices on the following channels:

- General Availability Channel
- Windows Update for Business reports *counts* Windows Insider Preview devices, but doesn't currently provide detailed deployment insights for them.

## Windows operating system updates for client devices

Installing the February 2023 cumulative update, or a later equivalent update, is required for clients to enroll into Windows Update for Business reports. This update helped enable [changes to Windows diagnostic data collection](/en-us/windows/privacy/changes-to-windows-diagnostic-data-collection#services-that-rely-on-enhanced-diagnostic-data), which Windows Update for Business reports relies on.

For more information about available updates, see [Windows 11 release information](/en-us/windows/release-health/windows11-release-information) and [Windows 10 release information](/en-us/windows/release-health/release-information).

## Diagnostic data requirements

At minimum, Windows Update for Business reports requires devices to send diagnostic data at the *Required* level (previously *Basic*). For more information about what data each diagnostic level includes, see [Configure Windows diagnostic data in your organization](/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization).

The following levels are recommended, but not required:

- The *Enhanced* level for Windows 10 devices.
- The *Optional* level for Windows 11 devices (previously *Full*).

Device names don't appear in Windows Update for Business reports unless you individually opt in devices by using a policy. The configuration script does this action for you, but when using other client configuration methods, set one of the following policies to display device names:

- CSP: System/[AllowDeviceNameInDiagnosticData](/en-us/windows/client-management/mdm/policy-csp-system#system-allowdevicenameindiagnosticdata)
- Group Policy: **Allow device name to be sent in Windows diagnostic data** under **Computer Configuration\Administrative Templates\Windows Components\Data Collection and Preview Builds**

Tip

Windows Update for Business reports uses [services configuration](/en-us/windows/privacy/manage-connections-from-windows-operating-system-components-to-microsoft-services#bkmk-svccfg), also called OneSettings. Disabling the services configuration can cause some of the client data to be incorrect or missing in reports. For more information, see the [DisableOneSettingsDownloads](/en-us/windows/client-management/mdm/policy-csp-system#disableonesettingsdownloads) policy settings.

Microsoft is committed to providing you with effective controls over your data and ongoing transparency into our data handling practices. For more information about data handling and privacy for Windows diagnostic data, see [Configure Windows diagnostic data in your organization](/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization) and [Changes to Windows diagnostic data collection](/en-us/windows/privacy/changes-to-windows-diagnostic-data-collection#services-that-rely-on-enhanced-diagnostic-data).

## Endpoints

Devices must be able to contact the following endpoints in order to authenticate and send diagnostic data:

| **Endpoint** | **Function** |
| --- | --- |
| `*v10c.events.data.microsoft.com` `eu-v10c.events.data.microsoft.com` for tenants with billing address in the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) | Connected User Experience and Diagnostic component endpoint for Windows 10, version 1803 and later. DeviceCensus.exe must run on a regular cadence and contact this endpoint in order to receive most information for Windows Update for Business reports. |
| `umwatsonc.events.data.microsoft.com` `eu-watsonc.events.data.microsoft.com` for tenants with billing address in the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) | Windows Error Reporting (WER), used to provide more advanced error reporting if certain Feature Update deployment failures occur. |
| `v10.vortex-win.data.microsoft.com` | Connected User Experience and Diagnostic component endpoint for Windows 10, version 1709 or earlier. |
| `settings-win.data.microsoft.com` | Used by Windows components and applications to dynamically update their configuration. Required for Windows Update functionality. |
| `adl.windows.com` | Required for Windows Update functionality. |
| `oca.telemetry.microsoft.com` | Online Crash Analysis, used to provide device-specific recommendations and detailed errors if there are certain crashes. |
| `login.live.com` | This endpoint facilitates your Microsoft account access and is required to create the primary identifier we use for devices. Without this service, devices aren't visible in the solution. The Microsoft Account Sign-in Assistant service must also be running (wlidsvc). |
| `ceuswatcab01.blob.core.windows.net` `ceuswatcab02.blob.core.windows.net` `eaus2watcab01.blob.core.windows.net` `eaus2watcab02.blob.core.windows.net` `weus2watcab01.blob.core.windows.net` `weus2watcab02.blob.core.windows.net` | Azure blob data storage. |

Note

Enrolling into Windows Update for Business reports from the [Azure CLI](/en-us/cli/azure) or enrolling programmatically another way currently isn't supported. You must manually add Windows Update for Business reports to your Azure subscription.

## Log Analytics regions

Windows Update for Business reports can use a Log Analytics workspace in the following regions:

| Compatible Log Analytics regions |
| --- |
| Australia Central |
| Australia East |
| Australia Southeast |
| Brazil South |
| Canada Central |
| Central India |
| Central US |
| East Asia |
| East US |
| East US 2 |
| Eastus2euap(canary) |
| France Central |
| Japan East |
| Korea Central |
| North Central US |
| North Europe |
| South Africa North |
| South Central US |
| Southeast Asia |
| Switzerland North |
| Switzerland West |
| UK West |
| UK south |
| West Central US |
| West Europe |
| West US |
| West US 2 |
