---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/deploy/hybrid-cert-trust-enroll
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SDisXMmKv75toeWpV9rm1e8odj8="
last_modified: Sat, 05 Dec 2026 05:18:28 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/hybrid-cert-trust-enroll
sha256: 8ced04ce28b3981d22ede67eeaab3363bff5557872a299c171604133d8b9351c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure and enroll in Windows Hello for Business in hybrid certificate trust model

**This article describes Windows Hello for Business functionalities or scenarios that apply to:**

- **Deployment type:** [hybrid !\[\](images/information.svg)](./#deployment-models)
- **Trust type:** [certificate trust !\[\](images/information.svg)](./#trust-types)
- **Join type:** [Microsoft Entra join !\[\](images/information.svg)](./), [Microsoft Entra hybrid join !\[\](images/information.svg)](./)

Once the prerequisites are met, and the PKI and AD FS configurations are validated, deploying Windows Hello for Business consists of the following steps:

- Configure Windows Hello for Business policy settings
- Enroll in Windows Hello for Business

## Configure Windows Hello for Business policy settings

There are two policy settings required to enable Windows Hello for Business in a certificate trust model:

- [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business)
- [Use certificate for on-premises authentication](../policy-settings#use-certificate-for-on-premises-authentication)

Another optional, but recommended, policy setting is:

- [Use a hardware security device](../policy-settings#use-a-hardware-security-device)

Use the following instructions to configure your devices using either Microsoft Intune or group policy (GPO).

# [GPO](#tab/gpo)
You can configure the [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business) policy setting in the computer or user node of a GPO:

- Deploying the computer node policy setting, results in all users that sign-in to the targeted devices to attempt a Windows Hello for Business enrollment
- Deploying the user node policy setting, results in only the targeted users to attempt a Windows Hello for Business enrollment

If both user and computer policy settings are deployed, the user policy setting has precedence.

Tip

Use the same *Windows Hello for Business Users* security group to assign **Certificate template permissions** to ensure the same members can enroll in the Windows Hello for Business authentication certificate.

Windows Hello for Business provisioning performs the initial enrollment of the Windows Hello for Business authentication certificate. This certificate expires based on the duration configured in the Windows Hello for Business *authentication certificate* template.

The process requires no user interaction, provided the user signs in using Windows Hello for Business. The certificate is renewed in the background before it expires.

To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** or **User Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use Windows Hello for Business | **Enabled** |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** or **User Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use certificate for on-premises authentication | **Enabled** |
| **Computer Configuration\Windows Settings\Security Settings\Public Key Policies** or **User Configuration\Windows Settings\Security Settings\Public Key Policies** | Certificate Services Client - Auto-Enrollment | - Select **Enabled** from the **Configuration Model** - Select the **Renew expired certificates, update pending certificates, and remove revoked certificates** - Select **Update certificates that use certificate templates** |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use a hardware security device | **Enabled** |

Note

The enablement of the *Use a hardware security device* policy setting is optional, but recommended.

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

Tip

The best way to deploy the Windows Hello for Business GPO is to use security group filtering. Only members of the targeted security group will provision Windows Hello for Business, enabling a phased rollout. This solution allows linking the GPO to the domain, ensuring the GPO is scoped to all security principals. The security group filtering ensures that only the members of the global group receive and apply the GPO, which results in the provisioning of Windows Hello for Business.

# [Intune/CSP](#tab/intune)
Important

The information in this section applies to Microsoft Entra joined devices managed by Intune. Before proceeding, ensure that you completed the steps described in:

- [Configure single sign-on for Microsoft Entra joined devices](../hello-hybrid-aadj-sso)
- [Using Certificates for AADJ On-premises Single-sign On](../hello-hybrid-aadj-sso-cert)

Note

Review the article [Configure Windows Hello for Business using Microsoft Intune](../configure#configure-windows-hello-for-business-using-microsoft-intune) to learn about the different options offered by Microsoft Intune to configure Windows Hello for Business.

If the Intune tenant-wide policy is enabled and configured to your needs, you can skip to Enroll in Windows Hello for Business.

To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Windows Hello for Business** | Use Windows Hello For Business | true |
| **Windows Hello for Business** | Use Certificate For On Prem Auth | Enabled |
| **Windows Hello for Business** | Require Security Device | true |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-configure) with the [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/UsePassportForWork` - **Data type:** `bool`- **Value:** `True` |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/UseCertificateForOnPremAuth` - **Data type:** `bool`- **Value:** `True` |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/RequireSecurityDevice` - **Data type:** `bool`- **Value:** `True` |

For more information about the certificate trust policy, see [Windows Hello for Business policy settings](../policy-settings#use-certificate-for-on-premises-authentication).

---

If you deploy Windows Hello for Business configuration using both Group Policy and Intune, Group Policy settings take precedence, and Intune settings are ignored. For more information about policy conflicts, see [Policy conflicts from multiple policy sources](../configure#policy-conflicts-from-multiple-policy-sources)

More policy settings can be configured to control the behavior of Windows Hello for Business. For more information, see [Windows Hello for Business policy settings](../policy-settings).

## Enroll in Windows Hello for Business

The Windows Hello for Business provisioning process begins immediately after the user profile is loaded and before the user receives their desktop. For the provisioning process to begin, all prerequisite checks must pass.

You can determine the status of the prerequisite checks by viewing the **User Device Registration** admin log under **Applications and Services Logs &gt; Microsoft &gt; Windows**. This information is also available using the `dsregcmd.exe /status` command from a console. For more information, see [dsregcmd](/en-us/entra/identity/devices/troubleshoot-device-dsregcmd).

### User experience

After a user signs in, the Windows Hello for Business enrollment process begins:

1. If the device supports biometric authentication, the user is prompted to set up a biometric gesture. This gesture can be used to unlock the device and authenticate to resources that require Windows Hello for Business. The user can skip this step if they don't want to set up a biometric gesture
2. The user is prompted to use Windows Hello with the organization account. The user selects **OK**
3. The provisioning flow proceeds to the multi-factor authentication portion of the enrollment. Provisioning informs the user that it's actively attempting to contact the user through their configured form of MFA. The provisioning process doesn't proceed until authentication succeeds, fails or times out. A failed or timeout MFA results in an error and asks the user to retry
4. After a successful MFA, the provisioning flow asks the user to create and validate a PIN. This PIN must observe any PIN complexity policies configured on the device
5. The remainder of the provisioning includes Windows Hello for Business requesting an asymmetric key pair for the user, preferably from the TPM (or required if explicitly set through policy). Once the key pair is acquired, Windows communicates with the IdP to register the public key. When key registration completes, Windows Hello for Business provisioning informs the user they can use their PIN to sign-in. The user may close the provisioning application and access their desktop

After a successful key registration, Windows creates a certificate request using the same key pair to request a certificate. Windows sends the certificate request to the AD FS server for certificate enrollment.

The AD FS registration authority verifies the key used in the certificate request matches the key that was previously registered. On a successful match, the AD FS registration authority signs the certificate request using its enrollment agent certificate and sends it to the certificate authority.

Note

In order for AD FS to verify the key used in the certificate request, it needs to be able to access the `https://enterpriseregistration.windows.net` endpoint.

The CA validates that the certificate is signed by the registration authority. On successful validation, it issues a certificate based on the request and returns the certificate to the AD FS registration authority. The registration authority returns the certificate to Windows where it then installs the certificate in the current user's certificate store. Once this process completes, the Windows Hello for Business provisioning workflow informs the user that they can use their PIN to sign-in through the Action Center.

Note

Windows Server 2016 update [KB4088889 (14393.2155)](https://support.microsoft.com/help/4088889) provides synchronous certificate enrollment during hybrid certificate trust provisioning. With this update, users don't need to wait for Microsoft Entra Connect to sync their public key on-premises. Users enroll their certificate during provisioning and can use the certificate for sign-in immediately after completing the provisioning. The update needs to be installed on the federation servers.

### Sequence diagrams

To better understand the provisioning flows, review the following sequence diagrams based on the device join and authentication type:

- [Provisioning for Microsoft Entra joined devices with managed authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-managed-authentication)
- [Provisioning for Microsoft Entra joined devices with federated authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-federated-authentication)
- [Provisioning in a hybrid certificate trust deployment model with federated authentication](../how-it-works-provisioning#provisioning-in-a-hybrid-certificate-trust-deployment-model-with-federated-authentication)

To better understand the authentication flows, review the following sequence diagram:

- [Microsoft Entra join authentication to Active Directory using a certificate](../how-it-works-authentication#microsoft-entra-join-authentication-to-active-directory-using-a-certificate)
- [Microsoft Entra hybrid join authentication using a certificate](../how-it-works-authentication#microsoft-entra-hybrid-join-authentication-using-a-certificate)
