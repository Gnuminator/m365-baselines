---
source: https://learn.microsoft.com/hololens/hololens-mdm-configure
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "E3Cgws1tSfNjuvQp5+rejYSWbHU="
last_modified: Sat, 12 Dec 2026 16:32:15 GMT
learn_updated_at: 2025-03-06T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/hololens/hololens-mdm-configure
sha256: c5da97f11b899b7ee659289bab1ce790ef8205235faa538a662464f5c620d9f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using Microsoft’s Endpoint Manager Intune to manage HoloLens devices

There are numerous different settings you can manage via Mobile Device Management (MDM). Using Microsoft Intune, devices can be grouped together and configurations can be deployed to those groups of users or devices. Apps can also be deployed and managed, setting up devices to connect to your network, as well as configuring updates to occur at the time desired and on the update ring needed.

## How to manage via Microsoft Intune

### Device categories and groups

Using Microsoft Intune, you can create device categories to automatically add devices to groups based on categories that you create, such as Engineering, Medical, based on location of your devices, development specific devices, and so on. Groups can be dynamic or manually managed, allowing for the level of control you need. Once a group is created, it can have policies, apps, and compliance profiles assigned to that group. A group can be used again and again to receive different configurations.

The idea is to make it easier to manage your devices running Windows Holographic for Business. By default all HoloLens 2 devices are running Windows Holographic for Business, but HoloLens (1st gen) devices can be upgraded with a license to be managed as well.

Read more: [Categorize devices into groups](/en-us/mem/intune/enrollment/device-group-mapping)

### Device configuration profiles

Intune includes settings and features that you can enable or disable on different devices within your organization. These settings and features are managed using profiles. For example, you can create a profile that enables Kiosk, or uses Microsoft Defender Smart Screen on your devices running Windows Holographic for Business. Most of these can be modified via [CSPs](/en-us/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers) (Configuration service providers). You can also choose to enable sets of policies that are part of our [common device restrictions](hololens-common-device-restrictions).

You can also create custom profiles. You can [use OMA-URI](/en-us/troubleshoot/mem/intune/deploy-oma-uris-to-target-csp-via-intune) (Open Mobile Alliance - Uniform Resource Identifier) to customize some settings, create device restrictions, and configure a virtual private network (VPN) and Wi-Fi.

[Get started with configuration profiles](/en-us/mem/intune/configuration/device-profiles), and [profile overview](/en-us/mem/intune/configuration/device-profile-create).

## Examples of what can be managed and configured

Using MDM to manage devices gives a wide array of items that can be selected. Most of these items are configured via a CSP ([Configuration Service Providers](/en-us/windows/configuration/provisioning-packages/how-it-pros-can-use-configuration-service-providers)). These help get the proper policies, configurations, and files to your devices. Here's the [full list of policies supported on HoloLens 2](/en-us/windows/client-management/mdm/policies-in-policy-csp-supported-by-hololens2).

### Wi-Fi

[Wi-Fi settings](/en-us/mem/intune/configuration/wi-fi-settings-configure) assigns wireless network settings to users and devices. When you assign a Wi-Fi profile, users get access to your corporate Wi-Fi without having to configure it themselves.

Learn more about [configuring your network for HoloLens](hololens-commercial-infrastructure)

### Certificates

Certificates help improve security by providing account authentication, Wi-Fi authentication, VPN encryption, and SSL encryption of web content. Although administrators can manage certificates on devices manually through provisioning packages, it’s a best practice to use your MDM system to manage those certificates throughout their entire lifecycle – from enrollment through renewal and revocation. Your MDM system can automatically deploy these certificates to the devices’ certificate stores after you enroll the device (as long as the MDM system supports the Simple Certificate Enrollment Protocol (SCEP) or Public Key Cryptography Standards #12 (PKCS#12). MDM can also query and delete enrolled client certificates or trigger a new enrollment request before the current certificate is expired.

### Proxy

Most corporate intranet networks leverage a proxy to manage internal traffic. With HoloLens 2 you can configure a proxy server for ethernet and Wi-Fi connections. These settings don't apply to VPN connections. For more details on proxy settings for Windows 10, see [NetworkProxy CSP](/en-us/windows/client-management/mdm/networkproxy-csp).

### VPN

Organizations often use a VPN to control access to apps and resources on their company’s intranet. HoloLens 2 supports SSL VPN connections, which require a downloadable plugin from the Microsoft Store and are specific to the VPN vendor of your choice.

- Read more about [VPN on HoloLens](hololens-network#vpn).
- For more information about VPN profiles, see the [VPNv2 CSP](/en-us/windows/client-management/mdm/vpnv2-csp).

### Deploy and manage apps

Using Intune, you can add apps to your devices running Windows Holographic for Business. An MDM solution enables IT decision-makers and administrators to privately auto-install (push) their in-house, line-of-business apps, or purchase apps through the store for a group of users. There are many ways to deploy apps, including:

- [Intune and Company Portal](app-deploy-intune)
- [Microsoft Store for Business](app-deploy-store-business)

Learn more about app management through Intune:

- [Add apps to Intune](/en-us/mem/intune/apps/apps-add)
- [Add Microsoft Store apps](/en-us/mem/intune/apps/store-apps-windows)
- [Add apps you create](/en-us/mem/intune/apps/lob-apps-windows)
- [Assign apps to groups](/en-us/mem/intune/apps/apps-deploy)

### Software updates

Intune includes a feature called update rings for Windows 10 devices. These update rings include a group of settings that determine how updates are installed. For example, you can create a maintenance window to install updates, or choose to restart after updates are installed. An update ring can be applied to multiple devices running Windows Holographic for Business. Read more about how to [Manage HoloLens updates](hololens-updates) and [Manage software updates via Intune](/en-us/mem/intune/protect/windows-update-for-business-configure).

### Configure kiosk mode

Using the shared or guest PC features available in Intune, you can configure Windows Holographic for Business devices to run as a kiosk. These devices can run one app (single-app kiosk mode), or run multiple apps (multi-app kiosk mode). Kiosk mode is a UI to control which identities have access to which apps by default. Learn how to [set up HoloLens as a kiosk](hololens-kiosk)

## How MDM syncs work

When a device syncs to MDM, it communicates to see what it needs to be applied to the device; this is when policies are applied to the device.

### What happens during an MDM sync

- Policies are applied to the device
- The device is checked to be compliant with any [compliance profiles](/en-us/mem/intune/protect/device-compliance-get-started) you've created
- Access tokens are refreshed

### What doesn't happen during sync

Line of Business (LOB) App installation:

- Required LOB Apps are installed when setting up a device, after that LOB app updates are offered on a 24 hour check-in.
    - See [more about MDM app installs](app-deploy-intune#about-lob-app-updates).

### When does an MDM sync occur

Syncing with MDM occurs under the following conditions

- When the device is first enrolled with MDM
    - This includes [Autopilot](hololens2-autopilot) or adding the [first user to the device during OOBE](hololens-enroll-mdm#auto-enrollment-in-mdm), as well as [enrolling a local or MSA user](hololens-enroll-mdm#for-single-user-devices)
- When the user manually presses the sync button in the Settings app
- Regular check in intervals
    - On a regular 8 hour interval on established devices
    - On a more frequent interval during the first 24 hours
    - For specifics read [How long does it take for devices to get a policy, profile, or app after they're assigned?](/en-us/mem/intune/configuration/device-profile-troubleshoot#how-long-does-it-take-for-devices-to-get-a-policy-profile-or-app-after-they-are-assigned)
- When a policy or profile is assigned

Read more at [What actions cause Intune to immediately send a notification to a device?](/en-us/mem/intune/configuration/device-profile-troubleshoot#what-actions-cause-intune-to-immediately-send-a-notification-to-a-device)
