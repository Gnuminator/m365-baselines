---
source: https://learn.microsoft.com/compliance/regulatory/gdpr-breach-office365
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "A04Ww4dMH8xm47jV/CjKrr3bAvw="
last_modified: Fri, 04 Dec 2026 23:33:26 GMT
learn_updated_at: 2026-05-05T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-breach-office365
sha256: 35c7d9d78d538a7b3816dafd6e3b4a7faa854897d1b6357729a0b37236b2cdfd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Office 365 Breach Notification Under the GDPR - Microsoft GDPR

As a data processor, Office 365 ensures that customers can meet the GDPR's breach notification requirements as data controllers. To that end, Microsoft is committed to the following actions:

- Provide customers with the ability to specify a dedicated privacy contact who is notified if a breach occurs. Customers can specify this contact by using the Privacy reader role settings for Message Center.
- Notify customers of a personal data breach within 72 hours of a breach being declared. Microsoft publishes notifications to the Message Center, which customers can access through the Microsoft 365 admin center. Secondarily, Microsoft sends email notifications to specified contacts indicating a new Message Center post.
- Include in the initial notification a description of the nature of the breach, an approximation of user impact, and any applicable mitigation steps. If the investigation isn't complete at the time of initial notification, Microsoft indicates next steps and timelines for subsequent communication in the initial notification.

Microsoft recognizes that data controllers are responsible for conducting risk assessments and determining whether a breach requires notification of the customer's DPA. Our notification to customers provides the information needed to make that assessment. Microsoft therefore notifies customers of any personal data breach, except for those cases where personal data is confirmed to be unintelligible (for example, encrypted data where integrity of the keys is confirmed).

For GDPR terminology definitions, see [General Data Protection Regulation](gdpr#terminology). For general information about breach notification under the GDPR, see [GDPR Breach Notification](gdpr-breach-notification).

## Office 365 investments in data security

In addition to the commitment to provide timely notification of breach, Office 365 strongly invests in systems, processes, and personnel to reduce the likelihood of personal data breach and to quickly detect and mitigate consequence of breach if it does occur.

Here's a description of some of the investments in this space:

- **Access control systems.** Office 365 maintains a "zero-standing access" policy. This policy means that engineers don't have access to the service unless it's explicitly granted in response to a specific incident that requires elevation of access. Whenever Microsoft grants access, it follows the principle of least privilege: permission granted for a specific request only allows for a minimal set of actions required to service that request. To implement this principle, Office 365 maintains strict separation between "elevation roles", with each role only allowing certain predefined actions to be taken. The "Access to Customer Data" role is distinct from other roles that are more commonly used to administer the service and is scrutinized most heavily before approval. Together, these investments in access control greatly reduce the likelihood that an engineer in Office 365 inappropriately accesses customer data.
- **Security monitoring systems and automation:** Office 365 maintains robust, real-time security monitoring systems. Among other issues, these systems raise alerts for attempts to illicitly access customer data or for attempts to illicitly transfer data out of the service. Related to the points about access control mentioned previously, the security monitoring systems maintain detailed records of elevation requests that are made, and the actions taken for a given elevation request. Office 365 also maintains automatic resolution investments that automatically act to mitigate threats in response to detected issues, and dedicated teams for responding to alerts that can't be resolved automatically. To validate the security monitoring systems, Office 365 regularly conducts red-team exercises in which an internal penetration testing team simulates attacker behavior against the live environment. These exercises lead to regular improvements to the security monitoring and response capabilities.
- **Personnel and processes:** In addition to the automation described previously, Office 365 maintains processes and teams responsible for both educating the broader organization about privacy and incident management processes, and for executing those processes during a breach. For example, a detailed privacy breach Standard Operating Procedure (SOP) is maintained and shared with teams throughout the organization. This SOP describes in detail the roles and responsibilities both of individual teams within Office 365 and centralized security incident response teams. These responsibilities span both what teams need to do to improve their own security posture (conduct security reviews, integrate with central security monitoring systems, and other best practices), and what teams need to do if an actual breach occurs (rapid escalation to incident response, maintain and provide specific data sources that will be used to expedite the response process). Teams are also regularly trained on data classification, and correct handling and storage procedures for personal data.

The major takeaway is that Office 365 strongly invests in reducing the likelihood and consequences of personal data breach impacting customers. If a personal data breach occurs, Microsoft is committed to rapidly notifying customers once that breach is confirmed.

## What to expect in the event of breach

The previous section describes the investments Office 365 makes to reduce the likelihood of data breach. In the unlikely event that a breach occurs, customers should expect a predictable experience in terms of the following responses:

- Consistent incident response lifecycle within Office 365. As described earlier, Office 365 maintains detailed incident response SOPs that describe how teams should prepare for a breach and how they should operate if a breach occurs. This approach ensures that protections and processes apply throughout the service.
- Consistent criteria for notifying customers. The notification criteria focus on confidentiality, integrity, and availability of customer data. Office 365 directly notifies customers if either the confidentiality or integrity of customer data is impacted. That is, Office 365 notifies customers if their data is accessed without proper authorization, or if there's inappropriate destruction or loss of data. Office 365 also reports issues that impact data availability, although this action usually happens through the Service Health Dashboard (SHD).
- Consistent notification details. When Office 365 communicates regarding data breach, customers can expect specific details to be communicated. At minimum, Office 365 provides the following details:

    - Timing of the breach and timing of breach awareness
    - The approximate number of users impacted
    - The type of user data that was breached
    - Actions needed to mitigate the breach, either by the controller or by the processor

Customers should also note that Office 365, as a data processor, doesn't determine the risk of data breach. Whenever a personal data breach is detected, Office 365 notifies customers and provides them with the details they need to accurately determine risk to impacted users and to decide whether further reporting to regulatory authorities is required. To that end, data controllers are expected to determine the following about the incident:

- Breach severity (that is, risk determination)
- Whether users need to be notified
- Whether regulators (DPAs) need to be notified
- Specific steps to be taken by the controller to mitigate the consequences of breach

## Contact Microsoft

In some scenarios, a customer becomes aware of a breach and might wish to notify Microsoft. The current protocol is for customers to notify Microsoft Support, which then interfaces with engineering teams for more information. In this scenario, Microsoft engineering teams are similarly committed to providing the information customers need, through their support contact, in a timely fashion.

## Call to action for customers

As noted previously, Microsoft 365 is committed to notifying customers within 72 hours of breach declaration. The customer's tenant administrator receives the notification. Additionally, Microsoft 365 recommends that customers designate one or more individuals as Message Center Privacy readers, which you can do in the Microsoft 365 admin center. In the event of personal data breach, resources assigned the Message Center Privacy reader role can access the Message Center to see relevant privacy notifications and, depending on their Message center preferences, might receive a related email.

For more information, see:

- [Track new and changed features in the Microsoft 365 Message center](/en-us/microsoft-365/admin/manage/message-center)
- [Message Center Privacy Reader](/en-us/entra/identity/role-based-access-control/permissions-reference#message-center-privacy-reader)
- [Assign admin roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/assign-admin-roles)
