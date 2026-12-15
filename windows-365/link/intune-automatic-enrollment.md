---
source: https://learn.microsoft.com/windows-365/link/intune-automatic-enrollment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tHiHp1uGf/XvOnEqOoaPTJJs5DU="
last_modified: Sat, 05 Dec 2026 08:16:32 GMT
learn_updated_at: 2026-09-17T22:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/intune-automatic-enrollment
sha256: 81573ad7405853ae6a4eaaab6b9092187d86cb45fa0049c6cdc1b6b8a21bf8b2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Automatically enroll Windows 365 Link in Intune

As the second step to [set up your organization's environment to support Windows 365 Link](deployment-overview), you must make sure they can be managed by Microsoft Intune.

After a Windows 365 Link device is [joined to Entra ID](join-microsoft-entra), it can be managed with Intune if automatic enrollment is enabled by setting **MDM user scope**. The user must also have the appropriate Microsoft Entra Premium license. Without setting **MDM user scope**, automatic enrollment doesn't occur and Windows 365 Link devices can't be managed by, and don't appear in, Intune.

To set up automatic enrollment in Intune for Windows 365 Link devices:

1. Sign in to the [Microsoft Entra admin center](https://aad.portal.azure.com/) &gt; **Show more** &gt; **Settings** &gt; **Mobility**.
2. On the **Mobility (MDM and WIP)** page, select **Microsoft Intune**.
3. On the **Microsoft Intune** page, under **MDM user scope**, select either **All** or **Some**.

    - **All**: All users can automatically enroll their devices in Intune.
    - **Some**: Only users in the groups specified in the link under **Groups** can automatically enroll their devices in Intune. Make sure the groups selected are Microsoft Entra user groups that contain the desired users.
4. If there's more than one application listed on the **Mobility (MDM and WIP)** page, confirm that one of the following is true:

    - Only **Microsoft Intune** has **MDM user scope** set to **All** and each of the other applications are set to **None**. Or,
    - Only **Microsoft Intune** has **MDM user scope** set to **Some** and each of the other applications are set to **None**. Or,
    - If **Microsoft Intune** has **MDM user scope** set to **Some**, none of the other applications are set to **All**. If any of the other applications are set to **Some**, then no users belong to more than one of the selected groups.
5. Select **Save**.
6. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt;**Tenant administration** &gt; **Tenant status** &gt; **Tenant details**.
7. Confirm that **MDM authority** is set to *Microsoft Intune*.
