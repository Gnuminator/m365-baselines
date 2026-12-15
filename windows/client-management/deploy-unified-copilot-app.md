---
source: https://learn.microsoft.com/windows/client-management/deploy-unified-copilot-app
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8YvsfooyMiesTJwyvUTcT5pLg6o="
last_modified: Fri, 04 Dec 2026 07:00:49 GMT
learn_updated_at: 2026-11-27T18:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/deploy-unified-copilot-app
sha256: c32ac3a9b1c95355c9529abf578807355af7b001deb32190d8128e0f73eb615a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy the unified Microsoft Copilot application

Note

**The Microsoft 365 Copilot app is now called Microsoft Copilot**. If you previously used the Microsoft 365 Copilot app for work, look for the updated name and icon. Your experience is the same.

Microsoft Copilot application updates existing Microsoft Copilot and Microsoft 365 Copilot app installations to a single Copilot application experience. Use this article to prepare managed devices, configure the required deployment policies, and manage rollout across Windows and Mac devices.

Note

Ensure that `*.cloud.microsoft` isn't blocked within your environment. For more information, see [Microsoft 365 app and network requirements for Microsoft Copilot](/en-us/microsoft-365/copilot/microsoft-365-copilot-requirements#network-requirements), and [Add Microsoft Copilot endpoints to your allow list](/en-us/microsoft-365/copilot/add-copilot-endpoints-allowlist).

## Pilot the unified Copilot application on devices

Use the following instructions to deploy the unified Copilot app for Windows and Mac devices.

### Windows devices

1. Ensure EdgeUpdate is on version `1.3.253.25` or higher.
2. Download the [Copilot update policy file](https://go.microsoft.com/fwlink/?LinkId=2370901).
3. Enable the [Updater Experimentation And Configuration Service Control policy](/en-us/deployedge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol).
    1. On devices that already have the Microsoft Copilot application or the Microsoft 365 Copilot application installed, enable `1` on the [Copilot Unification Allowed policy](copilot-update-policy-control).
    2. On devices without the Copilot application installed, set the [Install policy](copilot-update-policy-control) to `Force Installs`.

### Mac devices

1. Download the latest macOS installer package from here ([x64 device](https://go.microsoft.com/fwlink/?linkid=2375509), [ARM64 device](https://go.microsoft.com/fwlink/?linkid=2375510)).
2. Deploy via Mobile Device Management (MDM) (Intune, Jamf, or other MDM Solutions)
    1. Create an application deployment policy in your MDM solution
    2. Upload the downloaded .pkg installer package.
    3. Assign the deployment only to the devices that you want to participate in the Unified App opt-in program.
    4. Monitor deployment progress and installation status through your MDM.

For deploying via Microsoft Intune, see [Add macOS Line-of-Business (LOB) Apps to Microsoft Intune](/en-us/intune/app-management/deployment/add-lob-macos).

Note

If you have the [AutoUpdateCheckPeriodMinutes policy](/en-us/deployedge/microsoft-edge-update-policies#autoupdatecheckperiodminutes) set to `0`, you won't be able to preview the updated unified Copilot application.

## Prepare for broad rollout of the unified Microsoft Copilot application

Starting in September 2026, Microsoft began the broad rollout to commercial customers. Verify that your network allows access to the [Microsoft Copilot endpoints](/en-us/microsoft-365/copilot/add-copilot-endpoints-allowlist) to allow for seamless update.

We recommend reviewing the new Copilot policies and configuring your devices before deployment.

Note

Microsoft Copilot isn't currently supported in special cloud environments.

### Windows prerequisites

Tenants can manage deployment manually or allow Microsoft to progressively roll out the update by enabling the [Updater Experimentation And Configuration Service Control policy](/en-us/deployedge/microsoft-edge-update-policies#updaterexperimentationandconfigurationservicecontrol). If this is not used, devices with an existing Copilot app may download the package automatically as Microsoft completes the rollout.

If you want to prevent installation of the updated Microsoft Copilot application on Windows devices, set the [Pause Copilot App Unification Rollout registry key](pause-unified-copilot-app-deployment). You can temporarily defer device unification until November 30, 2026. Starting December 1, 2026, unification will be enabled for all eligible devices, and further deferrals will no longer be available.

Users can install Copilot from the Microsoft download site or the Microsoft Store. If you want to prevent user-initiated installations, configure your network, devices, and installation policies accordingly. You can configure the [install policy](copilot-update-policy-control#install-copilot) to prevent user driven installation.

You can also use Offline Windows Installer (.msi) package to deploy the app in your organization.

- Ensure EdgeUpdate is on version `1.3.253.25` or higher.
- Download the installer from here ([x64 device](https://go.microsoft.com/fwlink/?linkid=2370805), [ARM64 device](https://go.microsoft.com/fwlink/?linkid=2360501)), the policy files are present here, [Copilot update policy file](https://go.microsoft.com/fwlink/?LinkId=2370901).
- Deploy using one of these tools: [Microsoft Intune](/en-us/intune/fundamentals/what-is-intune), [Microsoft Configuration Manager](/en-us/intune/configmgr/core/understand/introduction), [Group Policy](/en-us/troubleshoot/windows-server/group-policy/use-group-policy-to-install-software), or any software deployment solution.

Note

If you have configured an Intune policy to deploy Microsoft 365 Copilot app through Store ([Add Microsoft Store Apps to Microsoft Intune - Microsoft Intune | Microsoft Learn](/en-us/intune/app-management/deployment/add-microsoft-store)), an update of the policy will be required to refer to the unified Copilot app in the configuration.
