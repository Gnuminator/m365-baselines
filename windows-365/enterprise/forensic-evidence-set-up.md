---
source: https://learn.microsoft.com/windows-365/enterprise/forensic-evidence-set-up
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2yW5iKBrmyfJfE/5HPYkxpzZbq4="
last_modified: Sat, 05 Dec 2026 08:16:08 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/forensic-evidence-set-up
sha256: ac69951220c75ab617abe6a665a2b66ac8a32012d345184ced94e29765da1e89
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up forensic evidence in Windows 365

[Microsoft Purview forensic evidence](/en-us/purview/insider-risk-management-forensic-evidence) helps you get better insights into potentially risky security-related user activities. With customizable event triggers and built-in user privacy protection controls, forensic evidence lets you customize visual activity capturing across devices. Forensic evidence helps your organization better mitigate, understand, and respond to potential data risks like unauthorized data exfiltration of sensitive data.

You set the right policies for your organization, like:

- What risky events are the highest priority for capturing forensic evidence.
- What data is most sensitive.
- Whether users are notified when forensic capturing is activated.

Forensic evidence capturing is off by default and policy creation requires dual authorization.

## Requirements

If the following requirements aren't met, you might run into Microsoft Purview client issues and the quality of forensic captures might not be reliable.

To set up Microsoft Purview forensic evidence, your environment must meet the following requirements:

### Device configuration requirements

- Gallery image type
    - Windows 11 Enterprise + Microsoft 365 Apps 23H2 or later
- Licensing options
    - Microsoft 365 E5
    - Microsoft 365 E5 (no Teams)
    - Microsoft 365 E5 Compliance
    - Microsoft 365 E5 Insider Risk Management
- Join type and network
    - [Microsoft Entra joined](/en-us/entra/identity/devices/concept-directory-join) with Microsoft hosted network and Azure network connections
    - [Microsoft Entra hybrid joined](/en-us/entra/identity/devices/concept-hybrid-join) with Azure network connection
- [Microsoft Defender Antivirus in Windows](/en-us/defender-endpoint/microsoft-defender-antivirus-windows) version 4.18.2110 or later
- Microsoft 365 Apps version 16.0.14701.0 or later
- The device must be assigned to a [primary user](/en-us/mem/intune/remote-actions/find-primary-user)
- Cloud PC size
    - For optimal performance, 8vCPU or better (for more information, see [Cloud PC size recommendations](cloud-pc-size-recommendations))

### Role requirements

- Account must have at least one of these roles:
    - Microsoft Entra ID Compliance Administrator role
    - Microsoft Entra ID Global Administrator role
    - Microsoft Purview Organization Management role group
    - Microsoft Purview Compliance Administrator role group
    - Insider Risk Management role group
    - Insider Risk Management Admins role group

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

For more information about insider risk management roles, see [Enable permissions for insider risk management](/en-us/purview/insider-risk-management-configure?tabs=purview-portal#step-1-required-enable-permissions-for-insider-risk-management).

## Turn on device onboarding

1. Open the [Microsoft Purview portal](https://purview.microsoft.com). Choose **Settings** &gt; **Device onboarding** &gt; **Devices** &gt; **Onboarding**.
2. Select which **Deployment method** to use to deploy the configuration package:

    - Intune: Use Mobile Device management tools or Microsoft Intune.
    - Local script: Use a local script.

### Deploy the configuration package using Intune

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Endpoint security** &gt; **Microsoft Defender for Endpoint** &gt; **Open the Microsoft Defender Security Center**.
2. Set **Microsoft Intune connection** to *On* and then **Save preferences**.
3. Return to the **Microsoft Defender for Endpoint** and set the following options:

    - **Allow Microsoft for Endpoint to enforce Endpoint Security Configurations**: *On*
    - **Connect Windows devices version 10.0.15063 and above to Microsoft Defender for Endpoint**: *On*
4. Select **Save**.
5. Select **Endpoint security** &gt; **Endpoint detection and response** &gt; **Create policy**.
6. Select the following options:

    - **Platform**: *Windows 10, Windows 11, and Windows Server*
    - **Profile type**: *Endpoint detection and response*
7. Select **Create**.
8. Provide a **Name** and **Description** &gt; **Next**.
9. On the **Configuration settings** page, for **Microsoft Defender for Endpoint client configuration package type**, select *Auto from connector* &gt; **Next**.
10. On the **Scope tags** page, select **Next**.
11. On the **Assignments** page, select the group that includes the primary user of the Cloud PC &gt; **Next**.
12. On the **Review and create** page, when you're done, select **Create**.

After you create the policy, a user must sign in to their device before the policy is applied and the device is onboarded to Microsoft Defender for Endpoint.

### Use a local script to deploy configuration package

Follow the instructions in [Onboard Windows 10 and Windows 11 devices using a local script](/en-us/purview/device-onboarding-script). This script can be helpful when testing a subset of Cloud PCs before proceeding to onboard all your Cloud PCs.

## View onboarding devices list

1. Open the [Microsoft Purview portal](https://purview.microsoft.com) &gt; **Settings** &gt; **Device onboarding** &gt; **Devices**.
2. Check the following columns:

    - **Configuration status**: Shows if the device is configured correctly.
    - **Policy sync status**: Shows if the device updated to the latest policy version. Devices must be on to update to the latest policy.
