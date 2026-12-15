---
source: https://learn.microsoft.com/compliance/anz/e8-macro
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "G35v7E7KSf/FgYXZbHE0tmXiEWY="
last_modified: Fri, 04 Dec 2026 11:29:54 GMT
learn_updated_at: 2026-03-20T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/e8-macro
sha256: aece6387a4a8cb10110765fcc5f3830b8689398cb7b571e66de32b1ffe2f21a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Essential Eight configure Microsoft Office macro settings - Essential Eight

## Configure Microsoft Office macro settings

This article walks IT administrators through meeting the Essential Eight mitigation strategy for configuring Microsoft Office macro settings. The outlined controls are aligned to the intent of Essential Eight Maturity Level 3. Applying the recommended policies to harden Microsoft 365 Apps meets certain controls for [User Application Hardening](e8-app-harden).

Note

Guidance for enabling Office macro execution from Trusted Locations is outside the scope of this article. It is recommended to use a Trusted Publisher instead.

### References

The Australian Cyber Security Centre (ACSC) provides multiple guidance documents on hardening Microsoft 365 Apps and the recommended policies for configuring macros. All policies in this article are based off the following references:

- [Guidelines for System Hardening](https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-system-hardening)
- [Hardening Microsoft 365, Office 2021, Office 2019, and Office 2016](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/hardening-microsoft-365-office-2021-office-2019-and-office-2016)
- [Microsoft Office Macro Security](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/microsoft-office-macro-security)

## Deploying Microsoft 365 Apps for Enterprise & ACSC Hardening Guidance for Microsoft 365 Apps for Enterprise

Intune has a feature called Policy Sets. Policy Sets provide the ability to combine applications, configuration policies, and other objects into a single deployable entity. The deployment of Microsoft 365 Apps for Enterprise should always be accompanied by the recommended ACSC Office Hardening policies. This ensures that all users of the Office suite of apps have the appropriate ACSC Office hardening policies applied.

![Applying Office Policy Set with Intune.](../media/e8-macros-policy-set.png)

### Implementation details

To apply the policy set, the administrator needs to complete three stages:

1. Create the policy that targets the desired users.
2. Import the ACSC Hardening Guideline policy.
3. Create the policy set combining Microsoft 365 Apps and ACSC Hardening Guideline policy.

#### Stage 1: To create the policy to target desired users

1. Create a policy to be used to contain users that are targeted with the Office apps and the Office hardening policies. For the rest of this article, this group is referred to as *All Office Users*.
2. Create the Microsoft 365 Apps for Windows 10 or later app, under **Apps &gt; Windows &gt; Add &gt; Microsoft 365 Apps**.
3. Include the Microsoft 365 Apps as required by your organization.
4. Set the architecture to: **64-bit** (recommended).
5. Set the Update Channel to: **Semi-Annual Enterprise Channel** (recommended).

Note

Don't assign the application. This is done in a later step.

#### Stage 2: To import the ACSC hardening guideline policy

1. Save the [ACSC Office Hardening Guidelines](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/policies/ACSC%20Office%20Hardening%20Guidelines.json) policy to your local device.
2. Navigate to the [Microsoft Intune console.](https://aka.ms/in)
3. Import a policy, under **Devices** &gt; **Windows** &gt; **Configuration profiles** &gt; **Create** &gt; **Import Policy**.
4. Name the policy, select Browse for files under Policy file and navigate to the saved policy from step 1.
5. Select **Save**.

##### Import script to prevent activation of Object Linking and Embedding packages

1. Navigate to **Devices &gt; Scripts** and create a new PowerShell script.
2. Import the PowerShell script to prevent activation of [Object Linking and Embedding packages](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/scripts/OfficeMacroHardening-PreventActivationofOLE.ps1).
3. Run this script using the logged on credentials: **Yes**.
4. Enforce script signature check: **No**.
5. 1. Run script in 64-bit PowerShell Host: **No**.
6. Assign the PowerShell script to: **All Office Users** (created in Stage 1).

Note

This PowerShell script is specifically for Office 2016 and later. A script to prevent the activation of OLE for Office 2013 is provided here: [OfficeMacroHardening-PreventActivationofOLE-Office2013.ps1](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/scripts/OfficeMacroHardening-PreventActivationofOLE-Office2013.ps1).

#### Stage 3: Creation of the policy set combining Microsoft 365 Apps and ACSC Hardening Guideline policy

1. Navigate to **Devices &gt; Policy sets &gt; Create**.
2. Under **Application Management &gt; Apps**, select **Microsoft 365 Apps (for Windows 10 and later)** (created in Stage 1).
3. Under **Device Management &gt; Device Configuration Profiles**, select **ACSC Office Hardening** (created in Stage 2).
4. Under Assignments select **All Office Users** (created in Stage 1).
5. Import the Endpoint Security Attack Surface Reduction policy.
6. Navigate to Graph Explorer and authenticate.
7. Create a POST request, using the beta schema to the Attack Surface Reduction policy endpoint: `https://graph.microsoft.com/beta/deviceManagement/templates/0e237410-1367-4844-bd7f-15fb0f08943b/createInstance`.
8. Copy the JSON in the [ACSC Windows Hardening Guidelines-Attack Surface Reduction policy](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/policies/ACSC%20Windows%20Hardening%20Guidelines-Attack%20Surface%20Reduction.json) and paste it in the request body.
9. (Optional) modify the name value if necessary.
10. Assign the policy to: **All Office Users** (created in Stage 1).

Note

This Attack Surface Reduction (ASR) policy configures each of the ASR rules recommended by the ACSC in audit mode. ASR rules should be tested for compatibility issues in any environment before enforcement.

By following the document up to this point, the following additional mitigations are made:

| ISM control Mar 2025 | Control | Measure |
| --- | --- | --- |
| 1488 | Microsoft Office macros in files originating from the internet are blocked. | For each Office application, the following policy has been configured (via the*ACSC Office Hardening* policy): Block macros from running in Office files from the internet: *Enabled* |
| 1675 | Microsoft Office macros digitally signed by an untrusted publisher can't be enabled via the Message Bar or Backstage View. | For each Office application, the following policy has been configured (via the *ACSC Office Hardening* policy): Disable Trust Bar Notification for unsigned application: *Enabled* |
| 1672 | Microsoft Office macro antivirus scanning is enabled. | The following policies have been configured (via the *ACSC Office Hardening Guidelines* policy): Force Runtime AV Scan: *Enabled* Macro Runtime Scan Scope: *Enabled for all documents* Note: This requires Microsoft Defender to be running on the device. |
| 1673 | Microsoft Office macros are blocked from making Win32 API calls. | The following Attack Surface reduction rule has been configured (via the ASR policy): Block Win32 API calls from Office macro (92E97FA1-2EDF-4476-BDD6-9DD0B4DDDC7B) |

## Controlling macro execution

The policy to block macros isn't included in the Policy Set. This provides the ability to selectively exempt groups of users that have a demonstrated business need to execute macros. All other users who don't have a demonstrated need are blocked from executing macros.

![Controlling Macro Execution.](../media/e8-macros-controlling-macro-execution.png)

### Implementation details

To facilitate a later step, which enables the execution of macros that are signed by Trusted Publishers, a new group must be created. This group is excluded from other Office macro policies to avoid conflicts and is allowed to execute macros that are signed by a Trusted Publisher. All other users are targeted with a policy to disable the execution of all macros.

To only allow macros that are signed by a Trusted Publisher:

1. Create a group that contains users that are able to run Office macros if they're signed by a Trusted Publisher. This group is referred to as: **Allow macro execution - Trusted Publisher**.
2. Save the [All Macros Disabled policy](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/policies/All%20Macros%20Disabled.json) policy to your local device.
3. Navigate to the [Microsoft Intune console.](https://aka.ms/in).
4. Import a policy, under **Devices** &gt; **Windows** &gt; **Configuration profiles** &gt; **Create** &gt; **Import Policy**.
5. Name the policy, select Browse for files under Policy file and navigate to the saved policy (from step 2).
6. Select Save
7. Assign the All Macros Disabled policy to **All Office Users** (that was created at the start of this document).
8. Exclude the **Allow macro execution - Trusted Publisher** group (from step 1).

By following the document up to this point, the following extra mitigations have been made:

| ISM control Mar 2025 | Control | Measure |
| --- | --- | --- |
| 1671 | Microsoft Office macros are disabled for users that don't have a demonstrated business requirement. | All Office users by default are targeted with a policy that blocks the execution of macros (policies differ per Office application): Disable VBA for Office applications: *Enabled* |
| 1489 | Microsoft Office macro security settings can't be changed by users. | Policies configured and deployed via Intune can't be changed by standard users. The policies for hardening Office and disabling macros aren't able to be changed by end users. Ensure users that are exempted from the Block macros policy are targeted with a policy that only allows the running of macros from a trusted publisher. |

## Trusted Publisher

For standard users, it's recommended to use Trusted Publisher whenever possible over allowing the execution of macros from a Trusted Location. Using a Trusted Location requires each macro to be thoroughly vetted before being placed into the Trusted Location. The reason for using a trusted publisher is because by choosing a Trusted Publisher, there's a demonstrated commitment to security with their products, reducing the risk of using their Macros compared to a location or website. Users exempted from the policy that blocks macros from the previous step are targeted with a policy that limits the execution of the macros to a curated list of Trusted Publishers.

![Trusted Publisher.](../media/e8-macros-trusted-publisher.png)

### Microsoft Office macros are checked to ensure they're free of malicious code before being digitally signed or placed within Trusted Locations

By implementing the [ACSC Office Hardening Guidelines](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/policies/ACSC%20Office%20Hardening%20Guidelines.json), macros are scanned by Microsoft Defender before execution (see above with meeting ISM-1672). Before signing any macros, an administrator should execute the macros on a disconnected device (with the ACSC Office Hardening policies applied), dedicated for the use of determining the safety of the macros.

Third party tools are also available and can provide automated scanning and signing for submitted macros.

### Implementation details

To import the Macros Enabled for Trusted Publishers policy, complete the following steps:

1. Save the [Macros Enabled for Trusted Publishers](https://github.com/microsoft/Intune-ACSC-Windows-Hardening-Guidelines/blob/main/office/policies/Macros%20Enabled%20for%20Trusted%20Publishers.json) policy to your local device.
2. Navigate to the [Microsoft Intune console.](https://aka.ms/in)
3. Import a policy, under *Devices &gt; Windows &gt; Configuration profiles &gt; Create &gt; Import Policy*
4. Name the policy, select Browse for files under Policy file and navigate to the saved policy (from step 2)
5. Select Save
6. Assign the policy to the group: **Allow macro execution - Trusted Publisher**

After importing the Trusted Publisher policy, you'll need to specify one or more Trusted Publishers. To add a Trusted Publisher, follow the instructions for adding a certificate to the Trusted Publishers certificate store using [Intune: Adding a Certificate to Trusted Publishers using Intune - Microsoft Tech Community](https://techcommunity.microsoft.com/t5/intune-customer-success/adding-a-certificate-to-trusted-publishers-using-microsoft/ba-p/1974488#:%7E:text=To%20add%20a%20certificate%20to%20the%20Trusted%20Publishers,a%20new%2C%20custom%2C%20Windows%2010%20device%20configuration%20profile).

Create a new policy for each Trusted Publisher, rather than bundling multiple Publishers in the same policy. This simplifies identification of deployed Trusted Publishers and eases the removal of any Trusted Publishers that are no longer required. Deploy any Trusted Publishers certificate policies to the same group: Allow macro execution – Trusted Publisher.

Note

When signing macros, use the more secure version of the VBS project signature scheme: V3 signature.

By only allowing the execution of macros signed by a Trusted Publisher, the following additional mitigations are met:

| ISM control Mar 2025 | Control | Measure |
| --- | --- | --- |
| 1674 | Only Microsoft Office macros running from within a sandboxed environment, a Trusted Location or that are **digitally signed by a Trusted Publisher** are allowed to execute. | For each Office app, the following setting has been configured (via the *Macros Enabled for Trusted Publishers* policy): Disable all except digitally signed macros: *Enabled* |
| 1487 | Only privileged users responsible for checking that Microsoft Office macros are free of malicious code can write to and modify content within Trusted Locations. | Not applicable. Only macros signed by a Trusted Publisher are allowed to execute for select users. |
| 1890 | Microsoft Office macros are checked to ensure they're free of malicious code before being digitally signed or placed within Trusted Locations. | An administrator launches macros on a device that has the ACSC Office Hardening policies applied, that is disconnected from the production environment and dedicated for the purpose of determining the safety of the macros prior to signing. |

## Office macro execution logging

Microsoft Defender for Endpoint (MDE) uses the following combination of technology, built with Microsoft's robust cloud service:

- **Endpoint behavioral sensors**: Embedded in Windows, these sensors collect and process behavioral signals from the operating system and send this sensor data to your private, isolated, cloud instance of Microsoft Defender for Endpoint.
- **Cloud security analytics**: Using big-data, device learning, and unique Microsoft optics across the Windows ecosystem, enterprise cloud products (such as Office 365), and online assets, behavioral signals are translated into insights, detections, and recommended responses to advanced threats.
- **Threat intelligence**: Generated by Microsoft hunters, security teams, and augmented by threat intelligence provided by partners, threat intelligence enables Defender for Endpoint to identify attacker tools, techniques, and procedures, and generate alerts when they're observed in collected sensor data.

MDE can be used to obtain and retain logs from endpoints that can then be used for detection of cyber security events.

The integration between Microsoft Intune and MDE allows easy onboarding into MDE for Intune managed devices.

### Implementation details – onboarding endpoints into Microsoft Defender for Endpoint

1. Create a new Windows Configuration Profile with a type of **Template &gt; Microsoft Defender for Endpoint (desktop devices running Windows 10 or later)**
2. Set **Expedite telemetry reporting frequency** to **Enable**
3. Assign the policy to a deployment group.

Once devices are onboarded to MDE, certain actions are captured for review and action can be taken if necessary. Fore more information, see [Take response actions on a device in Microsoft Defender for Endpoint](/en-us/defender-endpoint/respond-machine-alerts).

By onboarding devices to MDE, processes executed by macros that match deployed Attack Surface Reduction (ASR) rules are logged in Defender for Endpoint. Executions that match an indication of attack or compromise will generate an alert for review.

## Validating list of trusted publishers

Validate the list of Trusted Publishers on a device with a user that has been allowed to execute macros from Trusted Publishers. In the Trusted Publishers certificate store, verify that each of the Trusted Publisher certificates:

1. Is still required for macros in use in your organization.
2. Is still within its validity period.
3. Still has a valid chain of trust.

Remove any certificates that don't meet the previous criteria.

| ISM control Mar 2025 | Control | Measure |
| --- | --- | --- |
| 1676 | Microsoft Office’s list of trusted publishers is validated on an annual or more frequent basis. | An administrator verifies the certificates in the Trusted Publishers certificate store, ensuring that all certificates are still required and within their validity period. Remove any certificates and associated policies that are no longer required. |
