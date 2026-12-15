---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/deploy/hybrid-key-trust-enroll
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "E0HAZ4cQ3GnNK4gdp3PPg1xKcKU="
last_modified: Sat, 05 Dec 2026 17:37:02 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/deploy/hybrid-key-trust-enroll
sha256: cbb0beb474ec7cc5c796eb0d4476419a41968251bf49dcdf45461d4eb9c43920
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure and enroll in Windows Hello for Business in a hybrid key trust model

**This article describes Windows Hello for Business functionalities or scenarios that apply to:**

- **Deployment type:** [hybrid !\[\](images/information.svg)](./#deployment-models)
- **Trust type:** [key trust !\[\](images/information.svg)](./#trust-types)
- **Join type:** [Microsoft Entra join !\[\](images/information.svg)](./), [Microsoft Entra hybrid join !\[\](images/information.svg)](./)

Once the prerequisites are met and the PKI configuration is validated, deploying Windows Hello for Business consists of the following steps:

- Configure Windows Hello for Business policy settings
- Enroll in Windows Hello for Business

## Configure Windows Hello for Business policy settings

There's one policy setting required to enable Windows Hello for Business in a key trust model:

- [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business)

Another optional, but recommended, policy setting is:

- [Use a hardware security device](../policy-settings#use-a-hardware-security-device)

The following instructions describe how to configure your devices using either Microsoft Intune or group policy (GPO).

# [Intune/CSP](#tab/intune)
Note

Review the article [Configure Windows Hello for Business using Microsoft Intune](../configure#configure-windows-hello-for-business-using-microsoft-intune) to learn about the different options offered by Microsoft Intune to configure Windows Hello for Business.

If the Intune tenant-wide policy is enabled and configured to your needs, you can skip to Enroll in Windows Hello for Business.

To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Windows Hello for Business** | Use Windows Hello For Business | true |
| **Windows Hello for Business** | Require Security Device | true |

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/custom-settings-configure) with the [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/UsePassportForWork` - **Data type:** `bool`- **Value:** `True` |
| - **OMA-URI:** `./Device/Vendor/MSFT/PassportForWork/{TenantId}/Policies/RequireSecurityDevice` - **Data type:** `bool`- **Value:** `True` |

# [GPO](#tab/gpo)
You can configure the [Use Windows Hello for Business](../policy-settings#use-windows-hello-for-business) policy setting in the computer or user node of a GPO:

- Deploying the computer node policy setting, results in all users that sign-in to the targeted devices to attempt a Windows Hello for Business enrollment
- Deploying the user node policy setting, results in only the targeted users to attempt a Windows Hello for Business enrollment

If both user and computer policy settings are deployed, the user policy setting has precedence.

To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** or **User Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use Windows Hello for Business | **Enabled** |
| **Computer Configuration\Administrative Templates\Windows Components\Windows Hello for Business** | Use a hardware security device | **Enabled** |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

Tip

The best way to deploy the Windows Hello for Business GPO is to use security group filtering. Only members of the targeted security group will provision Windows Hello for Business, enabling a phased rollout. This solution allows linking the GPO to the domain, ensuring the GPO is scoped to all security principals. The security group filtering ensures that only the members of the global group receive and apply the GPO, which results in the provisioning of Windows Hello for Business.

---

If you deploy Windows Hello for Business configuration using both Group Policy and Intune, Group Policy settings take precedence, and Intune settings are ignored. For more information about policy conflicts, see [Policy conflicts from multiple policy sources](../configure#policy-conflicts-from-multiple-policy-sources)

Other policy settings can be configured to control the behavior of Windows Hello for Business. For more information, see [Windows Hello for Business policy settings](../policy-settings).

## Enroll in Windows Hello for Business

The Windows Hello for Business provisioning process begins immediately after the user profile is loaded and before the user receives their desktop. For the provisioning process to begin, all prerequisite checks must pass.

You can determine the status of the prerequisite checks by viewing the **User Device Registration** admin log under **Applications and Services Logs &gt; Microsoft &gt; Windows**. This information is also available using the `dsregcmd.exe /status` command from a console. For more information, see [dsregcmd](/en-us/entra/identity/devices/troubleshoot-device-dsregcmd).

[![Details about event ID 358 showing that the device is ready to enroll in Windows Hello for Business.](images/event358.png)](images/event358.png#lightbox)

### User experience

After a user signs in, the Windows Hello for Business enrollment process begins:

1. If the device supports biometric authentication, the user is prompted to set up a biometric gesture. This gesture can be used to unlock the device and authenticate to resources that require Windows Hello for Business. The user can skip this step if they don't want to set up a biometric gesture
2. The user is prompted to use Windows Hello with the organization account. The user selects **OK**
3. The provisioning flow proceeds to the multi-factor authentication portion of the enrollment. Provisioning informs the user that it's actively attempting to contact the user through their configured form of MFA. The provisioning process doesn't proceed until authentication succeeds, fails or times out. A failed or timeout MFA results in an error and asks the user to retry
4. After a successful MFA, the provisioning flow asks the user to create and validate a PIN. This PIN must observe any PIN complexity policies configured on the device
5. The remainder of the provisioning includes Windows Hello for Business requesting an asymmetric key pair for the user, preferably from the TPM (or required if explicitly set through policy). Once the key pair is acquired, Windows communicates with the IdP to register the public key. When key registration completes, Windows Hello for Business provisioning informs the user they can use their PIN to sign-in. The user may close the provisioning application and access their desktop

After enrollment, Microsoft Entra Connect synchronizes the user's key from Microsoft Entra ID to Active Directory.

Important

The minimum time needed to synchronize the user's public key from Microsoft Entra ID to the on-premises Active Directory is 30 minutes. The Microsoft Entra Connect scheduler controls the synchronization interval. **This synchronization latency delays the user's ability to authenticate and use on-premises resources until the user's public key has synchronized to Active Directory.** Once synchronized, the user can authenticate and access on-premises resources. Read [Microsoft Entra Connect Sync: Scheduler](/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler) to view and adjust the **synchronization cycle** for your organization.

### Sequence diagrams

To better understand the provisioning flows, review the following sequence diagrams based on the device join and authentication type:

- [Provisioning for Microsoft Entra joined devices with managed authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-managed-authentication)
- [Provisioning for Microsoft Entra joined devices with federated authentication](../how-it-works-provisioning#provisioning-for-microsoft-entra-joined-devices-with-federated-authentication)
- [Provisioning in a hybrid key trust deployment model with managed authentication](../how-it-works-provisioning#provisioning-in-a-hybrid-key-trust-deployment-model-with-managed-authentication)

To better understand the authentication flows, review the following sequence diagram:

- [Microsoft Entra hybrid join authentication using a key](../how-it-works-authentication#microsoft-entra-hybrid-join-authentication-using-a-key)
- [Microsoft Entra join authentication to Active Directory using a key](../how-it-works-authentication#microsoft-entra-join-authentication-to-active-directory-using-a-key)
