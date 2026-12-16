---
source: https://learn.microsoft.com/intune/device-enrollment/windows/quickstart-automatic-mdm
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "55QOh3Pfb7WO/WFu72znuyq/wT4="
last_modified: Fri, 04 Dec 2026 08:29:22 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/windows/quickstart-automatic-mdm
sha256: 3cf48c4dfa256c52701c1f3fd5c2995845242b5227134c13ca65d99814036094
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up automatic enrollment in Intune - Microsoft Intune

In this article, you set up Microsoft Intune to automatically enroll Windows corporate-owned devices, and user-owned devices for bring-your-own-device (BYOD) deployments. You can scope automatic enrollment to some Microsoft Entra users, all users, or no users.

This article is [part of an Evaluate and Try series](../../fundamentals/try-overview) that helps you evaluate Microsoft Intune's capabilities.

## Prerequisites

![](../../media/icons/16/licensing.svg)**Licensing requirements**

>
> - A Microsoft Intune subscription. [Sign up for a free trial account](../../fundamentals/free-trial-sign-up).
> - [Microsoft Entra ID P1 or P2](/en-us/azure/active-directory/active-directory-get-started-premium) or the [Premium trial subscription](https://go.microsoft.com/fwlink/?LinkID=816845). You can activate a free Premium trial subscription during setup.
>

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) with the following role:
>
> - Built-in **[Intune Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#intune-administrator)** Microsoft Entra role
>

![](../../media/icons/16/configuration.svg)**Device configuration requirements**

>
> To complete this step, you must:
>
> - [Create a user](../../fundamentals/tenant-administration/quickstart-create-user).
> - [Create a group](../../fundamentals/tenant-administration/quickstart-create-group).
>

## Set up automatic enrollment

In this example, you configure Microsoft Intune mobile device management (MDM) enrollment settings so that corporate-owned and personal devices automatically enroll in Microsoft Intune. *MDM user scope* enables automatic enrollment for Microsoft Intune device management.

1. In the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), go to **Devices** &gt; **Enrollment**.
2. Go to the **Windows** tab. Then select **Automatic Enrollment**.

    Important

    Automatic MDM enrollment is a premium Microsoft Entra feature available for Microsoft Entra ID Premium subscribers. If you can't see the automatic enrollment settings, select **Automatic MDM enrollment is available only for Microsoft Entra ID Premium subscribers** to activate a free trial.
3. Select **Microsoft Intune**.
4. Configure the MDM and WIP user scope.

    1. For **MDM user scope** select **All**. Or you can select **Some** and select **Contoso Testers** as the group. Make sure users aren't members of a group targeted by the WIP user scope.
    2. For **WIP user scope**, select **None**. You're only setting up automatic enrollment for mobile device management.
5. Use the default values for the remaining settings on the page.
6. Choose **Save**.

Important

If you configure both user scope types for the same user:

- The MDM user scope takes precedence if they're on a corporate-owned device. The device automatically enrolls in Microsoft Intune when they set it up for work.
- The WIP user scope takes precedence if they bring their own device. The device doesn't enroll in Microsoft Intune for device management. Microsoft Purview Information Protection policies are applied if you configured them.

## Clean up resources

To reconfigure Intune automatic enrollment, see [Set up enrollment for Windows devices](enable-automatic-mdm).
