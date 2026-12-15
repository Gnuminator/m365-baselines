---
source: https://learn.microsoft.com/windows/deployment/update/wufb-wsus
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tmgP22j5FloJVqV0T63acF8Rj3U="
last_modified: Fri, 04 Dec 2026 04:30:23 GMT
learn_updated_at: 2025-10-02T15:02:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/wufb-wsus
sha256: 266187da1fd110fdbf472a9caf14335f3647b5912c02b9cd6a9f78ef6d8162d8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Windows Update client policies and Windows Server Update Services (WSUS) together

>
> **Looking for consumer information?** See [Windows Update: FAQ](https://support.microsoft.com/windows/windows-update-faq-8a903416-6f45-0718-f5c7-375e92dddeb2).

The Windows update scan source policy enables you to choose what types of updates to get from either [WSUS](waas-manage-updates-wsus) or Windows Update client policies.

We added the scan source policy starting with the [September 1, 2021—KB5005101 (OS Builds 19041.1202, 19042.1202, and 19043.1202) Preview](https://support.microsoft.com/help/5005101) update and it applies to Window 10, version 2004 and above and Windows 11. This policy changes the way devices determine whether to scan against a local WSUS server or Windows Update service.

Important

- If you use Configuration Manager and have co-managed devices, see [Integrate with Windows Update client policies](/en-us/intune/configmgr/sum/deploy-use/integrate-windows-update-for-business-windows-10) for more information about configuring clients.
- The policy **Do not allow update deferral policies to cause scans against Windows Update**, also known as Dual Scan, is no longer supported on Windows 11 and on Windows 10 it's replaced by the new Windows scan source policy and isn't recommended for use. If you configure both on Windows 10, you won't get updates from Windows Update.

## About the scan source policy

The specify scan source policy enables you to specify whether your device gets the following Windows update types form WSUS **or** from Windows Update:

- Feature updates
- Windows quality updates
- Driver and firmware updates
- Updates for other Microsoft products

We recommend using this policy on your transition from fully on-premises managed environment to a cloud supported one. Whether you move only drivers to the cloud today or drivers and quality updates and then later move your other workloads, taking a step-by-step approach might ease the transition.

## Default scan behavior

To help you better understand the scan source policy, see the following default scan behavior and how we can change it:

- If no policies are configured: All of your updates come from Windows Update.
- If you configure only the WSUS server policy:

    - On Windows 10: All of your updates come from WSUS.
    - On Windows 11: All of your updates still come from WSUS unless you configure the specify scan source policy.
- If you configure a WSUS server and deferral policies on Windows 10: All of your updates will come from Windows Update unless you specify the scan source policy or have disabled dual scan.
- If you configure a WSUS server and the scan source policy: All of your updates will come from the source chosen in the scan source policy.

Tip

The only two relevant policies for where your updates come from are the specify scan source policy and whether or not you have configured a WSUS server. This should simplify the configuration options.

Note

If you have devices configured for WSUS and don't configure the scan source policy for feature updates to come from Windows update or set any offering policies by using Windows Update client policies, then users who select "Check online for updates" on the Settings page may see the optional upgrade to Windows 11. We recommend configuring the scan source policy or an offering policy to prevent such.

## Configure the scan sources

The policy can be configured using the following two methods:

1. Group Policy: Specify source service for specific classes of Windows Updates

    - Path: Computer Configuration\Administrative Templates\Windows Components\Windows Update\Manage updates offered from Windows Server Update Service\

    ![Screenshot of the Group Policy for specifiying sources for update types](media/specify-update-type-sources.png)
2. Configuration Service Provider (CSP) Policies: **SetPolicyDrivenUpdateSourceFor&lt;Update Type&gt;**:

    Note

    - You should configure **all** of these policies if you're using CSPs.
    - Editing the registry to change the behavior of update policies isn't recommended. Use Group Policy or the Configuration Service Provider (CSP) policy instead of directly writing to the registry. However, if you choose to edit the registry, ensure you've configured the `UseUpdateClassPolicySource` registry key too, or the scan source won't be altered.
    - If you're also using the **Specify settings for optional component installation and component repair** policy to enable content for FoDs and language packs, see [How to make Features on Demand and language packs available when you're using WSUS or Configuration Manager](fod-and-lang-packs) to verify your policy configuration.

    - [Update/SetPolicyDrivenUpdateSourceForDriverUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-setpolicydrivenupdatesourcefordriver)
    - [Update/SetPolicyDrivenUpdateSourceForFeatureUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-setpolicydrivenupdatesourceforfeature)
    - [Update/SetPolicyDrivenUpdateSourceForOtherUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-setpolicydrivenupdatesourceforother)
    - [Update/SetPolicyDrivenUpdateSourceForQualityUpdates](/en-us/windows/client-management/mdm/policy-csp-update#update-setpolicydrivenupdatesourceforquality)
