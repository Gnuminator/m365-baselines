---
source: https://learn.microsoft.com/sharepoint/configure-sync-intune
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pYkPiEZAiR55mECj9AFCi7Pe0xg="
last_modified: Fri, 04 Dec 2026 07:04:28 GMT
learn_updated_at: 2025-11-17T04:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/configure-sync-intune
sha256: 5ff2526d18baddacc40fdec86456a58b203a0159463d38769e699c89982039ca
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure settings with Intune - SharePoint in Microsoft 365

Profiles in Microsoft Intune let you configure settings and push them to devices in your organization. The settings catalog built into Microsoft Intune make configuring the Microsoft OneDrive sync app easier than ever.

## Create a profile

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **Configuration** &gt; **Create**.
3. Enter the following properties:

    - **Platform**: Select **Windows 10 and later**.
    - **Profile type**: Select **Settings catalog**.
4. Select **Create**.
5. In **Basics**, enter the following properties:

    - **Name**: Enter a descriptive name for the profile. Name your profiles so you can easily identify them later. For example, a good profile name is **Windows: OneDrive**.
    - **Description**: Enter a description for the profile. This setting is optional, but recommended.
6. Select **Next**.
7. In **Configuration settings**, select **Add settings**.
8. In the settings picker, select **OneDrive** to see all the available settings.
9. Select any setting you want to configure. Or, choose **Select all these settings**. After you add your settings, close the settings picker. For info about these settings, see [Use OneDrive policies](use-group-policy). For info about the recommended settings, see [Recommended sync app configuration](ideal-state-configuration).

    [![A screenshot showing the configuration of the Intune settings catalog policy for OneDrive.](sharepointonline/media/intune-settings-catalog.png)](sharepointonline/media/intune-settings-catalog.png#lightbox)
10. Configure the settings the way you want, and then select **OK**.

    Note

    Some settings require entering your tenant ID. [Learn how to find it](find-your-office-365-tenant-id). When you're done, select **Next**.
11. Select scope tags, and then select **Next**. For information about scope tags, see [Use role based access controls (RBAC) and scope tags for distributed IT](/en-us/intune/intune-service/fundamentals/scope-tags).
12. In **Assignments**, include or exclude the profile from selected groups. For info about assigning profiles, see [Assign user and device profiles](/en-us/intune/intune-service/configuration/device-profile-assign).

    Note

    If the profile is assigned to user groups, then configured Administrative Template Files (ADMX) settings apply to any device that the user enrolls, and signs in to. If the profile is assigned to device groups, then configured ADMX settings apply to any user that signs into that device. This assignment happens if the ADMX setting is a computer configuration (`HKEY_LOCAL_MACHINE`), or a user configuration (`HKEY_CURRENT_USER`). With some settings, a computer setting assigned to a user can also affect the experience of other users on that device.

    For more info, see [User groups vs. device groups](/en-us/intune/intune-service/configuration/device-profile-assign).

    When you're done, select **Next**.
13. In **Review + create**, review your settings. When you select **Create**, your changes are saved, and the profile is assigned. The policy is also shown in the profiles list.
