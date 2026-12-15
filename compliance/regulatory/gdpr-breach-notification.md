---
source: https://learn.microsoft.com/compliance/regulatory/gdpr-breach-notification
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hIsJ9oO9X1UoC8+lACTrSEs4IfM="
last_modified: Sat, 05 Dec 2026 08:23:14 GMT
learn_updated_at: 2026-05-05T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-breach-notification
sha256: 85fcf0cd5039187da5b25fc62efa09631f7eef01bfcc47becd5cc39bc9471270
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Breach Notification - Microsoft GDPR

The General Data Protection Regulation (GDPR) introduces new rules for organizations that offer goods and services to people in the European Union (EU), or that collect and analyze data for EU residents no matter where you or your enterprise are located. You can find more details in the [GDPR Summary topic](gdpr). This document leads you to information on the completion of Breach Notifications under the GDPR using Microsoft products and services.

## What constitutes a breach of personal data under the GDPR?

Personal data means any information related to an individual that you can use to identify them directly or indirectly. A personal data breach is "a breach of security leading to the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to, personal data transmitted, stored, or otherwise processed."

For GDPR terminology definitions, see [General Data Protection Regulation](gdpr#terminology).

## Microsoft and breach notification

Microsoft takes its obligations under the General Data Protection Regulation (GDPR) seriously. A security incident or data breach refers to events such as unlawful access to customer's data stored on Microsoft equipment or in Microsoft facilities, or unauthorized access to such data that has the potential to result in the loss, disclosure, or alteration of customer data.

As a data processor, Microsoft ensures that service customers can meet the GDPR's breach notification requirements as data controllers. Our notification provides the information needed to make that assessment. Microsoft notifies customers of any personal data breach, except for those cases where personal data is confirmed to be unintelligible (for example, encrypted data where integrity of the keys is confirmed).

Data controllers are responsible for assessing risks to data privacy and determining whether a breach requires notification of a customer's DPA. Microsoft provides the information needed, along with your GDPR compliance policy, to make that assessment.

Initial notification includes a description of the nature of the breach, approximate user impact, and mitigation steps (if applicable). If our investigation isn't complete at the time of initial notification, we indicate next steps and timelines for subsequent communication. For more information about how Microsoft detects and responds to a breach of personal data, see [Data Breach Notification Under the GDPR](https://servicetrust.microsoft.com/ViewPage/GDPRBreach) in the Service Trust Portal.

Details regarding breach notification for specific Microsoft products and services are given below.

1. **[Office 365](gdpr-breach-office365)**

    Microsoft invests extensively in systems, processes, and personnel to reduce the likelihood of personal data breach and to quickly detect and mitigate consequence of breach if it does occur. You can read additional details at [Office 365 Investments in Data Security](/en-us/compliance/regulatory/gdpr-breach-Office365#office-365-investments-in-data-security).

    A customer might become aware of a breach and wish to contact Microsoft. In this case, notify Microsoft Support, which then interfaces with engineering teams for more information.
2. **[Azure and Dynamics 365](gdpr-breach-azure-dynamics)**

    Microsoft has a global, 24x7 incident response service that works to mitigate the effects of attacks against Microsoft Azure and Dynamics 365.

    - *Detection of Breaches*: Since both Microsoft and the customer have security obligations, Azure services employ a shared responsibility model to define security and operational accountabilities. Microsoft doesn't monitor or respond to security incidents within the customer's realm of responsibility. Customer incident response might involve collaboration with Azure [customer support](https://azure.microsoft.com/support/options/), given appropriate service contracts. Microsoft Azure also offers various services (for example, [Microsoft Defender for Cloud](https://azure.microsoft.com/services/security-center/)) that customers can use for developing and managing security incident response.

        For a list of events that trigger a breach investigation in Microsoft Azure, see [Detection of Potential Breaches](/en-us/compliance/regulatory/gdpr-breach-azure-dynamics#detection-of-potential-breaches). [Azure and Breach Notification under the GDPR](gdpr-breach-azure-dynamics) further details how Microsoft investigates, manages, and responds to security incidents within Azure.
    - *Data Breach Response*: Microsoft determines appropriate priority and severity levels of a breach by investigating the functional impact, recoverability, and information impact of the incident. Priority and severity might change over the course of the investigation, based on new findings and conclusions. Microsoft's security response team works closely with global legal advisors to help ensure that forensics are performed in accordance with legal obligations and commitments to customers. These processes are detailed in [Azure's Data Breach Response](/en-us/compliance/regulatory/gdpr-breach-azure-dynamics#azures-data-breach-response).
    - *Customer Notification*: Microsoft Azure notifies customers and regulatory authorities of data breaches as required. Customer notices are delivered in no more than 72 hours from the time we declared a breach except for the following circumstances:

        - Microsoft believes the act of performing a notification increases the risk to other customers.
        - The 72-hour timeline might leave some incident details available. These details are provided to you as the investigation proceeds.

        Further details can be found in [Customer Notification](/en-us/compliance/regulatory/gdpr-breach-azure-dynamics#customer-notification).
3. **[Microsoft Support and Professional Services](gdpr-breach-microsoft-support-professional-services)** The nature of professional services means that some data protection incidents might fall within the customer's realm of responsibility. When Microsoft Professional Services identifies a data protection incident, it follows documented industry standard response plan as outlined in [Scope & Limits of Data Protection Incident Response Process](/en-us/compliance/regulatory/gdpr-breach-microsoft-support-professional-services#scope--limits-of-data-protection-incident-response-process).
4. **[Windows](gdpr-breach-windows)**

    The [Windows diagnostic data processor configuration](/en-us/windows/privacy/configure-windows-diagnostic-data-in-your-organization) takes advantage of the cloud service infrastructure and built-in security features to keep data safe. Microsoft has a global, 24x7 incident response service that works to mitigate the effects of attacks against Microsoft Azure and Windows diagnostic data processor configuration.

## Breach notification admin tools

- **Set your organization's privacy contact**: Tenant Administrators can use the [Microsoft Entra admin center](https://go.microsoft.com/fwlink/p/?linkid=2052736) to set your organization's privacy contact in case Microsoft needs to communicate with them.

## Learn more

- [Microsoft Trust Center](https://www.microsoft.com/trust-center/privacy/gdpr-overview)
