---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/deploy/cloud-only
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XxHcFfUFK7GZKD/bW705AjBLAAE="
last_modified: Fri, 04 Dec 2026 11:12:33 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/cloud-only
sha256: a34f922cdb150b09db858dd43bb41b9f6aae37734091569519c2b96b7042a678
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Hello for Business cloud-only deployment guide

**This article describes Windows Hello for Business functionalities or scenarios that apply to:**

- **Deployment type:** [cloud-only !\[\](images/information.svg)](./#deployment-models)
- **Join type:** [Microsoft Entra join !\[\](images/information.svg)](./)

## Requirements

Before starting the deployment, review the requirements described in the [Plan a Windows Hello for Business Deployment](./) article.

Ensure that the following requirements are met before you begin:

- [Authentication](./#authentication-to-microsoft-entra-id)
- [Device configuration](./#device-configuration-options)
- [Licensing for cloud services](./#licensing-for-cloud-services-requirements)
- [Prepare users to use Windows Hello](prepare-users)

## Deployment steps

Once the prerequisites are met, deploying Windows Hello for Business consists of the following steps:

- Configure Windows Hello for Business policy settings
- Enroll in Windows Hello for Business

## Configure Windows Hello for Business policy settings

When you Microsoft Entra join a device, the system attempts to automatically enroll you in Windows Hello for Business. If you want to use Windows Hello for Business in a cloud-only environment with its default settings, there's no extra configuration needed.

Cloud-only deployments use Microsoft Entra multifactor authentication (MFA) during Windows Hello for Business enrollment, and there's no other MFA configuration needed. If you aren't already registered in MFA, you're guided through the MFA registration as part of the Windows Hello for Business enrollment process.

Policy settings can be configured to control the behavior of Windows Hello for Business, via configuration service provider (CSP) or group policy (GPO). In cloud-only deployments, devices are typically configured via an MDM solution like Microsoft Intune, using the [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp).

Note

Review the article [Configure Windows Hello for Business using Microsoft Intune](../configure#configure-windows-hello-for-business-using-microsoft-intune) to learn about the different options offered by Microsoft Intune to configure Windows Hello for Business.

If the Intune tenant-wide policy is configured to *disable Windows Hello for Business*, or if devices are deployed with Windows Hello disabled, you must configure one policy setting to enable Windows Hello for Business:

- [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business)

Another optional, but recommended, policy setting is:

- [Use a hardware security device](../policy-settings#use-a-hardware-security-device)

Follow the instructions below to configure your devices using either Microsoft Intune or group policy (GPO).

# [Intune/CSP](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Windows Hello for Business** | Use Windows Hello For Business | true |
| **Windows Hello for Business** | Require Security Device | true |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/enrollment/windows-enrollment-status) with the [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/UsePassportForWork` - **Data type:** `bool`- **Value:** `True` |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/RequireSecurityDevice` - **Data type:** `bool`- **Value:** `True` |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29).

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** or **User Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use Windows Hello for Business | **Enabled** |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use a hardware security device | **Enabled** |

---

Tip

If you're using Microsoft Intune, and you're not using the [tenant-wide policy](../configure#verify-the-tenant-wide-policy), enable the Enrollment Status Page (ESP) to ensure that the devices receive the Windows Hello for Business policy settings before users can access their desktop. For more information about ESP, see [Set up the Enrollment Status Page](/en-us/mem/intune/enrollment/windows-enrollment-status).

More policy settings can be configured to control the behavior of Windows Hello for Business. For more information, see [Windows Hello for Business policy settings](../policy-settings).

## Enroll in Windows Hello for Business

The Windows Hello for Business provisioning process begins immediately after a user signs in, if certain prerequisite checks are passed.

### User experience

After a user signs in, the Windows Hello for Business enrollment process begins:

1. If the device supports biometric authentication, the user is prompted to set up a biometric gesture. This gesture can be used to unlock the device and authenticate to resources that require Windows Hello for Business. The user can skip this step if they don't want to set up a biometric gesture
2. The user is prompted to use Windows Hello with the organization account. The user selects **OK**
3. The provisioning flow proceeds to the multi-factor authentication portion of the enrollment. Provisioning informs the user that it's actively attempting to contact the user through their configured form of MFA. The provisioning process doesn't proceed until authentication succeeds, fails or times out. A failed or timeout MFA results in an error and asks the user to retry
4. After a successful MFA, the provisioning flow asks the user to create and validate a PIN. This PIN must observe any PIN complexity policies configured on the device
5. The remainder of the provisioning includes Windows Hello for Business requesting an asymmetric key pair for the user, preferably from the TPM (or required if explicitly set through policy). Once the key pair is acquired, Windows communicates with the IdP to register the public key. When key registration completes, Windows Hello for Business provisioning informs the user they can use their PIN to sign-in. The user may close the provisioning application and access their desktop

### Sequence diagrams

To better understand the provisioning flows, review the following sequence diagrams based on the authentication type:

- [Provisioning for Microsoft Entra joined devices with managed authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-managed-authentication)
- [Provisioning for Microsoft Entra joined devices with federated authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-federated-authentication)

To better understand the authentication flows, review the following sequence diagram:

- [Microsoft Entra join authentication to Microsoft Entra ID](../how-it-works-authentication#microsoft-entra-join-authentication-to-microsoft-entra-id)

## Disable automatic enrollment

If you want to disable the automatic Windows Hello for Business enrollment, you can configure your devices with a policy setting or registry key. For more information, see [Disable Windows Hello for Business enrollment](../configure#disable-windows-hello-for-business-enrollment).

Note

During the out-of-box experience (OOBE) flow of a Microsoft Entra join, you are guided to enroll in Windows Hello for Business when you don't have Intune. You can cancel the PIN screen and access the desktop without enrolling in Windows Hello for Business.
