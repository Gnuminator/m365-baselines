---
source: https://learn.microsoft.com/intune/device-security/conditional-access-integration/manage-exchange-access
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "KCJYGteMXHYaY455AZF8+xsFOcQ="
last_modified: Fri, 04 Dec 2026 21:45:29 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/manage-exchange-access
sha256: 0b84d024e075eb3b3575341b54079cd826a8c455b7ad310825f6ae038a78211b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage access to Exchange without device management - Microsoft Intune

When you use Microsoft Intune, you can still manage employee access to their work email through Microsoft 365 Exchange Online without the overhead of enrolling their devices. This limited access through Exchange Online for unenrolled devices can be accomplished using app-based Conditional Access policies.

To complete the necessary steps, confirm you have licenses for Microsoft 365, or Microsoft Entra ID P1 and Intune. Employees need to have a [supported iOS/iPadOS or Android device](../../fundamentals/ref-supported-platforms).

If you decide to set up a device management system, you can, as this type of app protection works independently of device management.

## Action plan

1. [Learn about Conditional Access](overview).
2. [Learn about app-based Conditional Access](app-based-policies).
3. [Set up app-based Conditional Access policies for Exchange Online](create-app-based-policy).
4. [Block apps that can't be managed](block-no-modern-auth). Specifically, block apps that don't use the Microsoft Authentication Library (MSAL).
5. (Optional) [Set up app-based Conditional Access policies for SharePoint Online](create-app-based-policy). These policies block access to your company data from apps that can't be managed and secured. The policies also limit access through SharePoint mobile.

## What to tell employees and students

- Ask your employees and students to download and install Microsoft Outlook or Microsoft SharePoint for iOS/iPadOS from the Apple App Store or for Android from the Google Play Store.
- If you block access to apps that don't use modern authentication, let the employees and students know of this restriction.
