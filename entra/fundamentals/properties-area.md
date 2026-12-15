---
source: https://learn.microsoft.com/entra/fundamentals/properties-area
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "X2+qcMiIIbgBf7Ko+DZTlwwZ0Ac="
last_modified: Sat, 05 Dec 2026 09:50:31 GMT
learn_updated_at: 2026-04-09T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/properties-area
sha256: 5abbcc33d06e3fe1de7c17b11cbf55e19b4c9506f84f27b2448fb7def8d713af
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add your organization's privacy information - Microsoft Entra

## Overview

This article explains how an administrator can add privacy-related info to an organization's directory through the Microsoft Entra admin center.

Add both your global privacy contact and your organization's privacy statement, so your internal employees and external guests can review your policies. Because each business creates and tailors its own privacy statements, contact a lawyer for assistance.

Note

For information about viewing or deleting personal data, please review Microsoft's guidance on the [Windows data subject requests for the GDPR](/en-us/microsoft-365/compliance/gdpr-dsr-windows) site. For general information about GDPR, see the [GDPR section of the Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview) and the [GDPR section of the Service Trust portal](https://servicetrust.microsoft.com/ViewPage/GDPRGetStarted).

## Add your privacy information

You can find your privacy and technical information in the **Properties** area of the Microsoft Entra admin center.

### To access the properties area and add your privacy information

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Billing Administrator](../identity/role-based-access-control/permissions-reference#billing-administrator).
2. Browse to **Entra ID** &gt; **Overview** &gt; **Properties**.

    [![Screenshot showing the properties area highlighting the privacy info area.](media/properties-area/properties-area.png)](media/properties-area/properties-area.png#lightbox)
3. Add your privacy info for your users:

- **Technical contact.** Type the email address for the person to contact for technical support within your organization.
- **Global privacy contact.** Type the email address for the person to contact for inquiries about personal data privacy. This person is also who Microsoft contacts if there's a data breach related to Microsoft Entra services. If there's no person listed here, Microsoft contacts your Global Administrators. For Microsoft 365 related privacy incident notifications, see [Microsoft 365 Message center FAQs](/en-us/microsoft-365/admin/manage/message-center?preserve-view=true&amp;view=o365-worldwide#frequently-asked-questions).
- **Privacy statement URL.** Type the link to your organization's document that describes how your organization handles both internal and external guests' data privacy.

    Important

    If you don't include either your own privacy statement or your privacy contact, your external guests will see text in the **Review Permissions** box that says, **&lt;*your org name*&gt; has not provided links to their terms for you to review**. For example, a guest user will see this message when they receive an invitation to access an organization through B2B collaboration.

    ![Screenshot showing the B2B Collaboration Review Permissions box with message.](media/properties-area/no-privacy-statement-or-contact.png)

1. Select **Accept**.
