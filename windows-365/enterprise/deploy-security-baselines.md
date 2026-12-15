---
source: https://learn.microsoft.com/windows-365/enterprise/deploy-security-baselines
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "OJsgVMNGrJh6BKVeFfxN3S+KAa8="
last_modified: Sat, 05 Dec 2026 08:16:04 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/deploy-security-baselines
sha256: db070c834b88e0666e7f7839e869ea074114bf648850cd3472daf4ff338166e8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy security baselines for Windows 365

Windows 365 Security Baselines version 24H1 are a set of policy templates built on security best practices and experience from real world implementations. You can use security baselines to get security recommendations that can help lower risks. The Windows 365 baselines enable security configurations for Windows 11, Windows 10, Microsoft Edge, and Microsoft Defender for Endpoint. They include versioning features and help customers choose when to update user policies to the latest release.

The settings in the Windows 365 Cloud PC security baseline version 24H1 apply to Windows devices managed through Intune. When available, the setting name links to the source Configuration Service Provider (CSP), and then displays that settings default configuration in the baseline.

Tip

Like any configuration change, it is always a good idea to test the security baseline on a pilot group of Cloud PCs. For information on how to build a rollout plan in Microsoft Intune, see the [Microsoft Intune planning guide](/en-us/mem/intune/fundamentals/intune-planning-guide#task-5-create-a-rollout-plan). For information on Microsoft Defender for Endpoint features can be tested, see [Test how Microsoft Defender for Endpoint features work in audit mode](/en-us/microsoft-365/security/defender-endpoint/audit-windows-defender).

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) select **Endpoint Security** &gt; **Security Baselines**. ![Screenshot of view security baselines](media/deploy-security-baselines/view-security-baselines.png)
2. Select **Windows 365 Security Baseline Version 24H1**.
3. On the **Create a profile** pane, select **Create profile** &gt; **Create**.
4. On the **Basics** page, provide a **Name** &gt; **Next**.
5. On the **Configuration settings** tab, view the groups of settings that are available in the baseline you selected. You can expand a group to view the settings in that group, and the default values for those settings in the baseline. To find specific settings:

    - Select a group to expand and review the available settings.
    - To display only those groups that contain your search criteria, use the Search bar and specify keywords that filter the view.

    Each setting in a baseline has a default configuration for that baseline version. Reconfigure the default settings to meet your business needs. Different baselines might contain the same setting, and use different default values for the setting, depending on the intent of the baseline.
6. Select **Next**.
7. On the **Scopes** page, optionally select scope tags &gt; **Next**.
8. On the **Assignments** tab, select a device group with the Cloud PCs to include and then assign the baseline to one or more groups with your Cloud PCs. Use **Add groups** under **Excluded groups** to fine-tune the assignment. Select **Next**.
9. When you're ready to deploy the baseline, advance to the **Review + create** tab and review the details for the baseline. Select **Create** to save and deploy the profile.

As soon as you create the profile, it's pushed to the assigned group and is applied immediately.
