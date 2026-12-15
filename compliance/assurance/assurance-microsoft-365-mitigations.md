---
source: https://learn.microsoft.com/compliance/assurance/assurance-microsoft-365-mitigations
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "sswRBHsRTuZNchpeqFmORsdH4xY="
last_modified: Fri, 04 Dec 2026 10:11:55 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-365-mitigations
sha256: ef0c32862dff5ee26e54e3add983f9d40a72e5d29eb1591961a84cc90ce100a2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 for enterprise Business Continuity Management Mitigations - Microsoft Service Assurance

Here are some strategies and scenarios that show how to mitigate the impact of a Microsoft 365 service incident on your business process.

## Service incident scenarios and potential mitigations

| Microsoft 365 dependency | Potential mitigations |
| --- | --- |
| Incident Management system relies on Exchange to engage On-Call Engineers and Incident Managers. | Ensure that your Incident Management system supports multichannel communications, such as parallel email, phone call, and SMS notification, and call tree hierarchies in case the primary on-call doesn't engage, the system automatically engages the backup. Also include backup contact methods in every notification, so that backup communication methods are embedded for easy reference. Alternative communication methods, such as Viva Engage, can be used for emergency collaboration if the incident management service is unavailable. |
| Microsoft Teams is used for storing files accessed via the client. | Teams stores files uploaded to the client in a SharePoint document library. Files are still accessible via SharePoint. Train users on file locations in SharePoint. |
| Microsoft Teams conference calling is relied upon for general communication and incident management triage. | Establish a backup conferencing solution with a third-party provider. |
| VoIP phones are used as a secondary method of communication. | Implement non-VoIP phones capable of PSTN calling, especially for network and service operations centers during incidents. Add employee mobile phone numbers to the company directory for enabling critical personnel to be contacted over the cellular network. |
| OneDrive for Business is relied upon for file storage and user productivity. [Files On-Demand](https://techcommunity.microsoft.com/t5/Microsoft-OneDrive-Blog/OneDrive-Files-On-Demand-For-The-Enterprise/ba-p/117234) is configured to free up space on local user drives. | OneDrive sync supplies group policies allowing admins to require specific content to be synced locally or free up space when desired. To mitigate the risk of document inaccessibility, configure this policy to sync critical documents locally. Train users to manually apply the 'always keep on this device' setting for key documents. |
| Communication of business disruptions to customers and suppliers rely on Exchange. | Public third-party social networks can be used as an alternative means of mass communication. |
| Hybrid on-premises architecture, such as ADFS or Pass Through Authentication, fails causing disruption to user's ability to authenticate to cloud services. | Configure [Password Hash Sync](/en-us/azure/active-directory/authentication/concept-resilient-controls#deploy-password-hash-sync-even-if-you-are-federated-or-use-pass-through-authentication), in conjunction with your hybrid authentication services, as a secondary cloud-based authentication mechanism to avoid sign-in disruption during the outage. [Refer to Create a Resilient Access Control Management Strategy with Microsoft Entra ID](/en-us/azure/active-directory/authentication/concept-resilient-controls) for further information on building resilient authentication and access control architectures. |

## Leveraging mobile app access

As mobile use has proliferated, there are new ways to stay connected. Microsoft 365 mobile applications can be a key part of your resiliency strategy. Because they connect to cloud services over the cellular provider network, they aren't dependent on your organization's network infrastructure.

Let's use Outlook as an example. Users can connect to their Exchange mailboxes over different network protocols (HTTPS or MAPI) depending on the email app being used. If there's a service incident that involves one of the protocols, such as MAPI which the desktop client uses, then your users can still get to their mailbox through the Outlook Mobile app or Outlook on the Web.

If you decide to allow users to connect to Microsoft 365 services via their mobile devices, use Microsoft Intune to securely configure and manage those devices. Once the user accounts and devices are enrolled in your mobile management solution, ensure that the apps are downloaded and configured.
