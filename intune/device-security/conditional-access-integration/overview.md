---
source: https://learn.microsoft.com/intune/device-security/conditional-access-integration/overview
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Dwraw23KM180nMBp3eD+yVeQZI4="
last_modified: Wed, 09 Dec 2026 01:51:01 GMT
learn_updated_at: 2026-12-08T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/overview
sha256: c02bbbc8c2bf2aa9dda5cd407113847c72451f50eb5ba3a258e125e7b4a6facb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Conditional Access with Microsoft Intune Compliance Policies - Microsoft Intune

[Conditional Access](/en-us/entra/identity/conditional-access/overview) is a Microsoft Entra capability that is included with a Microsoft Entra ID P1 or P2 license.

Use *Conditional Access* with Microsoft Intune compliance policies to control the devices and apps that can connect to your email and company resources. When integrated, you can gate access to keep your corporate data secure, while giving users an experience that allows them to do their best work from any device, and from any location.

Through Microsoft Entra ID, Conditional Access brings signals together to make decisions and enforce organizational policies. Intune enhances this capability by adding mobile device compliance and mobile app management data as signals for Conditional Access decisions. For a full list of supported signals, see [What is Conditional Access?](/en-us/entra/identity/conditional-access/overview)

You configure Conditional Access policies from the Microsoft Intune admin center. The Conditional Access node in the Microsoft Intune admin center is the same node as in Microsoft Entra ID, so you don't need to switch between them.

![Diagram shows the  Conditional Access process flow.](media/scenarios/ca-diagram-1.png)

Note

Conditional Access also extends its capabilities to [Microsoft 365 services](/en-us/office365/enterprise/office-365-client-support-conditional-access).

## Ways to use Conditional Access with Intune

Conditional Access works with Intune device configuration and compliance policies, and with Intune app protection policies.

- **Device-based Conditional Access**

    Intune and Microsoft Entra ID work together to make sure only managed and compliant devices can access email, Microsoft 365 services, software as a service (SaaS) apps, and on-premises apps.

    Learn more about [device-based Conditional Access with Intune](device-based-policies).
- **App-based Conditional Access**

    Intune and Microsoft Entra ID work together to make sure only managed apps can access corporate email or other Microsoft 365 services.

    Learn more about [app-based Conditional Access with Intune](app-based-policies).

## Known limitations

The compliant network location condition is only supported for devices enrolled in mobile device management (MDM). If you configure a Conditional Access policy using the compliant network location condition, users with devices that aren't yet MDM-enrolled might be affected. Users on these devices might fail the Conditional Access policy check, and be blocked. Ensure that you exclude the affected users or devices when using the compliant network location condition.
