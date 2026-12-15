---
source: https://learn.microsoft.com/entra/identity/app-proxy/application-proxy-integrate-with-microsoft-cloud-application-security
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "fKRfRtEFX/q8BYbCLW+rXADF/mw="
last_modified: Sat, 05 Dec 2026 09:52:42 GMT
learn_updated_at: 2026-05-28T07:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-proxy/application-proxy-integrate-with-microsoft-cloud-application-security
sha256: 26b07535841ae677c990c3faa5d3b21e28796e4a0a493fdae38a4720ee191896
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use application proxy to integrate on-premises apps with Defender for Cloud Apps - Microsoft Entra ID

## Overview

Use Microsoft Defender for Cloud Apps for real-time monitoring with on-premises application in Microsoft Entra ID. Defender for Cloud Apps uses Conditional Access App Control to monitor and control sessions in real-time based on Conditional Access policies. Apply these policies to on-premises applications that use application proxy in Microsoft Entra ID.

Some examples of the policies you create with Defender for Cloud Apps include:

- Block or protect the download of sensitive documents on unmanaged devices.
- Monitor when high-risk users sign on to applications, and then log their actions from within the session. With this information, you can analyze user behavior to determine how to apply session policies.
- Use client certificates or device compliance to block access to specific applications from unmanaged devices.
- Restrict user sessions from noncorporate networks. You can give restricted access to users accessing an application from outside your corporate network. For example, this restricted access can block the user from downloading sensitive documents.

For more information, see [Protect apps with Microsoft Defender for Cloud Apps Conditional Access App Control](/en-us/defender-cloud-apps/proxy-intro-aad).

## Prerequisites

- EMS E5 license, or Microsoft Entra ID P1 and Defender for Cloud Apps Standalone.
- The on-premises application must use Kerberos Constrained Delegation (KCD).
- Configure Microsoft Entra ID to use application proxy. Configuring application proxy includes preparing your environment and installing the private network connector. For a tutorial, see [Add an on-premises application for remote access through application proxy in Microsoft Entra ID](application-proxy-add-on-premises-application).

## Add on-premises application to Microsoft Entra ID

Add an on-premises application to Microsoft Entra ID. For a quickstart, see [Add an on-premises app to Microsoft Entra ID](application-proxy-add-on-premises-application). When adding the application, be sure to set two settings in the **Add your on-premises application** page so it works with Defender for Cloud Apps:

- **Pre Authentication**: Enter **Microsoft Entra ID**.
- **Translate URLs in Application Body**: Choose **Yes**.

## Test the on-premises application

After adding your application to Microsoft Entra ID, use the steps in [Test the application](application-proxy-add-on-premises-application#test-the-application) to add a user for testing, and test the sign-on.

## Deploy Conditional Access App Control

To configure your application with the Conditional Access Application Control, follow the instructions in [Deploy Conditional Access Application Control for Microsoft Entra apps](/en-us/defender-cloud-apps/proxy-deployment-aad).

## Test Conditional Access App Control

To test the deployment of Microsoft Entra applications with Conditional Access Application Control, follow the instructions in [Test the deployment for Microsoft Entra apps](/en-us/defender-cloud-apps/proxy-deployment-aad).
