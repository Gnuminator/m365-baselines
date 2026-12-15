---
source: https://learn.microsoft.com/compliance/anz/blueprint-copilot-optconfig
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "iRTV1drw2HITyQCU3EvU4wimrxQ="
last_modified: Sat, 05 Dec 2026 08:22:51 GMT
learn_updated_at: 2026-09-11T17:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/anz/blueprint-copilot-optconfig
sha256: ab55c0a9f7c7e5251dc8441b87a27ec7878e8a04e31c11b4efd9ee0485b24e4d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Optional configuration for Copilot aligning to Blueprint - ASD Blueprint

The Microsoft Copilot configuration and planning guide is intended for sensitive and regulated customers in Australia and New Zealand sensitive. This guide aligns with the [Australian Signals Directorate (ASD) Blueprint for Secure Cloud](https://blueprint.asd.gov.au/) configuration guidance for Microsoft 365.

This article refers to *optional* elements to draw attention to other features or configuration choices that aren't specific to Copilot. These capabilities help improve the user experience or increase the overall security and compliance posture of the environment.

## Microsoft Edge browser

Users can access Microsoft Copilot Chat in the Microsoft Edge sidebar. Users signed in with a Microsoft Entra account receive enterprise data protection. To learn more about managing Copilot Chat in Microsoft Edge, see [Copilot Chat in Microsoft Edge](/en-us/copilot/edge).

Tip

Enable Copilot integrations in Microsoft Edge, Windows, and Mobile *progressively* as staff are trained and build experience with these services.

## Windows desktop

Microsoft Copilot is integrated into the Windows desktop to provide a wide range of Copilot experiences directly from the desktop.

To learn more, review the [updated Windows and Microsoft Copilot Chat experience information](/en-us/windows/client-management/manage-windows-copilot). The availability of Copilot in Windows is [managed](/en-us/windows/client-management/manage-windows-copilot) by the *TurnOffWindowsCopilot* [policy](/en-us/windows/client-management/mdm/policy-csp-windowsai). The user experience depends on the user licensing applied to the authenticated user. Microsoft suggests that the [Microsoft Copilot Windows application](https://support.microsoft.com/en-au/topic/welcome-to-the-microsoft-365-copilot-app-092599f1-5917-4bd6-bd59-58af628bbc39) be made available for easy access to Microsoft Copilot and Copilot Chat.

Tip

Enable Copilot integrations in Microsoft Edge, Windows, and Mobile *progressively* as staff are trained and build experience with these services.

## Copilot mobile apps

Microsoft Copilot Chat is available in the Microsoft Copilot mobile app when eligible users sign in with their Microsoft Entra accounts. Users get the same data security, privacy, and compliance standards and Copilot Chat features directly within the Microsoft Copilot app.

To manage Copilot Chat in the Microsoft 365 (Office) app, admins can use the Microsoft Intune policy, group policy, or the Microsoft 365 admin center. For more information, see [Manage Microsoft 365 (Office) for iOS and Android with Intune](/en-us/mem/intune/apps/manage-microsoft-office).

Tip

We recommend organizations **enable** Copilot integrations in with mobile apps.

## Web-based Copilot experiences

Users can access Copilot Chat from:

- **Web**: [m365copilot.com](https://m365copilot.com/)

    - If the user or admin pins Copilot Chat in the Microsoft Copilot app, users are redirected to *copilot.cloud.microsoft/chat*. If not, they're redirected to *copilot.cloud.microsoft*. For more information, see [how to pin Copilot Chat](/en-us/copilot/microsoft-365/pin-copilot).
- **App**: Microsoft Copilot app (formerly the Microsoft 365 app), Teams, and Outlook.

    - Available for web, desktop, iOS, and Android.
    - Users or admins must pin Copilot Chat in the Microsoft Copilot app, Teams, and Outlook to access it. For more information, see [how to pin Copilot Chat](/en-us/copilot/manage).
- **Browser**: Copilot in Microsoft Edge (web browser only).
