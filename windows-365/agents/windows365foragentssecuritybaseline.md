---
source: https://learn.microsoft.com/windows-365/agents/windows365foragentssecuritybaseline
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e6yGZxG5+AQtsl8lYOWV/mNcwgw="
last_modified: Sat, 05 Dec 2026 08:15:50 GMT
learn_updated_at: 2026-08-29T09:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/agents/windows365foragentssecuritybaseline
sha256: 3bbf3f36c4d8d39ea518993c9d4157c637e84c6f15be80ef74809cbb000b76c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# W365 for Agents Security Baseline

The Windows 365 for Agents Security Baseline provides a Microsoft-recommended set of security configurations designed to help organizations establish a secure foundation for W365 for Agents Cloud PCs.

As organizations increasingly use AI agents to access resources, automate tasks, and interact with business applications, maintaining a consistent security posture becomes increasingly important. This baseline helps administrators quickly deploy Microsoft-recommended security settings through Microsoft Intune, reducing the complexity of configuring hundreds of individual security settings while helping protect agent workloads from common security risks.

W365 for Agents Cloud PCs often operate with access to enterprise applications, business data, organizational resources, and external services. The baseline is built on Microsoft's security best practices and includes recommended settings across device protection, credential security, attack surface reduction, browser security, and operating system hardening. By applying the baseline, organizations can accelerate deployment of secure agent environments while maintaining a consistent security posture across agent Cloud PCs.

The baseline helps organizations apply Microsoft-recommended security settings, establish a consistent security posture across agent Cloud PCs, and support broader security initiatives such as Zero Trust.

#### **What is included in the security baseline?**

This security Baseline includes Microsoft-recommended settings across several security categories such as Microsoft Defender Antivirus, Microsoft Defender Firewall, Attack Surface Reduction (ASR), credential protection, browser security, and operating system hardening.

This baseline provides a secure starting point. Organizations should review the settings and evaluate any additional security, compliance, or operational requirements specific to their environment.

#### **Device-focused security configuration**

This baseline includes device-based security settings only. User-based settings aren't included. This approach allows security controls to be applied as soon as a Cloud PC is provisioned and enrolled in Microsoft Intune, without waiting for the agent user sign-in.

In agent scenarios, workloads can begin running shortly after provisioning. Device-based settings can help ensure foundational protections are applied before agent activity begins.

By focusing on device-based settings, the baseline helps organizations:

- Apply security protections early in the provisioning process.
- Establish a consistent security posture before agent workloads begin.
- Reduce reliance on user sign-in for critical security controls.
- Accelerate policy deployment and synchronization.
- Help maintain a consistent security configuration across W365 for Agents Cloud PCs.

The baseline is intended to provide a recommended starting point. Organizations should review the settings and make adjustments based on their security, compliance, and operational requirements.

#### **Get started**

**Prerequisites**

Before deploying the security baseline:

1. Microsoft Intune is configured to manage Windows 365 for Agents Cloud PCs.
2. Appropriate administrator permissions are assigned. For more information, see [Manage security baseline profiles in Microsoft Intune](/en-us/intune/device-security/security-baselines/configure-baselines).
3. Target groups with agent Cloud PCs for deployment are identified. For more information, see [Use cases for device grouping and preparation](device-grouping-preparation#use-cases-for-device-grouping-and-preparation).

**Deploy the security baseline**

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) select **Endpoint Security** &gt; **Security Baselines**.
2. Select **Windows 365 for Agents Security Baseline Version 24H1**.

    ![Screenshot that shows Security Baseline for Agents.](media/windows365foragentssecuritybaseline/screenshot-2026-08-20-151242.png)
3. Click on Create policy. On the **Create a profile** pane, select **Create profile** &gt; **Create**.
4. On the **Basics** page, provide a **Name** &gt; **Next**.
5. On the **Configuration settings** tab, view the groups of settings that are available in the baseline you selected. You can expand a group to view the settings in that group, and the default values for those settings in the baseline. To find specific settings:

    - Select a group to expand and review the available settings.
    - To display only those groups that contain your search criteria, use the Search bar and specify keywords that filter the view.

    Each setting in a baseline has a default configuration for that baseline version. Reconfigure the default settings to meet your business needs. Different baselines might contain the same setting, and use different default values for the setting, depending on the intent of the baseline.
6. Select **Next**.
7. On the **Scopes** page, optionally select scope tags &gt; **Next**.
8. On the **Assignments** tab, select a device group with the Cloud PCs to include and then assign the baseline to one or more groups with your W365 for Agents Cloud PCs. Use **Add groups** under **Excluded groups** to fine-tune the assignment. Select **Next**.
9. When you're ready to deploy the baseline, advance to the **Review + create** tab and review the details for the baseline. Select **Create** to save and deploy the profile.

As soon as you create the profile, it's pushed to the assigned group and is applied immediately.

**Validate and monitor**

After deployment

1. Review assignment status reports.
2. Monitor setting conflicts.
3. Track compliance and security posture.
4. Validate that agent workloads continue to function as expected.
5. Review exceptions and customizations periodically.

#### **Additional resources**

- [Device grouping and preparation for Cloud PC agent pools](device-grouping-preparation)
- [Use security baselines to help secure Windows devices you manage with Microsoft Intune](/en-us/intune/device-security/security-baselines/overview)
- [Windows 365 for Agents security baseline settings reference](/en-us/intune/device-security/security-baselines/ref-windows-365-agents-settings)
