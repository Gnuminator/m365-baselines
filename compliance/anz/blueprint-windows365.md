---
source: https://learn.microsoft.com/compliance/anz/blueprint-windows365
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TEkKgE0YwXawfxKtoYwXMGI15V8="
last_modified: Sat, 05 Dec 2026 08:22:51 GMT
learn_updated_at: 2025-10-08T17:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/blueprint-windows365
sha256: 3de4605f9e195322530b33c84e5a8a885be59d5a5fdbe76b40ce0fb395b7b3c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configuration guidance for Windows 365 aligned to the ASD Blueprint - ASD Blueprint

Windows 365 Enterprise Cloud PC is a cloud-based Desktop-as-a Service (DaaS) that automatically creates Windows 365 virtual machine (Cloud PCs) for your end users. It provides the productivity, security, compliance at *Protected* level, and collaboration benefits of Microsoft 365.

An Australian Government Infosec Registered Assessors Program (IRAP) assessment of Microsoft 365 available in the [Microsoft Service Trust Portal](https://servicetrust.microsoft.com/Viewpage/AustraliaIRAP) includes Windows 365 in the scope of assessed services. The service is assessed to hold up to *Protected* level of data. *Protected* is the highest level of security assessment applicable to a public cloud service in Australia. The service is built with [Zero Trust](/en-us/windows-365/enterprise/security) and is [encrypted while in transit and at rest](/en-us/windows-365/enterprise/encryption).

However, as with any new service deployed into a sensitive environment, introducing Windows 365 requires some specific configuration. This configuration planning guide is dedicated to addressing the considerations necessary for the successful deployment of Windows 365 within an operational framework that handles sensitive information. This guidance assumes access to Windows 365 subscription licensing and Microsoft 365 Enterprise E3 or E5, in alignment with the [Australian Signals Directorate (ASD) Blueprint for Secure Cloud](https://blueprint.asd.gov.au/) configuration guidance for Microsoft 365. This guide is intended to be used with the following documents:

- [Microsoft Protective Security Policy Framework (PSPF) Guide](pspf-overview): Prescriptive guidance on using Microsoft products to adhere to PSPF requirements.
- [Microsoft Essential 8 Guide](e8-overview): Prescriptive guidance on using Microsoft products to adhere to Essential 8 for Maturity Levels 1 to 3.
- [Australian Signals Directorate (ASD) Blueprint for Secure Cloud](https://blueprint.asd.gov.au/): Link to the ASD Blueprint, providing practical guidance for organizations to consider alongside the requirements in the ISM and PSPF when designing, configuring, and deploying cloud workspaces.

## Planning Windows 365

The [Windows 365 Enterprise Documentation](/en-us/windows-365/enterprise/) is a comprehensive guide for Windows 365 Cloud deployment. To align to the [ASD Blueprint](https://blueprint.asd.gov.au/) and highly regulated industries in Australia, this article should be used with the Windows 365 Enterprise Documentation.

Tip

Both Cloud PCs and physical PCs can be managed through Intune, allowing the use of existing controls like your security baselines, including Essential 8, role-based access control (RBAC), analytics applicable to your physical devices to also be applied to your Cloud PCs.

## Setting up a provisioning policy

Follow the instructions as per [create provisioning policies for Windows 365 guidance](/en-us/windows-365/enterprise/create-provisioning-policy), with the following specific steps to align with the ASD Blueprint.

### General tab

In the join type details, it's recommended to select **Microsoft Entra join** and **Microsoft hosted network** whenever possible. This selection provides an optimal end-user experience combined with administrative ease of management, security, and simplicity. From a network and security standpoint, this configuration treats the Cloud PC as an isolated device that can only connect to on-premises and specified private resources via a secure VPN.

For Cloud PC users needing on-premises access, refer to [Create Azure network connections for Windows 365](/en-us/windows-365/enterprise/create-azure-network-connection). It's recommended to create two provisioning policies: one for hybrid join users to limit unnecessary access per the [Information Security Manual (ISM) Protect Principle 11](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism), and another users who don't require on-premises access, ensuring optimal performance and security.

The ISM has no mandatory requirements regarding location storage of data. Microsoft recommends for best end-user experience that you provision Cloud PCs to the closest region that your users are connecting from. For applications that are sensitive to high latency, they also can benefit from targeting regions closer to the user or backend systems to ensure an optimal end user experience. For most common use-cases following the ASD Blueprint, users are in Australia, for example, for **Microsoft Entra Join** and **Microsoft hosted network**:

1. Select *Geography* **Australia**.
2. Select *Region* **Automatic (recommended)**

    For more information on other Azure geographies and regions available for provisioning a Windows 365 Cloud PC, see [Supported geographies and regions for Cloud PC provisioning.](/en-us/windows-365/enterprise/requirements?tabs=enterprise%2Cent#supported-azure-regions-for-cloud-pc-provisioning)
3. Select **Use Microsoft Entra single sign-on** (SSO). SSO should be **enabled** as your default setting. For more information, see [Windows 365 identity and authentication.](/en-us/windows-365/enterprise/identity-authentication)
4. Select **Next**.

### Configuration tab

#### Windows settings

For Language and region, select **English (New Zealand)**.

Note

English (Australian) isn't yet available for Windows 365. We recommend selecting New Zealand option is most similar to Australian English.

#### Cloud PC naming

For Cloud PC naming, if you don't need to have a specific naming convention, then we recommend leaving this box unchecked. Microsoft automatically creates a PC name when the Cloud PC is provisioned. The default Cloud PC name is prefixed with `CPC`.

#### Additional services

Microsoft recommends using Autopatch for Windows 365 Enterprise and Frontline Dedicated Mode. It assists your organization achieving Essential 8 Maturity Level 3 for your endpoints.

For more information on using Autopatch in an Essential 8 aligned setting, see [Essential 8 guidance using Autopatch for Windows 365](e8-patch-os#autopatch-for-windows-365).

Select **Next**. Provisioning of Cloud PCs starts once you select **Create**.

The remaining steps for **scope tags**, **assignment**, and **review + create** are as per the [provisioning policies guide for Windows 365](/en-us/windows-365/enterprise/create-provisioning-policy).

Tip

Scope tags are used to provide granular administrative control in an environment. For more information, see [using RBAC and scope tags](/en-us/mem/intune/fundamentals/scope-tags).

Provisioning of Cloud PCs will commence once you have pressed **create**.

## Windows 365 Application recommendations

Windows App provides a unified experience for users to connect to any one of Microsoft DaaS such as Windows 365 Cloud PCs, [Azure Virtual Desktop](/en-us/azure/virtual-desktop/) or [Dev Box](/en-us/azure/dev-box/). Desktop access is available through either the lightweight installable client or a modern HTML5 browser.

Download the Windows App at:

- https://windows365.microsoft.com, or
- Microsoft Store app and searching for *Windows App*.

To further secure access to a Cloud PC desktop, via Windows App (client or browser), organizations can use the use of [Conditional access policies](/en-us/windows-365/enterprise/set-conditional-access-policies) for authorization and compliance, and/or [Mobile Application Management (MAM)](https://techcommunity.microsoft.com/blog/windows-itpro-blog/mam-for-windows-365-and-azure-virtual-desktop/4171051) configuration policies for data governance.

### Forcing Windows App usage

To enforce use of the **Windows App** when connecting to [windows.cloud.microsoft.com](https://windows365.microsoft.com), you can block access to the platform using Browsers.

By following these steps, you can ensure that users are required to use the Windows App when connecting to Windows 365 platform, enhancing security and compliance.

#### Step 1: Create a new conditional access policy

1. Sign in to the [Microsoft Entra Admin Center](https://entra.microsoft.com).
2. Navigate to *Protection*, expand the menu to expose additional options, then select **Conditional Access** &gt; **Policies**.
3. Select **+ New policy** to create a new conditional access policy.
4. Provide a descriptive name for the policy (optional).

#### Step 2: Assign the policy to users

1. Under *Assignments*, select your **Users and Groups**.
2. **Enable** users and groups, and then select the *Entra ID group* to assign the policy to.
3. Select **Done**.

#### Step 3: Target the resources

1. Navigate to **Target resources (formally known as cloud apps)** &gt; **Select Resources**.
2. *Edit filter* should remain as default.
3. Under *Select* &gt; *apps* and search for **Windows 365** (GUID 0af06dc6-e4b5-4f28-818e-e78e62d137a5) to add it to the policy.

![Forcing Windows App Usage.](../media/blueprint-w365-1.png)

#### Step 4: Configure conditions

1. In the same area as the previous step, navigate to **Conditions**.
2. Select *Device Platforms* &gt; *configure*, and select **Android**, **iOS**, **Windows**, and **macOS**.
3. Select *Client apps* &gt; *configure*, and select **Browser**

#### Step 5: Enforce the policy

1. Under *Access controls* &gt; *Grant* &gt; **Block Access** &gt; **Select**
2. To complete and enforce the policy, select **On**.

## Recommended Blueprint settings in Intune

### Windows 365 Security Baseline

Deploy the **Windows 365 Security Baseline** in [Microsoft Intune admin center.](https://go.microsoft.com/fwlink/?linkid=2109431) For step by step instructions, see [Windows 365 Security Baseline.](/en-us/windows-365/enterprise/deploy-security-baselines)

### Manage RDP device redirections for Cloud PCs

Intune Remote Desktop Protocols (RDP) redirection settings determine how users access their Cloud PC and what specific features they have access to which can be tailored to your organizational and end user requirements.

Tip

ASD advises that organizations “consider the Blueprint alongside their own unique requirements, risk appetite, and organizational culture”. Redirections suggested should be assessed and tailored to the organization’s specific use-case.

| **Redirection** | **Detailed guide** | **Default setting** | **Notes** |
| --- | --- | --- | --- |
| **Audio and video redirection** | [Configure audio and video redirection](/en-us/azure/virtual-desktop/redirection-configure-audio-video?tabs=intune&amp;pivots=windows-365) | Default is Audio and video playback redirection is enabled allowing redirection to the local computer. | If changing this setting, consider [accessibility advice in the ASD Blueprint.](https://blueprint.asd.gov.au/design/endpoints/windows/configuration/ease-of-access/) Keep this setting the *default*. |
| **Audio capture redirection** | [Configure audio capture redirection](/en-us/azure/virtual-desktop/redirection-configure-audio-video?tabs=intune&amp;pivots=windows-365#configure-audio-capture-redirection) | Default is audio recording redirection isn't blocked, and the Cloud PC enables audio recording redirection. | [The ASD Blueprint recommend blocking sound recording.](https://blueprint.asd.gov.au/design/platform/security/web-service-security/) Configure setting from **Allow audio recording redirection** &gt; **Disabled**. |
| **Camera, webcams and video capture** | [Configure camera, webcam, and video capture redirection](/en-us/azure/virtual-desktop/redirection-configure-camera-webcam-video-capture?tabs=intune&amp;pivots=windows-365) | Default is camera, webcam, and video capture peripheral redirection is enabled and can be redirected to the local computer. | If changing this setting, consider [accessibility advice in the ASD Blueprint.](https://blueprint.asd.gov.au/design/endpoints/windows/configuration/ease-of-access/) Keep this setting the *default*. |
| **Clipboard** | [Configure clipboard redirection over the Remote Desktop Protocol](/en-us/azure/virtual-desktop/redirection-configure-clipboard?tabs=intune&amp;pivots=windows-365) | Default is Clipboard redirection isn't blocked. The clipboard is redirected in both directions between the remote session and the local device. | The [ASD Blueprint recommends blocking clipboard redirection.](https://blueprint.asd.gov.au/configuration/intune/devices/configuration-policies/asd-windows-hardening-guidelines/) Configure setting from **Do not allow Clipboard redirection** &gt; **Enabled**. |
| **Drives and storage** | [Configure fixed, removable, and network drive redirection](/en-us/azure/virtual-desktop/redirection-configure-drives-storage?tabs=intune&amp;pivots=windows-365) | Default is all drives are redirected from the local device to a remote session, including ones that are connected later. | [The ASD Blueprint recommends blocking drive redirection.](https://blueprint.asd.gov.au/configuration/intune/devices/configuration-policies/asd-windows-hardening-guidelines/) Configure setting from **Do not allow drive redirection** &gt; **Enabled**. |
| **Location** | [Configure location redirection](/en-us/azure/virtual-desktop/redirection-configure-location?tabs=intune&amp;pivots=windows-365) | Default is user controls sharing location information. | **Force Location On** assists with identifying location anomalies, such as impossible travel using [Defender for Cloud App anomaly detection policies](/en-us/defender-cloud-apps/anomaly-detection-policy) which follows [ASD Blueprint recommendation for protection of SaaS.](https://blueprint.asd.gov.au/design/platform/security/web-service-security/) |
| **MTP and PTP** | [Configure Media Transfer Protocol and Picture Transfer Protocol redirection on Windows](/en-us/azure/virtual-desktop/redirection-configure-plug-play-mtp-ptp?tabs=intune&amp;pivots=windows-365) | Default is MTP and PTP redirection is enabled. | Configure settings from **Do not allow supported Plug and Play device redirection** &gt; **Enabled**. |
| **Printers** | [Configure printer redirection](/en-us/azure/virtual-desktop/redirection-configure-printers?tabs=intune&amp;pivots=windows-365) | Default is all printers are redirected from the local device to a remote session and the default printer on the local device is the default printer in the Cloud PC. | [ASD Blueprint recommends printing enabled for office use only.](https://blueprint.asd.gov.au/design/endpoints/windows/configuration/windows-features/) **Do not allow client printer redirection** &gt; **Enabled**.  Alternatively, secure printing to designated office printers can be achieved using [Universal Print](/en-us/universal-print/discover-universal-print). |
| **Serial/COM ports** | [Configure serial or COM port redirection](/en-us/azure/virtual-desktop/redirection-configure-serial-com-ports?tabs=intune&amp;pivots=windows-365) | Default is serial or COM ports are redirected from the local device to the Cloud PC. | Configure settings from **Do not allow COM port redirection** &gt; **Enabled**. |
| **Smart cards** | [Configure smart card device redirection](/en-us/azure/virtual-desktop/redirection-configure-smart-cards?tabs=intune&amp;pivots=windows-365) | Default is smart card devices are redirected from the local device to the Cloud PC. | Configure settings from **Do not allow smart card device redirection** &gt; **Enabled**. |
| **USB** | [Configure USB redirection on Windows](/en-us/azure/virtual-desktop/redirection-configure-usb?tabs=intune&amp;pivots=windows-365) | Default is USB redirection isn't allowed. | Configure settings from **Do not allow supported Plug and Play device redirection** &gt; **Enabled**. |
| **WebAuthn** | [Configure WebAuthn redirection](/en-us/azure/virtual-desktop/redirection-configure-webauthn?tabs=intune&amp;pivots=windows-365) | Default is Cloud PC enables WebAuthn redirection | Keep this setting the *default* (allow WebAuthn redirection), as SSO uses WebAuthn. |

There are some nuances for device redirection, depending on what client endpoint OS is being used. For more information on comparison of features across endpoints, see [Compare Remote Desktop app features across platforms and devices.](/en-us/azure/virtual-desktop/compare-remote-desktop-clients?pivots=windows-365#redirection)

### Common RDP examples

This section contains templated RDP device redirection examples of common Cloud PC use-cases in Government organizations. Use these settings as a starting point and tailored to your organizational needs.

#### Example 1: Corporate user from organizational managed device

Where a corporate user is logging on from an organizational managed device, it's recommended that the Cloud PC inherit the existing corporate configurations.

| **Redirection** | **Suggested setting** |
| --- | --- |
| Audio and video redirection | Inherited (no changes) |
| Audio capture redirection | Inherited (no changes) |
| Camera, webcams, and video capture | Inherited (no changes) |
| Clipboard | Inherited (no changes) |
| Drives and storage | Inherited (no changes) |
| Location | Inherited (no changes) |
| MTP and PTP | Inherited (no changes) |
| Printers | Inherited (no changes) |
| Serial/COM ports | Inherited (no changes) |
| Smart cards | Inherited (no changes) |
| USB | Inherited (no changes) |
| WebAuthn | Inherited (no changes) |

#### Example 2: Contractor BYOD

A common use-case in government settings is to provide a Cloud PC to contractors commonly used RDP device redirections for the use case of a Bring Your Own Device (BYOD) contractor use-case.

| **Redirection** | **Suggested setting** |
| --- | --- |
| Audio and video redirection | Leave as *default* |
| Audio capture redirection | *Disabled* (block audio capture) |
| Camera, webcams, and video capture | Leave as *default* |
| Clipboard | *Enable* (block clipboard redirection) |
| Drives and storage | *Enable* (block drive and storage redirection) |
| Location | *Force Location On* |
| MTP and PTP | *Enabled* (block MTP and PTP) |
| Printers | *Enabled* (block printer redirect)  Alternatively, use [Universal Print](/en-us/universal-print/discover-universal-print) to direct all printing back to organizational approved office printers. |
| Serial/COM ports | *Enabled* (block serial/COM ports) |
| Smart cards | *Enabled* (block smart cards) |
| USB | *Enabled* (block USB) |
| WebAuthn | Leave as *default* |

#### Example 3: Secure enclave

Secure enclaves are typically small, separate organizations designed for higher classification data than what the main organization handles. This allows individuals with higher clearance and a need-to-know to gain access to this data.

| **Redirection** | **Suggested setting** |
| --- | --- |
| Audio and video redirection | *Disabled* (block audio and video redirection) |
| Audio capture redirection | *Disabled* (block audio capture) |
| Camera, webcams, and video capture | *Enable* (block video capture redirection) |
| Clipboard | *Enable* (block clipboard redirection) |
| Drives and storage | *Enable* (block drive and storage redirection) |
| Location | *Force Location On* |
| MTP and PTP | *Enabled* (block MTP and PTP) |
| Printers | *Enabled* (block printer redirect)  Or use [Universal Print](/en-us/universal-print/discover-universal-print) to direct all printing back to specified *Protected* rated printers. |
| Serial/COM ports | *Enabled* (block serial/COM ports) |
| Smart cards | *Enabled* (block smart cards) |
| USB | *Enabled* (block USB) |
| WebAuthn | Leave as *default* |

#### Example 4: Jump host

Administrative activities conducted through jump host are acceptable under ISM 1387 (ML 2 and 3). A Cloud PC is a simple and effective way to achieve a jump host.

| **Redirection** | **Suggested setting** |
| --- | --- |
| Audio and video redirection | *Disabled* (block audio and video redirection) |
| Audio capture redirection | *Disabled* (block audio capture) |
| Camera, webcams, and video capture | *Enable* (block video capture redirection) |
| Clipboard | *Enable* (block clipboard redirection) |
| Drives and storage | *Enable* (block drive and storage redirection) |
| Location | *Force Location On* |
| MTP and PTP | *Enabled* (block MTP and PTP) |
| Printers | *Enabled* (block printer redirect)  Or use [Universal Print](/en-us/universal-print/discover-universal-print) to direct all printing back to specified *Protected* printers. |
| Serial/COM ports | *Enabled* (block serial/COM ports) |
| Smart cards | *Enabled* (block smart cards) |
| USB | *Enabled* (block USB) |
| WebAuthn | Leave as *default* |

Important

To meet Mar 2025 ISM 1175 and to meet Essential 8 ML 1, 2 and 3 for jump hosts, follow the guidance to [restrict Office 365 services to Cloud PCs](/en-us/windows-365/enterprise/restrict-office-365-cloud-pcs). For more information for restricting administrative access to meet Essential 8, see [Essential Eight restrict administrative privilege.](/en-us/compliance/anz/e8-admin)
