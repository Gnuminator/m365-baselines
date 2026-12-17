---
source: https://learn.microsoft.com/intune/device-enrollment/windows/quickstart-first-device
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "MqgDnr9MZrWMFP3waosz0GlyNd0="
last_modified: Fri, 04 Dec 2026 08:29:23 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-enrollment/windows/quickstart-first-device
sha256: e6d7034fcd43c218bd97938912f4c3ead8be33afe3d5fec839cf2543f1401e76
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Enroll a Windows device - Microsoft Intune

Enrollment ensures that all devices trying to access data within your organization are secure and compliant with your policies and requirements. Upon enrollment, the device gets access to resources like work email, files, VPN, and Wi-Fi. Employees and students who want remote access to work or school resources can also enroll their devices into Microsoft Intune.

This article is [part of an Evaluate and Try series](../../fundamentals/try-overview) that helps you evaluate Microsoft Intune's capabilities.

In this article, you:

- Try out the device user experience by enrolling a device running Windows into Microsoft Intune.
- Try out the admin user experience by verifying the enrollment in the Microsoft Intune admin center.

## Prerequisites

![](../../media/icons/16/licensing.svg)**Licensing requirements**

>
> - A Microsoft Intune subscription. [Sign up for a free trial account](../../fundamentals/free-trial-sign-up).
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
> - Complete the evaluation step for [setting up automatic enrollment in Intune](quickstart-automatic-mdm).
> - Be using a [supported Windows version](../../fundamentals/ref-supported-platforms).
>

## Enroll device

These steps guide you through using the Settings app on a Windows device to enroll the device into Intune.

1. On the device, open the Settings app, and select **Accounts**.
2. Select **Access work or school**.
3. Select **Connect** to add a work or school account.

    [![Screenshot of Windows Settings, Accounts section, showing Access work or school with Connect button highlighted.](media/quickstart-first-device/quickstart-enroll-windows-device-04.png)](media/quickstart-first-device/quickstart-enroll-windows-device-04.png#lightbox)
4. Enter the username and password for your work account. If you followed the [create a user and assign a license](../../fundamentals/tenant-administration/quickstart-create-user) evaluation step, you can use the user account that you created.
5. Wait for your device to finish registering. When you see the **You're all set!** screen, select **Done**. Your work account should now be visible under **Accounts**.

    [![Screenshot of Windows Settings showing a connected work or school account under Access work or school.](media/quickstart-first-device/quickstart-enroll-windows-device-06.png)](media/quickstart-first-device/quickstart-enroll-windows-device-06.png#lightbox)

    If you followed the previous steps, but still can't access your work or school email account and files, see [Troubleshoot Windows device access](../../user-help/troubleshooting/troubleshoot-device-access-windows).

When the device is enrolled in Intune, it starts to receive the Intune policies you create. [Common questions, answers, and scenarios with policies and profiles in Microsoft Intune](../../device-configuration/troubleshoot-device-profiles) provides more information about how policies and profiles work in Intune.

## Confirm device enrollment

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Devices** &gt; **All devices** to view the enrolled devices in Intune.
3. Verify that you have an additional device enrolled within Intune.

## Clean up resources

To unenroll the device, see [Remove your Windows device from management](../../user-help/unenrollment/unenroll-windows).
