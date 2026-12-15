---
source: https://learn.microsoft.com/defender-for-identity/deploy/activate-sensor
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "5hyC54agqWX8LjNuGzusd3TCl/w="
last_modified: Sat, 05 Dec 2026 09:04:04 GMT
learn_updated_at: 2026-11-17T18:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-for-identity/deploy/activate-sensor
sha256: 898c207fc47863ff7b0bb284a049132fe2fdc4a9cfbfdff76abc8b280e975a31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Activate the Microsoft Defender for Identity sensor v3.x - Microsoft Defender for Identity

For complete protection of your on-premises deployment, activate the Microsoft Defender for Identity sensor v3.x on all eligible servers. Supported server types include domain controllers. They also include Active Directory Federation Services (AD FS), Active Directory Certificate Services (AD CS), and Microsoft Entra Connect servers that aren't domain controllers. Eligible servers must meet the sensor v3.x prerequisites, including Windows Server 2019 or later. For supported servers running older operating systems, [deploy the Defender for Identity sensor v2.x](install-sensor) instead.

Note

Activating the Defender for Identity sensor v3.x on AD FS, AD CS, and Microsoft Entra Connect servers that aren't domain controllers is in preview.

## Prerequisites

See [Microsoft Defender for Identity sensor v3.x prerequisites](deploy-sensor-v3) for system requirements and [Sensor version limitations](deploy-sensor-v3#sensor-version-limitations) for supported scenarios before activating the Defender for Identity sensor v3.x on eligible servers.

## Turn on automatic sensor activation

Note

Automatic sensor activation and automatic Windows auditing are available only after your organization has an active license that includes Microsoft Defender for Identity.

When **Automatic sensor v3.x activation** is enabled, Microsoft Defender automatically activates sensor v3.x on eligible domain controllers, AD FS, AD CS, or Microsoft Entra Connect servers that you onboard to Microsoft Defender for Endpoint. The servers must run Windows Server 2019 or later.

Automatic activation doesn't install a separate Defender for Identity sensor package. It activates the sensor capability on eligible servers that are already onboarded to Defender for Endpoint. Servers that already have a Defender for Identity sensor aren't targeted by this flow.

On the **Advanced features** page in the Microsoft Defender portal at https://security.microsoft.com/securitysettings/identities, use the **Automatic sensor v3.x activation** toggle to turn on automatic activation for eligible servers. Automatic activation applies only to eligible servers onboarded to Microsoft Defender for Endpoint.

- Turn on the setting to automatically activate eligible servers when they're discovered.
- Turn off the setting to stop future automatic activations.

The **Advanced features** page also includes **Automatic Windows auditing configuration**. For details, see [Configure automatic Windows event auditing](configure-windows-event-collection#configure-defender-for-identity-to-collect-windows-events-automatically).

## Activate the Defender for Identity sensor v3.x

To activate the Defender for Identity sensor v3.x on an eligible server, follow these steps:

1. On the **Sensor management** tab of the **On-premises** page in the Microsoft Defender portal, select the eligible server where you want to activate the sensor v3.x.
2. Select **Activate**, and confirm your selection when prompted.
3. When v3.x sensor activation for the selected server is complete, a green success banner appears. In the banner, select **Click here to see the onboarded servers**. The **Sensor management** tab opens, where you can check the sensor's health.

    [![Screenshot of the successful sensor activation banner with a link to view onboarded servers.](media/activated-sensor.png)](media/activated-sensor.png#lightbox)

## Onboard a server without Defender for Endpoint deployment

Use onboarding without Defender for Endpoint deployment to activate the Defender for Identity sensor v3.x on eligible servers. Supported servers include domain controllers, AD FS, AD CS, and Microsoft Entra Connect.

Note

This onboarding method supports new Defender for Identity sensor v3.x deployments on eligible servers that don't have sensor v2.x installed. The standalone onboarding package activates sensor v3.x on the Windows Sense platform in restricted identity-only mode. It doesn't deploy or license the full Defender for Endpoint experience. The server still requires connectivity to Defender for Endpoint cloud services because the underlying Sense component uses that infrastructure.

1. [Configure your network environment to ensure connectivity with Defender for Endpoint](/en-us/defender-endpoint/configure-environment#enable-access-to-microsoft-defender-for-endpoint-service-urls-in-the-proxy-server). Allow the applicable streamlined URLs for [commercial environments](/en-us/defender-endpoint/streamlined-device-connectivity-urls-commercial?tabs=Windows) or [US Government environments](/en-us/defender-endpoint/streamlined-device-connectivity-urls-gov).
2. On the **Sensor management** tab of the **On-premises** page in the Microsoft Defender portal, select **Download onboarding package**.
3. In the **Download onboarding package** pane, expand **Windows Server 2019 or later**, enter a **Package name**, and select **Generate package**.

    [![Screenshot of the Download onboarding package pane with package name and Generate package options for Windows Server 2019 or later.](media/activate-sensor/sensor-deployment-package-options.png)](media/activate-sensor/sensor-deployment-package-options.png#lightbox)
4. When the package is ready, download it and copy the access key.

    Important

    The access key is used only during sensor installation. Regenerating the key invalidates the existing key, and installations that use the previous key fail.
5. Copy the downloaded package to the server.
6. Extract the package, making sure the `resources` subfolder is preserved.
7. Open PowerShell as an administrator, change to the extracted folder, and run the onboarding script:

    ```powershell
    Set-Location .\DfiOnboarding
    .\DefenderForIdentityV3StandaloneOnboardingScript.cmd
    ```
8. When prompted, enter the access key from the Microsoft Defender portal. The input is masked.

Servers onboarded to Microsoft Defender for Identity only appear as **Can be onboarded** in device inventory. This status is expected and refers to Microsoft Defender for Endpoint onboarding. To check the v3.x sensor's health, use the **Sensor management** tab.

## Confirm sensor activation

To confirm that the v3.x sensor is working:

1. On the **Sensor management** tab of the **On-premises** page in the Microsoft Defender portal, check that the activated server is listed.

Note

The first Defender for Identity sensor v3.x activation in your environment might take up to an hour to show as **Running** on the **Sensor management** tab. Subsequent activations appear within five minutes. Activation doesn't require a restart.

## What if I want to add Defender for Endpoint later?

If you onboarded a server with Defender for Identity only and now want to add Defender for Endpoint, follow these steps:

1. [Offboard the server and remove the v3.x sensor](../uninstall-sensor#offboard-a-server-without-defender-for-endpoint-deployment).
2. [Onboard the server to Defender for Endpoint](/en-us/defender-endpoint/onboard-server).
3. After the server appears on the **Sensor management** tab, activate the Defender for Identity sensor v3.x.
