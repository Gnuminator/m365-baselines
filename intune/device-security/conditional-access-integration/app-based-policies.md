---
source: https://learn.microsoft.com/intune/device-security/conditional-access-integration/app-based-policies
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "1zpHsaNACrR9P5awUAVIyIQEDPA="
last_modified: Wed, 09 Dec 2026 00:53:28 GMT
learn_updated_at: 2026-12-08T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/app-based-policies
sha256: 04193893c000db4976832151713cfbc9cbd49ece7e081e5e6bd65a27422184f2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use App-based Conditional Access Policies with Intune - Microsoft Intune

Microsoft Intune app protection policies work with Microsoft Entra Conditional Access to help protect your organizational data on devices your employees use. These policies work on devices that enroll with Intune and on employee owned devices that don't enroll. Combined, they're referred to as *app-based Conditional Access*.

App-based Conditional Access with client app management adds a security layer that makes sure only client apps that support Intune app protection policies can access Exchange Online and other Microsoft 365 services.

Tip

In addition to app-based Conditional Access policies, you can use [device-based Conditional Access with Intune](device-based-policies).

## Requirements

![](../../media/icons/16/licensing.svg)**Licensing requirements**

>
> Before you create an app-based Conditional Access policy, you must have a **Microsoft Entra ID P1 or P2** license. Users must also be licensed for Microsoft Entra ID. For more information, see [Microsoft Entra pricing](https://www.microsoft.com/security/business/microsoft-entra-pricing).

![](../../media/icons/16/rbac.svg)**Roles requirements**

>
> Your account must have one of the following roles in Microsoft Entra:
>
> - Security administrator
> - Conditional Access administrator
>

![](../../media/icons/16/devices.svg)**Device platform requirements**

>
> - Android
> - iOS/iPadOS
>

## Supported apps

A list of apps that support app-based Conditional Access can be found in [Conditional Access: Conditions](/en-us/entra/identity/conditional-access/concept-conditional-access-conditions#client-apps).

App-based Conditional Access [also supports line-of-business (LOB) apps](block-no-modern-auth), but these apps need to use [Microsoft 365 modern authentication](/en-us/microsoft-365/enterprise/modern-auth-for-office-2013-and-2016?view=o365-worldwide&amp;preserve-view=true).

## How app-based Conditional Access works

App-based Conditional Access works by requiring a broker app to register the device with Microsoft Entra ID. The broker app can be Microsoft Authenticator on iOS, or Company Portal on Android. During authentication, Microsoft Entra ID checks whether the app is on the policy-approved list before it grants access. The following diagram illustrates this process:

![Diagram shows the App-based Conditional Access process illustrated in a flow-chart.](media/app-based-policies/ca-intune-common-ways-3.png)

For more information, see [Client apps](/en-us/entra/identity/conditional-access/concept-conditional-access-conditions#client-apps).

## Create app-based Conditional Access policies

Conditional Access is a Microsoft Entra technology. The Conditional Access node you access from the Microsoft Intune admin center is the same node you access from Microsoft Entra ID. You don't need to switch between them to configure policies.

Before you create Conditional Access policies, you need to apply [Intune app protection policies](../../app-management/protection/create-policy) to your apps.

Important

This section shows how to add a simple app-based Conditional Access policy. You can use the same steps for other cloud apps. For more information, see [Plan Conditional Access deployment](/en-us/entra/identity/conditional-access/plan-conditional-access).

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Endpoint security** &gt; **Conditional Access** &gt; **Create new policy**.
3. Enter a policy **Name**, and then under **Assignments**, configure **Users and groups** to apply the policy to users and groups. Use the **Include** or **Exclude** options to add your groups.
4. Under **Assignments**, configure **Target resources**. Apply the policy to **Cloud apps**. Use the **Include** or **Exclude** options to select the apps to protect. For example, choose **Select apps**, and select **Office 365**.
5. Select **Conditions** &gt; **Client apps** to apply the policy to apps and browsers. For example, select **Yes**, and then enable **Browser** and **Mobile apps and desktop clients**.
6. Under **Access controls**, configure **Grant**. For example, select **Grant access** &gt; **Require approved client app** and **Require app protection policy**, then select **Require one of the selected controls**.
7. Under **Enable policy**, select **On**, and then select **Create**.
