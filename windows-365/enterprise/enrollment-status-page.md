---
source: https://learn.microsoft.com/windows-365/enterprise/enrollment-status-page
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "3g2SDKz1nWRPjCGR9wTZJDdZ6lo="
last_modified: Sat, 05 Dec 2026 08:16:08 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/enrollment-status-page
sha256: e89ce50f332dda7373dcfce7f7e69f5db33084f3ec7b06987906335b239165b1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the Enrollment Status Page with Cloud PCs

When a user signs in to a device for the first time, the Enrollment Status Page (ESP) displays the Intune provisioning status. Windows 365 supports the ESP, which provides a common experience for users who sign into their physical and Cloud PCs for the first time. For full information about the ESP, see [Set up the Enrollment Status Page](/en-us/mem/intune/enrollment/windows-enrollment-status).

Note

Autopilot device preparation (preview) for Windows 365 Flex devices in Shared mode and the ESP aren't compatible. If you enable Autopilot device preparation for Cloud PCs within provisioning policies, ESP is disabled.

## Windows 365 and the ESP process

When a Cloud PC is provisioned, the Windows 365 service:

1. Creates a Cloud PC.
2. Enrolls the Cloud PC in Intune.
3. Waits for the user to sign in to the new Cloud PC for the first time.
    - While waiting, the Cloud PC:
        - Continues to perform a sync action to request Intune policies.
        - Performs background actions that are device targeted.
4. After the user signs in for the first time, the Cloud PC performs user targeted installations and configurations.
    - If ESP is enabled, the **Account setup** phase of ESP is shown to the user. (The **Device setup** phase isn't supported for Cloud PCs. It only occurs during Autopilot in OOBE.)

## Targeting ESP profiles in Windows 365

Windows 365 uses a userless enrollment process. There's no pre-registering of resources as used in Autopilot. Because the ESP profile is set during enrollment, the grouping and targeting is time sensitive. For this reason, using Microsoft Entra dynamic groups for targeting the ESP profile isn’t supported.

There are two ways to target ESP profiles with Cloud PCs:

- Default ESP profiles targeting the **All devices** built-in virtual group.
- Custom ESP profiles targeting the **All devices** built-in virtual group and using a filter based on the **enrollmentProfileName (Enrollment profile name)** property. This filter is the only supported filter type for the custom ESP profile targeting scenario. For more information, see [Create a filter for all Cloud PCs from a specific provisioning policy](create-filter#create-a-filter-for-all-cloud-pcs-from-a-specific-provisioning-policy).

Both targeting strategies are supported for Microsoft Entra hybrid join and Microsoft Entra join identity types. For more information, see [Device join types](identity-authentication#device-join-types).
