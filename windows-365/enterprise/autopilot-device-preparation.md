---
source: https://learn.microsoft.com/windows-365/enterprise/autopilot-device-preparation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Eshwwwfbv/dc9ZGC6WGROauY+3s="
last_modified: Fri, 04 Dec 2026 08:55:01 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/autopilot-device-preparation
sha256: 65f58b2c1c4babf1f0647362bb65124a4e5b03a8ef3e6db665e3710ebde91891
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Autopilot device preparation with Cloud PCs

When provisioning Cloud PCs, you can optionally link [Autopilot device preparation](/en-us/autopilot/device-preparation/overview) to help make sure Windows 365 Cloud PCs for Enterprise, Windows 365 Flex in Shared mode, and Windows 365 Flex in Dedicated mode are provisioned with important Intune apps and scripts. Additionally, you can now use Intune Autopilot device preparation to publish Intune apps as Windows 365 Cloud Apps.

This feature is in [public preview](../public-preview) for Windows 365 Reserve licenses.

## Link device preparation policies to Cloud PCs

1. Meet the [Windows Autopilot device preparation requirements](/en-us/autopilot/device-preparation/requirements).
2. When [creating a new](create-provisioning-policy) or [editing an existing](edit-provisioning-policy) Windows 365 provisioning policy also complete the following steps:

    1. On the **Configuration** tab, for **Autopilot device preparation policy**, select a policy.
    2. For **Minutes allowed before device preparation fails**, enter a value that allows adequate time to install the apps and scripts defined in your policy. If the apps and scripts aren't finished installing by this time, the device preparation fails (but the provisioning continues).
    3. Optionally, you can select **Prevent users from connection to Cloud PC upon installation failure or time-out** option to force the provisioning result to **Failed** if there's a time-out or failure. If selected, Cloud PCs that fail to complete device preparation policy installation are marked as **Failed**. In this case, users can't connect to them. If not selected, Cloud PCs are marked as **Provisioned with warnings** and users can connect to their Cloud PCs.
3. Complete the remaining steps to [create a new](create-provisioning-policy) or [edit an existing](edit-provisioning-policy) Windows 365 provisioning policy.

    Windows 365 completes the provisioning process after:

    - The apps and scripts are successfully installed.
    - The time-out value expires.

Note

Windows 365 supports both Entra join and Hybrid Entra join during provisioning. Device Preparation can be used in provisioning policies with these features enabled.

## Monitor status of device preparation on Cloud PCs

To see the status of device preparation for Cloud PC provisioning, go to **Devices** &gt; **Enrollment** &gt; **Monitor** &gt; **Windows Autopilot device preparation deployment status**.
