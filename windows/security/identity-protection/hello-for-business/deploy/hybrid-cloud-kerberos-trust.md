---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/deploy/hybrid-cloud-kerberos-trust
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oNq/zWZMS94UyrnFOBEPwX1zfbE="
last_modified: Fri, 04 Dec 2026 03:40:23 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/hybrid-cloud-kerberos-trust
sha256: fe6d3df78ad6421b7588c9881c8cb4e03a58c868cabcfa0f918013946417cdf8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Hello for Business cloud Kerberos trust deployment guide

**This article describes Windows Hello for Business functionalities or scenarios that apply to:**

- **Deployment type:** [hybrid !\[\](images/information.svg)](./#deployment-models)
- **Trust type:** [cloud Kerberos trust !\[\](images/information.svg)](./#trust-types)
- **Join type:** [Microsoft Entra join !\[\](images/information.svg)](./), [Microsoft Entra hybrid join !\[\](images/information.svg)](./)

## Requirements

Before starting the deployment, review the requirements described in the [Plan a Windows Hello for Business Deployment](./) article.

Ensure that the following requirements are met before you begin:

- [Authentication](./#authentication-to-microsoft-entra-id)
- [Device configuration](./#device-configuration-options)
- [Windows requirements](./#windows-requirements)
- [Windows Server requirements](./#windows-server-requirements)
- [Prepare users to use Windows Hello](prepare-users)

Important

When implementing the cloud Kerberos trust deployment model, you *must* ensure that you have an adequate number of *read-write domain controllers* in each Active Directory site where users will be authenticating with Windows Hello for Business. For more information, see [Capacity planning for Active Directory](/en-us/windows-server/administration/performance-tuning/role/active-directory-server/capacity-planning-for-active-directory-domain-services).

## Deployment steps

Once the prerequisites are met, deploying Windows Hello for Business consists of the following steps:

- Deploy Microsoft Entra Kerberos
- Configure Windows Hello for Business policy settings
- Enroll in Windows Hello for Business

## Deploy Microsoft Entra Kerberos

If you've already deployed on-premises SSO for passwordless security key sign-in, then Microsoft Entra Kerberos is already deployed in your organization. You don't need to redeploy or change your existing Microsoft Entra Kerberos deployment to support Windows Hello for Business, and you can skip to the Configure Windows Hello for Business policy settings section.

If you haven't deployed Microsoft Entra Kerberos, follow the instructions in the [Enable passwordless security key sign-in](/en-us/entra/identity/authentication/howto-authentication-passwordless-security-key-on-premises#install-the-azureadhybridauthenticationmanagement-module) documentation. This page includes information on how to install and use the Microsoft Entra Kerberos PowerShell module. Use the module to create a Microsoft Entra Kerberos server object for the domains where you want to use Windows Hello for Business cloud Kerberos trust.

### Microsoft Entra Kerberos and cloud Kerberos trust authentication

When Microsoft Entra Kerberos is enabled in an Active Directory domain, an *AzureADKerberos* computer object is created in the domain. This object:

- Appears as a read only domain controller (RODC) object, but isn't associated with any physical servers
- Is only used by Microsoft Entra ID to generate TGTs for the Active Directory domain

    Note

    Similar rules and restrictions used for RODCs apply to the AzureADKerberos computer object. For example, users that are direct or indirect members of privileged built-in security groups won't be able to use cloud Kerberos trust.

[![Screenshot of the Active Directory Users and Computers console, showing the computer object representing the Microsoft Entra Kerberos server.](images/azuread-kerberos-object.png)](images/azuread-kerberos-object.png#lightbox)

For more information about how Microsoft Entra Kerberos works with Windows Hello for Business cloud Kerberos trust, see [Windows Hello for Business authentication technical deep dive](../how-it-works-authentication#microsoft-entra-hybrid-join-authentication-using-cloud-kerberos-trust).

Note

The default *Password Replication Policy* configured on the AzureADKerberos computer object doesn't allow to sign high privilege accounts on to on-premises resources with cloud Kerberos trust or FIDO2 security keys.

Due to possible attack vectors from Microsoft Entra ID to Active Directory, it's not recommended to unblock these accounts by relaxing the Password Replication Policy of the computer object `CN=AzureADKerberos,OU=Domain Controllers,<domain-DN>`.

## Configure Windows Hello for Business policy settings

After setting up the Microsoft Entra Kerberos object, Windows Hello for business must be enabled and configured to use cloud Kerberos trust. There are two policy settings required to configure Windows Hello for Business in a cloud Kerberos trust model:

- [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business)
- [Use cloud trust for on-premises authentication](../policy-settings#use-cloud-trust-for-on-premises-authentication)

Another optional, but recommended, policy setting is:

- [Use a hardware security device](../policy-settings#use-a-hardware-security-device)

Important

If the **Use certificate for on-premises authentication** policy is enabled, certificate trust takes precedence over cloud Kerberos trust. Ensure that the machines that you want to enable cloud Kerberos trust have this policy **not configured**.

The following instructions explain how to configure your devices using either Microsoft Intune or group policy (GPO).

# [Intune/CSP](#tab/intune)
Note

Review the article [Configure Windows Hello for Business using Microsoft Intune](../configure#configure-windows-hello-for-business-using-microsoft-intune) to learn about the different options offered by Microsoft Intune to configure Windows Hello for Business.

If the Intune tenant-wide policy is enabled and configured to your needs, you only need to enable the policy setting **Use Cloud Trust For On Prem Auth**. Otherwise, both settings must be configured.

To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Windows Hello for Business** | Use Windows Hello For Business | true |
| **Windows Hello for Business** | Use Cloud Trust For On Prem Auth | Enabled |
| **Windows Hello for Business** | Require Security Device | true |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-configure) with the [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/UsePassportForWork` - **Data type:** `bool`- **Value:** `True` |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/UseCloudTrustForOnPremAuth` - **Data type:** `bool`- **Value:** `True` |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/RequireSecurityDevice` - **Data type:** `bool`- **Value:** `True` |

# [GPO](#tab/gpo)
You can configure the [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business) policy setting in the computer or user node of a GPO:

- Deploying the computer node policy setting, results in all users that sign-in to the targeted devices to attempt a Windows Hello for Business enrollment
- Deploying the user node policy setting, results in only the targeted users to attempt a Windows Hello for Business enrollment

If both user and computer policy settings are deployed, the user policy setting has precedence.

Note

Cloud Kerberos trust requires setting a dedicated policy for it to be enabled. This policy setting is only available as a computer configuration.

You may need to update your Group Policy definitions to be able to configure the cloud Kerberos trust policy. You can copy the ADMX and ADML files from a Windows client that supports cloud Kerberos trust to their respective language folder on your Group Policy management server. Windows Hello for Business settings are in the *Passport.admx* and *Passport.adml* files.

You can also create a Group Policy Central Store and copy them their respective language folder. For more information, see [How to create and manage the Central Store for Group Policy Administrative Templates in Windows](/en-us/troubleshoot/windows-client/group-policy/create-and-manage-central-store).

To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** or **User Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use Windows Hello for Business | **Enabled** |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use cloud Kerberos trust for on-premises authentication | **Enabled** |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use a hardware security device | **Enabled** |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

Tip

The best way to deploy the Windows Hello for Business GPO is to use security group filtering. Only members of the targeted security group will provision Windows Hello for Business, enabling a phased rollout. This solution allows linking the GPO to the domain, ensuring the GPO is scoped to all security principals. The security group filtering ensures that only the members of the global group receive and apply the GPO, which results in the provisioning of Windows Hello for Business.

---

If you deploy Windows Hello for Business configuration using both Group Policy and Intune, Group Policy settings take precedence, and Intune settings are ignored. For more information about policy conflicts, see [Policy conflicts from multiple policy sources](../configure#policy-conflicts-from-multiple-policy-sources).

More policy settings can be configured to control the behavior of Windows Hello for Business. For more information, see [Windows Hello for Business policy settings](../policy-settings).

## Enroll in Windows Hello for Business

The Windows Hello for Business provisioning process begins immediately after a user signs in, if the prerequisite checks pass. Windows Hello for Business *cloud Kerberos trust* adds a prerequisite check for Microsoft Entra hybrid joined devices when cloud Kerberos trust is enabled by policy.

You can determine the status of the prerequisite check by viewing the **User Device Registration** admin log under **Applications and Services Logs** &gt; **Microsoft** &gt; **Windows**. This information is also available using the `dsregcmd.exe /status` command from a console. For more information, see [dsregcmd](/en-us/entra/identity/devices/troubleshoot-device-dsregcmd).

The cloud Kerberos trust prerequisite check detects whether the user has a partial TGT before allowing provisioning to start. The purpose of this check is to validate whether Microsoft Entra Kerberos is set up for the user's domain and tenant. If Microsoft Entra Kerberos is set up, the user receives a partial TGT during sign-in with one of their other unlock methods. This check has three states: Yes, No, and Not Tested. The *Not Tested* state is reported if cloud Kerberos trust isn't enforced by policy or if the device is Microsoft Entra joined.

Note

The cloud Kerberos trust prerequisite check isn't done on Microsoft Entra joined devices. If Microsoft Entra Kerberos isn't provisioned, a user on a Microsoft Entra joined device will still be able to sign in, but won't have SSO to on-premises resources secured by Active Directory.

### User experience

After a user signs in, the Windows Hello for Business enrollment process begins:

1. If the device supports biometric authentication, the user is prompted to set up a biometric gesture. This gesture can be used to unlock the device and authenticate to resources that require Windows Hello for Business. The user can skip this step if they don't want to set up a biometric gesture
2. The user is prompted to use Windows Hello with the organization account. The user selects **OK**
3. The provisioning flow proceeds to the multi-factor authentication portion of the enrollment. Provisioning informs the user that it's actively attempting to contact the user through their configured form of MFA. The provisioning process doesn't proceed until authentication succeeds, fails or times out. A failed or timeout MFA results in an error and asks the user to retry
4. After a successful MFA, the provisioning flow asks the user to create and validate a PIN. This PIN must observe any PIN complexity policies configured on the device
5. The remainder of the provisioning includes Windows Hello for Business requesting an asymmetric key pair for the user, preferably from the TPM (or required if explicitly set through policy). Once the key pair is acquired, Windows communicates with the IdP to register the public key. When key registration completes, Windows Hello for Business provisioning informs the user they can use their PIN to sign-in. The user may close the provisioning application and access their desktop

Once a user completes enrollment with cloud Kerberos trust, the Windows Hello gesture can be used **immediately** for sign-in. On a Microsoft Entra hybrid joined device, the first use of the PIN requires line of sight to a DC. Once the user signs in or unlocks with the DC, cached sign-in can be used for subsequent unlocks without line of sight or network connectivity. In environments with mixed line-of-sight condition - where the device has connectivity to a domain controller but cannot reach Microsoft Entra—the domain controller (DC) may require the client to present a refreshed Primary Refresh Token (PRT) from Microsoft Entra before permitting authentication.

After enrollment, Microsoft Entra Connect synchronizes the user's key from Microsoft Entra ID to Active Directory.

### Sequence diagrams

To better understand the provisioning flows, review the following sequence diagrams based on the device join and authentication type:

- [Provisioning for Microsoft Entra joined devices with managed authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-managed-authentication)
- [Provisioning for Microsoft Entra joined devices with federated authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-federated-authentication)
- [Provisioning in a cloud Kerberos trust deployment model with managed authentication](../how-it-works-provisioning#provisioning-in-a-cloud-kerberos-trust-deployment-model-with-managed-authentication)

To better understand the authentication flows, review the following sequence diagram:

- [Microsoft Entra join authentication to Active Directory using cloud Kerberos trust](../how-it-works-authentication#microsoft-entra-join-authentication-to-active-directory-using-cloud-kerberos-trust)

## Migrate from key trust deployment model to cloud Kerberos trust

If you deployed Windows Hello for Business using the key trust model, and want to migrate to the cloud Kerberos trust model, follow these steps:

1. Set up Microsoft Entra Kerberos in your hybrid environment
2. Enable cloud Kerberos trust via Group Policy or Intune
3. For Microsoft Entra joined devices, sign-out and sign-in to the device using Windows Hello for Business

Note

For Microsoft Entra hybrid joined devices, users must perform the first sign in with new credentials while having line of sight to a DC.

## Migrate from certificate trust deployment model to cloud Kerberos trust

Important

There is no *direct* migration path from a certificate trust deployment to a cloud Kerberos trust deployment. The Windows Hello container must be deleted before you can migrate to cloud Kerberos trust.

If you deployed Windows Hello for Business using the certificate trust model, and want to use the cloud Kerberos trust model, you must redeploy Windows Hello for Business by following these steps:

1. Disable the certificate trust policy.
2. Enable cloud Kerberos trust via Group Policy or Intune.
3. Remove the certificate trust credential using the command `certutil.exe -deletehellocontainer` from the user context.
4. Sign out and sign back in.
5. Provision Windows Hello for Business using a method of your choice.

Note

For Microsoft Entra hybrid joined devices, users must perform the first sign-in with new credentials while having line of sight to a DC.

## Frequently Asked Questions

For a list of frequently asked questions about Windows Hello for Business cloud Kerberos trust, see [Windows Hello for Business Frequently Asked Questions](../hello-faq#cloud-kerberos-trust).

## Unsupported scenarios

The following scenarios aren't supported using Windows Hello for Business cloud Kerberos trust:

- RDP/VDI scenarios using supplied credentials (RDP/VDI can be used with Remote Credential Guard or if a certificate is enrolled into the Windows Hello for Business container)
- Using cloud Kerberos trust for *Run as*
- Signing in with cloud Kerberos trust on a Microsoft Entra hybrid joined device without previously signing in with DC connectivity
